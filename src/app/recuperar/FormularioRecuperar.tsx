"use client";

import { useActionState } from "react";
import { boton, campo, etiqueta } from "@/components/ui/estilos";
import { solicitarRecuperacion, type EstadoRecuperacion } from "@/lib/auth/acciones";

const ESTADO_INICIAL: EstadoRecuperacion = { mensaje: null, error: null };

export default function FormularioRecuperar() {
  const [estado, accion, enviando] = useActionState(solicitarRecuperacion, ESTADO_INICIAL);

  return (
    <form action={accion} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className={etiqueta}>
          Correo electrónico
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={campo} />
      </div>

      <div aria-live="polite" className="min-h-5 text-sm font-medium">
        {estado.mensaje && <p className="rounded-xl bg-green-50 p-3 text-green-800">{estado.mensaje}</p>}
        {estado.error && (
          <p role="alert" className="text-red-700">
            {estado.error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={enviando}
        className={boton.destacado}
      >
        {enviando ? "Enviando…" : "Enviar enlace"}
      </button>
    </form>
  );
}
