// Identidad visual común de AeroTaxi Express: azul de la marca (marca-700 = #02407A) y naranja (acento-500 =
// #FA8A18). El naranja nunca va como texto sobre blanco (2,4:1): solo como fondo con texto marca-950
// (7,3:1), borde o franja. Todos los controles miden al menos 44 px de alto y tienen foco visible.

const baseBoton =
  "flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-600 disabled:cursor-not-allowed disabled:opacity-50";

export const boton = {
  // Acción principal de cada pantalla (confirmar, asignar, iniciar sesión…)
  destacado: `${baseBoton} bg-acento-500 text-marca-950 hover:bg-acento-600`,
  // Acciones importantes que no son la principal (filtrar, ir, reactivar…)
  primario: `${baseBoton} bg-marca-700 text-white hover:bg-marca-800`,
  secundario: `${baseBoton} border border-slate-300 bg-white text-marca-900 hover:border-marca-300 hover:bg-marca-50`,
  peligro: `${baseBoton} bg-red-700 text-white hover:bg-red-800`,
  peligroBorde: `${baseBoton} border border-red-700 bg-white text-red-800 hover:bg-red-50`,
};

// Botones del conductor (uso con una mano): al menos 48 px, texto grande
const baseBotonGrande =
  "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-lg font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-700 disabled:cursor-not-allowed";

export const botonGrande = {
  destacado: `${baseBotonGrande} bg-acento-500 text-marca-950 hover:bg-acento-600 disabled:bg-slate-300 disabled:text-slate-800`,
  secundario: `${baseBotonGrande} border-2 border-marca-700 bg-white text-marca-900 hover:bg-marca-50`,
};

export const campo =
  "min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-marca-600 disabled:bg-slate-100 aria-invalid:border-red-700";

export const etiqueta = "text-sm font-semibold text-slate-800";

export const tarjeta = "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm";

export const tituloPagina = "text-2xl font-bold text-marca-700";

export const tituloSeccion = "text-lg font-bold text-marca-900";

export const enlace =
  "font-semibold text-marca-700 underline underline-offset-2 hover:text-marca-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-600";
