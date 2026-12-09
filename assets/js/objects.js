// Everyday objects page (uses the shared WordPage logic)
const objSvg = (item, cls) => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${item.svg}</svg>`;

WordPage({
  section: "objects",
  items: OBJECTS,
  allLabel: "🧺 All objects",
  tileHTML: item => objSvg(item, "tile-pic"),
  renderPicture: (item, box) => {
    const wrap = document.createElement("div");
    wrap.className = "object-pic";
    wrap.innerHTML = objSvg(item, "");
    box.appendChild(wrap);
  }
});
