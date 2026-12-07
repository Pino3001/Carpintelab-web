# Carpintelab web

Landing estática en Astro 7 (sin frameworks UI, sin Tailwind) para la app Carpintelab
(presupuestos de aberturas de aluminio). Una sola página: `src/pages/index.astro`.

## Mapa del proyecto

- `src/config.ts` — datos del sitio (nombre, WhatsApp, URL, email) y `waLink()`. Usar siempre esto, no hardcodear.
- `src/layouts/BaseLayout.astro` — `<head>`, meta/OG, importa `global.css`.
- `src/components/` — una sección por archivo: Header, Hero, About, Features, HowItWorks, Mockups, Contact, Footer.
  Auxiliares: HeroWindow (ventana animada del Hero), NuevaAbertura (maqueta en About), PDFmockup (en Mockups),
  WhatsAppIcon (ícono reutilizable, prop `size`), AppMockup, DesktopApp.
- `src/styles/global.css` — variables de color, tipografía y estilos compartidos.
- `src/scripts/reveal.js` — animaciones al hacer scroll.
- `documents/guia-web.md` — guía de marca (paleta, tono, tipografía). Consultarla solo para decisiones de diseño o textos.

## Reglas para ahorrar tokens

- No leer `node_modules/`, `dist/`, `.astro/`, `package-lock.json` ni los SVG de `src/assets/` (logos de ~40 KB, solo se importan con `?url`).
- Leer solo el componente afectado; usar `grep` o lecturas parciales (offset/limit) en archivos grandes:
  `NuevaAbertura.astro`, `PDFmockup.astro`, `HeroWindow.astro`, `Mockups.astro`, `global.css`.
- Para cambios puntuales usar ediciones, no reescribir archivos completos.
- No releer un archivo después de editarlo.
- No correr `npm run build` ni levantar el servidor salvo que se pida verificar.
- Respuestas breves; no resumir el diff al final salvo que se pida.

## Convenciones

- Textos en español rioplatense con voseo («configurá», «exportá»), vocabulario del oficio.
- Paleta: azul marino `#1E3A8A` (marca), verde `#10B981` (acción principal), fondo `#EBEDEF`, texto `#334155`. Siempre modo claro.
- Esquinas redondeadas (12 px tarjetas/botones), sin degradados.
- Estilos de un componente en su `<style>` propio; lo compartido va en `global.css`.

## Desarrollo

Servidor en background: `astro dev --background` (gestionar con `astro dev stop|status|logs`).
Docs de Astro: https://docs.astro.build
