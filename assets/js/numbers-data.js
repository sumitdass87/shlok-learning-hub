// Numbers 0 to 20 in five languages.
// "say" is the text sent to the speaking voice for that language.
// "or_fallback" is an approximate Devanagari spelling of the Odia word, used ONLY
// when the device has no Odia voice and no recording exists (a Hindi voice reads it).
// Words marked "check" in CHANGELOG/README are ones a native speaker should confirm.

const NUMBERS = [
  { n: 0,  en: "zero",      or: "ଶୂନ",     or_fallback: "शून",     hi: "शून्य",   es: "cero",        de: "null" },
  { n: 1,  en: "one",       or: "ଏକ",      or_fallback: "एक",      hi: "एक",      es: "uno",         de: "eins" },
  { n: 2,  en: "two",       or: "ଦୁଇ",      or_fallback: "दुइ",      hi: "दो",      es: "dos",         de: "zwei" },
  { n: 3,  en: "three",     or: "ତିନି",     or_fallback: "तिनि",     hi: "तीन",     es: "tres",        de: "drei" },
  { n: 4,  en: "four",      or: "ଚାରି",     or_fallback: "चारि",     hi: "चार",     es: "cuatro",      de: "vier" },
  { n: 5,  en: "five",      or: "ପାଞ୍ଚ",     or_fallback: "पाँच",     hi: "पाँच",    es: "cinco",       de: "fünf" },
  { n: 6,  en: "six",       or: "ଛଅ",      or_fallback: "छअ",      hi: "छह",      es: "seis",        de: "sechs" },
  { n: 7,  en: "seven",     or: "ସାତ",     or_fallback: "सात",     hi: "सात",     es: "siete",       de: "sieben" },
  { n: 8,  en: "eight",     or: "ଆଠ",      or_fallback: "आठ",      hi: "आठ",      es: "ocho",        de: "acht" },
  { n: 9,  en: "nine",      or: "ନଅ",      or_fallback: "नअ",      hi: "नौ",      es: "nueve",       de: "neun" },
  { n: 10, en: "ten",       or: "ଦଶ",      or_fallback: "दश",      hi: "दस",      es: "diez",        de: "zehn" },
  { n: 11, en: "eleven",    or: "ଏଗାର",    or_fallback: "एगार",    hi: "ग्यारह",   es: "once",        de: "elf" },
  { n: 12, en: "twelve",    or: "ବାର",     or_fallback: "बार",     hi: "बारह",    es: "doce",        de: "zwölf" },
  { n: 13, en: "thirteen",  or: "ତେର",     or_fallback: "तेर",     hi: "तेरह",    es: "trece",       de: "dreizehn" },
  { n: 14, en: "fourteen",  or: "ଚଉଦ",     or_fallback: "चउद",     hi: "चौदह",    es: "catorce",     de: "vierzehn" },
  { n: 15, en: "fifteen",   or: "ପନ୍ଦର",    or_fallback: "पंदर",     hi: "पंद्रह",   es: "quince",      de: "fünfzehn" },
  { n: 16, en: "sixteen",   or: "ଷୋହଳ",    or_fallback: "षोहल",    hi: "सोलह",    es: "dieciséis",   de: "sechzehn" },
  { n: 17, en: "seventeen", or: "ସତର",     or_fallback: "सतर",     hi: "सत्रह",    es: "diecisiete",  de: "siebzehn" },
  { n: 18, en: "eighteen",  or: "ଅଠର",     or_fallback: "अठर",     hi: "अठारह",   es: "dieciocho",   de: "achtzehn" },
  { n: 19, en: "nineteen",  or: "ଉଣେଇଶି",   or_fallback: "उणेइशि",   hi: "उन्नीस",   es: "diecinueve",  de: "neunzehn" },
  { n: 20, en: "twenty",    or: "କୋଡ଼ିଏ",    or_fallback: "कोड़िए",    hi: "बीस",     es: "veinte",      de: "zwanzig" }
];

// Language buttons: label is written in that language's own script.
const LANGS = [
  { code: "en", label: "English",  bcp: ["en-IN", "en-GB", "en-US", "en"] },
  { code: "or", label: "ଓଡ଼ିଆ",     bcp: ["or-IN", "or", "od-IN"] },
  { code: "hi", label: "हिंदी",      bcp: ["hi-IN", "hi"] },
  { code: "es", label: "Español",  bcp: ["es-ES", "es-MX", "es-US", "es"] },
  { code: "de", label: "Deutsch",  bcp: ["de-DE", "de-AT", "de"] }
];
