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
};

export function waLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}
