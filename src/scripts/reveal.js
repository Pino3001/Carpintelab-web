// Estrategia a prueba de fallos: el CSS muestra todo por defecto.
// Acá, al cargar, marcamos como "reveal-pending" (oculto) SOLO a los
// elementos que ya están debajo del pliegue, y los observamos para
// animarlos cuando entren en pantalla. Lo que ya es visible al cargar
// nunca se oculta, así que un fallo de JS o del observer jamás deja
// contenido invisible.
const targets = document.querySelectorAll("[data-reveal], [data-reveal-group]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const toObserve = [];

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.92;
    if (!alreadyInView) {
      el.classList.add("reveal-pending");
      toObserve.push(el);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  toObserve.forEach((el) => observer.observe(el));

  // Red de seguridad: si por lo que sea el observer no revela algo,
  // no dejamos contenido oculto para siempre.
  window.setTimeout(() => {
    document.querySelectorAll(".reveal-pending").forEach((el) => {
      el.classList.remove("reveal-pending");
    });
  }, 8000);
}
