"use client";

import { useActionState } from "react";
import { boton, campo, etiqueta } from "@/components/ui/estilos";
import { definirContrasena, type EstadoContrasena } from "@/lib/auth/acciones";
import { LARGO_MAXIMO_CONTRASENA, LARGO_MINIMO_CONTRASENA } from "@/lib/auth/recuperacion";

const ESTADO_INICIAL: EstadoContrasena = { error: null };

export default function FormularioContrasena() {
  const [estado, accion, enviando] = useActionState(definirContrasena, ESTADO_INICIAL);

  return (
    <form action={accion} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="nueva" className={etiqueta}>
          Nueva contraseña
        </label>
        <input
          id="nueva"
          name="nueva"
          type="password"
          autoComplete="new-password"
          minLength={LARGO_MINIMO_CONTRASENA}
          maxLength={LARGO_MAXIMO_CONTRASENA}
          required
          aria-describedby="ayuda-contrasena"
          className={campo}
        />
        <p id="ayuda-contrasena" className="text-sm text-slate-600">
          Al menos {LARGO_MINIMO_CONTRASENA} caracteres.
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="confirmacion" className={etiqueta}>
          Repite la contraseña
        </label>
        <input
          id="confirmacion"
          name="confirmacion"
          type="password"
          autoComplete="new-password"
          minLength={LARGO_MINIMO_CONTRASENA}
          maxLength={LARGO_MAXIMO_CONTRASENA}
          required
          className={campo}
        />
      </div>

      <p role="alert" className="min-h-5 text-sm font-medium text-red-700">
        {estado.error}
      </p>

      <button
        type="submit"
        disabled={enviando}
        className={boton.destacado}
      >
        {enviando ? "Guardando…" : "Guardar contraseña"}
      </button>
    </form>
  );
}
