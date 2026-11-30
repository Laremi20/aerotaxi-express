import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import MarcoAcceso from "@/components/ui/MarcoAcceso";
import { enlace } from "@/components/ui/estilos";
import { obtenerSesion } from "@/lib/auth/sesion";
import { MENSAJE_ENLACE_INVALIDO } from "@/lib/auth/recuperacion";
import FormularioLogin from "./FormularioLogin";

export const metadata: Metadata = { title: "Iniciar sesión · AeroTaxi Express" };

interface Props {
  searchParams: Promise<{ error?: string | string[] }>;
}

// CU11 Iniciar sesión (HU08); flujo alternativo «contraseña olvidada» en /recuperar
export default async function PaginaLogin({ searchParams }: Props) {
  if (await obtenerSesion()) redirect("/");
  const { error } = await searchParams;

  return (
    <MarcoAcceso titulo="Iniciar sesión" descripcion="Central de despacho · Aeropuerto SCL">
      {/* Viene de /auth/confirmar con un enlace vencido, usado o incompleto */}
      {error === "enlace" && (
        <p role="alert" className="mb-4 rounded-xl border border-amber-700 bg-amber-50 p-3 text-sm font-semibold text-amber-900">
          {MENSAJE_ENLACE_INVALIDO}
        </p>
      )}
      <FormularioLogin />
      <p className="mt-4 text-center text-sm">
        <Link href="/recuperar" className={`inline-flex min-h-11 items-center ${enlace}`}>
          ¿Olvidaste tu contraseña?
        </Link>
      </p>
    </MarcoAcceso>
  );
}
