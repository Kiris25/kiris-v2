"use strict";  
 
const $ = (id) => document.getElementById(id);  
const STORAGE_KEY = "kirisV2_estado_maestro";  
const PUBLISHED_KEY = "kirisV2_publicado";  
const MESES = [  
  "Enero",  
  "Febrero",  
  "Marzo",  
  "Abril",  
  "Mayo",  
  "Junio",  
  "Julio",  
  "Agosto",  
  "Septiembre",  
  "Octubre",  
  "Noviembre",  
  "Diciembre",  
];  
const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];  
 
const COLUMNAS_MANUALES = [  
  { key: "seleccion", label: "", width: 42, especial: "seleccion" },  
  { key: "acciones", label: "Acciones", width: 110, especial: "acciones" },  
  { key: "orden", label: "#", width: 62, especial: "orden" },  
  { key: "codigo", label: "Código", width: 120 },  
  { key: "titulo", label: "Título", width: 280 },  
  {  
    key: "idioma",  
    label: "Idioma",  
    width: 110,  
    tipo: "select",  
    opciones: ["Español", "Inglés"],  
  },  
  {  
    key: "archivoElectronico",  
    label: "Archivo electrónico",  
    width: 145,  
    tipo: "select",  
    opciones: ["", "Sí", "No"],  
  },  
  { key: "ocRelacionado", label: "OC relacionado", width: 135 },  
  {  
    key: "prioridad",  
    label: "Prioridad",  
    width: 110,  
    tipo: "select",  
    opciones: ["", "Alta", "Media", "Baja"],  
  },  
  {  
    key: "tipo",  
    label: "Tipo",  
    width: 85,  
    tipo: "select",  
    opciones: ["", "N", "T", "A", "R"],  
  },  
  { key: "paginas", label: "Páginas", width: 95, tipo: "number" },  
  { key: "diasEsfuerzo", label: "Días esfuerzo", width: 120, tipo: "number" },  
  { key: "horasEsfuerzo", label: "Horas esfuerzo", width: 125, tipo: "number" },  
  {  
    key: "tiempoInvertido",  
    label: "Tiempo invertido",  
    width: 125,  
    calculado: true,  
  },  
  { key: "fechaInicio", label: "Fecha inicio", width: 130, tipo: "date" },  
  {  
    key: "fechaFinalizacion",  
    label: "Fecha finalización",  
    width: 145,  
    tipo: "date",  
  },  
  { key: "fechaPublicado", label: "Fecha publicado", width: 140, tipo: "date" },  
  { key: "estado", label: "Estado", width: 145, calculado: true },  
];  
 
const COLUMNAS_TRAMITES = [  
  { key: "seleccion", label: "", width: 42, especial: "seleccion" },  
  { key: "acciones", label: "Acciones", width: 110, especial: "acciones" },  
  { key: "requerimiento", label: "Requerimiento", width: 135 },  
  { key: "detalle", label: "Detalle", width: 230 },  
  {
    key: "tipoGestion",
    label: "Tipo T / R",
    width: 120,
    tipo: "select",
    opciones: ["", "T", "R", "+"],
  },
  { key: "fechaIngreso", label: "Fecha ingreso", width: 130, tipo: "date" },  
  {
    key: "tiempoEstimado",
    label: "Tiempo estimado de entrega",
    width: 190,
    calculado: true,
  },
  {
    key: "fechaLimite",
    label: "Fecha límite",
    width: 135,
    tipo: "date",
    calculado: true,
  },
  {
    key: "cumplimiento",
    label: "Cumplimiento",
    width: 165,
    calculado: true,
  },
  { key: "fechaInicio", label: "Fecha inicio", width: 125, tipo: "date" },  
  { key: "manualActualizar", label: "Manual a actualizar", width: 220 },  
  { key: "temaGeneral", label: "Tema general", width: 170 },  
  { key: "baAsignado", label: "BA asignado", width: 150 },  
  {  
    key: "consultas",  
    label: "Consultas / comentarios",  
    width: 260,  
    tipo: "textarea",  
  },  
  {  
    key: "respuestaConsulta",  
    label: "Respuesta a consulta",  
    width: 250,  
    tipo: "textarea",  
  },  
  {  
    key: "justificacionGestor",  
    label: "Justificación en Gestor",  
    width: 180,  
    tipo: "select",  
    opciones: ["", "SÍ", "NO", "NO APLICA"],  
  },  
  { key: "fechaPublicado", label: "Fecha publicado", width: 130, tipo: "date" },  
  {  
    key: "versionTraducir",  
    label: "Versión para traducir agregada",  
    width: 210,  
    tipo: "select",  
    opciones: ["", "SÍ", "NO", "NO APLICA"],  
  },  
  {  
    key: "justificacionIngles",  
    label: "Justificación Gestor Inglés",  
    width: 200,  
    tipo: "select",  
    opciones: ["", "SÍ", "NO", "AÚN NO SE HA TRADUCIDO", "NO APLICA"],  
  },  
  {  
    key: "listo",  
    label: "Listo",  
    width: 230,  
    tipo: "select",  
    opciones: [  
      "",  
      "PENDIENTE",  
      "PENDIENTE VERSIÓN SISCARD+",  
      "PENDIENTE / NO SE VE EL CAMBIO",  
      "PENDIENTE / FALTA INFORMACIÓN",  
      "PENDIENTE DE PUBLICAR / LISTA LA ACTUALIZACIÓN",  
      "SOLO ESPAÑOL / NO APLICA INGLÉS",  
      "SOLO ESPAÑOL / FALTA INGLÉS",  
      "SOLO INGLÉS",  
      "AMBOS IDIOMAS",  
    ],  
  },  
];  
 
const COLUMNAS_VERSIONES = [  
  { key: "seleccion", label: "", width: 42, especial: "seleccion" },  
  { key: "acciones", label: "Acciones", width: 110, especial: "acciones" },  
  {  
    key: "sistema",  
    label: "Sistema",  
    width: 115,  
    tipo: "select",  
    opciones: ["SISCARD", "siscard+"],  
  },  
  { key: "codigo", label: "Código", width: 125 },  
  { key: "manual", label: "Manual", width: 280 },  
  {  
    key: "idioma",  
    label: "Idioma",  
    width: 110,  
    tipo: "select",  
    opciones: ["Español", "Inglés"],  
  },  
  { key: "numero", label: "Versión disponible", width: 145 },  
  { key: "ubicacionEService", label: "Ubicación en E-service", width: 190 },  
  { key: "fecha", label: "Fecha de versión", width: 135, tipo: "date" },  
  {  
    key: "estado",  
    label: "Estado",  
    width: 130,  
    tipo: "select",  
    opciones: ["Disponible", "Pendiente", "En revisión", "Obsoleta"],  
  },  
  {  
    key: "observaciones",  
    label: "Observaciones",  
    width: 280,  
    tipo: "textarea",  
  },  
];  
 
function id(prefijo) {  
  return `${prefijo}_${Date.now()}_${Math.random().toString(16).slice(2)}`;  
}  
 
function estadoInicial() {  
  return {  
    modo: "editor",  
    ultimaCopia: "",  
    manuales: [  
      {  
        id: id("manual"),  
        codigo: "MAN001",  
        titulo: "Manual de prueba",  
        idioma: "Español",  
        archivoElectronico: "Sí",  
        ocRelacionado: "",  
        prioridad: "Alta",  
        tipo: "N",  
        paginas: 20,  
        diasEsfuerzo: 3,  
        horasEsfuerzo: 8,  
        fechaInicio: fechaISOHoy(),  
        fechaFinalizacion: "",  
        fechaPublicado: "",  
        color: "#FF6C0C",  
      },  
    ],  
    tramites: [  
      {  
        id: id("tramite"),  
        requerimiento: "REQ001",  
        detalle: "Trámite de prueba",  
        tipoGestion: "T",
        fechaIngreso: fechaISOHoy(),  
        fechaInicio: "",  
        manualActualizar: "Manual de prueba",  
        temaGeneral: "Parámetros",  
        baAsignado: "",  
        consultas: "",  
        respuestaConsulta: "",  
        justificacionGestor: "",  
        fechaPublicado: "",  
        versionTraducir: "",  
        justificacionIngles: "",  
        listo: "PENDIENTE",  
      },  
    ],  
    bitacora: [],  
    versiones: [  
      {  
        id: id("version"),  
        sistema: "SISCARD",  
        codigo: "MAN001",  
        manual: "Manual de prueba",  
        idioma: "Español",  
        numero: "1.0",  
        ubicacionEService: "",  
        fecha: fechaISOHoy(),  
        estado: "Disponible",  
        observaciones: "",  
      },  
    ],  
    comentarios: [],  
    ciclo: [],  
    resumenHistorico: {},
    columnasOcultasManuales: [],  
    columnasOcultasTramites: [],  
    anchosManuales: {},  
    anchosTramites: {},  
    anchosVersiones: {},  
  };  
}  
 
function normalizarEstadoCargado(datos) {
  const base = estadoInicial();
  const origen = datos?.datos || datos?.data || datos || {};
  const configuracion = origen.configuracion || {};
  return {
    ...base,
    ...origen,
    manuales: Array.isArray(origen.manuales) ? origen.manuales : (Array.isArray(origen.calendario) ? origen.calendario : []),
    tramites: Array.isArray(origen.tramites) ? origen.tramites : [],
    bitacora: Array.isArray(origen.bitacora) ? origen.bitacora : [],
    versiones: Array.isArray(origen.versiones) ? origen.versiones : (Array.isArray(origen.controlVersiones) ? origen.controlVersiones : []),
    ciclo: Array.isArray(origen.ciclo) ? origen.ciclo : (Array.isArray(origen.dashboardProduccion) ? origen.dashboardProduccion : []),
    comentarios: Array.isArray(origen.comentarios) ? origen.comentarios : [],
    resumenHistorico: origen.resumenHistorico || {},
    ultimaCopia: configuracion.ultimaCopia || origen.ultimaCopia || origen.fechaPublicacion || "",
    columnasOcultasManuales: configuracion.columnasOcultasManuales || origen.columnasOcultasManuales || [],
    columnasOcultasTramites: configuracion.columnasOcultasTramites || origen.columnasOcultasTramites || [],
    anchosManuales: configuracion.anchosManuales || origen.anchosManuales || {},
    anchosTramites: configuracion.anchosTramites || origen.anchosTramites || {},
    anchosVersiones: configuracion.anchosVersiones || origen.anchosVersiones || {},
    modo: "editor",
  };
}

async function cargarEstado() {
  try {
    if (!window.KirisStorage?.cargarPublicado) {
      throw new Error("El módulo storage.js no está disponible.");
    }
    const publicado = await window.KirisStorage.cargarPublicado();
    const estadoPublicado = normalizarEstadoCargado(publicado);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estadoPublicado));
    return estadoPublicado;
  } catch (errorPublicado) {
    console.error("No fue posible cargar data.json. Se intentará recuperar la copia local.", errorPublicado);
    try {
      const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (guardado && typeof guardado === "object") {
        return normalizarEstadoCargado(guardado);
      }
    } catch (errorLocal) {
      console.error("No fue posible recuperar la copia local.", errorLocal);
    }
    return estadoInicial();
  }
}

let estado = estadoInicial();

function normalizarTramitesCargados() {
  estado.tramites = (estado.tramites || []).map((tramite) => ({
    id: tramite.id || id("tramite"),
    ...tramite,
    listo: normalizarEstadoListo(tramite.listo),
  }));
}
const VISTA_USUARIO_KEY = "kirisV2_vista_usuario";
let filtros = { manuales: {}, tramites: {}, versiones: {} };
let ordenamientosVista = { manuales: null, tramites: null, versiones: null };

function leerVistaUsuario() {
  try {
    const vista = JSON.parse(localStorage.getItem(VISTA_USUARIO_KEY));
    return vista && typeof vista === "object" ? vista : {};
  } catch (error) {
    console.warn("No fue posible leer la vista guardada.", error);
    return {};
  }
}

function guardarVistaUsuario() {
  try {
    localStorage.setItem(
      VISTA_USUARIO_KEY,
      JSON.stringify({
        filtros,
        ordenamientos: ordenamientosVista,
        ordenManuales: (estado.manuales || []).map((manual) => manual.id),
      }),
    );
  } catch (error) {
    console.warn("No fue posible guardar la vista del usuario.", error);
  }
}

function aplicarOrdenGuardado(lista, ids) {
  if (!Array.isArray(lista) || !Array.isArray(ids) || !ids.length) return lista;
  const posiciones = new Map(ids.map((id, indice) => [id, indice]));
  return lista
    .map((item, indiceOriginal) => ({ item, indiceOriginal }))
    .sort((a, b) => {
      const pa = posiciones.has(a.item.id) ? posiciones.get(a.item.id) : Number.MAX_SAFE_INTEGER;
      const pb = posiciones.has(b.item.id) ? posiciones.get(b.item.id) : Number.MAX_SAFE_INTEGER;
      return pa - pb || a.indiceOriginal - b.indiceOriginal;
    })
    .map(({ item }) => item);
}

function restaurarVistaUsuario() {
  const vista = leerVistaUsuario();
  const guardados = vista.filtros || {};
  filtros = {
    manuales: guardados.manuales || {},
    tramites: guardados.tramites || {},
    versiones: guardados.versiones || {},
  };
  ordenamientosVista = {
    manuales: vista.ordenamientos?.manuales || null,
    tramites: vista.ordenamientos?.tramites || null,
    versiones: vista.ordenamientos?.versiones || null,
  };
  estado.manuales = aplicarOrdenGuardado(estado.manuales, vista.ordenManuales);
}

let fechaCalendario = new Date();  
let fechaBitacora = new Date();  
let fechaDashboard = new Date();  
let fechasDestinoCopia = [];  
let editorActivo = true;  
 
function guardarEstado(mensaje = "Cambios guardados") {  
  estado.ultimaCopia = new Date().toISOString();  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));  
  guardarVistaUsuario();
  actualizarEstadoGuardado();  
  if (mensaje) mostrarToast(mensaje);  
}  
 
function fechaISOHoy() {  
  const d = new Date();  
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;  
}  
 
function escaparHTML(valor) {  
  return String(valor ?? "")  
    .replaceAll("&", "&amp;")  
    .replaceAll("<", "&lt;")  
    .replaceAll(">", "&gt;")  
    .replaceAll('"', "&quot;")  
    .replaceAll("'", "&#039;");  
}  
 
function normalizar(valor) {  
  return String(valor ?? "")  
    .toLowerCase()  
    .normalize("NFD")  
    .replace(/[\u0300-\u036f]/g, "");  
}  
 
function normalizarEstadoListo(valor) {  
  const texto = String(valor ?? "")  
    .trim()  
    .replace(/AMBOS\s*[ÍI]\s*IDIOMAS/gi, "AMBOS IDIOMAS");  
  return texto;  
}  
 
function claseListo(valor) {  
  const texto = normalizar(normalizarEstadoListo(valor));  
  if (texto.startsWith("pendiente")) return "listo-pendiente";  
  if (texto === "ambos idiomas") return "listo-ambos";  
  if (texto.startsWith("solo espanol")) return "listo-espanol";  
  return "";  
}  
 
function claseEstado(valor) {  
  return `estado-${normalizar(valor).replace(/\s+/g, "-")}`;  
}  
 
function calcularEstadoManual(manual) {  
  if (manual.fechaPublicado) return "Publicado";  
  if (manual.fechaFinalizacion) return "Completado";  
  if (manual.fechaInicio) return "En proceso";  
  return "No iniciado";  
}  
 
function horasBitacoraManual(manual) {  
  return estado.bitacora  
    .filter(  
      (registro) =>  
        registro.manual === manual.titulo || registro.manual === manual.codigo,  
    )  
    .reduce((total, registro) => total + Number(registro.horas || 0), 0);  
}  
 
function mostrarToast(texto) {  
  const toast = $("toast");  
  if (!toast) return;  
  toast.textContent = texto;  
  toast.hidden = false;  
  clearTimeout(mostrarToast.temporizador);  
  mostrarToast.temporizador = setTimeout(() => {  
    toast.hidden = true;  
  }, 2600);  
}  
 
function actualizarEstadoGuardado() {  
  const texto = $("ultimaCopiaTexto");  
  const estadoTexto = $("estadoSincronizacion");  
  if (texto)  
    texto.textContent = estado.ultimaCopia  
      ? new Date(estado.ultimaCopia).toLocaleString("es-CR")  
      : "Sin guardado registrado";  
  if (estadoTexto) {
    estadoTexto.textContent = "Fuente oficial: data.json · copia local de recuperación activa";
  }  
}  
 
function entrar() {  
  estado.modo = "editor";  
  editorActivo = true;  
  document.body.classList.remove("modo-visitante");  
  const app = $("app");  
  if (app) app.hidden = false;  
  const badge = $("modoUsuarioBadge");  
  if (badge) {  
    badge.textContent = "Editor";  
    badge.className = "modo-badge-editor";  
  }  
  renderTodo();  
}  
function cerrarSesion() {  
  entrar();  
}  
function configurarLogin() {  
  entrar();  
}  
function activarTab(tabId) {  
  document.querySelectorAll(".tab-btn").forEach((boton) => {  
    const activo = boton.dataset.tab === tabId;  
    boton.classList.toggle("active", activo);  
    boton.setAttribute("aria-selected", String(activo));  
  });  
  document  
    .querySelectorAll(".tab-content")  
    .forEach((panel) => panel.classList.toggle("active", panel.id === tabId));  
  if (tabId === "tabCalendario") renderCalendario();  
  if (tabId === "tabBitacora") renderBitacora();  
  if (tabId === "tabDashboard") renderDashboard();  
  if (tabId === "tabTramites") renderTramites();  
  if (tabId === "tabVersiones") renderVersiones();  
}  
 
function configurarTabs() {  
  document  
    .querySelectorAll(".tab-btn")  
    .forEach((boton) =>  
      boton.addEventListener("click", () => activarTab(boton.dataset.tab)),  
    );  
}  
 
function fechaLocalDesdeISO(valor) {
  if (!valor) return null;
  const fecha = new Date(`${valor}T00:00:00`);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}
