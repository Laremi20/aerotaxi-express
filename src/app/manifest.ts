import type { MetadataRoute } from "next";

// Ícono de la app al agregarla a la pantalla de inicio del teléfono
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AeroTaxi Express",
    short_name: "AeroTaxi",
    description: "Central de despacho digital para taxistas del Aeropuerto SCL",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#02407A",
    lang: "es",
    icons: [
      { src: "/marca/icono-192.png", sizes: "192x192", type: "image/png" },
      { src: "/marca/icono-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
