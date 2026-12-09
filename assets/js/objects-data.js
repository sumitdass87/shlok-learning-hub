// Everyday objects in five languages, each with an original simple drawing.
// Spanish and German include "the" (el/la, der/die/das) because the gender is part of the word.
// "or_fallback" = approximate Devanagari spelling of the Odia word, used only when the device
// has no Odia voice and no recording exists. Words to confirm are listed in README.md.

const INK = "#2e3a59";

const OBJECTS = [
  { id: "cup", en: "cup", or: "କପ", or_fallback: "कप", hi: "कप", es: "la taza", de: "die Tasse",
    svg: `<path d="M22 30h46v30a18 18 0 0 1-18 18h-10a18 18 0 0 1-18-18z" fill="#f7a6a0"/>
      <path d="M68 38h6a10 10 0 0 1 0 20h-6" stroke="#f7a6a0" stroke-width="7" fill="none"/>
      <path d="M36 14c-4 5 4 8 0 13M48 14c-4 5 4 8 0 13" stroke="#c7b9a3" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="45" cy="86" rx="32" ry="5" fill="#e8dcc6"/>` },
  { id: "spoon", en: "spoon", or: "ଚାମଚ", or_fallback: "चामच", hi: "चम्मच", es: "la cuchara", de: "der Löffel",
    svg: `<ellipse cx="50" cy="26" rx="15" ry="20" fill="#c9ced8"/>
      <ellipse cx="45" cy="21" rx="4" ry="8" fill="#fff" opacity=".6"/>
      <rect x="46" y="44" width="8" height="46" rx="4" fill="#c9ced8"/>` },
  { id: "plate", en: "plate", or: "ଥାଳି", or_fallback: "थालि", hi: "थाली", es: "el plato", de: "der Teller",
    svg: `<ellipse cx="50" cy="55" rx="42" ry="30" fill="#ffffff" stroke="#e8dcc6" stroke-width="4"/>
      <ellipse cx="50" cy="55" rx="28" ry="19" fill="#fdf3e1" stroke="#f0e4cc" stroke-width="3"/>` },
  { id: "chair", en: "chair", or: "ଚଉକି", or_fallback: "चउकि", hi: "कुर्सी", es: "la silla", de: "der Stuhl",
    svg: `<rect x="28" y="10" width="44" height="40" rx="8" fill="#ffc9a3"/>
      <rect x="22" y="50" width="56" height="12" rx="5" fill="#f0a878"/>
      <rect x="26" y="60" width="8" height="32" rx="3" fill="#d98c5f"/><rect x="66" y="60" width="8" height="32" rx="3" fill="#d98c5f"/>` },
  { id: "table", en: "table", or: "ଟେବୁଲ", or_fallback: "टेबुल", hi: "मेज़", es: "la mesa", de: "der Tisch",
    svg: `<rect x="8" y="34" width="84" height="12" rx="5" fill="#d9a877"/>
      <rect x="16" y="46" width="9" height="44" rx="3" fill="#b98657"/><rect x="75" y="46" width="9" height="44" rx="3" fill="#b98657"/>` },
  { id: "bed", en: "bed", or: "ଖଟ", or_fallback: "खट", hi: "पलंग", es: "la cama", de: "das Bett",
    svg: `<rect x="8" y="28" width="10" height="60" rx="3" fill="#b98657"/>
      <rect x="82" y="46" width="10" height="42" rx="3" fill="#b98657"/>
      <rect x="18" y="50" width="64" height="18" rx="4" fill="#cdbdf2"/>
      <rect x="20" y="40" width="22" height="12" rx="6" fill="#fff"/>
      <rect x="40" y="44" width="42" height="10" rx="4" fill="#a8ddb5"/>` },
  { id: "door", en: "door", or: "ଦୁଆର", or_fallback: "दुआर", hi: "दरवाज़ा", es: "la puerta", de: "die Tür",
    svg: `<rect x="24" y="6" width="52" height="88" rx="6" fill="#d9a877"/>
      <rect x="32" y="14" width="36" height="30" rx="4" fill="#c99566"/><rect x="32" y="52" width="36" height="34" rx="4" fill="#c99566"/>
      <circle cx="66" cy="50" r="4" fill="#ffd45c"/>` },
  { id: "window", en: "window", or: "ଝରକା", or_fallback: "झरका", hi: "खिड़की", es: "la ventana", de: "das Fenster",
    svg: `<rect x="14" y="14" width="72" height="72" rx="6" fill="#d7eefb" stroke="#ffffff" stroke-width="6"/>
      <path d="M50 14v72M14 50h72" stroke="#ffffff" stroke-width="6"/>
      <rect x="14" y="14" width="72" height="72" rx="6" fill="none" stroke="#9fd0ef" stroke-width="4"/>
      <circle cx="32" cy="32" r="8" fill="#ffd45c"/>` },
  { id: "book", en: "book", or: "ବହି", or_fallback: "बहि", hi: "किताब", es: "el libro", de: "das Buch",
    svg: `<path d="M50 24c-12-8-28-8-40-4v62c12-4 28-4 40 4z" fill="#a8ddb5"/>
      <path d="M50 24c12-8 28-8 40-4v62c-12-4-28-4-40 4z" fill="#8fd0a1"/>
      <path d="M18 34h24M18 44h24M18 54h20M58 34h24M58 44h24M58 54h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` },
  { id: "shoe", en: "shoe", or: "ଜୋତା", or_fallback: "जोता", hi: "जूता", es: "el zapato", de: "der Schuh",
    svg: `<path d="M14 40h26l8 14c10 2 28 4 34 12 4 6 2 12-4 12H14z" fill="#f7b8b1"/>
      <rect x="12" y="76" width="74" height="8" rx="4" fill="#ffffff" stroke="#e6d5c2" stroke-width="2"/>
      <path d="M38 50l8-4M42 58l8-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` },
  { id: "hat", en: "hat", or: "ଟୋପି", or_fallback: "टोपि", hi: "टोपी", es: "el sombrero", de: "der Hut",
    svg: `<ellipse cx="50" cy="68" rx="44" ry="12" fill="#ffe38a"/>
      <path d="M26 66c0-26 8-40 24-40s24 14 24 40z" fill="#ffd45c"/>
      <path d="M26 58h48v8H26z" fill="#f7a6a0"/>` },
  { id: "bag", en: "bag", or: "ବ୍ୟାଗ", or_fallback: "ब्याग", hi: "बस्ता", es: "la mochila", de: "der Rucksack",
    svg: `<path d="M38 20a12 12 0 0 1 24 0" stroke="#5b6685" stroke-width="5" fill="none"/>
      <rect x="20" y="20" width="60" height="70" rx="16" fill="#9fd0ef"/>
      <rect x="30" y="54" width="40" height="26" rx="8" fill="#7fbde3"/>
      <rect x="46" y="58" width="8" height="5" rx="2" fill="#ffd45c"/>` },
  { id: "ball", en: "ball", or: "ବଲ", or_fallback: "बल", hi: "गेंद", es: "la pelota", de: "der Ball",
    svg: `<circle cx="50" cy="50" r="40" fill="#f7a6a0"/>
      <path d="M10 50h80" stroke="#fff" stroke-width="6"/>
      <path d="M50 10c-16 20-16 60 0 80M50 10c16 20 16 60 0 80" stroke="#ffe38a" stroke-width="6" fill="none"/>` },
  { id: "clock", en: "clock", or: "ଘଣ୍ଟା", or_fallback: "घण्टा", hi: "घड़ी", es: "el reloj", de: "die Uhr",
    svg: `<circle cx="50" cy="50" r="40" fill="#ffffff" stroke="#cdbdf2" stroke-width="8"/>
      <path d="M50 50V26M50 50l16 10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="4" fill="${INK}"/>
      <g fill="#cdbdf2"><circle cx="50" cy="17" r="3"/><circle cx="83" cy="50" r="3"/><circle cx="50" cy="83" r="3"/><circle cx="17" cy="50" r="3"/></g>` },
  { id: "key", en: "key", or: "ଚାବି", or_fallback: "चाबि", hi: "चाबी", es: "la llave", de: "der Schlüssel",
    svg: `<circle cx="30" cy="50" r="18" fill="#ffd45c"/><circle cx="30" cy="50" r="7" fill="#fff7ea"/>
      <rect x="46" y="45" width="44" height="10" rx="4" fill="#ffd45c"/>
      <rect x="72" y="55" width="7" height="12" rx="2" fill="#ffd45c"/><rect x="82" y="55" width="7" height="9" rx="2" fill="#ffd45c"/>` },
  { id: "bottle", en: "bottle", or: "ବୋତଲ", or_fallback: "बोतल", hi: "बोतल", es: "la botella", de: "die Flasche",
    svg: `<rect x="42" y="6" width="16" height="10" rx="3" fill="#5b8fd6"/>
      <path d="M44 16h12v10c10 6 14 12 14 22v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V48c0-10 4-16 14-22z" fill="#bfe3f7"/>
      <path d="M30 56h40v28H30z" fill="#9fd0ef"/>` },
  { id: "toothbrush", en: "toothbrush", or: "ଟୁଥବ୍ରଶ", or_fallback: "टुथब्रश", hi: "टूथब्रश", es: "el cepillo de dientes", de: "die Zahnbürste",
    svg: `<rect x="10" y="56" width="62" height="10" rx="5" fill="#a8ddb5" transform="rotate(-20 41 61)"/>
      <g transform="rotate(-20 41 61)"><rect x="68" y="50" width="24" height="10" rx="3" fill="#ffffff" stroke="#9fd0ef" stroke-width="2"/>
      <path d="M71 50v-10M76 50v-10M81 50v-10M86 50v-10" stroke="#9fd0ef" stroke-width="3"/></g>` },
  { id: "umbrella", en: "umbrella", or: "ଛତା", or_fallback: "छता", hi: "छाता", es: "el paraguas", de: "der Regenschirm",
    svg: `<path d="M8 50a42 40 0 0 1 84 0c-7-6-14-6-21 0-7-6-14-6-21 0-7-6-14-6-21 0-7-6-14-6-21 0z" fill="#cdbdf2"/>
      <path d="M50 50v32a8 8 0 0 1-16 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M50 10v-4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` },
  { id: "pencil", en: "pencil", or: "ପେନସିଲ", or_fallback: "पेन्सिल", hi: "पेंसिल", es: "el lápiz", de: "der Bleistift",
    svg: `<g transform="rotate(-35 50 50)"><rect x="14" y="40" width="58" height="20" fill="#ffe38a"/>
      <rect x="8" y="40" width="10" height="20" rx="3" fill="#f7a6a0"/>
      <path d="M72 40l20 10-20 10z" fill="#f3d3a6"/><path d="M86 47l6 3-6 3z" fill="${INK}"/></g>` },
  { id: "lamp", en: "lamp", or: "ଦୀପ", or_fallback: "दीप", hi: "दीया", es: "la lámpara", de: "die Lampe",
    svg: `<path d="M50 14c-8 12-8 22 0 26 8-4 8-14 0-26z" fill="#ffd45c"/><path d="M50 24c-3 6-3 11 0 13 3-2 3-7 0-13z" fill="#f7a6a0"/>
      <path d="M14 52c6 18 20 28 36 28s30-10 36-28z" fill="#e7a36b"/>
      <path d="M14 52h72" stroke="#c98250" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="50" cy="84" rx="24" ry="5" fill="#e8dcc6"/>` }
];
