// Pruebas de las cabeceras HTTP de seguridad definidas en next.config.ts (HU09).
// Vive en src/ porque Vitest solo incluye src/**/*.test.ts.
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

async function cabeceras() {
  const reglas = await nextConfig.headers!();
  expect(reglas).toHaveLength(1);
  expect(reglas[0].source).toBe("/(.*)");
  return Object.fromEntries(reglas[0].headers.map(({ key, value }) => [key, value]));
}

describe("next.config: cabeceras de seguridad", () => {
  it("aplica las cabeceras fijas a todas las rutas", async () => {
    const h = await cabeceras();
    expect(h["X-Content-Type-Options"]).toBe("nosniff");
    expect(h["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["X-Frame-Options"]).toBe("DENY");
    expect(h["Permissions-Policy"]).toBe("camera=(), microphone=(), geolocation=(self)");
    expect(h["Strict-Transport-Security"]).toBe("max-age=63072000; includeSubDomains");
  });

  it("envía la CSP solo en modo reporte, nunca la que bloquea", async () => {
    const h = await cabeceras();
    expect(h["Content-Security-Policy-Report-Only"]).toBeDefined();
    expect(h["Content-Security-Policy"]).toBeUndefined();
  });

  it("la CSP permite Google Maps y Supabase (también Realtime por wss) y prohíbe incrustar la app", async () => {
    const csp = (await cabeceras())["Content-Security-Policy-Report-Only"];
    const directivas = Object.fromEntries(
      csp.split("; ").map((d) => {
        const [nombre, ...valores] = d.split(" ");
        return [nombre, valores];
      })
    );
    expect(directivas["default-src"]).toEqual(["'self'"]);
    expect(directivas["script-src"]).toEqual(
      expect.arrayContaining(["https://maps.googleapis.com", "https://maps.gstatic.com"])
    );
    expect(directivas["connect-src"]).toEqual(
      expect.arrayContaining(["https://*.supabase.co", "wss://*.supabase.co", "https://*.googleapis.com"])
    );
    expect(directivas["img-src"]).toEqual(
      expect.arrayContaining(["https://*.googleapis.com", "https://*.gstatic.com", "https://*.google.com"])
    );
    expect(directivas["frame-ancestors"]).toEqual(["'none'"]);
    expect(directivas["base-uri"]).toEqual(["'self'"]);
    expect(directivas["form-action"]).toEqual(["'self'"]);
  });
});
