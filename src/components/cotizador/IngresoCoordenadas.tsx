"use client";

// Destino por coordenadas cuando el mapa de Google no está disponible (p. ej., Preview de Vercel, donde la
// llave de navegador no está autorizada). La cotización sigue por /api/rutas, sin place_id.
import { useId, useState } from "react";
import { IconoCheck } from "@/components/iconos";
import { boton, campo, etiqueta } from "@/components/ui/estilos";
import { interpretarCoordenadasManuales } from "@/lib/cotizador/coordenadas";
import type { Coordenada } from "@/lib/tarifa/geo";

interface Props {
  deshabilitado: boolean;
  onInteraccion: () => void;
  onFijar: (punto: Coordenada) => void;
}

export default function IngresoCoordenadas({ deshabilitado, onInteraccion, onFijar }: Props) {
  const idCampo = useId();
  const idAyuda = useId();
  const idError = useId();
  const [texto, setTexto] = useState("");
  const [error, setError] = useState<string | null>(null);

  const fijar = (evento: React.FormEvent) => {
    evento.preventDefault();
    const punto = interpretarCoordenadasManuales(texto);
    if (!punto) {
      setError("Escribe latitud y longitud con punto decimal, p. ej.: -33.4170, -70.6060.");
      return;
    }
    setError(null);
    onFijar(punto);
  };

  return (
    <form onSubmit={fijar} className="flex flex-col gap-1">
      <label htmlFor={idCampo} className={etiqueta}>
        Coordenadas del destino
      </label>
      <div className="flex gap-2">
        <input
          id={idCampo}
          type="text"
          inputMode="decimal"
          value={texto}
          onChange={(evento) => {
            onInteraccion();
            setTexto(evento.target.value);
          }}
          aria-describedby={error ? `${idAyuda} ${idError}` : idAyuda}
          aria-invalid={error !== null}
          autoComplete="off"
          spellCheck={false}
          disabled={deshabilitado}
          placeholder="-33.4170, -70.6060"
          className={`${campo} flex-1`}
        />
        <button
          type="submit"
          disabled={deshabilitado}
          className={`${boton.primario} min-w-11`}
        >
          <IconoCheck />
          <span>Usar</span>
        </button>
      </div>
      <p id={idAyuda} className="text-sm text-slate-600">
        En Google Maps, mantén presionado el punto de destino y copia las coordenadas que aparecen.
      </p>
      <p id={idError} role="alert" className="text-sm font-semibold text-red-800 empty:hidden">
        {error}
      </p>
    </form>
  );
}
