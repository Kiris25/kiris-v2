"use strict";
/* KIRIS: publicación transaccional en GitHub y consulta diferida de históricos. */
window.KIRIS_STORAGE_CONFIG = window.KIRIS_STORAGE_CONFIG || {
  propietario: "kiris25", repositorio: "kiris-v2", rama: "main",
  archivoPublicado: "data.json", claveLocal: "kirisV2_estado_maestro",
  claveToken: "kirisV2_github_token",
};
window.KirisStorage = (() => {
  const config = window.KIRIS_STORAGE_CONFIG;
  const archivos = { manuales: "data/archivados/manuales.json", tramites: "data/archivados/tramites.json" };
  let basePublicada = null;
  const claves = ["manuales", "tramites", "bitacora", "versiones", "ciclo", "resumenHistorico"];
  const serializarActivos = (datos) => JSON.stringify(Object.fromEntries(claves.map(k => [k, datos?.[k] ?? (k === "resumenHistorico" ? {} : [])])));

  function establecerBasePublicada(paquete) { basePublicada = serializarActivos(paquete); }
  function asegurarBase() {
    if (basePublicada === null) throw new Error("No se pudo verificar la versión publicada: recargue la página con conexión antes de modificar GitHub.");
  }
  function encode64(texto) {
    const bytes = new TextEncoder().encode(texto); let binario = "";
    for (let i = 0; i < bytes.length; i += 32768) binario += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(binario);
  }
  function decode64(valor) {
    const binario = atob(valor.replace(/\s/g, ""));
    const bytes = Uint8Array.from(binario, c => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  }
  async function cargar() { const s = localStorage.getItem(config.claveLocal); return s ? JSON.parse(s) : null; }
  async function guardar(paquete) { localStorage.setItem(config.claveLocal, JSON.stringify(paquete)); return { modo: "local" }; }
  async function leerPublicado(ruta) {
    const respuesta = await fetch(`./${ruta}?v=${Date.now()}`, { cache: "no-store" });
    if (!respuesta.ok) throw new Error(`No se pudo leer ${ruta} (${respuesta.status}).`);
    return respuesta.json();
  }
  async function cargarPublicado() {
    const p = await leerPublicado(config.archivoPublicado);
    const datos = p?.datos || p?.data || p;
    if (!datos || typeof datos !== "object" || Array.isArray(datos)) throw new Error("data.json inválido.");
    establecerBasePublicada(datos);
    return datos;
  }
  function solicitarToken() {
    const token = prompt("Token GitHub con permiso Contents: Read and write (solo se usa durante esta sesión):");
    if (!token?.trim()) throw new Error("Operación cancelada: falta token de GitHub.");
    return token.trim();
  }
  // El token nunca se incorpora a un JSON publicado ni se escribe en localStorage.
  let tokenSesion = "";
  function obtenerToken() {
    if (!tokenSesion) {
      // Migración de versiones antiguas: quitar cualquier token persistente.
      tokenSesion = localStorage.getItem(config.claveToken) || localStorage.getItem("peToken") || "";
      olvidarTokenPersistido();
    }
    return tokenSesion || (tokenSesion = solicitarToken());
  }
  function olvidarTokenPersistido() {
    localStorage.removeItem(config.claveToken); localStorage.removeItem("peToken");
  }
  function olvidarToken() { tokenSesion = ""; olvidarTokenPersistido(); }
  const apiBase = () => `https://api.github.com/repos/${encodeURIComponent(config.propietario)}/${encodeURIComponent(config.repositorio)}`;
  async function github(path, opciones = {}) {
    const token = obtenerToken();
    const respuesta = await fetch(`${apiBase()}${path}`, {
      ...opciones,
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28", ...(opciones.body ? { "Content-Type": "application/json" } : {}) },
    });
    if (respuesta.status === 401 || respuesta.status === 403) {
      olvidarToken(); throw new Error(`GitHub rechazó el acceso (${respuesta.status}). Compruebe permisos y token.`);
    }
    if (!respuesta.ok) {
      if (respuesta.status === 404 && opciones.permitir404) return null;
      let detalle = "";
      try { detalle = (await respuesta.text()).slice(0, 500); } catch (_) {}
      throw new Error(`GitHub rechazó ${path} (${respuesta.status}). ${detalle}`);
    }
    return respuesta.json();
  }
  async function contextoRama() {
    const rama = config.rama.split("/").map(encodeURIComponent).join("/");
    const ref = await github(`/git/ref/heads/${rama}`);
    const commit = await github(`/git/commits/${ref.object.sha}`);
    const tree = await github(`/git/trees/${commit.tree.sha}?recursive=1`);
    if (tree.truncated) throw new Error("Árbol del repositorio demasiado grande; se canceló para evitar pérdida de información.");
    return { ref: ref.object.sha, tree: commit.tree.sha, archivos: new Map(tree.tree.filter(e => e.type === "blob").map(e => [e.path, e.sha])) };
  }
  async function leerBlob(sha) {
    const blob = await github(`/git/blobs/${sha}`);
    if (blob.encoding !== "base64") throw new Error("Codificación GitHub no compatible.");
    return JSON.parse(decode64(blob.content));
  }
  async function leerRuta(contexto, ruta, permitirFalta = false) {
    const sha = contexto.archivos.get(ruta);
    if (!sha) {
      if (permitirFalta) return [];
      throw new Error(`No existe ${ruta} en la rama ${config.rama}.`);
    }
    return leerBlob(sha);
  }
  async function verificarActivo(contexto) {
    asegurarBase();
    const actual = await leerRuta(contexto, config.archivoPublicado);
    if (serializarActivos(actual?.datos || actual?.data || actual) !== basePublicada) {
      throw new Error("data.json cambió en GitHub desde la última carga. No se publicó nada: recargue y revise sus cambios antes de continuar.");
    }
    return actual;
  }
  async function publicarArchivos(contexto, cambios, mensaje) {
    // Un solo commit con TODOS los archivos: no existe estado intermedio histórico/activo.
    const entradas = [];
    for (const [ruta, datos] of Object.entries(cambios)) {
      const blob = await github("/git/blobs", { method: "POST", body: JSON.stringify({ content: JSON.stringify(datos, null, 2) + "\n", encoding: "utf-8" }) });
      entradas.push({ path: ruta, mode: "100644", type: "blob", sha: blob.sha });
    }
    const tree = await github("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: contexto.tree, tree: entradas }) });
    const commit = await github("/git/commits", { method: "POST", body: JSON.stringify({ message: mensaje, tree: tree.sha, parents: [contexto.ref] }) });
    await github(`/git/refs/heads/${config.rama.split("/").map(encodeURIComponent).join("/")}`, {
      method: "PATCH", body: JSON.stringify({ sha: commit.sha, force: false }),
    });
    // La rama se actualiza únicamente cuando todos los blobs y el commit están listos.
    return commit;
  }
  async function publicar(paquete) {
    const contexto = await contextoRama();
    await verificarActivo(contexto);
    // Al publicar sí se revisan los IDs del histórico para impedir que una copia
    // antigua vuelva a introducir registros archivados en data.json.
    for (const tipo of Object.keys(archivos)) {
      const historial = await leerRuta(contexto, archivos[tipo], true);
      if (!Array.isArray(historial)) throw new Error(`Histórico ${tipo} inválido.`);
      const idsArchivados = new Set(historial.map(r => String(r.id)));
      if ((paquete[tipo] || []).some(r => idsArchivados.has(String(r.id)))) {
        throw new Error(`El respaldo contiene ${tipo} que ya están archivados. No se publicó: restaure esos registros desde «Ver archivados» o use el estado activo actual.`);
      }
    }
    const commit = await publicarArchivos(contexto, { [config.archivoPublicado]: paquete }, `KIRIS: publicar datos activos ${new Date().toISOString()}`);
    establecerBasePublicada(paquete);
    return commit;
  }
  async function cambiarArchivo(tipo, paquete, modificar) {
    if (!archivos[tipo]) throw new Error("Tipo de histórico no válido.");
    const contexto = await contextoRama();
    await verificarActivo(contexto);
    const ruta = archivos[tipo];
    const historial = await leerRuta(contexto, ruta, true);
    if (!Array.isArray(historial)) throw new Error(`${ruta} debe contener un arreglo JSON.`);
    const nuevoHistorial = modificar(historial);
    if (!Array.isArray(nuevoHistorial)) throw new Error("Historial resultante inválido.");
    const commit = await publicarArchivos(contexto, { [ruta]: nuevoHistorial, [config.archivoPublicado]: paquete }, `KIRIS: actualizar ${tipo} archivados y datos activos ${new Date().toISOString()}`);
    establecerBasePublicada(paquete);
    return commit;
  }
  async function cargarArchivados(tipo) {
    if (!archivos[tipo]) throw new Error("Tipo no válido.");
    // Solo se hace esta solicitud explícitamente; NO se cachea el historial en el módulo.
    try {
      const datos = await leerPublicado(archivos[tipo]);
      if (!Array.isArray(datos)) throw new Error("El archivo histórico debe ser una lista JSON.");
      return datos;
    } catch (error) {
      // Para archivos privados o Pages desactualizado, se permite lectura autenticada.
      const contexto = await contextoRama();
      return leerRuta(contexto, archivos[tipo], true);
    }
  }
  return { cargar, guardar, cargarPublicado, cargarArchivados, publicar, cambiarArchivo,
    establecerBasePublicada, olvidarToken, archivos };
})();