function fechaISODesdeLocal(fecha) {
  if (!(fecha instanceof Date) || Number.isNaN(fecha.getTime())) return "";
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
}
function esDiaHabil(fecha) {
  return fecha.getDay() !== 0 && fecha.getDay() !== 6;
}
function sumarDiasHabiles(fechaInicial, cantidad) {
  const fecha = new Date(fechaInicial);
  let agregados = 0;
  while (agregados < cantidad) {
    fecha.setDate(fecha.getDate() + 1);
    if (esDiaHabil(fecha)) agregados += 1;
  }
  return fecha;
}
function contarDiasHabiles(desde, hasta) {
  const inicio = new Date(desde);
  const fin = new Date(hasta);
  if (inicio.getTime() === fin.getTime()) return 0;
  const sentido = inicio < fin ? 1 : -1;
  let total = 0;
  const cursor = new Date(inicio);
  while ((sentido === 1 && cursor < fin) || (sentido === -1 && cursor > fin)) {
    cursor.setDate(cursor.getDate() + sentido);
    if (esDiaHabil(cursor)) total += sentido;
  }
  return total;
}
function diasEstimadosTramite(tramite) {
  if (tramite.tipoGestion === "T") return 40;
  if (tramite.tipoGestion === "R") return 15;
  return 0;
}
function fechaPascuaKiris(anio) { const a=anio%19,b=Math.floor(anio/100),c=anio%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1; return new Date(anio,mes-1,dia); }
function esFeriadoKiris(fecha) { const md=`${String(fecha.getMonth()+1).padStart(2,"0")}-${String(fecha.getDate()).padStart(2,"0")}`; if(new Set(["01-01","04-11","05-01","07-25","08-02","08-15","09-15","12-01","12-25"]).has(md)) return true; const p=fechaPascuaKiris(fecha.getFullYear()),j=new Date(p),v=new Date(p); j.setDate(j.getDate()-3); v.setDate(v.getDate()-2); return fecha.toDateString()===j.toDateString()||fecha.toDateString()===v.toDateString(); }
function sumarDiasHabilesTipoMas(inicio,cantidad) { const fecha=new Date(inicio); let n=0; while(n<cantidad){ fecha.setDate(fecha.getDate()+1); if(esDiaHabil(fecha)&&!esFeriadoKiris(fecha)) n++; } return fecha; }
function tiempoEstimadoTramite(tramite) {
  if (tramite.tipoGestion === "T") return "2 meses (40 días hábiles)";
  if (tramite.tipoGestion === "R") return "3 semanas (15 días hábiles)";
  if (tramite.tipoGestion === "+") return "1 mes (30 días hábiles)";
  return "";
}
function fechaLimiteTramite(tramite) {
  const ingreso = fechaLocalDesdeISO(tramite.fechaIngreso);
  if (ingreso && tramite.tipoGestion === "+") return fechaISODesdeLocal(sumarDiasHabilesTipoMas(ingreso, 30));
  const dias = diasEstimadosTramite(tramite);
  if (!ingreso || !dias) return "";
  return fechaISODesdeLocal(sumarDiasHabiles(ingreso, dias));
}
function informacionCumplimientoTramite(tramite) {
  const limiteISO = fechaLimiteTramite(tramite);
  if (!limiteISO) return { texto: "Sin calcular", clase: "cumplimiento-sin-calcular" };
  const limite = fechaLocalDesdeISO(limiteISO);
  if (tramite.fechaPublicado) {
    const publicado = fechaLocalDesdeISO(tramite.fechaPublicado);
    if (publicado && publicado <= limite) return { texto: "Finalizado a tiempo", clase: "cumplimiento-finalizado" };
    return { texto: "Finalizado tarde", clase: "cumplimiento-tarde" };
  }
  const hoy = fechaLocalDesdeISO(fechaISOHoy());
  const restantes = contarDiasHabiles(hoy, limite);
  if (hoy > limite) return { texto: "Tarde", clase: "cumplimiento-tarde" };
  if (restantes <= 5) return {
    texto: restantes === 0 ? "Vence hoy" : `Próximo · ${restantes} día(s) hábil(es)`,
    clase: "cumplimiento-proximo",
  };
  return { texto: `En tiempo · ${restantes} día(s) hábil(es)`, clase: "cumplimiento-en-tiempo" };
}

function valorVisible(objeto, columna) {  
  if (columna.key === "tiempoEstimado") return tiempoEstimadoTramite(objeto);
  if (columna.key === "fechaLimite") return fechaLimiteTramite(objeto);
  if (columna.key === "cumplimiento") return informacionCumplimientoTramite(objeto).texto;
  if (columna.key === "tiempoInvertido")  
    return horasBitacoraManual(objeto).toFixed(2);  
  if (columna.key === "estado" && objeto.codigo !== undefined)  
    return calcularEstadoManual(objeto);  
  return objeto[columna.key] ?? "";  
}  
 
 
function crearColgroup(elemento, columnas, anchos, ocultas = []) {  
  elemento.innerHTML = columnas  
    .map((columna) => {  
      const oculto = ocultas.includes(columna.key) ? "display:none" : "";  
      const ancho = anchos[columna.key] || columna.width || 120;  
      return `<col data-key="${columna.key}" style="width:${ancho}px;${oculto}">`;  
    })  
    .join("");  
}  
 
 
function campoCelda(objeto, columna, tipoEntidad) {  
  const valor = valorVisible(objeto, columna);  
  if (!editorActivo || columna.calculado) {  
    if (columna.key === "cumplimiento") {
      const info = informacionCumplimientoTramite(objeto);
      return `<span class="cumplimiento-indicador ${info.clase}">${escaparHTML(info.texto)}</span>`;
    }
    if (columna.key === "fechaLimite") return `<span class="fecha-limite-tramite">${escaparHTML(valor)}</span>`;
    if (columna.key === "tiempoEstimado") return `<span class="tiempo-estimado-tramite">${escaparHTML(valor)}</span>`;
    if (columna.key === "estado")  
      return `<span class="estado ${claseEstado(valor)}">${escaparHTML(valor)}</span>`;  
    if (columna.key === "listo")  
      return `<span class="estado-listo ${claseListo(valor)}">${escaparHTML(normalizarEstadoListo(valor))}</span>`;  
    return escaparHTML(valor);  
  }  
  if (columna.tipo === "select") {  
    const valorSelect =  
      columna.key === "listo" ? normalizarEstadoListo(valor) : valor;  
    const opciones = columna.opciones  
      .map(  
        (opcion) =>  
          `<option ${String(opcion) === String(valorSelect) ? "selected" : ""}>${escaparHTML(opcion)}</option>`,  
      )  
      .join("");  
    const claseExtra =  
      columna.key === "listo" ? ` estado-listo ${claseListo(valorSelect)}` : "";  
    return `<select class="cell-select${claseExtra}" data-entidad="${tipoEntidad}" data-id="${objeto.id}" data-key="${columna.key}">${opciones}</select>`;  
  }  
  if (columna.tipo === "textarea")  
    return `<textarea class="cell-textarea" data-entidad="${tipoEntidad}" data-id="${objeto.id}" data-key="${columna.key}">${escaparHTML(valor)}</textarea>`;  
  return `<input class="cell-input" type="${columna.tipo || "text"}" data-entidad="${tipoEntidad}" data-id="${objeto.id}" data-key="${columna.key}" value="${escaparHTML(valor)}">`;  
}  
 
function enlazarEdicionTabla(contenedor) { 
 
    contenedor 
        .querySelectorAll( 
            ".cell-input,.cell-select,.cell-textarea" 
        ) 
        .forEach((campo) => { 
 
            const guardarCampo = () => { 
 
                const coleccion = 
                    estado[campo.dataset.entidad]; 
 
                const registro = 
                    coleccion.find( 
                        item => 
                            item.id === campo.dataset.id 
                    ); 
 
                if (!registro) return; 
 
                registro[campo.dataset.key] = 
                    campo.type === "number" 
                        ? Number(campo.value || 0) 
                        : campo.dataset.key === "listo" 
                            ? normalizarEstadoListo( 
                                campo.value 
                            ) 
                            : campo.value; 
 
                guardarEstado("");
                if (campo.dataset.entidad === "tramites" && ["tipoGestion", "fechaIngreso", "fechaPublicado"].includes(campo.dataset.key)) {
                    renderTramites();
                } 
 
            }; 
 
            campo.addEventListener( 
                "input", 
                guardarCampo 
            ); 
 
            campo.addEventListener( 
                "change", 
                guardarCampo 
            ); 
 
        }); 
 
} 
 
function copiarRegistro(tipoEntidad, registroId) {
  const coleccion = estado[tipoEntidad];

  if (!Array.isArray(coleccion)) {
    mostrarToast("No fue posible localizar la colección.");
    return;
  }

  const indiceOriginal = coleccion.findIndex(
    (registro) => registro.id === registroId,
  );

  if (indiceOriginal === -1) {
    mostrarToast("No fue posible localizar el registro.");
    return;
  }

  const prefijos = {
    manuales: "manual",
    tramites: "tramite",
    versiones: "version",
  };

  const registroOriginal = coleccion[indiceOriginal];
  const registroCopiado = {
    ...registroOriginal,
    id: id(prefijos[tipoEntidad]),
  };

  coleccion.splice(indiceOriginal + 1, 0, registroCopiado);
  guardarEstado("Registro copiado y guardado");

  if (tipoEntidad === "manuales") {
    renderManuales();
    abrirManual(registroCopiado.id);
    return;
  }

  if (tipoEntidad === "tramites") {
    renderTramites();
    abrirTramite(registroCopiado.id);
    return;
  }

  if (tipoEntidad === "versiones") {
    renderVersiones();
    abrirVersion(registroCopiado.id);
  }
}

const filaActivaIds={manuales:"",tramites:"",versiones:""};
function marcarFilaEnTrabajo(e){for(const [id,tipo] of [["tbodyManuales","manuales"],["tbodyTramites","tramites"],["tbodyVersiones","versiones"]]){const f=e.target.closest?.(`#${id} tr[data-id]`);if(f){filaActivaIds[tipo]=f.dataset.id;document.querySelectorAll(`#${id} tr.fila-en-trabajo`).forEach(x=>x.classList.remove("fila-en-trabajo"));f.classList.add("fila-en-trabajo");break;}}}
document.addEventListener("pointerdown",marcarFilaEnTrabajo);document.addEventListener("focusin",marcarFilaEnTrabajo);
function renderManuales() {  
  const ocultas = estado.columnasOcultasManuales || [];  
  crearColgroup(  
    $("colgroupManuales"),  
    COLUMNAS_MANUALES,  
    estado.anchosManuales || {},  
    ocultas,  
  );  
  crearEncabezado($("theadManuales"), COLUMNAS_MANUALES, "manuales", ocultas);  
  const lista = estado.manuales.filter((objeto) =>  
    cumpleFiltros(objeto, "manuales", COLUMNAS_MANUALES),  
  );  
  $("tbodyManuales").innerHTML = lista.length  
    ? lista  
        .map(  
          (manual) =>  
            `<tr data-id="${manual.id}" class="${manual.id===filaActivaIds.manuales?"fila-en-trabajo":""}">${COLUMNAS_MANUALES.map((columna) => {  
              const oculto = ocultas.includes(columna.key)  
                ? "display:none"  
                : "";  
              if (columna.especial === "seleccion")  
                return `<td style="${oculto}"><input class="seleccion-manual" type="checkbox" data-id="${manual.id}"></td>`;  
              if (columna.especial === "orden")  
                return `<td class="numero-manual" style="${oculto}"><span class="numero-manual-valor">${estado.manuales.findIndex((item) => item.id === manual.id) + 1}</span><button class="drag-handle drag-manual" type="button" draggable="true" data-id="${manual.id}" title="Arrastrar para reordenar" aria-label="Mover fila ${estado.manuales.findIndex((item) => item.id === manual.id) + 1}">⋮⋮</button></td>`;  
              if (columna.especial === "acciones")  
                return `<td style="${oculto};white-space:nowrap"><button class="btn-icon editor-only" type="button" data-editar-manual="${manual.id}" title="Editar registro" aria-label="Editar registro">✏️</button> <button class="btn-icon editor-only" type="button" data-copiar-manual="${manual.id}" title="Copiar registro" aria-label="Copiar registro">📋</button></td>`;  
              return `<td style="${oculto}">${campoCelda(manual, columna, "manuales")}</td>`;  
            }).join("")}</tr>`,  
        )  
        .join("")  
    : `<tr><td class="empty-state" colspan="${COLUMNAS_MANUALES.length}">No se encontraron manuales que coincidan con la búsqueda.</td></tr>`;  
  enlazarEdicionTabla($("tbodyManuales"));  
  $("seleccionarTodos_manuales")?.addEventListener("change", (e) =>  
    document.querySelectorAll(".seleccion-manual").forEach((c) => {  
      c.checked = e.target.checked;  
    }),  
  );  
  document
    .querySelectorAll("[data-editar-manual]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        abrirManual(boton.dataset.editarManual),
      ),
    );
  document
    .querySelectorAll("[data-copiar-manual]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        copiarRegistro("manuales", boton.dataset.copiarManual),
      ),
    );  
  habilitarReordenamientoManuales();  
  habilitarRedimensionamiento();  
}  
 
function renderTramites() {  
  const ocultas = estado.columnasOcultasTramites || [];  
  crearColgroup(  
    $("colgroupTramites"),  
    COLUMNAS_TRAMITES,  
    estado.anchosTramites || {},  
    ocultas,  
  );  
  crearEncabezado($("theadTramites"), COLUMNAS_TRAMITES, "tramites", ocultas);  
  const lista = estado.tramites.filter((objeto) =>  
    cumpleFiltros(objeto, "tramites", COLUMNAS_TRAMITES),  
  );  
  $("tbodyTramites").innerHTML = lista.length  
    ? lista  
        .map(  
          (tramite) =>  
            `<tr data-id="${tramite.id}" class="${[tramite.id===filaActivaIds.tramites?"fila-en-trabajo":"",normalizarEstadoListo(tramite.listo)==="PENDIENTE VERSIÓN SISCARD+"?"fila-pendiente-siscard":""].filter(Boolean).join(" ")}">${COLUMNAS_TRAMITES.map((columna) => {  
              const oculto = ocultas.includes(columna.key)  
                ? "display:none"  
                : "";  
              if (columna.especial === "seleccion")  
                return `<td style="${oculto}"><input class="seleccion-tramite" type="checkbox" data-id="${tramite.id}"></td>`;  
              if (columna.especial === "acciones")  
                return `<td style="${oculto};white-space:nowrap"><button class="btn-icon editor-only" type="button" data-editar-tramite="${tramite.id}" title="Editar registro" aria-label="Editar registro">✏️</button> <button class="btn-icon editor-only" type="button" data-copiar-tramite="${tramite.id}" title="Copiar registro" aria-label="Copiar registro">📋</button></td>`;  
              return `<td style="${oculto}">${campoCelda(tramite, columna, "tramites")}</td>`;  
            }).join("")}</tr>`,  
        )  
        .join("")  
    : `<tr><td class="empty-state" colspan="${COLUMNAS_TRAMITES.length}">No se encontraron trámites que coincidan con la búsqueda.</td></tr>`;  
  enlazarEdicionTabla($("tbodyTramites"));  
  $("seleccionarTodos_tramites")?.addEventListener("change", (e) =>  
    document.querySelectorAll(".seleccion-tramite").forEach((c) => {  
      c.checked = e.target.checked;  
    }),  
  );  
  document
    .querySelectorAll("[data-editar-tramite]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        abrirTramite(boton.dataset.editarTramite),
      ),
    );
  document
    .querySelectorAll("[data-copiar-tramite]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        copiarRegistro("tramites", boton.dataset.copiarTramite),
      ),
    );  
  habilitarRedimensionamiento();  
}  
 
function renderVersiones() {  
  crearColgroup(  
    $("colgroupVersiones"),  
    COLUMNAS_VERSIONES,  
    estado.anchosVersiones || {},  
  );  
  crearEncabezado($("theadVersiones"), COLUMNAS_VERSIONES, "versiones");  
  const lista = estado.versiones.filter((objeto) =>  
    cumpleFiltros(objeto, "versiones", COLUMNAS_VERSIONES),  
  );  
  $("tbodyVersiones").innerHTML = lista.length  
    ? lista  
        .map(  
          (version) =>  
            `<tr data-id="${version.id}" class="${version.id===filaActivaIds.versiones?"fila-en-trabajo":""}">${COLUMNAS_VERSIONES.map((columna) => {  
              if (columna.especial === "seleccion")  
                return `<td><input class="seleccion-version" type="checkbox" data-id="${version.id}"></td>`;  
              if (columna.especial === "acciones")  
                return `<td style="white-space:nowrap"><button class="btn-icon editor-only" type="button" data-editar-version="${version.id}" title="Editar registro" aria-label="Editar registro">✏️</button> <button class="btn-icon editor-only" type="button" data-copiar-version="${version.id}" title="Copiar registro" aria-label="Copiar registro">📋</button></td>`;  
              return `<td>${campoCelda(version, columna, "versiones")}</td>`;  
            }).join("")}</tr>`,  
        )  
        .join("")  
    : `<tr><td class="empty-state" colspan="${COLUMNAS_VERSIONES.length}">No se encontraron versiones que coincidan con la búsqueda.</td></tr>`;  
  enlazarEdicionTabla($("tbodyVersiones"));  
  $("seleccionarTodos_versiones")?.addEventListener("change", (e) =>  
    document.querySelectorAll(".seleccion-version").forEach((c) => {  
      c.checked = e.target.checked;  
    }),  
  );  
  document
    .querySelectorAll("[data-editar-version]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        abrirVersion(boton.dataset.editarVersion),
      ),
    );
  document
    .querySelectorAll("[data-copiar-version]")
    .forEach((boton) =>
      boton.addEventListener("click", () =>
        copiarRegistro("versiones", boton.dataset.copiarVersion),
      ),
    );  
  renderResumenVersiones();  
  habilitarRedimensionamiento();  
}  
 
function renderResumenVersiones() {  
  const ingles = estado.versiones.filter(  
    (v) => normalizar(v.idioma) === "ingles",  
  ).length;  
  const espanol = estado.versiones.filter(  
    (v) => normalizar(v.idioma) === "espanol",  
  ).length;  
  const siscardPlusIngles = estado.versiones.filter(  
    (v) =>  
      normalizar(v.sistema).includes("siscard+") &&  
      normalizar(v.idioma) === "ingles",  
  ).length;  
  const siscardPlusEspanol = estado.versiones.filter(  
    (v) =>  
      normalizar(v.sistema).includes("siscard+") &&  
      normalizar(v.idioma) === "espanol",  
  ).length;  
  $("resumenVersiones").innerHTML = [  
    ["Total en Inglés", ingles],  
    ["Total en Español", espanol],  
    ["Total siscard+ Inglés", siscardPlusIngles],  
    ["Total siscard+ Español", siscardPlusEspanol],  
  ]  
    .map(  
      ([label, value]) =>  
        `<div class="kpi-card"><div class="label">${label}</div><div class="value">${value}</div></div>`,  
    )  
    .join("");  
}  
 
