// Tipos y estilos del Gestor de Conductores (HU04; CU06)
import type { EstadoDisponibilidad } from "@/components/calendario/tipos";
import { campo } from "@/components/ui/estilos";

export interface ConductorGestor {
  driver_id: string;
  nombre: string;
  patente: string;
  contacto: string;
  email: string;
  estado_disponibilidad: EstadoDisponibilidad;
  is_active: boolean;
}

export const claseCampo = campo;
