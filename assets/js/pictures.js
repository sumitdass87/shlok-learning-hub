// Simple original drawings used for counting. Each returns an SVG string.
const PICTURES = {
  apple: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 12c-3-3-12-3-13 6s5 17 9 17c2 0 3-1 4-1s2 1 4 1c4 0 10-8 9-17s-10-9-13-6z" fill="#f08c7e"/>
    <path d="M20 12c0-3 1-6 3-8" stroke="#7a5a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M22 9c3-3 7-3 9-1-3 2-6 3-9 1z" fill="#8fcf8f"/>
    <ellipse cx="13" cy="19" rx="2" ry="3.5" fill="#fff" opacity=".5"/></svg>`,
  balloon: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <ellipse cx="20" cy="16" rx="11" ry="13" fill="#8ec5ec"/>
    <path d="M18 29h4l-2 3z" fill="#8ec5ec"/>
    <path d="M20 32c-3 3 3 4 0 7" stroke="#5b6685" stroke-width="1.5" fill="none"/>
    <ellipse cx="15" cy="11" rx="2.5" ry="4" fill="#fff" opacity=".5"/></svg>`,
  fish: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <ellipse cx="18" cy="20" rx="13" ry="9" fill="#ffb27a"/>
    <path d="M29 20l9-7v14z" fill="#ffb27a"/>
    <circle cx="11" cy="18" r="2.2" fill="#2e3a59"/>
    <path d="M17 14c3 3 3 9 0 12" stroke="#f7c9a6" stroke-width="2" fill="none"/></svg>`,
  star: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd45c" stroke="#e9b93a" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="16" cy="19" r="1.5" fill="#2e3a59"/><circle cx="24" cy="19" r="1.5" fill="#2e3a59"/>
    <path d="M17 24q3 2 6 0" stroke="#2e3a59" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,
  flower: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <g fill="#c9b6f2"><circle cx="20" cy="9" r="7"/><circle cx="31" cy="17" r="7"/><circle cx="27" cy="30" r="7"/><circle cx="13" cy="30" r="7"/><circle cx="9" cy="17" r="7"/></g>
    <circle cx="20" cy="20" r="6" fill="#ffd45c"/></svg>`,
  ball: () => `<svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="16" fill="#9ad6a8"/>
    <path d="M4 20h32M20 4c-7 8-7 24 0 32M20 4c7 8 7 24 0 32" stroke="#fff" stroke-width="2.5" fill="none"/></svg>`
};

const PICTURE_ORDER = ["apple", "balloon", "fish", "star", "flower", "ball"];
const PICTURE_NAMES = { apple: "apples", balloon: "balloons", fish: "fish", star: "stars", flower: "flowers", ball: "balls" };