let manualArrastradoId = "";  
function habilitarReordenamientoManuales() {  
  const cuerpo = $("tbodyManuales");  
  if (!cuerpo) return;  
  cuerpo.querySelectorAll(".drag-manual").forEach((handle) => {  
    handle.ondragstart = (evento) => {  
      manualArrastradoId = handle.dataset.id || "";  
      evento.dataTransfer.effectAllowed = "move";  
      evento.dataTransfer.setData("text/plain", manualArrastradoId);  
      handle.closest("tr")?.classList.add("dragging");  
    };  
    handle.ondragend = () => {  
      cuerpo  
        .querySelectorAll("tr")  
        .forEach((fila) => fila.classList.remove("dragging", "drop-target"));  
      manualArrastradoId = "";  
    };  
  });  
  cuerpo.querySelectorAll("tr[data-id]").forEach((filaDestino) => {  
    filaDestino.ondragover = (evento) => {  
      if (!manualArrastradoId || manualArrastradoId === filaDestino.dataset.id)  
        return;  
      evento.preventDefault();  
      evento.dataTransfer.dropEffect = "move";  
      cuerpo  
        .querySelectorAll("tr.drop-target")  
        .forEach((fila) => fila.classList.remove("drop-target"));  
      filaDestino.classList.add("drop-target");  
    };  
    filaDestino.ondragleave = () => filaDestino.classList.remove("drop-target");  
    filaDestino.ondrop = (evento) => {  
      evento.preventDefault();  
      const origenId =  
        evento.dataTransfer.getData("text/plain") || manualArrastradoId;  
      const destinoId = filaDestino.dataset.id;  
      const origen = estado.manuales.findIndex(  
        (manual) => manual.id === origenId,  
      );  
      const destino = estado.manuales.findIndex(  
        (manual) => manual.id === destinoId,  
      );  
      if (origen < 0 || destino < 0 || origen === destino) return;  
      const [movido] = estado.manuales.splice(origen, 1);  
      const posicionDestino = estado.manuales.findIndex(  
        (manual) => manual.id === destinoId,  
      );  
      estado.manuales.splice(posicionDestino, 0, movido);  
      guardarEstado("Orden de manuales guardado");  
      renderManuales();  
    };  
  });  
}  
 
function habilitarRedimensionamiento() {  
  document.querySelectorAll(".resize-handle").forEach((handle) => {  
    handle.onpointerdown = (evento) => {  
      const th = handle.closest("th");  
      const inicioX = evento.clientX;  
      const inicioAncho = th.offsetWidth;  
      const tipo = handle.dataset.tipo;  
      const key = handle.dataset.key;  
      const mover = (e) => {  
        const ancho = Math.max(60, inicioAncho + e.clientX - inicioX);  
        const col = document.querySelector(  
          `#colgroup${tipo[0].toUpperCase() + tipo.slice(1)} col[data-key="${key}"]`,  
        );  
        if (col) col.style.width = `${ancho}px`;  
      };  
      const terminar = (e) => {  
        document.removeEventListener("pointermove", mover);  
        document.removeEventListener("pointerup", terminar);  
        const ancho = Math.max(60, inicioAncho + e.clientX - inicioX);  
        const destino =  
          tipo === "manuales"  
            ? estado.anchosManuales  
            : tipo === "tramites"  
              ? estado.anchosTramites  
              : estado.anchosVersiones;  
        destino[key] = ancho;  
        guardarEstado("");  
      };  
      document.addEventListener("pointermove", mover);  
      document.addEventListener("pointerup", terminar);  
    };  
  });  
}  
 
function poblarSelectMesAnio(selectMes, selectAnio, fecha) {  
  selectMes.innerHTML = MESES.map(  
    (mes, i) =>  
      `<option value="${i}" ${i === fecha.getMonth() ? "selected" : ""}>${mes}</option>`,  
  ).join("");  
  const anio = fecha.getFullYear();  
  selectAnio.innerHTML = Array.from({ length: 11 }, (_, i) => anio - 5 + i)  
    .map((a) => `<option ${a === anio ? "selected" : ""}>${a}</option>`)  
    .join("");  
}  
 
function matrizMes(fecha) {  
  const primero = new Date(fecha.getFullYear(), fecha.getMonth(), 1);  
  const inicioSemana = (primero.getDay() + 6) % 7;  
  const inicio = new Date(  
    fecha.getFullYear(),  
    fecha.getMonth(),  
    1 - inicioSemana,  
  );  
  return Array.from(  
    { length: 42 },  
    (_, i) =>  
      new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + i),  
  );  
}  
 
function colorManualCalendario(manual) {  
  if (manual.colorCalendario) return manual.colorCalendario;  
  const paleta = [  
    "#FF6C0C",  
    "#E63946",  
    "#2A9D8F",  
    "#3A86FF",  
    "#8338EC",  
    "#F4A261",  
    "#00A896",  
    "#D62828",  
    "#6A994E",  
    "#4D908E",  
    "#F72585",  
    "#4361EE",  
  ];  
  const clave = String(manual.id || manual.codigo || manual.titulo || "manual");  
  let hash = 0;  
  for (let i = 0; i < clave.length; i++)  
    hash = (hash << 5) - hash + clave.charCodeAt(i);  
  manual.colorCalendario = paleta[Math.abs(hash) % paleta.length];  
  return manual.colorCalendario;  
}  
function fechaValidaManual(valor) {  
  if (!valor) return null;  
  const d = new Date(`${valor}T00:00:00`);  
  return Number.isNaN(d.getTime()) ? null : d;  
}  
function posicionEventoManual(manual, fechaISO) {  
  const inicio = fechaValidaManual(manual.fechaInicio);  
  const fin = fechaValidaManual(  
    manual.fechaFinalizacion || manual.fechaPublicado || manual.fechaInicio,  
  );  
  const actual = fechaValidaManual(fechaISO);  
  if (!inicio || !fin || !actual || actual < inicio || actual > fin) return "";  
  if (inicio.getTime() === fin.getTime()) return "unico";  
  if (actual.getTime() === inicio.getTime()) return "inicio";  
  if (actual.getTime() === fin.getTime()) return "final";  
  return "continuacion";  
}  
function resumenCalendarioManual(manual) {  
  const horas = horasBitacoraManual(manual);  
  return [  
    `Manual: ${manual.codigo || ""} - ${manual.titulo || ""}`,  
    `Tipo: ${manual.tipo || ""}`,  
    `Fecha de inicio: ${manual.fechaInicio || ""}`,  
    `Fecha de finalización: ${manual.fechaFinalizacion || manual.fechaPublicado || ""}`,  
    `Tiempo invertido: ${horas.toFixed(2)} h`,  
    `Total de horas registradas: ${horas.toFixed(2)} h`,  
  ].join("\n");  
}  
function renderCalendario() {  
  poblarSelectMesAnio(  
    $("selectorMesCalendario"),  
    $("selectorAnioCalendario"),  
    fechaCalendario,  
  );  
  $("tituloCalendario").textContent =  
    `${MESES[fechaCalendario.getMonth()]} ${fechaCalendario.getFullYear()}`;  
  const hoy = fechaISOHoy();  
  const dias = matrizMes(fechaCalendario);  
  const encabezados = DIAS.map(  
    (d) => `<div class="calendario-encabezado">${d}</div>`,  
  ).join("");  
  const celdas = dias  
    .map((dia) => {  
      const iso = `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;  
      const eventos = estado.manuales  
        .map((m) => ({ manual: m, posicion: posicionEventoManual(m, iso) }))  
        .filter((x) => x.posicion);  
      return `<div class="calendario-dia ${dia.getMonth() !== fechaCalendario.getMonth() ? "fuera-mes" : ""} ${iso === hoy ? "hoy" : ""}" data-fecha="${iso}">     
            <div class="calendario-numero">${dia.getDate()}</div>     
            ${eventos.map(({ manual, posicion }) => `<div class="calendario-evento evento-${posicion}" style="--evento-color:${colorManualCalendario(manual)};background:${colorManualCalendario(manual)}" title="${escaparHTML(resumenCalendarioManual(manual))}">${escaparHTML(manual.codigo || manual.titulo)}</div>`).join("")}     
        </div>`;  
    })  
    .join("");  
  $("calendarioManuales").innerHTML = encabezados + celdas;  
}  
 
function renderBitacora() {  
  poblarSelectMesAnio(  
    $("selectorMesBitacora"),  
    $("selectorAnioBitacora"),  
    fechaBitacora,  
  );  
  $("tituloBitacora").textContent =  
    `Bitácora · ${MESES[fechaBitacora.getMonth()]} ${fechaBitacora.getFullYear()}`;  
  const dias = matrizMes(fechaBitacora);  
  $("calendarioBitacora").innerHTML =  
    DIAS.map((d) => `<div class="calendario-encabezado">${d}</div>`).join("") +  
    dias  
      .map((dia) => {  
        const iso = `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;  
        const registros = estado.bitacora.filter((r) => r.fecha === iso);  
        const horas = registros.reduce((t, r) => t + Number(r.horas || 0), 0);  
        return `<div class="calendario-dia ${dia.getMonth() !== fechaBitacora.getMonth() ? "fuera-mes" : ""}" data-bitacora-fecha="${iso}">       
            <div class="calendario-numero">${dia.getDate()}</div>       
            ${registros.map((r) => `<div class="calendario-evento tipo-${normalizar(r.tipo)}" data-registro-id="${r.id}" title="${escaparHTML(`Manual: ${r.manual || ""}\nTipo: ${r.tipo || ""}\nHora inicio: ${r.horaInicio || ""}\nHora fin: ${r.horaFin || ""}\nHoras: ${Number(r.horas || 0).toFixed(2)}\nPáginas: ${r.paginas ?? ""}\nDetalle: ${r.detalle || ""}`)}">${escaparHTML(r.manual)} · ${Number(r.horas || 0).toFixed(2)} h</div>`).join("")}       
            <div class="bitacora-resumen-dia">${registros.length ? `${registros.length} registro(s) · ${horas.toFixed(2)} h` : ""}</div>       
        </div>`;  
      })  
      .join("");  
  document  
    .querySelectorAll("[data-bitacora-fecha]")  
    .forEach((celda) =>  
      celda.addEventListener(  
        "dblclick",  
        () => editorActivo && abrirBitacora("", celda.dataset.bitacoraFecha),  
      ),  
    );  
  document.querySelectorAll("[data-registro-id]").forEach((evento) => {
    evento.addEventListener("click", (e) => {
      e.stopPropagation();
      if (editorActivo) abrirBitacora(evento.dataset.registroId);
    });
    evento.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (editorActivo) {
        abrirMenuRegistroBitacora(e, evento.dataset.registroId);
      }
    });
  });
}  
 
function renderDashboard() {  
  const totalHoras = estado.bitacora.reduce(  
    (t, r) => t + Number(r.horas || 0),  
    0,  
  );  
  const historico = estado.resumenHistorico?.manuales || {};
  const publicados = estado.manuales.filter(  
    (m) => calcularEstadoManual(m) === "Publicado",  
  ).length;  
  const enProceso = estado.manuales.filter(  
    (m) => calcularEstadoManual(m) === "En proceso",  
  ).length;  
  const prioridadAlta = estado.manuales.filter(
    (m) => m.prioridad === "Alta",
  ).length;
  const noIniciados = estado.manuales.filter(
    (m) => calcularEstadoManual(m) === "No iniciado",
  ).length;  
  $("kpiCards").innerHTML = [  
    ["Total de manuales", estado.manuales.length + (historico.total || 0)],  
    ["Publicados", publicados + (historico.publicados || 0)],  
    ["En proceso", enProceso + (historico.enProceso || 0)],  
    ["No iniciados", noIniciados + (historico.noIniciados || 0)],
    ["Prioridad alta", prioridadAlta + (historico.prioridadAlta || 0)],  
    ["Horas registradas", totalHoras.toFixed(2)],  
  ]  
    .map(  
      ([l, v]) =>  
        `<div class="kpi-card"><div class="label">${l}</div><div class="value">${v}</div></div>`,  
    )  
    .join("");  
 
  const porTipo = ["N", "T", "A", "R"].map((tipo) => ({  
    tipo,  
    horas: estado.bitacora  
      .filter((r) => r.tipo === tipo)  
      .reduce((t, r) => t + Number(r.horas || 0), 0),  
  }));  
  const max = Math.max(1, ...porTipo.map((x) => x.horas));  
  $("graficoTiposMes").innerHTML = porTipo  
    .map(  
      (x) =>  
        `<div class="dashboard-cycle-row"><div class="dashboard-cycle-label">${x.tipo}</div><div class="dashboard-cycle-bar-wrap"><div class="dashboard-cycle-bar" style="width:${(x.horas / max) * 100}%"></div></div><div class="dashboard-cycle-meta">${x.horas.toFixed(2)} h</div></div>`,  
    )  
    .join("");  
 
  $("selectorMesDashboard").innerHTML = MESES.map(  
    (m, i) =>  
      `<option value="${i}" ${i === fechaDashboard.getMonth() ? "selected" : ""}>${m}</option>`,  
  ).join("");  
  $("selectorAnioDashboard").value = fechaDashboard.getFullYear();  
  const registrosMes = estado.bitacora.filter((r) => {  
    const d = new Date(`${r.fecha}T00:00:00`);  
    return (  
      d.getMonth() === fechaDashboard.getMonth() &&  
      d.getFullYear() === fechaDashboard.getFullYear()  
    );  
  });  
  const mapa = {};  
  registrosMes.forEach((r) => {  
    mapa[r.manual] = (mapa[r.manual] || 0) + Number(r.horas || 0);  
  });  
  $("topManualesHoras").innerHTML =  
    Object.entries(mapa)  
      .sort((a, b) => b[1] - a[1])  
      .map(  
        ([manual, horas]) =>  
          `<div class="fecha-destino-item"><strong>${escaparHTML(manual)}</strong><span>${horas.toFixed(2)} h</span></div>`,  
      )  
      .join("") || `<div class="empty-state">Sin registros para el mes.</div>`;  
  $("estrategiaSemanal").innerHTML =  
    `<p><strong>Lunes, martes y jueves:</strong> traducciones, actualizaciones y manuales nuevos.</p><p><strong>Miércoles:</strong> requerimientos.</p>`;  
  $("analisisTipos").innerHTML = ["N", "T", "A", "R"]  
    .map(  
      (tipo) =>  
        `<div class="fecha-destino-item"><strong>${tipo}</strong><span>${estado.manuales.filter((m) => m.tipo === tipo).length + (historico.porTipo?.[tipo] || 0)} manual(es)</span></div>`,  
    )  
    .join("");  
  renderCiclo();  
}  
 
