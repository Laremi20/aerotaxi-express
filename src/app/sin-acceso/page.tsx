import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MarcoAcceso from "@/components/ui/MarcoAcceso";
import { obtenerSesion } from "@/lib/auth/sesion";
import { rutaInicio } from "@/lib/auth/rol";
import BotonCerrarSesion from "@/components/sesion/BotonCerrarSesion";

export const metadata: Metadata = { title: "Sin acceso · AeroTaxi Express" };

// Usuario autenticado sin flota ni perfil de conductor activo (HU08)
export default async function SinAcceso() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");
  if (sesion.rol) redirect(rutaInicio(sesion.rol));

  return (
    <MarcoAcceso
      titulo="Sin acceso"
      descripcion="Tu cuenta no administra una flota ni tiene un perfil de conductor activo. Pide al administrador de tu flota que revise tu acceso."
    >
      <BotonCerrarSesion />
    </MarcoAcceso>
  );
}
