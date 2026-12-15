// Menu mobile, zoom sur les photos, version PDF, année du pied de page
document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Zoom plein écran : clic sur une photo de projet (hors cartes de l'accueil)
  const photos = document.querySelectorAll("main .media img:not(.card img)");
  if (photos.length) {
    const box = document.createElement("dialog");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt=""><p></p>';
    document.body.appendChild(box);
    const big = box.querySelector("img");
    const cap = box.querySelector("p");
    box.addEventListener("click", () => box.close());
    photos.forEach((img) => {
      img.tabIndex = 0;
      const open = () => {
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        const fc = img.closest("figure")?.querySelector("figcaption");
        cap.textContent = fc ? fc.textContent : img.alt;
        box.showModal();
      };
      img.addEventListener("click", open);
      img.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
    });
  }

  // Version PDF : ouvre la boîte d'impression du navigateur (« Enregistrer en PDF »)
  document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