function valorCampoCiclo(registro, nombres) {
  const original = registro?.original || registro || {};
  const claves = Object.keys(original);
  const limpiar = (valor) => normalizar(valor).replace(/[^a-z0-9]/g, "");
  for (const nombre of nombres) {
    const clave = claves.find((item) => limpiar(item) === limpiar(nombre));
    if (clave !== undefined) return original[clave];
  }
  return "";
}
function fechaCampoCiclo(valor) {
  if (valor === "" || valor == null) return null;
  if (valor instanceof Date) return Number.isNaN(valor.getTime()) ? null : valor;
  if (typeof valor === "number") {
    const fecha = new Date(Math.round((valor - 25569) * 86400 * 1000));
    return Number.isNaN(fecha.getTime()) ? null : fecha;
  }
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}
function diasHabilesEntreCiclo(inicio, fin) {
  if (!inicio || !fin || fin < inicio) return null;
  const actual = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate());
  const limite = new Date(fin.getFullYear(), fin.getMonth(), fin.getDate());
  let dias = 0;
  while (actual < limite) {
    actual.setDate(actual.getDate() + 1);
    if (actual.getDay() !== 0 && actual.getDay() !== 6) dias += 1;
  }
  return dias;
}
function filasDiasPorTarea() {
  return (estado.ciclo || []).map((registro) => {
    const inicio = fechaCampoCiclo(valorCampoCiclo(registro, ["Start Date"]));
    const fin = fechaCampoCiclo(valorCampoCiclo(registro, ["Comp Date"]));
    return {
      dias: diasHabilesEntreCiclo(inicio, fin),
      cambio: valorCampoCiclo(registro, ["Change #"]),
      categoria: valorCampoCiclo(registro, ["Change Category"]),
      secuencia: valorCampoCiclo(registro, ["Seq"]),
      estadoTarea: valorCampoCiclo(registro, ["Task Status"]),
      inicio: valorCampoCiclo(registro, ["Start Date"]),
      fin: valorCampoCiclo(registro, ["Comp Date"]),
    };
  }).filter((fila) => fila.dias !== null).sort((a, b) => b.dias - a.dias);
}
function abrirDiasPorTarea() {
  if (!(estado.ciclo || []).length) return mostrarToast("Primero importe export.xlsx");
  const filas = filasDiasPorTarea();
  const datos = JSON.stringify(filas).replace(/</g, "\\u003c");
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Días hábiles por tarea</title><style>body{font-family:Segoe UI;margin:0;background:#f3f3f3;color:#333}header{background:#FF6C0C;color:#fff;padding:16px 22px}.wrap{margin:14px;overflow:auto;background:#fff}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:8px;text-align:left;font-size:12px}th{background:#666;color:#fff;position:sticky;top:0}</style></head><body><header><h2>Días hábiles por tarea</h2></header><div class="wrap"><table><thead><tr><th>Días</th><th>Change #</th><th>Change Category</th><th>Seq</th><th>Task Status</th><th>Start Date</th><th>Comp Date</th></tr></thead><tbody id="body"></tbody></table></div><script>const filas=${datos};const esc=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");body.innerHTML=filas.map(x=>` + "`" + `<tr><td>${x.dias}</td><td>${esc(x.cambio)}</td><td>${esc(x.categoria)}</td><td>${esc(x.secuencia)}</td><td>${esc(x.estadoTarea)}</td><td>${esc(x.inicio)}</td><td>${esc(x.fin)}</td></tr>` + "`" + `).join("");<\/script></body></html>`;
  const ventana = open("", "_blank");
  if (!ventana) return mostrarToast("Permita ventanas emergentes para ver el detalle");
  ventana.document.write(html);
  ventana.document.close();
}
function renderCiclo() {
  const grupos = {};
  let pendientes = 0;
  let totalValidos = 0;
  (estado.ciclo || []).forEach((registro) => {
    if (normalizar(valorCampoCiclo(registro, ["Task Status"])).includes("pending")) pendientes += 1;
    const inicio = fechaCampoCiclo(valorCampoCiclo(registro, ["Start Date"]));
    const fin = fechaCampoCiclo(valorCampoCiclo(registro, ["Comp Date"]));
    const dias = diasHabilesEntreCiclo(inicio, fin);
    if (dias === null) return;
    const categoria = String(valorCampoCiclo(registro, ["Change Category"]) || "Sin categoría");
    (grupos[categoria] ||= []).push(dias);
    totalValidos += 1;
  });
  const resumen = Object.entries(grupos).map(([tipo, valores]) => ({
    tipo,
    promedio: valores.reduce((a, b) => a + b, 0) / valores.length,
    cantidad: valores.length,
  }));
  if ($("pendingTasksCount")) $("pendingTasksCount").textContent = pendientes;
  $("resumenDashboardCiclo").innerHTML = `<div class="small-note">${totalValidos} registros con Start Date y Comp Date válidos</div>`;
  const max = Math.max(1, ...resumen.map((item) => item.promedio));
  $("graficoDashboardCiclo").innerHTML = resumen.map((item) =>
    `<div class="dashboard-cycle-row"><div class="dashboard-cycle-label">${escaparHTML(item.tipo)}</div><div class="dashboard-cycle-bar-wrap"><div class="dashboard-cycle-bar" style="width:${(item.promedio / max) * 100}%"></div></div><div class="dashboard-cycle-meta">${item.promedio.toFixed(1)} días</div></div>`,
  ).join("") || `<div class="empty-state">Importe datos de ciclo para visualizar resultados.</div>`;
}

function abrirPantalla(idPantalla) {  
  $(idPantalla).hidden = false;  
}  
function cerrarPantalla(idPantalla) {  
  $(idPantalla).hidden = true;  
}  
 
function abrirManual(manualId = "") {  
  const manual = estado.manuales.find((m) => m.id === manualId);  
  $("manualForm").reset();  
  $("manualId").value = manual?.id || "";  
  $("manualFormTitle").textContent = manual  
    ? "Editar manual"  
    : "Agregar manual";  
  [  
    "codigo",  
    "titulo",  
    "idioma",  
    "archivoElectronico",  
    "ocRelacionado",  
    "prioridad",  
    "tipo",  
    "paginas",  
    "diasEsfuerzo",  
    "fechaInicio",  
    "fechaFinalizacion",  
    "fechaPublicado",  
    "horasEsfuerzo",  
  ].forEach((key) => {  
    const campo = $(`manual${key[0].toUpperCase()}${key.slice(1)}`);  
    if (campo) campo.value = manual?.[key] ?? "";  
  });  
  $("manualEstado").value = manual  
    ? calcularEstadoManual(manual)  
    : "No iniciado";  
  abrirPantalla("manualScreen");  
}  
 
function guardarManualFormulario(evento) {  
  evento.preventDefault();  
  const existenteId = $("manualId").value;  
  const datos = {  
    id: existenteId || id("manual"),  
    codigo: $("manualCodigo").value.trim(),  
    titulo: $("manualTitulo").value.trim(),  
    idioma: $("manualIdioma").value,  
    archivoElectronico: $("manualArchivoElectronico").value,  
    ocRelacionado: $("manualOcRelacionado").value.trim(),  
    prioridad: $("manualPrioridad").value,  
    tipo: $("manualTipo").value,  
    paginas: Number($("manualPaginas").value || 0),  
    diasEsfuerzo: Number($("manualDiasEsfuerzo").value || 0),  
    fechaInicio: $("manualFechaInicio").value,  
    fechaFinalizacion: $("manualFechaFinalizacion").value,  
    fechaPublicado: $("manualFechaPublicado").value,  
    horasEsfuerzo: Number($("manualHorasEsfuerzo").value || 0),  
    color:  
      estado.manuales.find((m) => m.id === existenteId)?.color || "#FF6C0C",  
  };  
  const indice = estado.manuales.findIndex((m) => m.id === existenteId);  
  if (indice >= 0) estado.manuales[indice] = datos;  
  else estado.manuales.unshift(datos);  
  guardarEstado("Manual guardado");  
  cerrarPantalla("manualScreen");  
  renderTodo();  
}  
 
function abrirTramite(tramiteId = "") {  
  const t = estado.tramites.find((x) => x.id === tramiteId);  
  $("tramiteForm").reset();  
  $("tramiteId").value = t?.id || "";  
  $("tramiteFormTitle").textContent = t ? "Editar trámite" : "Nuevo trámite";  
  const mapa = {  
    Requerimiento: "requerimiento",  
    Detalle: "detalle",  
    TipoGestion: "tipoGestion",
    FechaIngreso: "fechaIngreso",  
    FechaInicio: "fechaInicio",  
    ManualActualizar: "manualActualizar",  
    TemaGeneral: "temaGeneral",  
    BAAsignado: "baAsignado",  
    Consultas: "consultas",  
    RespuestaConsulta: "respuestaConsulta",  
    JustificacionGestor: "justificacionGestor",  
    FechaPublicado: "fechaPublicado",  
    VersionTraducir: "versionTraducir",  
    JustificacionIngles: "justificacionIngles",  
    Listo: "listo",  
  };  
  Object.entries(mapa).forEach(([sufijo, key]) => {  
    $(`tramite${sufijo}`).value = t?.[key] ?? "";  
  });  
  abrirPantalla("tramiteScreen");  
}  
 
function guardarTramiteFormulario(evento) {  
  evento.preventDefault();  
  const existenteId = $("tramiteId").value;  
  const datos = {  
    id: existenteId || id("tramite"),  
    requerimiento: $("tramiteRequerimiento").value.trim(),  
    detalle: $("tramiteDetalle").value.trim(),  
    tipoGestion: $("tramiteTipoGestion").value,
    fechaIngreso: $("tramiteFechaIngreso").value,  
    fechaInicio: $("tramiteFechaInicio").value,  
    manualActualizar: $("tramiteManualActualizar").value.trim(),  
    temaGeneral: $("tramiteTemaGeneral").value.trim(),  
    baAsignado: $("tramiteBAAsignado").value.trim(),  
    consultas: $("tramiteConsultas").value.trim(),  
    respuestaConsulta: $("tramiteRespuestaConsulta").value.trim(),  
    justificacionGestor: $("tramiteJustificacionGestor").value,  
    fechaPublicado: $("tramiteFechaPublicado").value,  
    versionTraducir: $("tramiteVersionTraducir").value,  
    justificacionIngles: $("tramiteJustificacionIngles").value,  
    listo: $("tramiteListo").value,  
  };  
  const indice = estado.tramites.findIndex((x) => x.id === existenteId);  
  if (indice >= 0) estado.tramites[indice] = datos;  
  else estado.tramites.unshift(datos);  
  guardarEstado("Trámite guardado");  
  cerrarPantalla("tramiteScreen");  
  renderTramites();  
}  
 
function calcularHoras(inicio, fin) {  
  if (!inicio || !fin) return 0;  
  const [hi, mi] = inicio.split(":").map(Number);  
  const [hf, mf] = fin.split(":").map(Number);  
  let minutos = hf * 60 + mf - (hi * 60 + mi);  
  if (minutos < 0) minutos += 1440;  
  return minutos / 60;  
}  
 
function abrirBitacora(registroId = "", fecha = fechaISOHoy()) {  
  const r = estado.bitacora.find((x) => x.id === registroId);  
  $("bitacoraForm").reset();  
  $("bitacoraId").value = r?.id || "";  
  $("bitacoraFormTitle").textContent = r  
    ? "Editar registro de Bitácora"  
    : "Registro de Bitácora";  
  $("bitacoraFecha").value = r?.fecha || fecha;  
  $("bitacoraManual").value = r?.manual || "";  
  $("bitacoraTipo").value = r?.tipo || "";  
  $("bitacoraHoraInicio").value = r?.horaInicio || "";  
  $("bitacoraHoraFin").value = r?.horaFin || "";  
  $("bitacoraHoras").value = r?.horas || "";  
  $("bitacoraPaginas").value = r?.paginas || "";  
  $("bitacoraDetalle").value = r?.detalle || "";  
  abrirPantalla("bitacoraScreen");  
}  
 
 
function abrirVersion(versionId = "") {  
  const v = estado.versiones.find((x) => x.id === versionId);  
  $("versionForm").reset();  
  $("versionId").value = v?.id || "";  
  $("versionFormTitle").textContent = v ? "Editar versión" : "Agregar versión";  
  $("versionSistema").value = v?.sistema || "SISCARD";  
  $("versionCodigo").value = v?.codigo || "";  
  $("versionManual").value = v?.manual || "";  
  $("versionIdioma").value = v?.idioma || "Español";  
  $("versionNumero").value = v?.numero || "";  
  $("versionUbicacionEService").value = v?.ubicacionEService || "";  
  $("versionFecha").value = v?.fecha || "";  
  $("versionEstado").value = v?.estado || "Disponible";  
  $("versionObservaciones").value = v?.observaciones || "";  
  abrirPantalla("versionScreen");  
}  
 
function guardarVersionFormulario(evento) {  
  evento.preventDefault();  
  const existenteId = $("versionId").value;  
  const datos = {  
    id: existenteId || id("version"),  
    sistema: $("versionSistema").value,  
    codigo: $("versionCodigo").value.trim(),  
    manual: $("versionManual").value.trim(),  
    idioma: $("versionIdioma").value,  
    numero: $("versionNumero").value.trim(),  
    ubicacionEService: $("versionUbicacionEService").value.trim(),  
    fecha: $("versionFecha").value,  
    estado: $("versionEstado").value,  
    observaciones: $("versionObservaciones").value.trim(),  
  };  
  const indice = estado.versiones.findIndex((x) => x.id === existenteId);  
  if (indice >= 0) estado.versiones[indice] = datos;  
  else estado.versiones.unshift(datos);  
  guardarEstado("Versión guardada");  
  cerrarPantalla("versionScreen");  
  renderVersiones();  
}  
 
 
 
function abrirColumnas(tipo) {  
  const esManual = tipo === "manuales";  
  const panel = $(esManual ? "columnsPanelManuales" : "columnsPanelTramites");  
  const lista = $(esManual ? "columnsListManuales" : "columnsListTramites");  
  const columnas = esManual ? COLUMNAS_MANUALES : COLUMNAS_TRAMITES;  
  const ocultas = esManual  
    ? estado.columnasOcultasManuales  
    : estado.columnasOcultasTramites;  
  lista.innerHTML = columnas  
    .filter((c) => !c.especial)  
    .map(  
      (c) =>  
        `<label><input type="checkbox" data-columna="${c.key}" ${!ocultas.includes(c.key) ? "checked" : ""}>${escaparHTML(c.label)}</label>`,  
    )  
    .join("");  
  lista.querySelectorAll("input").forEach((input) =>  
    input.addEventListener("change", () => {  
      const destino = esManual  
        ? estado.columnasOcultasManuales  
        : estado.columnasOcultasTramites;  
      if (input.checked)  
        estado[  
          esManual ? "columnasOcultasManuales" : "columnasOcultasTramites"  
        ] = destino.filter((x) => x !== input.dataset.columna);  
      else if (!destino.includes(input.dataset.columna))  
        destino.push(input.dataset.columna);  
      guardarEstado("");  
      esManual ? renderManuales() : renderTramites();  
    }),  
  );  
  panel.hidden = false;  
}  
 
function descargar(nombre, contenido, tipo = "text/plain;charset=utf-8") {  
  const blob = new Blob([contenido], { type: tipo });  
  const enlace = document.createElement("a");  
  enlace.href = URL.createObjectURL(blob);  
  enlace.download = nombre;  
  enlace.click();  
  URL.revokeObjectURL(enlace.href);  
}  
 
function exportarCSV(tipo) {  
  const columnas =  
    tipo === "manuales"  
      ? COLUMNAS_MANUALES  
      : tipo === "tramites"  
        ? COLUMNAS_TRAMITES  
        : COLUMNAS_VERSIONES;  
  const utiles = columnas.filter((c) => !c.especial && !c.calculado);  
  const filas = [  
    utiles.map((c) => c.label),  
    ...estado[tipo].map((item) => utiles.map((c) => item[c.key] ?? "")),  
  ];  
  descargar(  
    `${tipo}.csv`,  
    filas  
      .map((fila) =>  
        fila.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),  
      )  
      .join("\n"),  
    "text/csv;charset=utf-8",  
  );  
}  
 
function exportarManualesExcel() {
  try {
    if (typeof XLSX === "undefined") {
      throw new Error("No se cargó la librería de Excel");
    }

    const columnas = COLUMNAS_MANUALES.filter(
      (columna) => !columna.especial,
    );
    const datos = estado.manuales.map((manual) => {
      const fila = {};
      columnas.forEach((columna) => {
        fila[columna.label] = valorVisible(manual, columna);
      });
      return fila;
    });
    const hoja = XLSX.utils.json_to_sheet(datos);
    hoja["!cols"] = columnas.map((columna) => {
      const valores = datos.map((fila) => String(fila[columna.label] ?? ""));
      const anchoMaximo = Math.max(
        columna.label.length,
        ...valores.map((valor) => valor.length),
      );
      return { wch: Math.min(Math.max(anchoMaximo + 2, 12), 45) };
    });
    if (hoja["!ref"]) {
      hoja["!autofilter"] = { ref: hoja["!ref"] };
    }
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Avance Manuales");
    XLSX.writeFile(libro, `Avance_Manuales_${fechaISOHoy()}.xlsx`);
    mostrarToast("Avance de Manuales exportado a Excel");
  } catch (error) {
    console.error("No fue posible exportar Avance de Manuales.", error);
    mostrarToast(`No fue posible exportar Excel: ${error.message}`);
  }
}

function exportarTramitesExcel() { 
 
    const columnas = COLUMNAS_TRAMITES 
        .filter((c) => !c.especial); 
 
    const datos = estado.tramites.map(tramite => { 
 
        const fila = {}; 
 
        columnas.forEach(columna => { 
 
            fila[columna.label] = 
                valorVisible(tramite, columna); 
 
        }); 
 
        return fila; 
 
    }); 
 
    const hoja = XLSX.utils.json_to_sheet(datos); 
 
    const libro = XLSX.utils.book_new(); 
 
    XLSX.utils.book_append_sheet( 
        libro, 
        hoja, 
        "Tramites" 
    ); 
 
    XLSX.writeFile( 
        libro, 
        "Tramites_Requerimientos.xlsx" 
    ); 
 
} 
 
function exportarVersionesExcel() { 
  try { 
    if (typeof XLSX === "undefined") { 
      throw new Error("No se cargó la librería de Excel"); 
    } 
 
    const columnas = COLUMNAS_VERSIONES.filter( 
      (columna) => !columna.especial && !columna.calculado, 
    ); 
    const datos = estado.versiones.map((version) => { 
      const fila = {}; 
      columnas.forEach((columna) => { 
        fila[columna.label] = version[columna.key] ?? ""; 
      }); 
      return fila; 
    }); 
    const hoja = XLSX.utils.json_to_sheet(datos); 
    const libro = XLSX.utils.book_new(); 
    XLSX.utils.book_append_sheet(libro, hoja, "ControlVersiones"); 
    XLSX.writeFile( 
      libro, 
      `Control_Versiones_${fechaISOHoy()}.xlsx`, 
    ); 
    mostrarToast("Control de Versiones exportado a Excel"); 
  } catch (error) { 
    console.error("No fue posible exportar Control de Versiones.", error); 
    mostrarToast(`No fue posible exportar Excel: ${error.message}`); 
  } 
} 
 
 
 

function ajustarHojaReporte(hoja, datos) {
  const filas = Array.isArray(datos) ? datos : [];
  const encabezados = filas.length ? Object.keys(filas[0]) : [];
  hoja["!cols"] = encabezados.map((encabezado) => {
    const maximo = Math.max(
      String(encabezado).length,
      ...filas.map((fila) => String(fila[encabezado] ?? "").length),
    );
    return { wch: Math.min(Math.max(maximo + 2, 12), 45) };
  });
  if (hoja["!ref"]) hoja["!autofilter"] = { ref: hoja["!ref"] };
}

function agregarHojaReporte(libro, nombre, datos) {
  const filas = datos.length ? datos : [{ Información: "Sin registros" }];
  const hoja = XLSX.utils.json_to_sheet(filas);
  ajustarHojaReporte(hoja, filas);
  XLSX.utils.book_append_sheet(libro, hoja, nombre);
}

function generarReporteCompletoExcel() {
  try {
    if (typeof XLSX === "undefined") {
      throw new Error("No se cargó la librería de Excel");
    }

    const libro = XLSX.utils.book_new();
    const manuales = (estado.manuales || []).map((manual, indice) => ({
      "#": indice + 1,
      Código: manual.codigo ?? "",
      Título: manual.titulo ?? "",
      Idioma: manual.idioma ?? "",
      "Archivo electrónico": manual.archivoElectronico ?? "",
      "OC relacionado": manual.ocRelacionado ?? "",
      Prioridad: manual.prioridad ?? "",
      Tipo: manual.tipo ?? "",
      Páginas: Number(manual.paginas || 0),
      "Días esfuerzo": Number(manual.diasEsfuerzo || 0),
      "Horas esfuerzo": Number(manual.horasEsfuerzo || 0),
      "Tiempo invertido": Number(horasBitacoraManual(manual).toFixed(2)),
      "Fecha inicio": manual.fechaInicio ?? "",
      "Fecha finalización": manual.fechaFinalizacion ?? "",
      "Fecha publicado": manual.fechaPublicado ?? "",
      Estado: calcularEstadoManual(manual),
    }));

    const calendario = (estado.manuales || []).map((manual) => ({
      Código: manual.codigo ?? "",
      Manual: manual.titulo ?? "",
      Tipo: manual.tipo ?? "",
      "Fecha inicio": manual.fechaInicio ?? "",
      "Fecha finalización": manual.fechaFinalizacion ?? "",
      "Fecha publicación": manual.fechaPublicado ?? "",
      Estado: calcularEstadoManual(manual),
      "Horas registradas": Number(horasBitacoraManual(manual).toFixed(2)),
    }));

    const bitacora = (estado.bitacora || []).map((registro) => ({
      Fecha: registro.fecha ?? "",
      Manual: registro.manual ?? "",
      Tipo: registro.tipo ?? "",
      "Hora inicio": registro.horaInicio ?? "",
      "Hora fin": registro.horaFin ?? "",
      Horas: Number(registro.horas || 0),
      Páginas: Number(registro.paginas || 0),
      "Datos adicionales": registro.detalle ?? "",
    }));

    const totalHoras = (estado.bitacora || []).reduce(
      (total, registro) => total + Number(registro.horas || 0),
      0,
    );
    const dashboard = [
      { Indicador: "Total de manuales", Valor: (estado.manuales || []).length + (estado.resumenHistorico?.manuales?.total || 0) },
      {
        Indicador: "Publicados",
        Valor: (estado.manuales || []).filter(
          (manual) => calcularEstadoManual(manual) === "Publicado",
        ).length + (estado.resumenHistorico?.manuales?.publicados || 0),
      },
      {
        Indicador: "En proceso",
        Valor: (estado.manuales || []).filter(
          (manual) => calcularEstadoManual(manual) === "En proceso",
        ).length + (estado.resumenHistorico?.manuales?.enProceso || 0),
      },
      {
        Indicador: "Prioridad alta",
        Valor: (estado.manuales || []).filter(
          (manual) => manual.prioridad === "Alta",
        ).length + (estado.resumenHistorico?.manuales?.prioridadAlta || 0),
      },
      { Indicador: "Horas registradas", Valor: Number(totalHoras.toFixed(2)) },
      ...["N", "T", "A", "R"].map((tipo) => ({
        Indicador: `Horas tipo ${tipo}`,
        Valor: Number(
          (estado.bitacora || [])
            .filter((registro) => registro.tipo === tipo)
            .reduce((total, registro) => total + Number(registro.horas || 0), 0)
            .toFixed(2),
        ),
      })),
    ];

    const tramites = (estado.tramites || []).map((tramite) => {
      const fila = {};
      COLUMNAS_TRAMITES.filter((columna) => !columna.especial).forEach((columna) => {
        fila[columna.label] = valorVisible(tramite, columna);
      });
      return fila;
    });

    const versiones = (estado.versiones || []).map((version) => {
      const fila = {};
      COLUMNAS_VERSIONES.filter(
        (columna) => !columna.especial && !columna.calculado,
      ).forEach((columna) => {
        fila[columna.label] = version[columna.key] ?? "";
      });
      return fila;
    });

    agregarHojaReporte(libro, "Avance Manuales", manuales);
    agregarHojaReporte(libro, "Calendario", calendario);
    agregarHojaReporte(libro, "Bitácora", bitacora);
    agregarHojaReporte(libro, "Dashboard", dashboard);
    agregarHojaReporte(libro, "Trámites", tramites);
    agregarHojaReporte(libro, "Control Versiones", versiones);

    XLSX.writeFile(libro, `Reporte_KIRIS_${fechaISOHoy()}.xlsx`);
    mostrarToast("Reporte completo de KIRIS generado");
  } catch (error) {
    console.error("No fue posible generar el reporte completo.", error);
    mostrarToast(`No fue posible generar el reporte: ${error.message}`);
  }
}

