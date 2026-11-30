"use client";

// Navegación del Taxista Administrador: Cotizar, Calendario Maestro, Historial y Conductores
// (HU04, HU05, HU07; CU05 → CU08, CU06, CU10)
import Link from "next/link";
import { usePathname } from "next/navigation";

const SECCIONES = [
  { href: "/cotizar", texto: "Cotizar" },
  { href: "/calendario", texto: "Calendario" },
  { href: "/historial", texto: "Historial" },
  { href: "/conductores", texto: "Conductores" },
];

export default function NavegacionAdmin() {
  const ruta = usePathname();

  return (
    <nav aria-label="Secciones del administrador" className="w-full border-b border-slate-200 bg-white px-2 sm:px-4">
      {/* A 375 px las cuatro pestañas caben en una fila (texto de 14 px); desde sm, 16 px */}
      <ul className="mx-auto flex max-w-7xl overflow-x-auto sm:gap-1">
        {SECCIONES.map(({ href, texto }) => {
          const actual = ruta === href || ruta.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1 sm:flex-none">
              <Link
                href={href}
                aria-current={actual ? "page" : undefined}
                className={`flex min-h-12 items-center justify-center border-b-4 px-2 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-marca-600 sm:px-4 sm:text-base ${
                  actual
                    ? "border-acento-500 text-marca-700"
                    : "border-transparent text-slate-700 hover:border-marca-200 hover:text-marca-700"
                }`}
              >
                {texto}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
