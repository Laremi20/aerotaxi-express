import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MarcoAcceso from "@/components/ui/MarcoAcceso";
import { obtenerSesion } from "@/lib/auth/sesion";
import FormularioContrasena from "./FormularioContrasena";

export const metadata: Metadata = { title: "Definir contraseña · AeroTaxi Express" };

// Nueva contraseña con la sesión que abrió /auth/confirmar (recuperación) o, en HU04/P10, la del
// conductor que ingresó con la contraseña temporal que le dio el administrador (exigirRol lo envía aquí).
// Exige sesión, pero no un rol.
export default async function PaginaDefinirContrasena() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login?error=enlace");

  return (
    <MarcoAcceso
      titulo="Definir contraseña"
      descripcion={
        sesion.debeCambiarContrasena
          ? "Por seguridad, reemplaza la contraseña temporal que te entregó el administrador."
          : "Elige una contraseña nueva para tu cuenta."
      }
    >
      <FormularioContrasena />
    </MarcoAcceso>
  );
}