function configurarCalendarios() {  
  $("btnCalendarioAnterior").addEventListener("click", () => {  
    fechaCalendario.setMonth(fechaCalendario.getMonth() - 1);  
    renderCalendario();  
  });  
  $("btnCalendarioSiguiente").addEventListener("click", () => {  
    fechaCalendario.setMonth(fechaCalendario.getMonth() + 1);  
    renderCalendario();  
  });  
  $("btnCalendarioHoy").addEventListener("click", () => {  
    fechaCalendario = new Date();  
    renderCalendario();  
  });  
  $("selectorMesCalendario").addEventListener("change", (e) => {  
    fechaCalendario.setMonth(Number(e.target.value));  
    renderCalendario();  
  });  
  $("selectorAnioCalendario").addEventListener("change", (e) => {  
    fechaCalendario.setFullYear(Number(e.target.value));  
    renderCalendario();  
  });  
  $("btnBitacoraAnterior").addEventListener("click", () => {  
    fechaBitacora.setMonth(fechaBitacora.getMonth() - 1);  
    renderBitacora();  
  });  
  $("btnBitacoraSiguiente").addEventListener("click", () => {  
    fechaBitacora.setMonth(fechaBitacora.getMonth() + 1);  
    renderBitacora();  
  });  
  $("selectorMesBitacora").addEventListener("change", (e) => {  
    fechaBitacora.setMonth(Number(e.target.value));  
    renderBitacora();  
  });  
  $("selectorAnioBitacora").addEventListener("change", (e) => {  
    fechaBitacora.setFullYear(Number(e.target.value));  
    renderBitacora();  
  });  
  $("btnDashboardMesAnterior").addEventListener("click", () => {  
    fechaDashboard.setMonth(fechaDashboard.getMonth() - 1);  
    renderDashboard();  
  });  
  $("btnDashboardMesSiguiente").addEventListener("click", () => {  
    fechaDashboard.setMonth(fechaDashboard.getMonth() + 1);  
    renderDashboard();  
  });  
  $("selectorMesDashboard").addEventListener("change", (e) => {  
    fechaDashboard.setMonth(Number(e.target.value));  
    renderDashboard();  
  });  
  $("selectorAnioDashboard").addEventListener("change", (e) => {  
    fechaDashboard.setFullYear(Number(e.target.value));  
    renderDashboard();  
  });  
}  
 
function configurarComentarios() {  
  $("feedbackFloatingBtn").addEventListener("click", () => {  
    $("feedbackPanel").hidden = !$("feedbackPanel").hidden;  
    renderComentarios();  
  });  
  $("btnCerrarFeedback").addEventListener("click", () => {  
    $("feedbackPanel").hidden = true;  
  });  
  $("feedbackForm").addEventListener("submit", (e) => {  
    e.preventDefault();  
    estado.comentarios.unshift({  
      id: id("comentario"),  
      nombre: $("feedbackNombre").value.trim(),  
      seccion: $("feedbackSeccion").value,  
      comentario: $("feedbackComentario").value.trim(),  
      fecha: new Date().toISOString(),  
    });  
    guardarEstado("Comentario guardado");  
    e.target.reset();  
    renderComentarios();  
  });  
}  
 
function renderComentarios() {  
  $("feedbackList").innerHTML =  
    estado.comentarios  
      .map(  
        (c) =>  
          `<article class="feedback-card"><div class="feedback-card-title">${escaparHTML(c.seccion)}</div><div class="feedback-card-meta">${escaparHTML(c.nombre)} · ${new Date(c.fecha).toLocaleString("es-CR")}</div><div>${escaparHTML(c.comentario)}</div></article>`,  
      )  
      .join("") || `<div class="empty-state">Sin comentarios.</div>`;  
}  
 
function configurarFormularios() {  
  $("manualForm").addEventListener("submit", guardarManualFormulario);  
  $("tramiteForm").addEventListener("submit", guardarTramiteFormulario);  
  $("bitacoraForm").addEventListener("submit", guardarBitacoraFormulario);  
  $("versionForm").addEventListener("submit", guardarVersionFormulario);  
  [  
    ["btnCerrarManual", "manualScreen"],  
    ["btnCancelarManual", "manualScreen"],  
    ["btnCerrarTramite", "tramiteScreen"],  
    ["btnCancelarTramite", "tramiteScreen"],  
    ["btnCerrarBitacora", "bitacoraScreen"],  
    ["btnCancelarBitacora", "bitacoraScreen"],  
    ["btnCerrarVersion", "versionScreen"],  
    ["btnCancelarVersion", "versionScreen"],  
  ].forEach(([boton, pantalla]) =>  
    $(boton).addEventListener("click", () => cerrarPantalla(pantalla)),  
  );  
  ["bitacoraHoraInicio", "bitacoraHoraFin"].forEach((campo) =>  
    $(campo).addEventListener("change", () => {  
      $("bitacoraHoras").value = calcularHoras(  
        $("bitacoraHoraInicio").value,  
        $("bitacoraHoraFin").value,  
      ).toFixed(2);  
    }),  
  );  
  $("bitacoraManual").addEventListener("change", () => {  
    const m = estado.manuales.find(  
      (x) =>  
        x.titulo === $("bitacoraManual").value ||  
        x.codigo === $("bitacoraManual").value,  
    );  
    $("bitacoraTipo").value = m?.tipo || "";  
  });  
}  
 
function parsearCSV(texto) {  
  const filas = [];  
  let fila = [],  
    campo = "",  
    comillas = false;  
  for (let i = 0; i < texto.length; i++) {  
    const ch = texto[i],  
      sig = texto[i + 1];  
    if (ch === '"' && comillas && sig === '"') {  
      campo += '"';  
      i++;  
    } else if (ch === '"') {  
      comillas = !comillas;  
    } else if (ch === "," && !comillas) {  
      fila.push(campo);  
      campo = "";  
    } else if ((ch === "\n" || ch === "\r") && !comillas) {  
      if (ch === "\r" && sig === "\n") i++;  
      fila.push(campo);  
      if (fila.some((v) => String(v).trim() !== "")) filas.push(fila);  
      fila = [];  
      campo = "";  
    } else {  
      campo += ch;  
    }  
  }  
  fila.push(campo);  
  if (fila.some((v) => String(v).trim() !== "")) filas.push(fila);  
  return filas;  
}  
function normalizarEncabezado(v) {  
  return normalizar(v).replace(/[^a-z0-9]/g, "");  
}  
async function importarCSV(tipo, archivo) {  
  if (!archivo) return;  
  try {  
    const matriz = parsearCSV(await archivo.text());  
    if (matriz.length < 2) throw new Error("El archivo no contiene registros");  
    const columnas =  
      tipo === "manuales"  
        ? COLUMNAS_MANUALES  
        : tipo === "tramites"  
          ? COLUMNAS_TRAMITES  
          : COLUMNAS_VERSIONES;  
    const utiles = columnas.filter((c) => !c.especial && !c.calculado),  
      headers = matriz[0].map(normalizarEncabezado);  
    const nuevos = matriz  
      .slice(1)  
      .map((fila) => {  
        const obj = { id: id(tipo.slice(0, -1)) };  
        utiles.forEach((c) => {  
          const ix = headers.findIndex(  
            (h) =>  
              h === normalizarEncabezado(c.label) ||  
              h === normalizarEncabezado(c.key),  
          );  
          let v = ix >= 0 ? (fila[ix] ?? "") : "";  
          if (c.tipo === "number") v = Number(v || 0);  
          obj[c.key] = v;  
        });  
       if (!obj.id) { 
    obj.id = id(tipo.slice(0, -1)); 
} 
        return obj;  
      })  
      .filter((o) => utiles.some((c) => String(o[c.key] ?? "").trim() !== ""));  
    if (!nuevos.length) throw new Error("No se encontraron filas válidas");  
    if (  
      confirm(  
        `¿Reemplazar los registros de ${tipo}?\nAceptar = reemplazar. Cancelar = agregar.`,  
      )  
    )  
      estado[tipo] = nuevos;  
    else estado[tipo].push(...nuevos);  
    guardarEstado(`${nuevos.length} registro(s) importado(s)`);  
    renderTodo();  
  } catch (error) {  
    console.error(error);  
    mostrarToast(`No fue posible importar: ${error.message}`);  
  }  
}  
function exportarRespaldoCompleto() {  
  const respaldo = {  
    tipo: "KIRIS_V2_RESPALDO_COMPLETO",  
    version: 2,  
    fechaExportacion: new Date().toISOString(),  
    datos: {  
      manuales: estado.manuales || [],  
      calendario: estado.manuales || [],  
      bitacora: estado.bitacora || [],  
      dashboardProduccion: estado.ciclo || [],  
      tramites: estado.tramites || [],  
      controlVersiones: estado.versiones || [],
      resumenHistorico: estado.resumenHistorico || {},
      comentarios: estado.comentarios || [],  
      configuracion: {  
        ultimaCopia: estado.ultimaCopia || "",  
        columnasOcultasManuales: estado.columnasOcultasManuales || [],  
        columnasOcultasTramites: estado.columnasOcultasTramites || [],  
        anchosManuales: estado.anchosManuales || {},  
        anchosTramites: estado.anchosTramites || {},  
        anchosVersiones: estado.anchosVersiones || {},  
      },  
    },  
  };  
  descargar(  
    `KIRIS_RESPALDO_COMPLETO_${fechaISOHoy()}.json`,  
    JSON.stringify(respaldo, null, 2),  
    "application/json;charset=utf-8",  
  );  
  mostrarToast("Copia de seguridad completa generada");  
}  
async function importarRespaldoCompleto(archivo) {  
  if (!archivo) return;  
  try {  
    const respaldo = JSON.parse(await archivo.text());  
    const origen =  
      respaldo?.tipo === "KIRIS_V2_RESPALDO_COMPLETO"  
        ? respaldo.datos  
        : respaldo;  
    if (!origen || typeof origen !== "object") throw new Error("JSON inválido");  
    if (!confirm("¿Reemplazar toda la información activa con este respaldo? Los históricos en GitHub NO se modifican; si es un respaldo anterior al archivado puede reaparecer información duplicada. Revíselo antes de publicar."))  
      return;  
    const config = origen.configuracion || {};  
    estado = {  
      ...estadoInicial(),  
      manuales: origen.manuales || origen.calendario || [],  
      bitacora: origen.bitacora || [],  
      ciclo: origen.dashboardProduccion || origen.ciclo || [],  
      tramites: origen.tramites || [],  
      versiones: origen.controlVersiones || origen.versiones || [],  
      comentarios: origen.comentarios || [],
      resumenHistorico: origen.resumenHistorico || {},
      ultimaCopia: config.ultimaCopia || origen.ultimaCopia || "",  
      columnasOcultasManuales:  
        config.columnasOcultasManuales || origen.columnasOcultasManuales || [],  
      columnasOcultasTramites:  
        config.columnasOcultasTramites || origen.columnasOcultasTramites || [],  
      anchosManuales: config.anchosManuales || origen.anchosManuales || {},  
      anchosTramites: config.anchosTramites || origen.anchosTramites || {},  
      anchosVersiones: config.anchosVersiones || origen.anchosVersiones || {},  
      modo: "editor",  
    };  
    editorActivo = true;  
    guardarEstado("Respaldo completo restaurado");  
    renderTodo();  
  } catch (error) {  
    console.error(error);  
    mostrarToast(`No fue posible restaurar: ${error.message}`);  
  }  
}  
function crearPaquetePublicado() {
  return {
    version: 1,
    fechaPublicacion: new Date().toISOString(),
    manuales: estado.manuales,
    bitacora: estado.bitacora,
    tramites: estado.tramites,
    versiones: estado.versiones,
    ciclo: estado.ciclo,
    resumenHistorico: estado.resumenHistorico || {},
  };
}

async function guardarYPublicarCambios() {
  if (kirisOperacionEnCurso) return mostrarToast("Espere a que termine la operación en GitHub.");
  kirisActivarOperacion(true);
  const boton = $("btnGuardarNube");
  const textoOriginal = boton?.textContent || "💾 Guardar y publicar";

  try {
    if (boton) {
      boton.disabled = true;
      boton.textContent = "Guardando y publicando...";
    }

    guardarEstado("");

    if (!window.KirisStorage?.publicar) {
      throw new Error("El módulo storage.js no está disponible");
    }

    const paquete = crearPaquetePublicado();
    await window.KirisStorage.publicar(paquete);
    localStorage.setItem(PUBLISHED_KEY, JSON.stringify(paquete));
    mostrarToast("Información guardada y publicada en el visor");
  } catch (error) {
    console.error(error);
    alert(`No se publicaron los cambios: ${error.message}`);
  } finally {
    kirisActivarOperacion(false);
    if (boton) {
      boton.textContent = textoOriginal;
    }
  }
}

function configurarBotones() {  
  $("btnAgregarManual").addEventListener("click", () => abrirManual());  
  $("btnAgregarTramite").addEventListener("click", () => abrirTramite());  
  $("btnAgregarVersion").addEventListener("click", () => abrirVersion());  
  $("btnEliminarManuales").addEventListener("click", () =>  
    eliminarSeleccionados("manuales"),  
  );  
  $("btnEliminarTramites").addEventListener("click", () =>  
    eliminarSeleccionados("tramites"),  
  );  
  $("btnEliminarVersiones").addEventListener("click", () =>  
    eliminarSeleccionados("versiones"),  
  );  
  $("btnLimpiarFiltrosManuales").addEventListener("click", () => {  
    filtros.manuales = {};  
    guardarVistaUsuario();
    renderManuales();  
  });  
  $("btnLimpiarFiltrosTramites").addEventListener("click", () => {  
    filtros.tramites = {};  
    guardarVistaUsuario();
    renderTramites();  
  });  
  $("btnLimpiarFiltrosVersiones").addEventListener("click", () => {  
    filtros.versiones = {};  
    guardarVistaUsuario();
    renderVersiones();  
  });  
  $("btnExportarManuales").addEventListener(
    "click",
    exportarManualesExcel,
  );  
$("btnExportarTramites").addEventListener( 
    "click", 
    exportarTramitesExcel 
); 
  $("btnExportarVersiones").addEventListener( 
    "click", 
    exportarVersionesExcel, 
  ); 
  $("btnColumnasManuales").addEventListener("click", () =>  
    abrirColumnas("manuales"),  
  );  
  $("btnColumnasTramites").addEventListener("click", () =>  
    abrirColumnas("tramites"),  
  );  
  $("btnCerrarColumnasManuales").addEventListener("click", () => {  
    $("columnsPanelManuales").hidden = true;  
  });  
  $("btnCerrarColumnasTramites").addEventListener("click", () => {  
    $("columnsPanelTramites").hidden = true;  
  });  
  $("btnMostrarTodasManuales").addEventListener("click", () => {  
    estado.columnasOcultasManuales = [];  
    guardarEstado("");  
    renderManuales();  
    abrirColumnas("manuales");  
  });  
  $("btnMostrarTodasTramites").addEventListener("click", () => {  
    estado.columnasOcultasTramites = [];  
    guardarEstado("");  
    renderTramites();  
    abrirColumnas("tramites");  
  });
  $("btnGuardarNube").addEventListener("click", guardarYPublicarCambios);
  $("btnGenerarReporte")?.addEventListener(
    "click",
    generarReporteCompletoExcel,
  );
  
  $("btnPantallaCompleta").addEventListener("click", () => {  
    const panel = $("panelManuales");  
    if (!document.fullscreenElement) panel.requestFullscreen?.();  
    else document.exitFullscreen?.();  
  });  
  $("btnExportarDashboard").addEventListener("click", () =>  
    descargar(  
      "dashboard_kiris.json",  
      JSON.stringify(  
        {  
          manuales: estado.manuales,  
          bitacora: estado.bitacora,  
          ciclo: estado.ciclo,  
        },  
        null,  
        2,  
      ),  
      "application/json",  
    ),  
  );  
  $("btnVerDetalleCiclo").addEventListener("click", abrirDetalleProduccion);  
 
  $("btnAgregarBitacora")?.addEventListener("click", () => abrirBitacora());  
  $("btnImportarManuales")?.addEventListener("click", () =>  
    $("inputExcelManuales").click(),  
  );  
  $("btnImportarTramites")?.addEventListener("click", () =>  
    $("inputExcelTramites").click(),  
  );  
  $("btnImportarVersiones")?.addEventListener("click", () =>  
    $("inputExcelVersiones").click(),  
  );  
  $("inputExcelManuales")?.addEventListener("change", (e) =>  
    importarCSV("manuales", e.target.files[0]).finally(  
      () => (e.target.value = ""),  
    ),  
  );  
  $("inputExcelTramites")?.addEventListener("change", (e) =>  
    importarCSV("tramites", e.target.files[0]).finally(  
      () => (e.target.value = ""),  
    ),  
  );  
  $("inputExcelVersiones")?.addEventListener("change", (e) =>  
    importarControlVersionesXLSX(e.target.files[0]).finally(  
      () => (e.target.value = ""),  
    ),  
  );  
  $("btnExportarRespaldo")?.addEventListener("click", exportarRespaldoCompleto);  
  $("btnImportarRespaldo")?.addEventListener("click", () =>  
    $("inputRespaldoCompleto").click(),  
  );  
  $("inputRespaldoCompleto")?.addEventListener("change", (e) =>  
    importarRespaldoCompleto(e.target.files[0]).finally(  
      () => (e.target.value = ""),  
    ),  
  );  
}  
 
function renderTodo() {  
  actualizarEstadoGuardado();  
  poblarDatalists();  
  renderManuales();  
  renderCalendario();  
  renderBitacora();  
  renderDashboard();  
  renderTramites();  
  renderVersiones();  
}  
 
async function inicializar() {
  estado = await cargarEstado();
  normalizarTramitesCargados();
  configurarLogin();
  configurarTabs();
  configurarCalendarios();
  configurarFormularios();
  configurarBotones();
  actualizarEstadoGuardado();
}  
 
document.addEventListener("DOMContentLoaded", inicializar);  
 
