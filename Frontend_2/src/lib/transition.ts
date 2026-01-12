export function playPageTransition(type: "reveal" | "zoom" = "reveal") {
  return new Promise<void>((resolve) => {
    try {
      const el = document.createElement("div");
      el.className = `page-transition ${type}`;
      // attach to body so it covers the viewport
      document.body.appendChild(el);

      const clean = () => {
        if (el.parentElement) el.parentElement.removeChild(el);
        resolve();
      };

      el.addEventListener("animationend", clean, { once: true });

      // safety fallback
      setTimeout(clean, 900);
    } catch (e) {
      // if anything goes wrong, resolve so navigation isn't blocked
      resolve();
    }
  });
}

export default playPageTransition;
