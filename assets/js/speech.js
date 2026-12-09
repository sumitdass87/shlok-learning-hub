// Shared read-aloud helper for every section of the site.
// Order of preference when saying something:
//   0. a saved natural-voice clip that ships with the site (Hindi and Odia words, see assets/audio)
//   1. a grown-up's own recording (saved in this browser only)
//   2. the device's voice for that language
//   3. Odia only: a Hindi voice reading an approximate Devanagari spelling
//   4. the browser's default voice with the language tag set

const Rec = (() => {
  const DB = "shlok-hub", STORE = "recordings";
  let dbp = null;
  function db() {
    if (!("indexedDB" in window)) return Promise.reject(new Error("no indexedDB"));
    if (!dbp) {
      dbp = new Promise((resolve, reject) => {
        const req = indexedDB.open(DB, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbp;
  }
  function tx(mode, fn) {
    return db().then(d => new Promise((resolve, reject) => {
      const t = d.transaction(STORE, mode);
      const r = fn(t.objectStore(STORE));
      t.oncomplete = () => resolve(r && r.result);
      t.onerror = () => reject(t.error);
    }));
  }
  return {
    get: key => tx("readonly", s => s.get(key)).catch(() => undefined),
    set: (key, blob) => tx("readwrite", s => s.put(blob, key)),
    del: key => tx("readwrite", s => s.delete(key)),
    keys: () => tx("readonly", s => s.getAllKeys()).catch(() => [])
  };
})();

const Voice = (() => {
  const synth = window.speechSynthesis;
  let voices = [];
  let current = null;

  function load() { if (synth) voices = synth.getVoices() || []; }
  if (synth) {
    load();
    if ("onvoiceschanged" in synth) synth.onvoiceschanged = load;
    // Some Android builds fill the list late; try again a few times.
    [300, 1000, 2500].forEach(ms => setTimeout(load, ms));
  }

  const norm = s => (s || "").replace("_", "-").toLowerCase();

  function find(bcpList) {
    load();
    for (const tag of bcpList) {
      const v = voices.find(v => norm(v.lang) === tag.toLowerCase());
      if (v) return v;
    }
    const primary = bcpList[0].split("-")[0].toLowerCase();
    return voices.find(v => norm(v.lang).split("-")[0] === primary) || null;
  }

  function stop() {
    if (current) { try { current.pause(); } catch (e) {} current = null; }
    if (synth) synth.cancel();
  }

  // Plays a URL; resolves true if it played to the end, false if it could not play.
  function playUrl(url, cleanup) {
    return new Promise(resolve => {
      const a = new Audio(url);
      current = a;
      let started = false;
      const finish = ok => { if (cleanup) cleanup(); if (current === a) current = null; resolve(ok); };
      a.onplaying = () => { started = true; };
      a.onended = () => finish(true);
      a.onerror = () => finish(started);
      a.play().catch(() => finish(false));
    });
  }

  function playBlob(blob) {
    const url = URL.createObjectURL(blob);
    return playUrl(url, () => URL.revokeObjectURL(url));
  }

  function utter(text, voice, langTag) {
    return new Promise(resolve => {
      if (!synth) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang.replace("_", "-") : langTag;
      u.rate = 0.8;     // a little slower for a young listener
      u.pitch = 1.05;
      let finished = false;
      const done = () => { if (!finished) { finished = true; resolve(); } };
      u.onend = done;
      u.onerror = done;
      // Safety net: some Android voices never fire "end".
      setTimeout(done, 1500 + text.length * 350);
      setTimeout(() => synth.speak(u), 60);
    });
  }

  // key: recording key (e.g. "numbers:or:3"), text: what to say,
  // lang: {code, bcp}, fallbackText: Devanagari approximation for Odia,
  // clipUrl: optional saved natural-voice clip, tried first.
  async function say(key, text, lang, fallbackText, clipUrl) {
    stop();
    if (clipUrl && await playUrl(clipUrl)) return;
    const blob = key ? await Rec.get(key) : null;
    if (blob && await playBlob(blob)) return;
    const v = find(lang.bcp);
    if (v) return utter(text, v);
    if (lang.code === "or" && fallbackText) {
      const hv = find(["hi-IN", "hi"]);
      if (hv) return utter(fallbackText, hv);
    }
    return utter(text, null, lang.bcp[0]);
  }

  return { say, stop, find, all: () => (load(), voices) };
})();