/* ===== KIRIS V3: mejoras funcionales solicitadas ===== */  
let eliminacionPendiente = null;  
function renderEntidad(tipo) {
  if (tipo === "manuales") renderManuales();
  else if (tipo === "tramites") renderTramites();
  else if (tipo === "bitacora") renderTodo();
  else renderVersiones();
}  
function mostrarDeshacerEliminacion(tipo, eliminados, indices) {  
  document.getElementById("undoToastKiris")?.remove();  
  const t = document.createElement("div");  
  t.id = "undoToastKiris";  
  t.className = "undo-toast";  
  t.innerHTML = `<span>${eliminados.length} registro(s) eliminado(s)</span><button type="button">↩ Deshacer eliminación</button><div class="undo-progress"></div>`;  
  document.body.appendChild(t);  
  const token = Date.now();  
  eliminacionPendiente = { token, tipo, eliminados, indices };  
  t.querySelector("button").onclick = () => {  
    if (!eliminacionPendiente || eliminacionPendiente.token !== token) return;  
    const lista = estado[tipo];  
    eliminados.forEach((item, i) => lista.splice(indices[i], 0, item));  
    eliminacionPendiente = null;  
    guardarEstado("");  
    renderEntidad(tipo);  
    t.remove();  
    mostrarToast("Eliminación deshecha");  
  };  
  setTimeout(() => {  
    if (eliminacionPendiente?.token === token) eliminacionPendiente = null;  
    t.remove();  
  }, 5000);  
}  
function eliminarSeleccionados(tipo) {  
  const singular =  
    tipo === "manuales"  
      ? "manual"  
      : tipo === "tramites"  
        ? "tramite"  
        : "version";  
  const ids = [  
    ...document.querySelectorAll(`.seleccion-${singular}:checked`),  
  ].map((c) => c.dataset.id);  
  if (!ids.length) return mostrarToast("No hay registros seleccionados");  
  if (  
    !confirm(  
      `¿Eliminar ${ids.length} registro(s)? Podrá deshacerse durante 5 segundos.`,  
    )  
  )  
    return;  
  const indices = [],  
    eliminados = [];  
  estado[tipo].forEach((x, i) => {  
    if (ids.includes(x.id)) {  
      indices.push(i);  
      eliminados.push({ ...x });  
    }  
  });  
  estado[tipo] = estado[tipo].filter((x) => !ids.includes(x.id));  
  guardarEstado("");  
  renderEntidad(tipo);  
  mostrarDeshacerEliminacion(tipo, eliminados, indices);  
}  
 
/* Filtros combinados: escritura manual + casillas estilo Excel */  
let filtroMenuActivo = null;  
function valoresUnicos(tipo, columna) {  
  const cols =  
    tipo === "manuales"  
      ? COLUMNAS_MANUALES  
      : tipo === "tramites"  
        ? COLUMNAS_TRAMITES  
        : COLUMNAS_VERSIONES;  
  return [  
    ...new Set(  
      estado[tipo].map(  
        (o) => String(valorVisible(o, columna) ?? "").trim() || "(Vacío)",  
      ),  
    ),  
  ].sort((a, b) =>  
    a.localeCompare(b, "es", { numeric: true, sensitivity: "base" }),  
  );  
}  
function cumpleFiltros(objeto, tipo, columnas) {  
  return columnas.every((col) => {  
    const config = filtros[tipo][col.key];  
    if (!config) return true;  
    const valor = String(valorVisible(objeto, col) ?? "");  
    if (typeof config === "string")  
      return normalizar(valor).includes(normalizar(config));  
    const texto = config.texto || "";  
    const selecciones = config.valores || [];  
    const mostrado = valor.trim() || "(Vacío)";  
    return (  
      (!texto || normalizar(valor).includes(normalizar(texto))) &&  
      (!selecciones.length || selecciones.includes(mostrado))  
    );  
  });  
}  
function cerrarMenuFiltroKiris() {  
  document.getElementById("excelFilterMenuKiris")?.remove();  
  filtroMenuActivo = null;  
}  
function abrirMenuFiltroKiris(event, tipo, columna, input) {  
  event.stopPropagation();  
  cerrarMenuFiltroKiris();  
  filtroMenuActivo = { tipo, key: columna.key };  
  const config =  
    typeof filtros[tipo][columna.key] === "object"  
      ? filtros[tipo][columna.key]  
      : { texto: filtros[tipo][columna.key] || "", valores: [] };  
  const menu = document.createElement("div");  
  menu.id = "excelFilterMenuKiris";  
  menu.className = "excel-filter-menu";  
  const valores = valoresUnicos(tipo, columna);  
  menu.innerHTML = `<h4>${escaparHTML(columna.label)}</h4><input class="excel-filter-search" placeholder="Buscar valores en la lista"><label><input class="todos" type="checkbox" ${!config.valores.length ? "checked" : ""}> Seleccionar todos</label><div class="excel-filter-options">${valores.map((v) => `<label data-text="${escaparHTML(normalizar(v))}"><input type="checkbox" value="${escaparHTML(v)}" ${config.valores.includes(v) ? "checked" : ""}> ${escaparHTML(v)}</label>`).join("")}</div><div class="excel-filter-actions"><button class="limpiar">Limpiar</button><button class="aplicar">Aplicar</button></div>`;  
  document.body.appendChild(menu);  
  const r = input.getBoundingClientRect();  
  menu.style.left = Math.min(r.left, innerWidth - 332) + "px";  
  menu.style.top = Math.min(r.bottom + 4, innerHeight - 432) + "px";  
  const buscar = menu.querySelector(".excel-filter-search");  
  buscar.oninput = () =>  
    menu  
      .querySelectorAll(".excel-filter-options label")  
      .forEach(  
        (l) => (l.hidden = !l.dataset.text.includes(normalizar(buscar.value))),  
      );  
  menu.querySelector(".todos").onchange = (e) =>  
    menu.querySelectorAll(".excel-filter-options input").forEach((ch) => {  
      if (!ch.closest("label").hidden) ch.checked = e.target.checked;  
    });  
  menu.querySelector(".limpiar").onclick = () => {  
    delete filtros[tipo][columna.key];  
    cerrarMenuFiltroKiris();  
    renderEntidad(tipo);  
  };  
  menu.querySelector(".aplicar").onclick = () => {  
    const seleccion = [  
      ...menu.querySelectorAll(".excel-filter-options input:checked"),  
    ].map((x) => x.value);  
    filtros[tipo][columna.key] = {  
      texto: input.value,  
      valores: seleccion.length === valores.length ? [] : seleccion,  
    };  
    cerrarMenuFiltroKiris();  
    renderEntidad(tipo);  
  };  
  menu.onclick = (e) => e.stopPropagation();  
}  
function opcionesFiltroInline(tipo, columna) {  
  return [  
    ...new Set(  
      estado[tipo].map((fila) => {  
        const valor =  
          columna.key === "listo"  
            ? normalizarEstadoListo(valorVisible(fila, columna))  
            : valorVisible(fila, columna);  
        return String(valor).trim() || "(Vacío)";  
      }),  
    ),  
  ].sort((a, b) => a.localeCompare(b, "es", { numeric: true }));  
}  
function abrirFiltroInlineKiris(
    evento,
    tipo,
    columna,
    input
) {

    evento.stopPropagation();

    input.focus();

    document
        .querySelectorAll(".inline-filter-options")
        .forEach(panel => panel.remove());

    const cfg = filtros[tipo][columna.key];

    const seleccionados =
        typeof cfg === "object"
            ? cfg.valores || []
            : [];

    const textoActual =
        input.value || "";

    const valores =
        opcionesFiltroInline(tipo, columna)
            .filter(valor =>
                !textoActual ||
                normalizar(valor)
                    .includes(
                        normalizar(textoActual)
                    )
            );

    const panel =
        document.createElement("div");

    panel.className =
        "inline-filter-options";

    panel.innerHTML = `

        <div class="inline-filter-list">

            ${valores
                .map(valor => `

                    <label
                        class="inline-filter-option"
                    >

                        <input
                            type="checkbox"
                            value="${escaparHTML(valor)}"

                            ${
                                !seleccionados.length ||
                                seleccionados.includes(valor)
                                    ? "checked"
                                    : ""
                            }
                        >

                        <span>
                            ${escaparHTML(valor)}
                        </span>

                    </label>

                `)
                .join("")}

        </div>

        <div class="inline-filter-actions">

            <button
                type="button"
                class="btn-inline-none"
            >
                Desmarcar todo
            </button>

            <button
                type="button"
                class="btn-inline-all"
            >
                Seleccionar todo
            </button>

            <button
                type="button"
                class="btn-inline-clear"
            >
                Limpiar
            </button>

            <button
                type="button"
                class="btn-inline-apply"
            >
                Aplicar
            </button>

        </div>

    `;

    input
        .closest("th")
        .appendChild(panel);

    panel.onclick = e =>
        e.stopPropagation();

    panel
        .querySelector(".btn-inline-none")
        .onclick = () => {

            panel
                .querySelectorAll(
                    'input[type="checkbox"]'
                )
                .forEach(check => {
                    check.checked = false;
                });

        };

    panel
        .querySelector(".btn-inline-all")
        .onclick = () => {

            panel
                .querySelectorAll(
                    'input[type="checkbox"]'
                )
                .forEach(check => {
                    check.checked = true;
                });

        };

    panel
        .querySelector(".btn-inline-clear")
        .onclick = () => {

            delete filtros[tipo][columna.key];

            renderEntidad(tipo);

        };

    panel
        .querySelector(".btn-inline-apply")
        .onclick = () => {

            const elegidos = [

                ...panel.querySelectorAll(
                    'input[type="checkbox"]:checked'
                )

            ].map(c => c.value);

            filtros[tipo][columna.key] = {
                texto: input.value,
                valores: elegidos
            };

            renderEntidad(tipo);

        };

} 
function crearEncabezado(elemento, columnas, tipo, ocultas = []) {  
  const titulos = columnas  
    .map((c) => {  
      const o = ocultas.includes(c.key) ? "display:none" : "";  
      if (c.especial === "seleccion")  
        return `<th style="${o}"><input id="seleccionarTodos_${tipo}" type="checkbox" aria-label="Seleccionar todos"></th>`;  
      return `<th data-key="${c.key}" style="${o}"><div class="th-content"><span>${escaparHTML(c.label)}</span><span class="resize-handle" data-tipo="${tipo}" data-key="${c.key}"></span></div></th>`;  
    })  
    .join("");  
  const filtrosHtml = columnas  
    .map((c) => {  
      const o = ocultas.includes(c.key) ? "display:none" : "";  
      if (c.especial) return `<th style="${o}"></th>`;  
      const cfg = filtros[tipo][c.key],  
        texto = typeof cfg === "object" ? cfg.texto || "" : cfg || "",  
        activo = cfg && (texto || (cfg.valores || []).length);  
      return `<th class="filter-cell" style="${o}"><input class="filter-input ${activo ? "filtro-activo" : ""}" data-tipo="${tipo}" data-key="${c.key}" value="${escaparHTML(texto)}" placeholder="Buscar o filtrar" autocomplete="off"></th>`;  
    })  
    .join("");  
  elemento.innerHTML = `<tr>${titulos}</tr><tr class="filters-row">${filtrosHtml}</tr>`;  
  elemento.querySelectorAll(".filter-input").forEach((input) => {  
    const col = columnas.find((c) => c.key === input.dataset.key);  
    input.onclick = (e) => abrirFiltroInlineKiris(e, tipo, col, input);  
    input.oninput = () => {  
      const texto = input.value;  
      const prev = filtros[tipo][col.key];  
      filtros[tipo][col.key] = {  
        texto,  
        valores: typeof prev === "object" ? prev.valores || [] : [],  
      };  
      renderEntidad(tipo);  
      const nuevo = document.querySelector(  
        `.filter-input[data-tipo="${tipo}"][data-key="${col.key}"]`,  
      );  
      if (nuevo) {  
        nuevo.focus();  
        nuevo.setSelectionRange(nuevo.value.length, nuevo.value.length);  
        abrirFiltroInlineKiris({ stopPropagation() {} }, tipo, col, nuevo);  
      }  
    };  
    input.onkeydown = (e) => {  
      if (e.key !== "Enter") return;  
      e.preventDefault();  
      const prev = filtros[tipo][col.key];  
      filtros[tipo][col.key] = {  
        texto: input.value,  
        valores: typeof prev === "object" ? prev.valores || [] : [],  
      };  
      renderEntidad(tipo);  
    };  
  });  
}  
document.addEventListener("click", () =>  
  document  
    .querySelectorAll(".inline-filter-options")  
    .forEach((panel) => panel.remove()),  
);  
 
/* Lectura de los XLSX adjuntos */  
async function leerLibroXLSX(archivo) {  
  if (typeof XLSX === "undefined")  
    throw new Error("No se cargó el lector de Excel");  
  const data = new Uint8Array(await archivo.arrayBuffer());  
  return XLSX.read(data, { type: "array", cellDates: true });  
}  
function fechaXLSX(v) {  
  if (!v) return "";  
  const d = v instanceof Date ? v : new Date(v);  
  return isNaN(d)  
    ? ""  
    : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;  
}  
async function importarControlVersionesXLSX(archivo) {
  if (!archivo) return;
  try {
    const wb = await leerLibroXLSX(archivo);
    const hoja = wb.Sheets["ControlVersiones"] || wb.Sheets[wb.SheetNames[0]];
    if (!hoja) throw new Error("No se encontró la hoja ControlVersiones");

    const filas = XLSX.utils.sheet_to_json(hoja, {
      header: 1,
      defval: "",
      raw: false,
      dateNF: "yyyy-mm-dd",
    });

    const nuevos = filas
      .slice(1)
      .map((f) => ({
        id: id("version"),
        sistema: String(f[0] || "").trim(),
        codigo: String(f[1] || "").trim(),
        manual: String(f[2] || "").trim(),
        idioma: String(f[3] || "").trim(),
        numero: String(f[4] || "").trim(),
        ubicacionEService: String(f[5] || "").trim(),
        fecha: fechaXLSX(f[6]),
        estado: String(f[7] || "").trim(),
        observaciones: String(f[8] || "").trim(),
      }))
      .filter((v) => v.codigo || v.manual);

    if (!nuevos.length) throw new Error("No se encontraron filas válidas");

    estado.versiones = nuevos;
    guardarEstado(`${nuevos.length} versiones importadas`);
    renderVersiones();
  } catch (e) {
    console.error(e);
    mostrarToast(`No fue posible importar Control de Versiones: ${e.message}`);
  }
}

