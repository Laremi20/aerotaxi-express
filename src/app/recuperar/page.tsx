import type { Metadata } from "next";
import Link from "next/link";
import MarcoAcceso from "@/components/ui/MarcoAcceso";
import { enlace } from "@/components/ui/estilos";
import FormularioRecuperar from "./FormularioRecuperar";

export const metadata: Metadata = { title: "Recuperar contraseña · AeroTaxi Express" };

// CU11, flujo alternativo «contraseña olvidada»: envío del enlace de recuperación por correo
export default function PaginaRecuperar() {
  return (
    <MarcoAcceso
      titulo="Recuperar contraseña"
      descripcion="Escribe el correo de tu cuenta y te enviaremos un enlace para definir una contraseña nueva."
    >
      <FormularioRecuperar />
      <p className="mt-4 text-center text-sm">
        <Link href="/login" className={`inline-flex min-h-11 items-center ${enlace}`}>
          Volver a iniciar sesión
        </Link>
      </p>
    </MarcoAcceso>
  );
}
