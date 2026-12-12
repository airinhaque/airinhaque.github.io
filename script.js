// Draw the flight path once it scrolls into view
document.documentElement.classList.add("js");
const arc = document.querySelector(".arc");
if (arc) {
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { arc.classList.add("flown"); io.disconnect(); }
      });
    }, { threshold: 0.4 });
    io.observe(arc);
  } else {
    arc.classList.add("flown");
  }
}

// Click a photo to see it larger (works for photos added later by cad.js too)
const box = document.querySelector(".lightbox");
if (box && typeof box.showModal === "function") {
  const big = box.querySelector("img");
  const cap = box.querySelector(".lb-caption");
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".zoom");
    if (!btn || btn.closest(".missing")) return;
    const img = btn.querySelector("img");
    if (!img) return;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    cap.textContent = img.alt;
    box.showModal();
  });
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
}