async function importarDashboardProduccion(archivo) {  
  if (!archivo) return;  
  try {  
    const wb = await leerLibroXLSX(archivo),  
      hoja = wb.Sheets[wb.SheetNames[0]],  
      filas = XLSX.utils.sheet_to_json(hoja, { defval: "", raw: true });  
    estado.ciclo = filas.map((original, i) => {  
      const start = original["Start Date"],  
        comp = original["Comp Date"],  
        cat = String(original["Change Category"] || "Sin categoría"),  
        a = start ? new Date(start) : null,  
        b = comp ? new Date(comp) : null,  
        dias =  
          a && b && !isNaN(a) && !isNaN(b)  
            ? Math.max(0, Math.round((b - a) / 86400000))  
            : null;  
      return {  
        id: id("ciclo"),  
        tipo: cat,  
        dias: dias ?? 0,  
        diasCiclo: dias,  
        original,  
      };  
    });  
    guardarEstado(`${estado.ciclo.length} registros de producción importados`);  
    renderDashboard();  
  } catch (e) {  
    console.error(e);  
    mostrarToast(`No fue posible importar export.xlsx: ${e.message}`);  
  }  
}  
function abrirDetalleProduccion() {  
  if (!estado.ciclo.length) return mostrarToast("Primero importe export.xlsx");  
  const rows = estado.ciclo.map((x) => x.original || x),  
    headers = [...new Set(rows.flatMap(Object.keys))];  
  const data = JSON.stringify({ headers, rows }, (k, v) =>  
    v instanceof Date ? v.toISOString() : v,  
  ).replace(/</g, "\\u003c");  
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Detalle de producción</title><style>body{font-family:Segoe UI;margin:0;background:#f3f3f3;color:#333}header{background:#FF6C0C;color:white;padding:16px 22px}.bar{display:flex;gap:8px;padding:14px;align-items:center;position:sticky;top:0;background:#f3f3f3;z-index:5}.bar input{min-width:320px;padding:9px;border:1px solid #ccc;border-radius:8px}.bar button{padding:9px 12px;border:0;border-radius:8px;font-weight:700}.wrap{margin:0 14px 14px;overflow:auto;max-height:calc(100vh - 100px);background:white}table{border-collapse:collapse;width:max-content;min-width:100%;table-layout:fixed}th,td{border:1px solid #ddd;padding:7px;font-size:12px;vertical-align:top;white-space:normal;overflow-wrap:anywhere;word-break:break-word;min-width:150px;max-width:280px;line-height:1.4}thead tr:first-child th{position:sticky;top:0;background:#666;color:#fff;z-index:3}.filtros th{position:sticky;top:33px;background:#f7f7f7;z-index:2}.filtros input{min-width:125px;width:100%;box-sizing:border-box;padding:6px}</style></head><body><header><h2>Detalle de producción</h2></header><div class="bar"><input id="global" placeholder="Buscar en toda la réplica"><button onclick="limpiar()">Limpiar filtros</button><span id="count"></span></div><div class="wrap"><table id="tabla"></table></div><script>const DATA=${data};function esc(v){return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}function render(){const activo=document.activeElement;  
const ciActivo=activo?.dataset?.i ?? null;  
const valorActivo=activo?.value ?? "";  
const posCursor=activo?.selectionStart ?? valorActivo.length;  
 
const g=global.value.toLowerCase(),  
      fs=[...document.querySelectorAll('.f')].map(x=>x.value.toLowerCase());const r=DATA.rows.filter(o=>DATA.headers.some(h=>String(o[h]??'').toLowerCase().includes(g))&&DATA.headers.every((h,i)=>!fs[i]||String(o[h]??'').toLowerCase().includes(fs[i])));tabla.innerHTML='<thead><tr>'+DATA.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr><tr class="filtros">'+DATA.headers.map((h,i)=>'<th><input class="f" data-i="'+i+'" placeholder="Buscar o filtrar" value="'+esc(fs[i]||'')+'"></th>').join('')+'</tr></thead><tbody>'+r.map(o=>'<tr>'+DATA.headers.map(h=>'<td>'+esc(o[h])+'</td>').join('')+'</tr>').join('')+'</tbody>';count.textContent=r.length+' de '+DATA.rows.length+' registros';document.querySelectorAll('.f').forEach(x=>x.onkeyup=render);if(ciActivo!==null){  
    const nuevo=document.querySelector('.f[data-i="' + ciActivo + '"]');  
    if(nuevo){  
        nuevo.focus();  
        nuevo.setSelectionRange(posCursor,posCursor);  
    }  
}}function limpiar(){global.value='';document.querySelectorAll('.f').forEach(x=>x.value='');render()}global.onkeyup=render;render();<\/script></body></html>`;  
  const w = open("", "_blank");  
  if (!w)  
    return mostrarToast("Permita ventanas emergentes para ver el detalle");  
  w.document.write(html);  
  w.document.close();  
}  
 
/* Bitácora: nombre visible y copia de un único registro */  
function nombreManualBitacora(m) {  
  return `${m.codigo || ""} - ${m.titulo || ""}`.replace(  
    /^\s*-\s*|\s*-\s*$/g,  
    "",  
  );  
}  
function poblarDatalists() {  
  const opciones = estado.manuales  
    .map(  
      (m) =>  
        `<option value="${escaparHTML(nombreManualBitacora(m))}"></option>`,  
    )  
    .join("");  
  $("listaManualesTramite").innerHTML = estado.manuales  
    .map(  
      (m) =>  
        `<option value="${escaparHTML(m.titulo)}">${escaparHTML(m.codigo)}</option>`,  
    )  
    .join("");  
  $("listaManualesBitacora").innerHTML = opciones;  
  $("listaTemasTramite").innerHTML = [  
    ...new Set(estado.tramites.map((t) => t.temaGeneral).filter(Boolean)),  
  ]  
    .map((x) => `<option value="${escaparHTML(x)}"></option>`)  
    .join("");  
}  
function guardarBitacoraFormulario(evento) {  
  evento.preventDefault();  
  const existenteId = $("bitacoraId").value,  
    valor = $("bitacoraManual").value.trim();  
  const manual = estado.manuales.find((m) =>  
    [m.titulo, m.codigo, nombreManualBitacora(m)].includes(valor),  
  );  
  const nombre = manual ? nombreManualBitacora(manual) : valor;  
  const datos = {  
    id: existenteId || id("bitacora"),  
    fecha: $("bitacoraFecha").value,  
    manual: nombre,  
    manualId: manual?.id || "",  
    tipo: $("bitacoraTipo").value || manual?.tipo || "",  
    horaInicio: $("bitacoraHoraInicio").value,  
    horaFin: $("bitacoraHoraFin").value,  
    horas: calcularHoras(  
      $("bitacoraHoraInicio").value,  
      $("bitacoraHoraFin").value,  
    ),  
    paginas: Number($("bitacoraPaginas").value || 0),  
    detalle: $("bitacoraDetalle").value.trim(),  
  };  
  const i = estado.bitacora.findIndex((x) => x.id === existenteId);  
  if (i >= 0) estado.bitacora[i] = datos;  
  else estado.bitacora.unshift(datos);  
  guardarEstado("Registro de Bitácora guardado");  
  cerrarPantalla("bitacoraScreen");  
  renderTodo();  
}  
function abrirCopiaRegistro() {  
  const sel = $("registroOrigenCopia");  
  sel.innerHTML = estado.bitacora  
    .map(  
      (r) =>  
        `<option value="${r.id}">${escaparHTML(r.fecha)} | ${escaparHTML(r.manual)} | ${Number(r.horas || 0).toFixed(2)} h</option>`,  
    )  
    .join("");  
  $("fechaDestinoCopia").value = fechaISOHoy();  
  actualizarPreviewCopia();  
  abrirPantalla("panelCopiaMasiva");  
}  
function actualizarPreviewCopia() {  
  const r = estado.bitacora.find(  
    (x) => x.id === $("registroOrigenCopia").value,  
  );  
  $("previewCopia").textContent = r  
    ? `Manual: ${r.manual}\nTipo: ${r.tipo}\nHorario: ${r.horaInicio} - ${r.horaFin}\nHoras: ${Number(r.horas || 0).toFixed(2)}\nPáginas: ${r.paginas || 0}\nDetalle: ${r.detalle || ""}`  
    : "No hay registros disponibles.";  
}  
function confirmarCopiaRegistro() {  
  const r = estado.bitacora.find(  
      (x) => x.id === $("registroOrigenCopia").value,  
    ),  
    fecha = $("fechaDestinoCopia").value;  
  if (!r || !fecha) return mostrarToast("Seleccione un registro y una fecha");  
  estado.bitacora.unshift({ ...r, id: id("bitacora"), fecha });  
  guardarEstado("Registro copiado");  
  cerrarPantalla("panelCopiaMasiva");  
  renderTodo();  
}  
document.addEventListener("DOMContentLoaded", () => {  
  $("btnImportarCiclo")?.addEventListener("click", () =>  
    $("inputExcelDashboardCiclo").click(),  
  );  
  $("inputExcelDashboardCiclo")?.addEventListener("change", (e) =>  
    importarDashboardProduccion(e.target.files[0]).finally(  
      () => (e.target.value = ""),  
    ),  
  );  
  $("btnCopiarRegistros")?.addEventListener("click", abrirCopiaRegistro);  
  $("btnCerrarCopiaMasiva")?.addEventListener("click", () =>  
    cerrarPantalla("panelCopiaMasiva"),  
  );  
  $("btnCancelarCopiaMasiva")?.addEventListener("click", () =>  
    cerrarPantalla("panelCopiaMasiva"),  
  );  
  $("registroOrigenCopia")?.addEventListener("change", actualizarPreviewCopia);  
  $("btnConfirmarCopiaMasiva")?.addEventListener(  
    "click",  
    confirmarCopiaRegistro,  
  );  
});  
 
/* ===== KIRIS V4: columnas, fila activa y cierres ===== */  
function ocultarTodasColumnas(tipo) {  
  const columnas = tipo === "manuales" ? COLUMNAS_MANUALES : COLUMNAS_TRAMITES;  
  const todas = columnas.filter((c) => !c.especial).map((c) => c.key);  
  if (tipo === "manuales") estado.columnasOcultasManuales = todas;  
  else estado.columnasOcultasTramites = todas;  
  guardarEstado("");  
  if (tipo === "manuales") renderManuales();  
  else renderTramites();  
  abrirColumnas(tipo);  
}  
function cerrarPanelesColumnas(evento) {  
  const manuales = $("columnsPanelManuales");  
  const tramites = $("columnsPanelTramites");  
  const dentroManual =  
    manuales && !manuales.hidden && manuales.contains(evento.target);  
  const dentroTramite =  
    tramites && !tramites.hidden && tramites.contains(evento.target);  
  const botonManual = evento.target.closest?.("#btnColumnasManuales");  
  const botonTramite = evento.target.closest?.("#btnColumnasTramites");  
  if (manuales && !dentroManual && !botonManual) manuales.hidden = true;  
  if (tramites && !dentroTramite && !botonTramite) tramites.hidden = true;  
}  
function activarFilaManualDesdeEvento(evento) {  
  const fila = evento.target.closest("#tbodyManuales tr[data-id]");  
  if (!fila) return;  
  document  
    .querySelectorAll("#tbodyManuales tr.fila-activa")  
    .forEach((r) => r.classList.remove("fila-activa"));  
  fila.classList.add("fila-activa");  
}  
document.addEventListener("click", cerrarPanelesColumnas);  
document.addEventListener("click", activarFilaManualDesdeEvento);  
document.addEventListener("focusin", activarFilaManualDesdeEvento);  
document.addEventListener("DOMContentLoaded", () => {  
  $("btnOcultarTodasManuales")?.addEventListener("click", (e) => {  
    e.stopPropagation();  
    ocultarTodasColumnas("manuales");  
  });  
  $("btnOcultarTodasTramites")?.addEventListener("click", (e) => {  
    e.stopPropagation();  
    ocultarTodasColumnas("tramites");  
  });  
});  
 
/* Mantener visible la fila de Manuales que está en trabajo */  
let manualActivoId = "";  
document.addEventListener("focusin", (evento) => {  
  const fila = evento.target.closest?.("#tbodyManuales tr[data-id]");  
  if (fila) manualActivoId = fila.dataset.id || "";  
});  
document.addEventListener("click", (evento) => {  
  const fila = evento.target.closest?.("#tbodyManuales tr[data-id]");  
  if (fila) manualActivoId = fila.dataset.id || "";  
});  
document.addEventListener("DOMContentLoaded", () => {  
  const cuerpo = $("tbodyManuales");  
  if (!cuerpo) return;  
  new MutationObserver(() => {  
    if (!manualActivoId) return;  
    cuerpo  
      .querySelectorAll("tr.fila-activa")  
      .forEach((r) => r.classList.remove("fila-activa"));  
    cuerpo  
      .querySelector(`tr[data-id="${CSS.escape(manualActivoId)}"]`)  
      ?.classList.add("fila-activa");  
  }).observe(cuerpo, { childList: true });  
});  
 
/* ===== KIRIS V5: mover a posición y ordenar por lógica de negocio ===== */  
 
/* KIRIS V2: movimiento directo y ordenamiento por lógica de negocio.     
   Cargar este archivo después de js/app.js. */  
(() => {  
  const $id = (id) => document.getElementById(id);  
  const normalizarKiris = (valor) =>  
    String(valor ?? "")  
      .toLowerCase()  
      .normalize("NFD")  
      .replace(/[\u0300-\u036f]/g, "");  
 
  function columnasDe(tipo) {  
    if (tipo === "manuales")  
      return window.COLUMNAS_MANUALES || COLUMNAS_MANUALES;  
    if (tipo === "tramites")  
      return window.COLUMNAS_TRAMITES || COLUMNAS_TRAMITES;  
    return window.COLUMNAS_VERSIONES || COLUMNAS_VERSIONES;  
  }  
 
  function renderDe(tipo) {  
    if (tipo === "manuales") renderManuales();  
    else if (tipo === "tramites") renderTramites();  
    else renderVersiones();  
  }  
 
  function valorOrdenable(registro, columna) {  
    if (typeof valorVisible === "function")  
      return valorVisible(registro, columna);  
    return registro?.[columna.key] ?? "";  
  }  
 
  function compararTexto(a, b) {  
    return String(a ?? "").localeCompare(String(b ?? ""), "es", {  
      numeric: true,  
      sensitivity: "base",  
    });  
  }  
 
  function compararNumero(a, b) {  
    const na = Number(a);  
    const nb = Number(b);  
    if (Number.isNaN(na) && Number.isNaN(nb)) return 0;  
    if (Number.isNaN(na)) return 1;  
    if (Number.isNaN(nb)) return -1;  
    return na - nb;  
  }  
 
  function compararFecha(a, b) {  
    const ta = a  
      ? new Date(`${a}T00:00:00`).getTime()  
      : Number.POSITIVE_INFINITY;  
    const tb = b  
      ? new Date(`${b}T00:00:00`).getTime()  
      : Number.POSITIVE_INFINITY;  
    return ta - tb;  
  }  
 
  function indiceLogico(valor, opciones) {  
    const buscado = normalizarKiris(valor);  
    const indice = opciones.findIndex(  
      (opcion) => normalizarKiris(opcion) === buscado,  
    );  
    return indice < 0 ? opciones.length : indice;  
  }  
 
  function ordenarColeccion(tipo, columna, sentido = 1) {  
    const lista = estado[tipo];  
    if (!Array.isArray(lista) || !columna || columna.especial) return;  
 
    const opcionesLogicas = Array.isArray(columna.opciones)  
      ? columna.opciones.filter((opcion) => String(opcion).trim() !== "")  
      : [];  
 
    lista.sort((registroA, registroB) => {  
      const a = valorOrdenable(registroA, columna);  
      const b = valorOrdenable(registroB, columna);  
      let resultado;  
 
      if (tipo === "manuales" && columna.key === "estado") {
        const ordenEstados = ["No iniciado", "En proceso", "Completado", "Publicado"];
        resultado = indiceLogico(a, ordenEstados) - indiceLogico(b, ordenEstados);
      } else if (opcionesLogicas.length) {
        resultado =  
          indiceLogico(a, opcionesLogicas) - indiceLogico(b, opcionesLogicas);  
        if (resultado === 0) resultado = compararTexto(a, b);  
      } else if (columna.tipo === "number") {  
        resultado = compararNumero(a, b);  
      } else if (columna.tipo === "date") {  
        resultado = compararFecha(a, b);  
      } else {  
        resultado = compararTexto(a, b);  
      }  
 
      return resultado * sentido;  
    });  
 
    ordenamientosVista[tipo] = { columna: columna.key, sentido };
    guardarEstado(`Orden actualizado por ${columna.label}`);  
    renderDe(tipo);  
  }  
 
  function abrirMenuOrden(evento, tipo, columna, boton) {  
    evento.preventDefault();  
    evento.stopPropagation();  
    document  
      .querySelectorAll(".sort-menu-kiris")  
      .forEach((menu) => menu.remove());  
 
    const menu = document.createElement("div");  
    menu.className = "sort-menu-kiris";  
    const esLista =  
      Array.isArray(columna.opciones) &&  
      columna.opciones.filter(Boolean).length > 0;  
    const detalle = esLista  
      ? columna.opciones  
          .filter(Boolean)  
          .map(  
            (opcion, indice) =>  
              `<li><strong>${indice + 1}.</strong> ${escaparHTML(opcion)}</li>`,  
          )  
          .join("")  
      : "";  
 
    menu.innerHTML = `     
            <div class="sort-menu-title">Ordenar por ${escaparHTML(columna.label)}</div>     
            ${esLista ? `<div class="sort-menu-help">Se aplicará el orden lógico definido para esta columna:</div><ol class="sort-menu-values">${detalle}</ol>` : `<div class="sort-menu-help">Esta columna se ordena por su tipo de información.</div>`}     
            <button type="button" data-sort="normal">${esLista ? "Aplicar orden lógico" : columna.tipo === "date" ? "Más antiguo a más reciente" : columna.tipo === "number" ? "Menor a mayor" : "A a Z"}</button>     
            <button type="button" data-sort="reverse">${esLista ? "Aplicar orden lógico inverso" : columna.tipo === "date" ? "Más reciente a más antiguo" : columna.tipo === "number" ? "Mayor a menor" : "Z a A"}</button>`;  
 
    document.body.appendChild(menu);  
    const rect = boton.getBoundingClientRect();  
    menu.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - 330))}px`;  
    menu.style.top = `${Math.min(rect.bottom + 5, innerHeight - menu.offsetHeight - 8)}px`;  
    menu.onclick = (e) => e.stopPropagation();  
    menu.querySelector('[data-sort="normal"]').onclick = () => {  
      menu.remove();  
      ordenarColeccion(tipo, columna, 1);  
    };  
    menu.querySelector('[data-sort="reverse"]').onclick = () => {  
      menu.remove();  
      ordenarColeccion(tipo, columna, -1);  
    };  
  }  
 
  function agregarFlechasOrden() {  
    const configuraciones = [  
      ["theadManuales", "manuales"],  
      ["theadTramites", "tramites"],  
      ["theadVersiones", "versiones"],  
    ];  
 
    configuraciones.forEach(([theadId, tipo]) => {  
      const thead = $id(theadId);  
      if (!thead) return;  
      const columnas = columnasDe(tipo);  
      thead.querySelectorAll("tr:first-child th[data-key]").forEach((th) => {  
        const columna = columnas.find((item) => item.key === th.dataset.key);  
        if (  
          !columna ||  
          columna.especial ||  
          th.querySelector(".sort-arrow-kiris")  
        )  
          return;  
        const contenido = th.querySelector(".th-content");  
        if (!contenido) return;  
        const boton = document.createElement("button");  
        boton.type = "button";  
        boton.className = "sort-arrow-kiris";  
        boton.textContent = "▼";  
        boton.title = `Reorganizar por ${columna.label}`;  
        boton.setAttribute("aria-label", `Reorganizar por ${columna.label}`);  
        boton.onclick = (evento) =>  
          abrirMenuOrden(evento, tipo, columna, boton);  
        const resize = contenido.querySelector(".resize-handle");  
        contenido.insertBefore(boton, resize || null);  
      });  
    });  
  }  
 
  let manualCopiadoParaMoverId = "";  
 
  function cerrarMenuFilaKiris() {  
    document  
      .querySelectorAll(".row-copy-menu-kiris")  
      .forEach((menu) => menu.remove());  
  }  
 
  function estiloMenuFilaKiris(menu, x, y) {  
    Object.assign(menu.style, {  
      position: "fixed",  
      zIndex: "2600",  
      width: "248px",  
      padding: "8px",  
      background: "#FFFFFF",  
      color: "#333333",  
      border: "1px solid #D9D9D9",  
      borderTop: "4px solid #FF6C0C",  
      borderRadius: "12px",  
      boxShadow: "0 12px 34px rgba(0,0,0,.25)",  
    });  
    document.body.appendChild(menu);  
    const ancho = menu.offsetWidth;  
    const alto = menu.offsetHeight;  
    menu.style.left = `${Math.max(8, Math.min(x, innerWidth - ancho - 8))}px`;  
    menu.style.top = `${Math.max(8, Math.min(y, innerHeight - alto - 8))}px`;  
  }  
 
  function botonMenuFilaKiris(texto, principal = false) {  
    const boton = document.createElement("button");  
    boton.type = "button";  
    boton.textContent = texto;  
    Object.assign(boton.style, {  
      display: "block",  
      width: "100%",  
      margin: "0",  
      padding: "10px 11px",  
      background: principal ? "#FFF0E6" : "#FFFFFF",  
      color: principal ? "#B94700" : "#333333",  
      border: "0",  
      borderRadius: "8px",  
      fontWeight: principal ? "800" : "700",  
      textAlign: "left",  
      cursor: "pointer",  
    });  
    boton.onmouseenter = () => {  
      boton.style.background = "#FFD1B3";  
    };  
    boton.onmouseleave = () => {  
      boton.style.background = principal ? "#FFF0E6" : "#FFFFFF";  
    };  
    return boton;  
  }  
 
  function copiarFilaParaMover(manualId) {  
    if (!estado.manuales.some((manual) => manual.id === manualId)) return;  
    manualCopiadoParaMoverId = manualId;  
    document  
      .querySelectorAll("#tbodyManuales tr.fila-copiada-kiris")  
      .forEach((fila) => fila.classList.remove("fila-copiada-kiris"));  
    const fila = document.querySelector(  
      `#tbodyManuales tr[data-id="${CSS.escape(manualId)}"]`,  
    );  
    if (fila) {  
      fila.classList.add("fila-copiada-kiris");  
      fila.style.boxShadow = "inset 5px 0 0 #FF6C0C";  
    }  
    mostrarToast(  
      "Fila copiada. Vaya al destino, haga clic derecho y seleccione Insertar fila copiada aquí",  
    );  
  }  
 
  function insertarFilaCopiadaEn(destinoId) {  
    const origen = estado.manuales.findIndex(  
      (manual) => manual.id === manualCopiadoParaMoverId,  
    );  
    const destinoOriginal = estado.manuales.findIndex(  
      (manual) => manual.id === destinoId,  
    );  
    if (origen < 0 || destinoOriginal < 0) {  
      manualCopiadoParaMoverId = "";  
      mostrarToast("La fila copiada ya no está disponible");  
      return;  
    }  
    if (manualCopiadoParaMoverId === destinoId) {  
      mostrarToast("Seleccione una fila de destino diferente");  
      return;  
    }  
    const [movido] = estado.manuales.splice(origen, 1);  
    const destino = estado.manuales.findIndex(  
      (manual) => manual.id === destinoId,  
    );  
    estado.manuales.splice(destino, 0, movido);  
    manualCopiadoParaMoverId = "";  
    guardarEstado("Fila insertada y nuevo orden guardado");  
    renderManuales();  
  }  
 
  function cancelarFilaCopiada() {  
    manualCopiadoParaMoverId = "";  
    document  
      .querySelectorAll("#tbodyManuales tr.fila-copiada-kiris")  
      .forEach((fila) => {  
        fila.classList.remove("fila-copiada-kiris");  
        fila.style.boxShadow = "";  
      });  
    mostrarToast("Copia de fila cancelada");  
  }  
 
  function abrirMenuFilaKiris(evento, fila) {  
    evento.preventDefault();  
    evento.stopPropagation();  
    cerrarMenuFilaKiris();  
    const manualId = fila.dataset.id;  
    const menu = document.createElement("div");  
    menu.className = "row-copy-menu-kiris";  
 
    const titulo = document.createElement("div");  
    titulo.textContent = manualCopiadoParaMoverId  
      ? "Fila copiada"  
      : "Opciones de fila";  
    Object.assign(titulo.style, {  
      padding: "6px 10px 8px",  
      color: "#FF6C0C",  
      fontSize: "13px",  
      fontWeight: "800",  
    });  
    menu.appendChild(titulo);  
 
    const copiar = botonMenuFilaKiris(  
      "📋 Copiar fila para mover",  
      !manualCopiadoParaMoverId,  
    );  
    copiar.onclick = () => {  
      cerrarMenuFilaKiris();  
      copiarFilaParaMover(manualId);  
    };  
    menu.appendChild(copiar);  
 
    if (manualCopiadoParaMoverId) {  
      const insertar = botonMenuFilaKiris("↳ Insertar fila copiada aquí", true);  
      insertar.onclick = () => {  
        cerrarMenuFilaKiris();  
        insertarFilaCopiadaEn(manualId);  
      };  
      menu.appendChild(insertar);  
 
      const cancelar = botonMenuFilaKiris("✕ Cancelar copia");  
      cancelar.onclick = () => {  
        cerrarMenuFilaKiris();  
        cancelarFilaCopiada();  
      };  
      menu.appendChild(cancelar);  
    }  
 
    estiloMenuFilaKiris(menu, evento.clientX + 4, evento.clientY + 4);  
    menu.onclick = (e) => e.stopPropagation();  
  }  
 
  function habilitarCopiarInsertarFilas() {  
    document.querySelectorAll("#tbodyManuales tr[data-id]").forEach((fila) => {  
      fila.oncontextmenu = (evento) => abrirMenuFilaKiris(evento, fila);  
      if (fila.dataset.id === manualCopiadoParaMoverId) {  
        fila.classList.add("fila-copiada-kiris");  
        fila.style.boxShadow = "inset 5px 0 0 #FF6C0C";  
      }  
    });  
  }  
 
  function actualizarControles() {  
    agregarFlechasOrden();  
    habilitarCopiarInsertarFilas();  
  }  
 
  document.addEventListener("click", () => {  
    document  
      .querySelectorAll(".sort-menu-kiris")  
      .forEach((menu) => menu.remove());  
    cerrarMenuFilaKiris();  
  });  
  document.addEventListener("DOMContentLoaded", () => {  
    actualizarControles();  
    [  
      "theadManuales",  
      "theadTramites",  
      "theadVersiones",  
      "tbodyManuales",  
    ].forEach((id) => {  
      const nodo = $id(id);  
      if (nodo)  
        new MutationObserver(actualizarControles).observe(nodo, {  
          childList: true,  
          subtree: true,  
        });  
    });  
  });  
})();  
 
 


