import Image from "next/image";
import BotonCerrarSesion from "./BotonCerrarSesion";

interface Props {
  titulo: string;
  nombre: string | null;
}

// Barra superior con el logo del cliente y una franja naranja de la marca
export default function BarraSesion({ titulo, nombre }: Props) {
  return (
    <header className="w-full border-t-4 border-b border-t-acento-500 border-b-slate-200 bg-white px-4 py-2">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <Image
          src="/marca/logo-aerotaxi.png"
          alt="AeroTaxi Express"
          width={818}
          height={523}
          priority
          className="h-12 w-auto shrink-0 sm:h-14"
        />
        <div className="min-w-0 border-l border-slate-200 pl-3">
          <p className="text-sm leading-tight font-bold text-marca-700">{titulo}</p>
          {nombre && <p className="truncate text-sm leading-tight text-slate-700">{nombre}</p>}
        </div>
        <div className="ml-auto shrink-0">
          <BotonCerrarSesion />
        </div>
      </div>
    </header>
  );
}
