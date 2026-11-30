// Datos que «Mis viajes» entrega a sus componentes (serializables: fechas en ISO 8601).
import type { EstadoViaje } from "@/components/calendario/tipos";

export interface ViajeConductor {
  viaje_id: number;
  cotizacion_id: number;
  franja_inicio: string;
  franja_fin: string;
  // RN-06: monto congelado
  tarifa: number;
  estado: EstadoViaje;
  km_reales: number | null;
  completado_at: string | null;
  destino_texto: string | null;
  distancia_km: number | null;
}
