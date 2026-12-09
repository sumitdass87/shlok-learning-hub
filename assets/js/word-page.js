// Shared logic for "learn a word in five languages" pages (Numbers, Objects, ...).
// Each page calls WordPage({ section, items, tileHTML, renderPicture, bigText }).
//   section       short name used for stars and recordings, e.g. "numbers"
//   items         array of { id, en, or, hi, es, de, or_fallback }
//   tileHTML      (item) => HTML shown on the grid tile
//   renderPicture (item, box, api) => draws the picture into box;
//                 api.sayItem(item, lang) speaks, api.lastLang() is the last language tapped
//   bigText       optional (item) => big text shown beside the picture

function WordPage(cfg) {
  const STAR_KEY = `hub.${cfg.section}.stars`;
  const CELEBRATED_KEY = `hub.${cfg.section}.celebrated`;
  const TILE_COLOURS = ["var(--blue)", "var(--peach)", "var(--mint)", "var(--butter)", "var(--lavender)", "var(--rose)"];
  const items = cfg.items;

  const $ = id => document.getElementById(id);
  const gridView = $("gridView"), detailView = $("detailView");
  const modeBtn = $("modeBtn");

  let current = 0;
  let lastLang = LANGS[0];

  // ---------- stars (kept only in this browser) ----------
  let stars;
  try { stars = new Set(JSON.parse(localStorage.getItem(STAR_KEY) || "[]")); }
  catch (e) { stars = new Set(); }
  const saveStars = () => { try { localStorage.setItem(STAR_KEY, JSON.stringify([...stars])); } catch (e) {} };

  function showStarCount(pop) {
    const el = $("starNum");
    el.textContent = stars.size;
    if (pop) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); }
  }

  function floatStar(fromEl) {
    const r = fromEl.getBoundingClientRect();
    const s = document.createElement("div");
    s.className = "float-star";
    s.textContent = "⭐";
    s.style.left = (r.left + r.width / 2 - 24) + "px";
    s.style.top = (r.top - 10) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1100);
  }

  function earnStar(i, fromEl) {
    const id = items[i].id;
    if (stars.has(id)) return;
    stars.add(id);
    saveStars();
    showStarCount(true);
    if (fromEl) floatStar(fromEl);
    if (stars.size >= items.length && !localStorage.getItem(CELEBRATED_KEY)) {
      try { localStorage.setItem(CELEBRATED_KEY, "1"); } catch (e) {}
      setTimeout(() => $("celebrate").classList.add("show"), 1200);
    }
  }

  $("celebrateOk").onclick = () => $("celebrate").classList.remove("show");

  // ---------- speaking ----------
  function sayItem(item, lang) {
    const key = `${cfg.section}:${lang.code}:${item.id}`;
    const clip = typeof AUDIO_CLIPS !== "undefined" ? AUDIO_CLIPS[key] : null;
    return Voice.say(key, item[lang.code], lang,
      lang.code === "or" ? item.or_fallback : null, clip);
  }

  function flash(btn) {
    document.querySelectorAll(".lang-btn.speaking").forEach(x => x.classList.remove("speaking"));
    btn.classList.add("speaking");
    setTimeout(() => btn.classList.remove("speaking"), 1400);
  }

  // ---------- grid ----------
  function buildGrid() {
    const grid = $("numberGrid");
    grid.innerHTML = "";
    items.forEach((item, i) => {
      const b = document.createElement("button");
      b.className = "num-tile";
      b.style.background = TILE_COLOURS[i % TILE_COLOURS.length];
      b.setAttribute("aria-label", item.en);
      b.innerHTML = cfg.tileHTML(item) + (stars.has(item.id) ? '<span class="tile-star">⭐</span>' : "");
      b.onclick = () => openItem(i);
      grid.appendChild(b);
    });
  }

  // ---------- one item ----------
  function buildLangButtons() {
    const row = $("langRow");
    row.innerHTML = "";
    LANGS.forEach(lang => {
      const b = document.createElement("button");
      b.className = `lang-btn lang-${lang.code}`;
      b.innerHTML = `<span class="spk">🔊</span><span>${lang.label}</span>`;
      b.onclick = () => {
        lastLang = lang;
        flash(b);
        const i = current;
        sayItem(items[i], lang).then(() => earnStar(i, b));
      };
      row.appendChild(b);
    });
    const all = document.createElement("button");
    all.className = "lang-btn lang-all";
    all.innerHTML = `<span class="spk">🔊</span><span>All 5</span>`;
    all.onclick = async () => {
      const i = current;
      const buttons = row.querySelectorAll(".lang-btn:not(.lang-all)");
      for (let k = 0; k < LANGS.length; k++) {
        if (current !== i) return; // child moved on
        flash(buttons[k]);
        await sayItem(items[i], LANGS[k]);
        await new Promise(r => setTimeout(r, 350));
      }
      earnStar(i, all);
    };
    row.appendChild(all);
  }

  function showItem(i) {
    current = i;
    const item = items[i];
    const big = $("bigDigit");
    if (cfg.bigText) { big.hidden = false; big.textContent = cfg.bigText(item); } else { big.hidden = true; }
    $("word").textContent = item.en;
    const box = $("counting");
    box.innerHTML = "";
    cfg.renderPicture(item, box, api);
    $("prevBtn").disabled = i === 0;
    $("nextBtn").disabled = i === items.length - 1;
  }

  function openItem(i) {
    gridView.hidden = true;
    detailView.hidden = false;
    modeBtn.textContent = cfg.allLabel || "🔢 All";
    showItem(i);
    window.scrollTo(0, 0);
    sayItem(items[i], LANGS[0]);
  }

  function openGrid() {
    Voice.stop();
    detailView.hidden = true;
    gridView.hidden = false;
    modeBtn.textContent = "▶ One at a time";
    buildGrid();
  }

  $("prevBtn").onclick = () => { if (current > 0) { showItem(current - 1); sayItem(items[current], lastLang); } };
  $("nextBtn").onclick = () => { if (current < items.length - 1) { showItem(current + 1); sayItem(items[current], lastLang); } };
  modeBtn.onclick = () => { if (detailView.hidden) openItem(0); else openGrid(); };

  const api = { sayItem, lastLang: () => lastLang };

  buildLangButtons();
  buildGrid();
  showStarCount(false);

  return api;
}
