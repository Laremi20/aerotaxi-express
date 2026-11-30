import { cerrarSesion } from "@/lib/auth/acciones";
import { boton } from "@/components/ui/estilos";

export default function BotonCerrarSesion() {
  return (
    <form action={cerrarSesion}>
      <button type="submit" className={`${boton.secundario} px-3 text-sm whitespace-nowrap`}>
        Cerrar sesión
      </button>
    </form>
  );
}
