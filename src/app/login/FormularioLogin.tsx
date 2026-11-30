"use client";

import { useActionState } from "react";
import { boton, campo, etiqueta } from "@/components/ui/estilos";
import { iniciarSesion, type EstadoLogin } from "@/lib/auth/acciones";

const ESTADO_INICIAL: EstadoLogin = { error: null };

export default function FormularioLogin() {
  const [estado, accion, enviando] = useActionState(iniciarSesion, ESTADO_INICIAL);

  return (
    <form action={accion} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className={etiqueta}>
          Correo electrónico
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={campo} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className={etiqueta}>
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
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
        {enviando ? "Ingresando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}
