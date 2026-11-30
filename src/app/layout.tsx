import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Solo para títulos (h1, h2): calza con el logotipo de la marca
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "AeroTaxi Express",
  description: "Central de despacho digital para taxistas del Aeropuerto SCL",
  icons: {
    icon: [
      { url: "/marca/favicon.ico", sizes: "16x16 32x32" },
      { url: "/marca/icono-32.png", sizes: "32x32", type: "image/png" },
      { url: "/marca/icono-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/marca/icono-180.png", sizes: "180x180", type: "image/png" }],
  },
};

// <meta name="color-scheme" content="light">: el navegador no aplica su tema oscuro antes de cargar el CSS
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#02407A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
