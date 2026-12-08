// ============================================================
// CONFIGURACIÓN DEL SITIO
// Editá estos valores y se actualizan en toda la web.
// ============================================================

export const SITE = {
  // Nombre de la app — placeholder, reemplazalo por el definitivo.
  appName: "Carpintelab",
  tagline: "Presupuestos de aberturas de aluminio, listos en minutos",

  // Número de WhatsApp en formato internacional, sin espacios ni signos.
  whatsappNumber: "+59893866808",

  // URL pública del sitio (sin barra final). Se usa para canonical y OG.
  url: "https://carpintelab.sytes.net",

  // Imagen para compartir en redes (1200x630, ruta pública absoluta).
  ogImage: "/og.png",

  // Mensajes predefinidos según el botón que se use.
  whatsappMessages: {
    trial: "Hola! Quiero pedir la prueba gratuita de Carpintelab.",
    contact: "Hola! Quiero más información sobre Carpintelab.",
    buy: "Hola! Quiero conseguir Carpintelab para mi carpintería.",
  },

  email: "pinodev.uy@gmail.com",

  // Descargas: repo PÚBLICO que solo contiene los releases (el código queda privado).
  // Los archivos de cada release tienen que llamarse SIEMPRE igual (sin versión),
  // así el enlace «latest/download» baja la última versión sin tocar la web.
  releasesRepo: "Pino3001/Carpintelab-releases",
  downloads: {
    android: "Carpintelab.apk",
    windows: "Carpintelab.msi",
  },
};

export function downloadLink(file: string) {
  return `https://github.com/${SITE.releasesRepo}/releases/latest/download/${file}`;
}

export function waLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}
