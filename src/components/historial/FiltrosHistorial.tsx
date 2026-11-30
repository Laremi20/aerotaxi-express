// Filtros del Historial (CU10 paso 2). Formulario GET: los filtros quedan en la URL (searchParams),
// se pueden compartir o volver atrás, y funciona sin JavaScript.
import Form from "next/form";
import { IconoLupa } from "@/components/iconos";
import { boton, campo } from "@/components/ui/estilos";
import { MAX_DIAS_RANGO } from "@/lib/historial/rango";
import { ESTADOS_VIAJE, ETIQUETA_ESTADO, type EstadoViaje } from "@/lib/historial/tipos";

export interface OpcionConductor {
  driver_id: string;
  etiqueta: string;
}

interface Props {
  desde: string;
  hasta: string;
  estado: EstadoViaje | null;
  conductor: string | null;
  conductores: OpcionConductor[];
}
const claseEtiqueta = "flex min-w-0 flex-col gap-1 text-sm font-semibold text-slate-800";

export default function FiltrosHistorial({ desde, hasta, estado, conductor, conductores }: Props) {
  return (
    <Form
      action="/historial"
      // Al navegar con otros filtros, los campos toman los valores de la URL
      key={`${desde}|${hasta}|${estado ?? ""}|${conductor ?? ""}`}
      aria-label="Filtros del historial"
      className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_2fr_auto] lg:items-end"
    >
      <label className={claseEtiqueta}>
        Desde
        <input type="date" name="desde" defaultValue={desde} required className={campo} />
      </label>
      <label className={claseEtiqueta}>
        Hasta
        <input type="date" name="hasta" defaultValue={hasta} required className={campo} />
      </label>
      <label className={claseEtiqueta}>
        Estado
        <select name="estado" defaultValue={estado ?? ""} className={campo}>
          <option value="">Todos</option>
          {ESTADOS_VIAJE.map((e) => (
            <option key={e} value={e}>
              {ETIQUETA_ESTADO[e]}
            </option>
          ))}
        </select>
      </label>
      <label className={claseEtiqueta}>
        Conductor
        <select name="conductor" defaultValue={conductor ?? ""} className={campo}>
          <option value="">Todos</option>
          {conductores.map((c) => (
            <option key={c.driver_id} value={c.driver_id}>
              {c.etiqueta}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className={boton.primario}
      >
        <IconoLupa />
        Filtrar
      </button>
      <p className="text-sm text-slate-600 sm:col-span-2 lg:col-span-5">
        Rango máximo: {MAX_DIAS_RANGO} días. Sin fechas se muestra el día de hoy.
      </p>
    </Form>
  );
}
