import Image from "next/image";

interface Props {
  titulo: string;
  descripcion?: React.ReactNode;
  children: React.ReactNode;
}

// Marco común de las pantallas sin barra de sesión (ingreso, recuperación, contraseña, sin acceso):
// fondo azul de la marca y tarjeta blanca con el logo del cliente y la franja naranja.
export default function MarcoAcceso({ titulo, descripcion, children }: Props) {
  return (
    <main className="flex flex-1 items-center justify-center bg-linear-to-b from-marca-700 to-marca-950 px-4 py-8">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl">
        <div aria-hidden="true" className="h-1.5 bg-acento-500" />
        <div className="flex flex-col p-6">
          <Image
            src="/marca/logo-aerotaxi.png"
            alt="AeroTaxi Express"
            width={818}
            height={523}
            priority
            className="mx-auto h-auto w-44"
          />
          <h1 className="mt-5 text-xl font-bold text-marca-700">{titulo}</h1>
          {descripcion && <p className="mt-1 text-sm text-slate-700">{descripcion}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </main>
  );
}
