// Numbers 0 to 20 page (uses the shared WordPage logic)
WordPage({
  section: "numbers",
  items: NUMBERS.map(x => Object.assign({ id: x.n }, x)),
  allLabel: "🔢 All numbers",
  tileHTML: item => String(item.n),
  bigText: item => String(item.n),
  renderPicture: (item, box, api) => {
    const n = item.n;
    const kind = PICTURE_ORDER[n % PICTURE_ORDER.length];
    const frames = n > 10 ? 2 : 1;
    let count = 0;
    for (let f = 0; f < frames; f++) {
      const frame = document.createElement("div");
      frame.className = "frame";
      for (let c = 0; c < 10; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        if (count < n) {
          count++;
          const k = count;
          cell.classList.add("filled");
          cell.innerHTML = PICTURES[kind]();
          cell.firstElementChild.style.animationDelay = (k * 0.05) + "s";
          // Tap a picture to count it out loud.
          cell.onclick = () => api.sayItem(Object.assign({ id: k }, NUMBERS[k]), api.lastLang());
        }
        frame.appendChild(cell);
      }
      box.appendChild(frame);
    }
    if (n === 0) {
      const note = document.createElement("div");
      note.className = "zero-note";
      note.textContent = "Zero means none at all!";
      box.appendChild(note);
    }
  }
});
