// Builds the CAD galleries from the list in cad-designs.js
(function () {
  const designs = window.CAD_DESIGNS || [];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function card(d) {
    const path = (window.CAD_ROOT || "") + "images/cad/" + d.file;
    const label = d.title + (d.note ? ": " + d.note : "");
    return (
      '<figure data-cat="' + esc(d.category || "") + '">' +
        '<button class="zoom" type="button" aria-label="Enlarge: ' + esc(d.title) + '">' +
          '<img src="' + esc(path) + '" alt="' + esc(label) + '" loading="lazy" decoding="async"' +
          ' onerror="this.closest(\'figure\').classList.add(\'missing\')">' +
          '<span class="missing-note">Coming soon<code>' + esc(path) + "</code></span>" +
        "</button>" +
        "<figcaption><strong>" + esc(d.title) + "</strong>" +
          (d.note ? "<span>" + esc(d.note) + "</span>" : (d.tools ? "<span>" + esc(d.tools) + "</span>" : "")) +
        "</figcaption>" +
      "</figure>"
    );
  }

  // Home page preview
  document.querySelectorAll("[data-cad-preview]").forEach((el) => {
    const n = parseInt(el.dataset.cadPreview, 10) || 6;
    el.innerHTML = designs.slice(0, n).map(card).join("");
  });

  // Full CAD page
  const wall = document.querySelector("[data-cad-all]");
  if (!wall) return;
  wall.innerHTML = designs.map(card).join("");

  const cats = [...new Set(designs.map((d) => d.category).filter(Boolean))];
  const bar = document.querySelector(".cad-filters");
  if (!bar || cats.length < 2) return;
  bar.hidden = false;
  bar.innerHTML = ["All", ...cats].map((c, i) =>
    '<button type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(i === 0 ? "" : c) + '">' +
    esc(c) + "</button>").join("");
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const f = btn.dataset.filter;
    wall.querySelectorAll("figure").forEach((fig) => {
      fig.hidden = f !== "" && fig.dataset.cat !== f;
    });
  });
})();
