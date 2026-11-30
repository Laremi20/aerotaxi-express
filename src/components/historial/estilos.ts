// Presentación compartida del Historial
import { fechaLocal } from "@/lib/calendario/zona";
import type { EstadoViaje } from "@/lib/historial/tipos";
import { boton } from "@/components/ui/estilos";

// El color acompaña al texto del estado, nunca lo reemplaza (WCAG 1.4.1)
export const CLASE_ESTADO: Record<EstadoViaje, string> = {
  ASIGNADO: "bg-marca-100 text-marca-900",
  ACTIVO: "bg-amber-100 text-amber-950",
  COMPLETADO: "bg-green-100 text-green-900",
  CANCELADO: "bg-slate-200 text-slate-800",
};

// 25/11/2026 en hora de Santiago
export function fechaVisible(iso: string): string {
  const [anio, mes, dia] = fechaLocal(new Date(iso)).split("-");
  return `${dia}/${mes}/${anio}`;
}

export const claseBotonSecundario = boton.secundario;