/* ===== KIRIS: eliminar un registro específico de Bitácora ===== */
function cerrarMenuRegistroBitacora() {
  document.getElementById("menuRegistroBitacoraKiris")?.remove();
}

function eliminarRegistroBitacora(registroId) {
  const indice = estado.bitacora.findIndex(
    (registro) => registro.id === registroId,
  );
  if (indice < 0) {
    mostrarToast("No fue posible localizar el registro.");
    return;
  }

  const eliminado = { ...estado.bitacora[indice] };
  estado.bitacora.splice(indice, 1);
  guardarEstado("");
  renderTodo();
  mostrarDeshacerEliminacion(
    "bitacora",
    [eliminado],
    [indice],
  );
}

function abrirMenuRegistroBitacora(evento, registroId) {
  cerrarMenuRegistroBitacora();

  const registro = estado.bitacora.find(
    (item) => item.id === registroId,
  );
  if (!registro) return;

  const menu = document.createElement("div");
  menu.id = "menuRegistroBitacoraKiris";
  menu.innerHTML = `
    <div style="padding:6px 10px 8px;color:#FF6C0C;font-size:13px;font-weight:800;">
      Opciones del registro
    </div>
    <button type="button" data-accion="editar">✏️ Editar registro</button>
    <button type="button" data-accion="eliminar">🗑️ Eliminar registro</button>
  `;

  Object.assign(menu.style, {
    position: "fixed",
    zIndex: "2800",
    width: "230px",
    padding: "8px",
    background: "#FFFFFF",
    color: "#333333",
    border: "1px solid #D9D9D9",
    borderTop: "4px solid #FF6C0C",
    borderRadius: "12px",
    boxShadow: "0 12px 34px rgba(0,0,0,.25)",
  });

  menu.querySelectorAll("button").forEach((boton) => {
    Object.assign(boton.style, {
      display: "block",
      width: "100%",
      margin: "0",
      padding: "10px 11px",
      background: "#FFFFFF",
      color: "#333333",
      border: "0",
      borderRadius: "8px",
      fontWeight: "700",
      textAlign: "left",
      cursor: "pointer",
    });
    boton.addEventListener("mouseenter", () => {
      boton.style.background = "#FFF0E6";
    });
    boton.addEventListener("mouseleave", () => {
      boton.style.background = "#FFFFFF";
    });
  });

  document.body.appendChild(menu);
  menu.style.left = `${Math.max(8, Math.min(evento.clientX + 4, innerWidth - menu.offsetWidth - 8))}px`;
  menu.style.top = `${Math.max(8, Math.min(evento.clientY + 4, innerHeight - menu.offsetHeight - 8))}px`;

  menu.addEventListener("click", (e) => e.stopPropagation());
  menu.querySelector('[data-accion="editar"]').addEventListener("click", () => {
    cerrarMenuRegistroBitacora();
    abrirBitacora(registroId);
  });
  menu.querySelector('[data-accion="eliminar"]').addEventListener("click", () => {
    cerrarMenuRegistroBitacora();
    eliminarRegistroBitacora(registroId);
  });
}

document.addEventListener("click", cerrarMenuRegistroBitacora);
document.addEventListener("scroll", cerrarMenuRegistroBitacora, true);


/* ===== ARCHIVADO CORREGIDO (integrado, sin dependencia de archivado.js) ===== */
"use strict";
/* Archivado integrado en app.js. Los históricos solo se consultan al abrir Ver archivados. */
const KIRIS_ARCHIVADO_TIPOS = {
  manuales: { singular: "manual", etiqueta: "Manuales", columnas: COLUMNAS_MANUALES },
  tramites: { singular: "tramite", etiqueta: "Trámites y requerimientos", columnas: COLUMNAS_TRAMITES },
};
let kirisArchivadosEnVista = null;
let kirisOperacionEnCurso = false;
let kirisConsultaActual = 0;

function kirisResumenRegistro(tipo, registro) {
  if (tipo !== "manuales") return { total: 1 };
  const estadoManual = calcularEstadoManual(registro);
  return { total: 1, publicados: Number(estadoManual === "Publicado"),
    enProceso: Number(estadoManual === "En proceso"), noIniciados: Number(estadoManual === "No iniciado"),
    prioridadAlta: Number(registro.prioridad === "Alta"),
    porTipo: { [registro.tipo || ""]: 1 } };
}
function kirisCambiarResumen(resumen, tipo, registros, signo) {
  const resultado = structuredClone(resumen || {});
  const r = resultado[tipo] ||= { total: 0 };
  for (const registro of registros) {
    const delta = kirisResumenRegistro(tipo, registro);
    for (const [clave, valor] of Object.entries(delta)) {
      if (clave === "porTipo") {
        r.porTipo ||= {};
        for (const [t, numero] of Object.entries(valor)) r.porTipo[t] = Math.max(0, (r.porTipo[t] || 0) + signo * numero);
      } else r[clave] = Math.max(0, (r[clave] || 0) + signo * valor);
    }
  }
  return resultado;
}
function kirisValidarParaArchivo(tipo, registros) {
  const incompletos = registros.filter(r => tipo === "manuales"
    ? !r.fechaPublicado
    : !["AMBOS IDIOMAS", "SOLO ESPAÑOL / NO APLICA INGLÉS"].includes(normalizarEstadoListo(r.listo).toUpperCase()));
  if (incompletos.length) throw new Error(`No es posible archivar ${incompletos.length} registro(s) sin finalizar. Manual: requiere fecha de publicación. Trámite: requiere ambos idiomas o español sin inglés aplicable.`);
}
function kirisActualizarInterfaz() {
  guardarEstado(""); renderTodo();
}
function kirisActivarOperacion(ocupado) {
  kirisOperacionEnCurso = ocupado;
  ["btnArchivarManuales", "btnArchivarTramites", "btnRestaurarArchivados", "btnGuardarNube"].forEach(id => {
    const boton = $(id); if (boton) boton.disabled = ocupado;
  });
}
async function kirisArchivarSeleccionados(tipo) {
  if (kirisOperacionEnCurso) return alert("Hay una operación en curso; espere a que termine.");
  if (!editorActivo) return alert("Debe activar el modo editor para archivar registros.");
  try {
    const cfg = KIRIS_ARCHIVADO_TIPOS[tipo];
    if (!cfg) throw new Error("Tipo de registro desconocido.");
    const ids = [...document.querySelectorAll(`.seleccion-${cfg.singular}:checked`)].map(x => String(x.dataset.id));
    const seleccionados = estado[tipo].filter(r => ids.includes(String(r.id)));
    if (!seleccionados.length || seleccionados.length !== new Set(ids).size) throw new Error("Seleccione uno o más registros válidos.");
    kirisValidarParaArchivo(tipo, seleccionados);
    if (!confirm(`¿Archivar ${seleccionados.length} ${cfg.etiqueta.toLowerCase()}? Se publicarán a la vez el histórico y los datos activos en GitHub.`)) return;
    kirisActivarOperacion(true);
    const siguientes = estado[tipo].filter(r => !ids.includes(String(r.id)));
    const resumen = kirisCambiarResumen(estado.resumenHistorico, tipo, seleccionados, 1);
    const paquete = { ...crearPaquetePublicado(), [tipo]: siguientes, resumenHistorico: resumen };
    await KirisStorage.cambiarArchivo(tipo, paquete, historial => {
      const ocupados = new Set(historial.map(r => String(r.id)));
      if (seleccionados.some(r => ocupados.has(String(r.id)))) throw new Error("Ya existe un ID seleccionado en el histórico. No se realizó ningún cambio.");
      const fechaArchivado = new Date().toISOString();
      return [...historial, ...seleccionados.map(r => ({ ...r, fechaArchivado }))];
    });
    estado[tipo] = siguientes;
    estado.resumenHistorico = resumen;
    localStorage.setItem(PUBLISHED_KEY, JSON.stringify(paquete));
    kirisActualizarInterfaz();
    mostrarToast(`${seleccionados.length} registro(s) archivado(s) y publicados`);
  } catch (error) { console.error(error); alert(`No se archivó ningún registro: ${error.message}`); }
  finally { kirisActivarOperacion(false); }
}
function kirisCerrarArchivados() {
  kirisConsultaActual++;
  kirisArchivadosEnVista = null;
  const modal = $("kirisArchivoModal"); if (modal) modal.hidden = true;
  const tbody = $("kirisArchivoFilas"); if (tbody) tbody.replaceChildren();
  const filtro = $("kirisArchivoBuscar"); if (filtro) filtro.value = "";
  const conteo = $("kirisArchivoCantidad"); if (conteo) conteo.textContent = "Consulta cerrada; histórico liberado de memoria.";
}
function kirisFiltrarArchivados() {
  const vista = kirisArchivadosEnVista;
  if (!vista) return [];
  const q = normalizar($("kirisArchivoBuscar").value);
  return !q ? vista.registros : vista.registros.filter(r =>
    Object.values(r).some(v => normalizar(typeof v === "object" ? JSON.stringify(v) : String(v ?? "")).includes(q)));
}
function kirisMostrarArchivados() {
  const vista = kirisArchivadosEnVista; if (!vista) return;
  const columnas = vista.tipo === "manuales"
    ? ["codigo", "titulo", "idioma", "tipo", "fechaPublicado", "fechaArchivado"]
    : ["requerimiento", "detalle", "listo", "fechaPublicado", "fechaArchivado"];
  const titulos = { codigo: "Código", titulo: "Título", idioma: "Idioma", tipo: "Tipo", fechaPublicado: "Publicado", fechaArchivado: "Archivado", requerimiento: "Requerimiento", detalle: "Detalle", listo: "Estado" };
  $("kirisArchivoCabecera").innerHTML = `<tr><th><input id="kirisArchivoSeleccionarTodos" type="checkbox" aria-label="Seleccionar los registros filtrados"></th>${columnas.map(k => `<th>${escaparHTML(titulos[k])}</th>`).join("")}</tr>`;
  const filtrados = kirisFiltrarArchivados();
  $("kirisArchivoFilas").innerHTML = filtrados.length ? filtrados.map(r =>
    `<tr><td><input class="kirisArchivoSeleccion" type="checkbox" data-id="${escaparHTML(r.id)}"></td>${columnas.map(k => `<td>${escaparHTML(r[k] ?? "")}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${columnas.length + 1}">No hay registros con ese filtro.</td></tr>`;
  $("kirisArchivoCantidad").textContent = `${filtrados.length} de ${vista.registros.length} registros archivados`;
}
async function kirisVerArchivados(tipo) {
  if (kirisOperacionEnCurso) return alert("Hay una operación en curso; espere a que termine.");
  if (!(tipo in KIRIS_ARCHIVADO_TIPOS)) return alert("Tipo de histórico no válido.");
  kirisCerrarArchivados();
  const consulta = kirisConsultaActual;
  const abrir = $("kirisArchivoModal");
  $("kirisArchivoTitulo").textContent = `Histórico: ${KIRIS_ARCHIVADO_TIPOS[tipo].etiqueta}`;
  $("kirisArchivoCantidad").textContent = "Cargando histórico desde GitHub...";
  abrir.hidden = false;
  try {
    const registros = await KirisStorage.cargarArchivados(tipo);
    if (abrir.hidden || consulta !== kirisConsultaActual) return;
    kirisArchivadosEnVista = { tipo, registros };
    kirisMostrarArchivados();
  } catch (error) {
    console.error(error); $("kirisArchivoCantidad").textContent = `Error: ${error.message}`;
  }
}
function kirisExportarArchivados() {
  const vista = kirisArchivadosEnVista;
  if (!vista) return mostrarToast("Primero consulte el histórico.");
  const filas = kirisFiltrarArchivados();
  if (!filas.length) return mostrarToast("No hay datos para exportar.");
  const columnas = KIRIS_ARCHIVADO_TIPOS[vista.tipo].columnas.filter(c => !c.especial && !c.calculado);
  const hojas = filas.map(r => Object.fromEntries([...columnas.map(c => [c.label, r[c.key] ?? ""]), ["Fecha de archivado", r.fechaArchivado || ""]]));
  if (typeof XLSX === "undefined") return mostrarToast("Excel no está disponible.");
  const libro = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(libro, XLSX.utils.json_to_sheet(hojas), "Archivados");
  XLSX.writeFile(libro, `${vista.tipo}_archivados_${fechaISOHoy()}.xlsx`);
}
async function kirisRestaurarArchivados() {
  const vista = kirisArchivadosEnVista;
  if (!vista) return alert("Abra primero Ver archivados.");
  if (kirisOperacionEnCurso) return alert("Hay una operación en curso; espere a que termine.");
  if (!editorActivo) return alert("Debe activar el modo editor para restaurar registros.");
  const ids = [...$("kirisArchivoFilas").querySelectorAll(".kirisArchivoSeleccion:checked")].map(c => c.dataset.id);
  if (!ids.length) return mostrarToast("Seleccione al menos un archivado.");
  const elegidos = vista.registros.filter(r => ids.includes(String(r.id)));
  if (!confirm(`¿Restaurar ${elegidos.length} registro(s) a ${vista.tipo}? Se actualizarán ambos JSON en un solo commit.`)) return;
  kirisActivarOperacion(true);
  try {
    const existentes = new Set(estado[vista.tipo].map(r => String(r.id)));
    if (elegidos.length !== ids.length || elegidos.some(r => existentes.has(String(r.id)))) throw new Error("ID faltante o ya activo. No se restauró nada.");
    const restaurados = elegidos.map(({ fechaArchivado, ...r }) => r);
    const siguientes = [...estado[vista.tipo], ...restaurados];
    const resumen = kirisCambiarResumen(estado.resumenHistorico, vista.tipo, restaurados, -1);
    const paquete = { ...crearPaquetePublicado(), [vista.tipo]: siguientes, resumenHistorico: resumen };
    await KirisStorage.cambiarArchivo(vista.tipo, paquete, historial => {
      const mapa = new Map(historial.map(r => [String(r.id), r]));
      if (elegidos.some(r => !mapa.has(String(r.id)) || JSON.stringify(mapa.get(String(r.id))) !== JSON.stringify(r)))
        throw new Error("El histórico cambió desde la consulta. Ciérrelo y vuelva a abrirlo.");
      return historial.filter(r => !ids.includes(String(r.id)));
    });
    estado[vista.tipo] = siguientes;
    estado.resumenHistorico = resumen;
    localStorage.setItem(PUBLISHED_KEY, JSON.stringify(paquete));
    kirisActualizarInterfaz();
    kirisCerrarArchivados();
    mostrarToast(`${restaurados.length} registro(s) restaurado(s) y publicados`);
  } catch (error) { console.error(error); alert(`No se restauró ningún registro: ${error.message}`); }
  finally { kirisActivarOperacion(false); }
}
// Delegación robusta: responde incluso si KIRIS vuelve a dibujar la barra de botones.
// Se instala al ejecutar este archivo (sin esperar otro DOMContentLoaded).
document.addEventListener("click", (evento) => {
  const boton = evento.target?.closest?.("button");
  if (!boton) return;
  const acciones = {
    btnArchivarManuales: () => kirisArchivarSeleccionados("manuales"),
    btnArchivarTramites: () => kirisArchivarSeleccionados("tramites"),
    btnVerArchivadosManuales: () => kirisVerArchivados("manuales"),
    btnVerArchivadosTramites: () => kirisVerArchivados("tramites"),
    btnCerrarArchivados: kirisCerrarArchivados,
    btnExportarArchivados: kirisExportarArchivados,
    btnRestaurarArchivados: kirisRestaurarArchivados,
  };
  if (Object.prototype.hasOwnProperty.call(acciones, boton.id)) {
    evento.preventDefault();
    acciones[boton.id]();
  }
});
document.addEventListener("click", e => {
  if (e.target?.id === "kirisArchivoModal") kirisCerrarArchivados();
});
document.addEventListener("input", e => {
  if (e.target?.id === "kirisArchivoBuscar") kirisMostrarArchivados();
});
document.addEventListener("change", e => {
  if (e.target?.id === "kirisArchivoSeleccionarTodos") {
    $("kirisArchivoFilas")?.querySelectorAll(".kirisArchivoSeleccion").forEach(c => c.checked = e.target.checked);
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("kirisArchivoModal") && !$("kirisArchivoModal").hidden) kirisCerrarArchivados();
});
