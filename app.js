/**
 * «Ловлю на слове!» (Lifestyle / Стиль Жизни)
 * Progressive Web App — 100% offline capable.
 */

import { DIE_TITLES_EN, LETTER_TILES_EN, CATEGORIES_EN, UI_STRINGS } from './i18n.js';
import { CLASSIC_CATEGORY_TAGS, EXTRA_CATEGORIES_RU } from './categories_extra.js';

// =============================================================================
// 1. STORAGE KEYS (STRICTLY ISOLATED PREFIX FOR GITHUB PAGES MULTI-APP HOSTING)
// =============================================================================

const APP_STORAGE_PREFIX = 'cathwocom_lovlyu_na_slove_v3_';
const STORAGE_KEY = `${APP_STORAGE_PREFIX}active_state`;
const ROSTER_KEY = `${APP_STORAGE_PREFIX}player_roster`;
const SETTINGS_KEY = `${APP_STORAGE_PREFIX}app_settings`;

const LEGACY_STORAGE_KEY = 'lovlyu_na_slove_lifestyle_strict_v2_active_state';
const LEGACY_ROSTER_KEY = 'lovlyu_na_slove_lifestyle_strict_v2_player_roster';
const LEGACY_SETTINGS_KEY = 'lovlyu_na_slove_lifestyle_strict_v2_app_settings';

let currentLang = 'ru';

function str() {
  return UI_STRINGS[currentLang] || UI_STRINGS.ru;
}

function getLocalizedCategory(cat) {
  if (!cat) return null;
  if (currentLang === 'en' && CATEGORIES_EN[cat.id]) {
    return { ...cat, ...CATEGORIES_EN[cat.id] };
  }
  return cat;
}

function getDieTitle(dieNum) {
  return currentLang === 'en' ? DIE_TITLES_EN[dieNum] : DIE_TITLES[dieNum];
}

// =============================================================================
// 2. VECTOR ICONS (SVG STRINGS)
// =============================================================================

const UI_ICONS = {
  dices: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.41 2.41 0 0 0 0-3.41l-4.5-4.5a2.41 2.41 0 0 0-3.41 0L10 6.08"/><circle cx="8" cy="16" r="1"/><circle cx="6" cy="14" r="1"/><circle cx="10" cy="18" r="1"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  users: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  rotate: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/></svg>`,
  info: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/><path d="m22 17.5-9.17 4.16a2 2 0 0 1-1.66 0L2 17.5"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>`,
  help: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  volume2: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  volumeX: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
  vibrate: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect width="8" height="14" x="8" y="5" rx="1"/></svg>`,
  vibrateOff: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect width="8" height="14" x="8" y="5" rx="1"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`
};

// Generic thematic vector icon generator for extra D20 sides
function getThematicVectorIcon(type, size = 32) {
  const s = size;
  switch (type) {
    case 'pizza': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2-8.5 16.5A2 2 0 0 0 5.2 21.3a17 17 0 0 0 13.6 0 2 2 0 0 0 1.7-2.8L12 2Z"/><circle cx="12" cy="11" r="1"/><circle cx="10" cy="15" r="1"/><circle cx="14" cy="16" r="1"/></svg>`;
    case 'coffee': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`;
    case 'shopping-basket': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.6-7.4"/></svg>`;
    case 'croissant': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m14 7 3-3a5 5 0 0 1 7 7l-3 3"/><path d="M10 17 7 20a5 5 0 0 1-7-7l3-3"/><path d="m5 10 9 9"/><path d="m10 5 9 9"/></svg>`;
    case 'flame': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
    case 'milk': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2h8"/><path d="M9 2v3h6V2"/><path d="M8 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Z"/></svg>`;
    case 'beef': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12.5" cy="8.5" r="2.5"/><path d="M12.5 2a6.5 6.5 0 0 0-6.22 8.41C5.1 11.8 4 13.8 4 16a6 6 0 0 0 6 6c2.2 0 4.2-1.1 5.59-2.28A6.5 6.5 0 1 0 12.5 2Z"/></svg>`;
    case 'fish': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12h.01"/><path d="M2 16l4.5-4L2 8"/></svg>`;
    case 'soup': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 8V3"/><path d="M12 7V3"/><path d="M17 8V3"/></svg>`;
    case 'salad': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M10 7a3 3 0 1 1 6 0"/><path d="M13 4a2 2 0 1 1 4 0"/></svg>`;
    case 'cake': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s2-1 4-1 4 1 4 1 2-1 4-1 4 1 4 1"/><path d="M2 21h20"/><circle cx="12" cy="5" r="2"/></svg>`;
    case 'egg': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c4.97 0 9-4.03 9-9 0-4.97-4.03-11-9-11S3 8.03 3 13c0 4.97 4.03 9 9 9Z"/></svg>`;
    case 'cup-soda': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 8 1.75 12.28A2 2 0 0 0 9.72 22h4.56a2 2 0 0 0 1.97-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15h10"/><path d="m12 2 1 6"/></svg>`;
    case 'nut': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    case 'chef-hat': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 13.8a4.5 4.5 0 1 1 2.6-7.8A4.5 4.5 0 0 1 18 8.6a4.5 4.5 0 1 1 0 5.2"/><path d="M6 17h12v4H6z"/></svg>`;
    case 'truck': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><circle cx="7" cy="18" r="2"/><path d="M9 18h6"/><circle cx="17" cy="18" r="2"/><path d="M19 18h2a1 1 0 0 0 1-1v-5l-3-4h-5v10Z"/></svg>`;
    case 'wrench': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
    case 'smartphone': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`;
    case 'orbit': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/></svg>`;
    case 'plane': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`;
    case 'ship': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20a6 6 0 0 0 6 0 6 6 0 0 1 6 0 6 6 0 0 0 6 0"/><path d="M4 17l1.5-6h13L20 17"/><path d="M9 11V4h6v7"/></svg>`;
    case 'train': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/><path d="m8 19-3 3"/><path d="m16 19 3 3"/></svg>`;
    case 'cpu': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/></svg>`;
    case 'home': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
    case 'gauge': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`;
    case 'speaker': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6" r="1"/></svg>`;
    case 'bike': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5L9 6H6m6 11.5 3-7 4 3.5"/></svg>`;
    case 'battery-charging': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/><path d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"/><path d="m11 7-3 5h4l-3 5"/><line x1="22" x2="22" y1="11" y2="13"/></svg>`;
    case 'shield': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    case 'hammer': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 12-8.5 8.5a2.12 2.12 0 0 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 3.26-6.36 6.36"/><path d="m14.55 9.62-4.95-4.95 2.12-2.12a2.83 2.83 0 0 1 4 0l1.71 1.71a2.83 2.83 0 0 1 0 4z"/></svg>`;
    case 'camera': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
    case 'bot': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="12" x="3" y="6" rx="2"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M12 2v4"/><path d="M2 12h1"/><path d="M21 12h1"/></svg>`;
    case 'feather': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/></svg>`;
    case 'bug': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/></svg>`;
    case 'mountain': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
    case 'trees': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-4 4.3a1 1 0 0 0 .8 1.7H10l-3 3.3a1 1 0 0 0 .7 1.7H8l-3 3.3a1 1 0 0 0 .7 1.7H12"/></svg>`;
    case 'flower-2': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5z"/></svg>`;
    case 'cloud-rain': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`;
    case 'tornado': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 4H3"/><path d="M18 8H6"/><path d="M19 12H9"/><path d="M16 16h-6"/><path d="M11 20H9"/></svg>`;
    case 'cloud': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`;
    case 'paw-print': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2a5 5 0 0 1 5-5z"/></svg>`;
    case 'compass': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;
    case 'gem': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>`;
    case 'bone': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 10c.7-.7 1.69-.9 2.5-.5a2.5 2.5 0 1 1-1 4.5 2.5 2.5 0 1 1-4.5-1c.4-.81.2-1.8-.5-2.5l-4-4c-.7-.7-1.69-.9-2.5-.5a2.5 2.5 0 1 1 1-4.5 2.5 2.5 0 1 1 4.5 1c-.4.81-.2 1.8.5 2.5z"/></svg>`;
    case 'heart': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
    case 'droplets': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`;
    case 'moon': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    case 'landmark': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`;
    case 'graduation-cap': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
    case 'hourglass': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`;
    case 'coins': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/></svg>`;
    case 'map-pin': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    case 'scale': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`;
    case 'languages': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;
    case 'stethoscope': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`;
    case 'anchor': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"/><line x1="12" x2="12" y1="22" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>`;
    case 'library': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>`;
    case 'book-marked': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><polyline points="10 2 10 10 13 7 16 10 16 2"/></svg>`;
    case 'smile': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`;
    case 'map': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>`;
    case 'heart-handshake': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.18 0l1.9 1.6"/></svg>`;
    case 'snowflake': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`;
    case 'footprints': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.5v2"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.5v2"/></svg>`;
    case 'scissors': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg>`;
    case 'target': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`;
    case 'music-2': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/></svg>`;
    case 'crown': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`;
    case 'medal': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
    case 'tent': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 20 2-4-9-12-9 12 2 4"/><path d="m12 4 4 16H8z"/></svg>`;
    case 'activity': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
    case 'wand-2': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/></svg>`;
    case 'film': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="2.18" ry="2.18"/><line x1="7" x2="7" y1="2" y2="22"/><line x1="17" x2="17" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="2" x2="7" y1="7" y2="7"/><line x1="2" x2="7" y1="17" y2="17"/><line x1="17" x2="22" y1="17" y2="17"/><line x1="17" x2="22" y1="7" y2="7"/></svg>`;
    case 'party-popper': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/></svg>`;
    case 'shield-alert': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`;
    case 'search': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    case 'disc': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/></svg>`;
    case 'drama': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 11h.01"/><path d="M14 11h.01"/><path d="M10 15c.5.5 1.5 1 2 1s1.5-.5 2-1"/><path d="M2 12c0 5 4 9 9 9 1 0 2-.2 3-.5"/><path d="M22 12c0 5-4 9-9 9-1 0-2-.2-3-.5"/></svg>`;
    case 'brush': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>`;
    case 'flame-kindling': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c1 3 2.5 4.5 4 6 2 2 3 4 3 6a7 7 0 1 1-14 0c0-2 1-4 3-6 1.5-1.5 3-3 4-6z"/></svg>`;
    case 'tv': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="15" x="2" y="7" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>`;
    case 'rocket': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>`;
    case 'scroll': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>`;
    case 'smile-plus': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`;
    case 'video': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>`;
    case 'bell': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;
    case 'swords': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><polyline points="9.5 6.5 18 15 21 15 21 18 15 18 6.5 9.5"/></svg>`;
    case 'laugh': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M18 13a6 6 0 0 1-12 0Z"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`;
    case 'sparkles': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`;
    case 'globe': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
    case 'sun': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    case 'users': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    case 'user-check': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`;
    case 'watch': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/></svg>`;
    case 'palette': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`;
    case 'dices': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.41 2.41 0 0 0 0-3.41l-4.5-4.5a2.41 2.41 0 0 0-3.41 0L10 6.08"/><circle cx="8" cy="16" r="1"/><circle cx="6" cy="14" r="1"/><circle cx="10" cy="18" r="1"/></svg>`;
    case 'briefcase': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>`;
    case 'gamepad': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>`;
    case 'trophy': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
    case 'zap': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
    case 'waves': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`;
    case 'sprout': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`;
    case 'sofa': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2"/><path d="M20 18v2"/></svg>`;
    case 'shopping-bag': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
    case 'bath': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/></svg>`;
    case 'key': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`;
    case 'alarm-clock': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/></svg>`;
    case 'message-circle': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
    case 'radio': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`;
    case 'brain': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/></svg>`;
    case 'volume-2': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
    case 'wind': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`;
    case 'layers': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/><path d="m22 17.5-9.17 4.16a2 2 0 0 1-1.66 0L2 17.5"/></svg>`;
    case 'star': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    case 'gift': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`;
    case 'baby': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>`;
    case 'umbrella': return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12a10.06 10.06 1 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/></svg>`;
    default: return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>`;
  }
}

// Render icon for a category (Authentic SVG file or matching thematic SVG)
function renderCategoryIcon(cat, size = 38) {
  if (!cat) return `<span style="font-size:${size * 0.7}px;">?</span>`;
  if (cat.iconPath) {
    return `<img class="category-icon-img" src="${cat.iconPath}" alt="${cat.shortName}" width="${size}" height="${size}" style="object-fit:contain;pointer-events:none;user-select:none;" loading="eager" decoding="sync">`;
  }
  return getThematicVectorIcon(cat.iconType, size);
}

// =============================================================================
// 3. 192 THEMATIC CATEGORIES (32 SIDES PER DIE)
// =============================================================================

const DIE_TITLES = {
  1: 'Кубик 1: Еда, напитки, дом, быт и покупки',
  2: 'Кубик 2: Техника, бренды, офис, соцсети и тренды',
  3: 'Кубик 3: Природа, животные, тело, сезоны и чувства',
  4: 'Кубик 4: Мир, имена, эмоции, действия и школа',
  5: 'Кубик 5: Игры, спорт, формы, одежда и подарки',
  6: 'Кубик 6: Кино, книги, мистика, мемы и юмор'
};

const CLASSIC_CATEGORIES_RU = [
  // КУБИК 1 (20)
  { id: 'cook_dishes', name: 'Блюда из кулинарной книги', shortName: 'Кулинарные блюда', iconPath: './assets/icons/dishes.svg', iconType: 'utensils', examples: ['Борщ', 'Бефстроганов', 'Блины', 'Буритто', 'Баница'], desc: 'Любые готовые блюда, супы, салаты, гарниры, закуски, выпечка.', officialDieIndex: 1 },
  { id: 'fruits_veggies', name: 'Фрукты и овощи', shortName: 'Фрукты и овощи', iconPath: './assets/icons/fruit.svg', iconType: 'apple', examples: ['Банан', 'Брокколи', 'Баклажан', 'Брусника', 'Брюква'], desc: 'Свежие или приготовленные плоды растений, ягоды, бахчевые, корнеплоды.', officialDieIndex: 1 },
  { id: 'sweets_brands', name: 'Сладости и торговые марки сладостей', shortName: 'Сладости и конфеты', iconPath: './assets/icons/candy.svg', iconType: 'candy', examples: ['Безе', 'Барни', 'Баунти', 'Батончик', 'Булочка'], desc: 'Конфеты, шоколад, пирожные, десерты, выпечка, мороженое и их бренды.', officialDieIndex: 1 },
  { id: 'drinks_brands', name: 'Напитки и марки напитков', shortName: 'Напитки и марки', iconPath: './assets/icons/drinks.svg', iconType: 'glass', examples: ['Байкал', 'Боржоми', 'Бурбон', 'Бренди', 'Березовый сок'], desc: 'Безалкогольные и алкогольные напитки, чаи, кофе, соки, лимонады, бренды.', officialDieIndex: 1 },
  { id: 'grocery_food', name: 'Бакалея и продукты питания', shortName: 'Бакалея и продукты', iconType: 'shopping-basket', examples: ['Батон', 'Брынза', 'Базилик', 'Бублик', 'Бобы'], desc: 'Крупы, молочные продукты, хлеб, мука, специи, соусы, консервы и сыры.', officialDieIndex: 1 },
  { id: 'restaurants_cafes', name: 'Кафе, рестораны и кухни мира', shortName: 'Кухни мира и кафе', iconType: 'coffee', examples: ['Бургерная', 'Бистро', 'Булочная', 'Баварская кухня', 'Буфет'], desc: 'Заведения общепита, национальные кухни, кофейни, пиццерии, пекарни.', officialDieIndex: 1 },
  { id: 'fast_food', name: 'Фастфуд и уличная еда', shortName: 'Фастфуд и снеки', iconType: 'pizza', examples: ['Бургер', 'Беляш', 'Буррито', 'Багет', 'Бризоль'], desc: 'Пицца, бургеры, хот-доги, шаурма, закуски и уличная еда.', officialDieIndex: 1 },
  { id: 'baking_bread', name: 'Выпечка, хлеб и сдоба', shortName: 'Хлеб и выпечка', iconType: 'croissant', examples: ['Булочка', 'Батон', 'Бородинский', 'Бриошь', 'Бисквит'], desc: 'Хлебобулочные изделия, пироги, слойки, круассаны и караваи.', officialDieIndex: 1 },
  { id: 'spices_sauces', name: 'Специи, соусы и приправы', shortName: 'Соусы и специи', iconType: 'flame', examples: ['Базилик', 'Барбарис', 'Бальзамик', 'Бешамель', 'Барбекю'], desc: 'Пряности, травы, маринады, соусы, уксусы и острые заправки.', officialDieIndex: 1 },
  { id: 'dairy_cheese', name: 'Сыры и молочные продукты', shortName: 'Сыры и молоко', iconType: 'milk', examples: ['Бри', 'Брынза', 'Бифидок', 'Буррата', 'Биойогурт'], desc: 'Сорта сыра, творог, сметана, йогурты, масло и ряженка.', officialDieIndex: 1 },
  { id: 'meat_poultry', name: 'Мясо, птица и мясные блюда', shortName: 'Мясо и деликатесы', iconType: 'beef', examples: ['Бекон', 'Буженина', 'Бефстроганов', 'Баранина', 'Биточки'], desc: 'Стейки, колбасы, шашлык, птица, ветчина и мясные полуфабрикаты.', officialDieIndex: 1 },
  { id: 'seafood_delicacies', name: 'Рыба и морепродукты', shortName: 'Рыба и морепродукты', iconType: 'fish', examples: ['Белуга', 'Барракуда', 'Бычки', 'Брюшки', 'Барабулька'], desc: 'Морская и речная рыба, креветки, кальмары, крабы и икра.', officialDieIndex: 1 },
  { id: 'soups_broths', name: 'Супы, бульоны и похлёбки', shortName: 'Супы и бульоны', iconType: 'soup', examples: ['Борщ', 'Бульон', 'Бозбаш', 'Ботвинья', 'Биск'], desc: 'Первые горячие и холодные блюда, супы-пюре, уха и окрошка.', officialDieIndex: 1 },
  { id: 'salads_appetizers', name: 'Салаты и холодные закуски', shortName: 'Салаты и закуски', iconType: 'salad', examples: ['Брускетта', 'Бутерброд', 'Баклажаны', 'Битые огурцы', 'Бурата'], desc: 'Овощные и мясные салаты, канапе, тапас и фуршетные закуски.', officialDieIndex: 1 },
  { id: 'desserts_cakes', name: 'Торты, пирожные и десерты', shortName: 'Торты и десерты', iconType: 'cake', examples: ['Бисквит', 'Брауни', 'Безе', 'Бланманже', 'Булочка с кремом'], desc: 'Кондитерские изделия, желе, муссы, пудинги и праздничные торты.', officialDieIndex: 1 },
  { id: 'breakfast_food', name: 'Блюда и продукты на завтрак', shortName: 'Завтраки', iconType: 'egg', examples: ['Блины', 'Бутерброд', 'Бриошь', 'Бекон', 'Булка'], desc: 'Омлеты, каши, хлопья, тосты, сэндвичи и утренние блюда.', officialDieIndex: 1 },
  { id: 'tea_coffee', name: 'Чай, кофе и горячие напитки', shortName: 'Чай и кофе', iconType: 'cup-soda', examples: ['Байховый', 'Бонго', 'Бергамот', 'Бразильский кофе', 'Брусничный морс'], desc: 'Сорта чая, кофейные напитки, какао, травяные сборы и глинтвейн.', officialDieIndex: 1 },
  { id: 'berries_nuts', name: 'Ягоды, орехи и сухофрукты', shortName: 'Ягоды и орехи', iconType: 'nut', examples: ['Брусника', 'Бузина', 'Боярышник', 'Бразильский орех', 'Буковый орех'], desc: 'Лесные и садовые ягоды, орехи, семечки, изюм и курага.', officialDieIndex: 1 },
  { id: 'kitchen_utensils', name: 'Посуда и кухонная утварь', shortName: 'Посуда и приборы', iconType: 'chef-hat', examples: ['Блюдце', 'Бокал', 'Банка', 'Бутылка', 'Блендер'], desc: 'Тарелки, кастрюли, сковороды, ножи, бокалы и формы для запекания.', officialDieIndex: 1 },
  { id: 'culinary_actions', name: 'Кулинарные термины и процессы', shortName: 'Кулинарные термины', iconType: 'sparkles', examples: ['Бланширование', 'Брожение', 'Бульон', 'Бланманже', 'Брезирование'], desc: 'Варка, жарка, тушение, выпекание, нарезка и гастрономические термины.', officialDieIndex: 1 },

  // КУБИК 2 (20)
  { id: 'auto_parts_brands', name: 'Автозапчасти и марки автомобилей', shortName: 'Авто и запчасти', iconPath: './assets/icons/cars.svg', iconType: 'car', examples: ['Бампер', 'Багажник', 'Брызговик', 'Bentley', 'Bugatti'], desc: 'Марки машин, автопроизводители, детали, механизмы и узлы автомобиля.', officialDieIndex: 2 },
  { id: 'electronics_brands', name: 'Электроприборы и их торговые марки', shortName: 'Электроприборы', iconPath: './assets/icons/gadjet.svg', iconType: 'zap', examples: ['Блендер', 'Бойлер', 'Бритва', 'Bosch', 'Braun'], desc: 'Бытовая техника, электроника, инструменты, гаджеты и торговые марки.', officialDieIndex: 2 },
  { id: 'transport_types', name: 'Виды наземного транспорта', shortName: 'Наземный транспорт', iconType: 'truck', examples: ['Бульдозер', 'Баржа', 'Буксир', 'Байк', 'Броневик'], desc: 'Грузовые и легковые авто, спецтехника, автобусы, тракторы и спецмашины.', officialDieIndex: 2 },
  { id: 'tools_hardware', name: 'Инструменты и строительные материалы', shortName: 'Инструменты и стройка', iconType: 'wrench', examples: ['Болт', 'Бурав', 'Бетон', 'Брус', 'Битум'], desc: 'Ручные и электроинструменты, крепежи, стройматериалы и инвентарь.', officialDieIndex: 2 },
  { id: 'gadgets_apps', name: 'Гаджеты, смартфоны и приложения', shortName: 'Гаджеты и IT', iconType: 'smartphone', examples: ['Браузер', 'Блютуз', 'Блокнот', 'Блог', 'Биткоин'], desc: 'Цифровые девайсы, умные часы, планшеты, мессенджеры и программы.', officialDieIndex: 2 },
  { id: 'space_science', name: 'Космос и космическая техника', shortName: 'Космос и астрономия', iconType: 'orbit', examples: ['Барометр', 'Буран', 'Бетельгейзе', 'Бинокль', 'Болид'], desc: 'Ракеты, спутники, телескопы, орбитальные станции и космодромы.', officialDieIndex: 2 },
  { id: 'air_transport', name: 'Самолёты, вертолёты и авиация', shortName: 'Авиация и полёты', iconType: 'plane', examples: ['Боинг', 'Биплан', 'Бомбардировщик', 'Борт', 'Беспилотник'], desc: 'Пассажирские и военные самолеты, планеры, дирижабли и дроны.', officialDieIndex: 2 },
  { id: 'sea_vessels', name: 'Корабли, лодки и водный транспорт', shortName: 'Корабли и флот', iconType: 'ship', examples: ['Баржа', 'Буксир', 'Броненосец', 'Бот', 'Батискаф'], desc: 'Пароходы, яхты, катера, танкеры, подводные лодки и лайнеры.', officialDieIndex: 2 },
  { id: 'rail_transport', name: 'Поезда, метро и железная дорога', shortName: 'Поезда и железная дорога', iconType: 'train', examples: ['Бронепоезд', 'Багажный вагон', 'Блокпост', 'Бригада', 'Буфер'], desc: 'Локомотивы, вагоны, станции метро, трамваи и элементы ж/д путей.', officialDieIndex: 2 },
  { id: 'computer_hardware', name: 'Компьютеры и комплектующие', shortName: 'Компьютерное железо', iconType: 'cpu', examples: ['Блок питания', 'Байт', 'Блок', 'Блейд-сервер', 'Биос'], desc: 'Процессоры, видеокарты, мониторы, клавиатуры и накопители.', officialDieIndex: 2 },
  { id: 'software_internet', name: 'Сайты, программы и интернет', shortName: 'Интернет и софт', iconType: 'globe', examples: ['Браузер', 'Блог', 'Бот', 'Бенчмарк', 'Бэкап'], desc: 'Поисковики, соцсети, языки программирования и веб-сервисы.', officialDieIndex: 2 },
  { id: 'smart_home', name: 'Умный дом и робототехника', shortName: 'Умный дом и роботы', iconType: 'home', examples: ['Беспроводной датчик', 'Биометрия', 'Блок управления', 'База', 'Бот'], desc: 'Датчики, роботы-пылесосы, контроллеры и системы автоматизации.', officialDieIndex: 2 },
  { id: 'measurement_tools', name: 'Измерительные приборы и датчики', shortName: 'Измерительные приборы', iconType: 'gauge', examples: ['Барометр', 'Буссоль', 'Балансир', 'Безмен', 'Бинокль'], desc: 'Весы, термометры, манометры, линейки, компасы и дальномеры.', officialDieIndex: 2 },
  { id: 'audio_video_tech', name: 'Аудиотехника и видеокамеры', shortName: 'Аудио и видеотехника', iconType: 'speaker', examples: ['Бумбокс', 'Буфер', 'Бас-колонка', 'Блютуз-колонка', 'Байонет'], desc: 'Наушники, микрофоны, колонки, телевизоры, проекторы и объективы.', officialDieIndex: 2 },
  { id: 'eco_transport', name: 'Велосипеды, самокаты и экотранспорт', shortName: 'Велосипеды и самокаты', iconType: 'bike', examples: ['Байк', 'BMX', 'Беговел', 'Багажник', 'Бугель'], desc: 'Велосипеды, электросамокаты, гироскутеры, моноколёса и ролики.', officialDieIndex: 2 },
  { id: 'power_energy', name: 'Энергетика, батареи и аккумуляторы', shortName: 'Энергия и батареи', iconType: 'battery-charging', examples: ['Батарейка', 'Блок питания', 'Биогаз', 'Бесперебойник', 'Бензогенератор'], desc: 'Электростанции, провода, генераторы, аккумуляторы и зарядные устройства.', officialDieIndex: 2 },
  { id: 'military_tech', name: 'Военная техника и экипировка', shortName: 'Военная техника', iconType: 'shield', examples: ['Бронетранспортёр', 'Бронежилет', 'Базука', 'Блиндаж', 'Берцы'], desc: 'Танки, броневики, радары, шлемы, камуфляж и средства защиты.', officialDieIndex: 2 },
  { id: 'materials_metals', name: 'Металлы, сплавы и материалы', shortName: 'Металлы и материалы', iconType: 'hammer', examples: ['Бронза', 'Базальт', 'Бериллий', 'Брезент', 'Белила'], desc: 'Сталь, алюминий, медь, пластик, резина, стекло и полимеры.', officialDieIndex: 2 },
  { id: 'photography_optics', name: 'Фототехника и оптика', shortName: 'Фототехника и оптика', iconType: 'camera', examples: ['Боди', 'Бленда', 'Бинокль', 'Вспышка', 'Байонет'], desc: 'Фотоаппараты, объективы, штативы, микроскопы, линзы и фильтры.', officialDieIndex: 2 },
  { id: 'future_inventions', name: 'Изобретения и технологии будущего', shortName: 'Технологии будущего', iconType: 'bot', examples: ['Бионика', 'Блокчейн', 'Биопринтер', 'Беспилотник', 'Большой адронный коллайдер'], desc: 'Нейросети, квантовые компьютеры, нанороботы и научные открытия.', officialDieIndex: 2 },

  // КУБИК 3 (20) — Swapped icon for water_bodies as requested!
  { id: 'animals', name: 'Животные', shortName: 'Животные', iconPath: './assets/icons/dog.svg', iconType: 'dog', examples: ['Белка', 'Барсук', 'Бегемот', 'Бобёр', 'Бурундук'], desc: 'Дикие и домашние звери, млекопитающие, грызуны, хищники.', officialDieIndex: 3 },
  { id: 'plants', name: 'Растения', shortName: 'Растения и деревья', iconPath: './assets/icons/tree.svg', iconType: 'sprout', examples: ['Берёза', 'Багульник', 'Бегония', 'Бук', 'Барбарис'], desc: 'Деревья, кустарники, полевые и комнатные цветы, травы, мхи, папоротники.', officialDieIndex: 3 },
  { id: 'water_bodies', name: 'Названия океанов, рек и озёр', shortName: 'Океаны, реки, озёра', iconPath: './assets/icons/sea.svg', iconType: 'waves', examples: ['Байкал', 'Балтика', 'Белое море', 'Березина', 'Баренцево море'], desc: 'Географические водные объекты: океаны, моря, реки, озера, проливы, каналы.', officialDieIndex: 3 },
  { id: 'birds_sea_life', name: 'Рыбы и подводный мир', shortName: 'Рыбы и подводный мир', iconType: 'fish', examples: ['Бычок', 'Белуга', 'Барракуда', 'Белорыбица', 'Белуха'], desc: 'Морские и речные рыбы, акулы, скаты, киты, кораллы и моллюски.', officialDieIndex: 3 },
  { id: 'birds_world', name: 'Птицы дикие и домашние', shortName: 'Птицы мира', iconType: 'feather', examples: ['Беркут', 'Баклан', 'Буревестник', 'Бекас', 'Болотный лунь'], desc: 'Хищные птицы, водоплавающие, певчие птицы, совы и домашняя птица.', officialDieIndex: 3 },
  { id: 'insects_bugs', name: 'Насекомые и паукообразные', shortName: 'Насекомые и жуки', iconType: 'bug', examples: ['Бабочка', 'Богомол', 'Блоха', 'Бражник', 'Божья коровка'], desc: 'Жуки, бабочки, муравьи, пчёлы, паукообразные и стрекозы.', officialDieIndex: 3 },
  { id: 'nature_landscapes', name: 'Горы, пещеры и природные зоны', shortName: 'Горы и пещеры', iconType: 'mountain', examples: ['Белуха', 'Бархан', 'Болото', 'Байкальский хребет', 'Бештау'], desc: 'Вершины гор, вулканы, ущелья, каньоны, пещеры и скалы.', officialDieIndex: 3 },
  { id: 'forest_trees', name: 'Деревья и кустарники', shortName: 'Лес и деревья', iconType: 'trees', examples: ['Берёза', 'Бук', 'Боярышник', 'Брусничник', 'Бамбук'], desc: 'Хвойные и лиственные деревья, лесная чаща, рощи и кустарники.', officialDieIndex: 3 },
  { id: 'flowers_flora', name: 'Цветы и комнатные растения', shortName: 'Цветы и флора', iconType: 'flower-2', examples: ['Бегония', 'Бархатцы', 'Белладонна', 'Бессмертник', 'Бальзамин'], desc: 'Садовые и полевые цветы, букеты, лечебные травы и комнатные цветы.', officialDieIndex: 3 },
  { id: 'weather_phenomena', name: 'Погода, осадки и климат', shortName: 'Погода и осадки', iconType: 'cloud-rain', examples: ['Буран', 'Бриз', 'Буря', 'Бора', 'Белые ночи'], desc: 'Дождь, снег, туман, ветер, гроза, радуга, мороз и оттепель.', officialDieIndex: 3 },
  { id: 'natural_disasters', name: 'Стихийные бедствия и катаклизмы', shortName: 'Стихийные явления', iconType: 'tornado', examples: ['Буран', 'Буря', 'Блекаут', 'Бора', 'Большая волна'], desc: 'Землетрясения, цунами, ураганы, извержения вулканов и лавины.', officialDieIndex: 3 },
  { id: 'mushrooms_moss', name: 'Грибы, мхи и лишайники', shortName: 'Грибы и мхи', iconType: 'cloud', examples: ['Белый гриб', 'Боровик', 'Бледная поганка', 'Бычок', 'Баран-гриб'], desc: 'Съедобные и ядовитые грибы, мох, ягель и споровые растения.', officialDieIndex: 3 },
  { id: 'reptiles_amphibians', name: 'Змеи, ящерицы и земноводные', shortName: 'Рептилии и амфибии', iconType: 'paw-print', examples: ['Боа', 'Бумсланг', 'Бычья лягушка', 'Болотная черепаха', 'Броненосная ящерица'], desc: 'Крокодилы, змеи, ящерицы, хамелеоны, черепахи, жабы и тритоны.', officialDieIndex: 3 },
  { id: 'nature_zones', name: 'Природные зоны (тайга, пустыня, тундра)', shortName: 'Природные зоны', iconType: 'sun', examples: ['Болото', 'Бор', 'Байрак', 'Берег', 'Барханная пустыня'], desc: 'Степи, саванны, джунгли, тундра, лесостепи и арктические льды.', officialDieIndex: 3 },
  { id: 'islands_peninsulas', name: 'Острова, мысы и полуострова', shortName: 'Острова и мысы', iconType: 'compass', examples: ['Борнео', 'Бали', 'Бермуды', 'Балканский полуостров', 'Бретань'], desc: 'Архипелаги, атоллы, косы, мысы, рифы и отдалённые острова.', officialDieIndex: 3 },
  { id: 'minerals_gems', name: 'Минералы, камни и самоцветы', shortName: 'Камни и минералы', iconType: 'gem', examples: ['Бирюза', 'Берилл', 'Базальт', 'Бриллиант', 'Белемнит'], desc: 'Драгоценные камни, руды, граниты, мрамор, самоцветы и кварц.', officialDieIndex: 3 },
  { id: 'fossils_prehistoric', name: 'Динозавры и древние животные', shortName: 'Динозавры и ископаемые', iconType: 'bone', examples: ['Бронтозавр', 'Брахиозавр', 'Барионикс', 'Белемнит', 'Большерогий олень'], desc: 'Ископаемые ящеры, мамонты, трилобиты, саблезубые тигры и окаменелости.', officialDieIndex: 3 },
  { id: 'pets_domestic', name: 'Домашние питомцы и породы', shortName: 'Питомцы и породы', iconType: 'heart', examples: ['Бульдог', 'Болонка', 'Бигль', 'Британская кошка', 'Бенгальская кошка'], desc: 'Породы собак, кошек, попугаи, хомяки, кролики и аквариумные рыбки.', officialDieIndex: 3 },
  { id: 'waterfalls_geysers', name: 'Водопады, гейзеры и родники', shortName: 'Водопады и родники', iconType: 'droplets', examples: ['Байкальский родник', 'Боржоми источник', 'Бурхан', 'Быстрый водопад', 'Богатый источник'], desc: 'Горные ручьи, термальные источники, водопады, ключи и заводи.', officialDieIndex: 3 },
  { id: 'constellations_stars', name: 'Звёзды, созвездия и ночное небо', shortName: 'Звёзды и созвездия', iconType: 'moon', examples: ['Бетельгейзе', 'Большая Медведица', 'Большой Пёс', 'Беллатрикс', 'Близнецы'], desc: 'Созвездия Зодиака, яркие звёзды, туманности, кометы и лунные фазы.', officialDieIndex: 3 },

  // КУБИК 4 (20)
  { id: 'cities', name: 'Города', shortName: 'Города', iconPath: './assets/icons/city.svg', iconType: 'building', examples: ['Берлин', 'Барселона', 'Белгород', 'Бостон', 'Братислава'], desc: 'Города любых стран мира: столицы, миллионники, исторические и малые города.', officialDieIndex: 4 },
  { id: 'countries', name: 'Страны', shortName: 'Страны', iconPath: './assets/icons/contry.svg', iconType: 'globe', examples: ['Бразилия', 'Бельгия', 'Болгария', 'Беларусь', 'Боливия'], desc: 'Современные и исторические признанные государства всех континентов.', officialDieIndex: 4 },
  { id: 'professions', name: 'Профессии', shortName: 'Профессии', iconPath: './assets/icons/job.svg', iconType: 'briefcase', examples: ['Бухгалтер', 'Библиотекарь', 'Бармен', 'Балерина', 'Биолог'], desc: 'Специальности, должности, занятия, ремесла и служебные звания.', officialDieIndex: 4 },
  { id: 'landmarks_places', name: 'Достопримечательности и здания', shortName: 'Достопримечательности', iconType: 'landmark', examples: ['Биг-Бен', 'Бранденбургские ворота', 'Башня', 'Библиотека', 'Базилика'], desc: 'Памятники, замки, дворцы, соборы, башни, монументы и кремли.', officialDieIndex: 4 },
  { id: 'school_sciences', name: 'Школьные предметы и науки', shortName: 'Науки и предметы', iconType: 'graduation-cap', examples: ['Биология', 'Ботаника', 'Биохимия', 'Биофизика', 'Богословие'], desc: 'Дисциплины, разделы науки, школьные и университетские предметы.', officialDieIndex: 4 },
  { id: 'nations_peoples', name: 'Народы, национальности и жители', shortName: 'Народы и жители', iconType: 'users', examples: ['Белорусы', 'Болгары', 'Британцы', 'Башкиры', 'Бургундцы'], desc: 'Народы мира, этносы, жители регионов и исторических государств.', officialDieIndex: 4 },
  { id: 'historical_eras', name: 'Исторические эпохи и события', shortName: 'История и эпохи', iconType: 'hourglass', examples: ['Бронзовый век', 'Бородинская битва', 'Буржуазная революция', 'Битва за Москву', 'Брестский мир'], desc: 'Войны, революции, мирные договоры, исторические периоды и века.', officialDieIndex: 4 },
  { id: 'currencies_money', name: 'Валюты, деньги и финансы', shortName: 'Деньги и валюты', iconType: 'coins', examples: ['Бат', 'Боливар', 'Биткоин', 'Банкнота', 'Бюджет'], desc: 'Мировые валюты, монеты, банковские термины, кредиты и ценные бумаги.', officialDieIndex: 4 },
  { id: 'city_places', name: 'Места и объекты в городе', shortName: 'Объекты в городе', iconType: 'map-pin', examples: ['Бульвар', 'Больница', 'Библиотека', 'Банк', 'Бассейн'], desc: 'Улицы, площади, вокзалы, парки, набережные, мосты и скверы.', officialDieIndex: 4 },
  { id: 'law_government', name: 'Государство, законы и право', shortName: 'Законы и право', iconType: 'scale', examples: ['Бюллетень', 'Билль', 'Безопасность', 'Банкротство', 'Беженцы'], desc: 'Конституция, суды, выборы, парламенты, кодексы и права граждан.', officialDieIndex: 4 },
  { id: 'languages_scripts', name: 'Языки мира и письменность', shortName: 'Языки и алфавиты', iconType: 'languages', examples: ['Баскский', 'Болгарский', 'Башкирский', 'Бенгальский', 'Белорусский'], desc: 'Языки, диалекты, алфавиты, иероглифы, руны и правила грамматики.', officialDieIndex: 4 },
  { id: 'famous_people', name: 'Великие учёные и лидеры', shortName: 'Великие личности', iconType: 'user-check', examples: ['Бор', 'Беринг', 'Бехтерев', 'Бонапарт', 'Бисмарк'], desc: 'Исторические деятели, полководцы, изобретатели, нобелевские лауреаты.', officialDieIndex: 4 },
  { id: 'medical_health', name: 'Медицина, здоровье и анатомия', shortName: 'Медицина и здоровье', iconType: 'stethoscope', examples: ['Бинт', 'Бронхит', 'Бактерия', 'Больница', 'Бицепс'], desc: 'Органы человека, лекарства, диагнозы, медицинские приборы и врачи.', officialDieIndex: 4 },
  { id: 'space_geography', name: 'Столицы и мегаполисы мира', shortName: 'Столицы мира', iconType: 'globe', examples: ['Бангкок', 'Бразилиа', 'Будапешт', 'Бухарест', 'Богота'], desc: 'Главные политические и культурные центры всех континентов.', officialDieIndex: 4 },
  { id: 'sea_ports_canals', name: 'Морские порты, каналы и маяки', shortName: 'Порты и каналы', iconType: 'anchor', examples: ['Босфор', 'Беломорканал', 'Балтийск', 'Бейрут порт', 'Бремен'], desc: 'Судоходные каналы, гавани, проливы, верфи и причалы.', officialDieIndex: 4 },
  { id: 'museums_theatres', name: 'Музеи, театры и галереи', shortName: 'Музеи и театры', iconType: 'library', examples: ['Большой театр', 'Британский музей', 'Биеннале', 'Бахрушинский музей', 'Бельведер'], desc: 'Культурные учреждения, оперные театры, филармонии и галереи.', officialDieIndex: 4 },
  { id: 'university_faculties', name: 'Университеты и факультеты', shortName: 'ВУЗы и образование', iconType: 'book-marked', examples: ['Бакалавриат', 'Биофак', 'Библиотечное дело', 'Бюджетное место', 'Бизнес-школа'], desc: 'Академии, институты, студенческие термины, ученые степени и сессии.', officialDieIndex: 4 },
  { id: 'traditions_cultures', name: 'Обычаи, ритуалы и культура народов', shortName: 'Культура и обычаи', iconType: 'smile', examples: ['Бракосочетание', 'Благословение', 'Банька', 'Быт', 'Братство'], desc: 'Свадебные, народные и семейные обычаи, фольклор и этикет.', officialDieIndex: 4 },
  { id: 'continents_regions', name: 'Регионы мира, штаты и провинции', shortName: 'Регионы и провинции', iconType: 'map', examples: ['Бавария', 'Бургундия', 'Бретань', 'Британская Колумбия', 'Башкортостан'], desc: 'Области, штаты, земли, воеводства, кантоны и исторические области.', officialDieIndex: 4 },
  { id: 'social_roles', name: 'Семейные и социальные роли', shortName: 'Семья и общество', iconType: 'heart-handshake', examples: ['Бабушка', 'Брат', 'Босс', 'Бригадир', 'Баловник'], desc: 'Родственники, члены семьи, друзья, коллеги и социальный статус.', officialDieIndex: 4 },

  // КУБИК 5 (20) — Swapped icon for music_instruments_artists as requested!
  { id: 'toys_games', name: 'Игрушки и названия игр', shortName: 'Игрушки и игры', iconPath: './assets/icons/toy.svg', iconType: 'gamepad', examples: ['Бадминтон', 'Барби', 'Бакуган', 'Бильярд', 'Баскетбол'], desc: 'Настольные, видео-, уличные игры, конструкторы, куклы, спортивные игры.', officialDieIndex: 5 },
  { id: 'sports', name: 'Виды спорта', shortName: 'Виды спорта', iconPath: './assets/icons/sport.svg', iconType: 'trophy', examples: ['Биатлон', 'Бокс', 'Баскетбол', 'Бадминтон', 'Бобслей'], desc: 'Олимпийские, игровые, индивидуальные и командные спортивные дисциплины.', officialDieIndex: 5 },
  { id: 'clothes_designers', name: 'Предметы одежды, имена дизайнеров и марки одежды', shortName: 'Одежда и бренды', iconPath: './assets/icons/dress.svg', iconType: 'shirt', examples: ['Брюки', 'Блузка', 'Балаклава', 'Ботинки', 'Balenciaga'], desc: 'Предметы гардероба, обувь, аксессуары, дизайнеры, модельеры и бренды.', officialDieIndex: 5 },
  { id: 'accessories_items', name: 'Аксессуары, украшения и часы', shortName: 'Аксессуары и стиль', iconType: 'watch', examples: ['Браслет', 'Брошь', 'Берет', 'Бандана', 'Бабочка'], desc: 'Ювелирные изделия, сумки, часы, очки, пояса, шапки, украшения.', officialDieIndex: 5 },
  { id: 'music_instruments_artists', name: 'Музыкальные инструменты, музыканты, группы, названия песен', shortName: 'Музыка и группы', iconPath: './assets/icons/music.svg', iconType: 'music', examples: ['Балалайка', 'Баян', 'Бас-гитара', 'Би-2', 'Баста'], desc: 'Инструменты, исполнители, вокалисты, композиторы, ансамбли и хиты.', officialDieIndex: 5 },
  { id: 'hobbies_crafts', name: 'Хобби, ремёсла и творчество', shortName: 'Хобби и ремёсла', iconType: 'palette', examples: ['Батик', 'Бисероплетение', 'Боулинг', 'Балет', 'Бодибилдинг'], desc: 'Творческие увлечения, коллекционирование, рукоделие и досуг.', officialDieIndex: 5 },
  { id: 'board_card_games', name: 'Настольные и карточные игры', shortName: 'Настольные игры', iconType: 'dices', examples: ['Бридж', 'Белот', 'Блэкджек', 'Бинго', 'Башня (Дженга)'], desc: 'Стратегии, шашки, шахматы, карточные игры, пасьянсы и фишки.', officialDieIndex: 5 },
  { id: 'winter_sports', name: 'Зимние виды спорта', shortName: 'Зимний спорт', iconType: 'snowflake', examples: ['Биатлон', 'Бобслей', 'Бег на коньках', 'Бугель', 'Банди'], desc: 'Лыжи, сноуборд, фигурное катание, хоккей, санный спорт и коньки.', officialDieIndex: 5 },
  { id: 'water_sports', name: 'Водный спорт и плавание', shortName: 'Водный спорт', iconType: 'waves', examples: ['Баттерфляй', 'Брасс', 'Байдарки', 'Бодибординг', 'Буер'], desc: 'Плавание, серфинг, дайвинг, водное поло, гребля и парусный спорт.', officialDieIndex: 5 },
  { id: 'footwear_shoes', name: 'Обувь и её разновидности', shortName: 'Обувь', iconType: 'footprints', examples: ['Ботинки', 'Босоножки', 'Ботфорты', 'Балетки', 'Берцы'], desc: 'Кроссовки, сапоги, туфли, кеды, сандалии, сланцы и мокасины.', officialDieIndex: 5 },
  { id: 'fabrics_materials', name: 'Ткани, текстиль и швейное дело', shortName: 'Ткани и текстиль', iconType: 'scissors', examples: ['Бархат', 'Батист', 'Бязь', 'Букле', 'Бостон'], desc: 'Шёлк, хлопок, шерсть, кружево, нитки, пуговицы и лекала.', officialDieIndex: 5 },
  { id: 'sports_equipment', name: 'Спортинвентарь и снаряжение', shortName: 'Спортинвентарь', iconType: 'target', examples: ['Брусья', 'Батут', 'Бревно', 'Бита', 'Бумеранг'], desc: 'Мячи, ракетки, гантели, штанги, турники, маты и сетки.', officialDieIndex: 5 },
  { id: 'dance_styles', name: 'Танцы и хореография', shortName: 'Танцы и балет', iconType: 'music-2', examples: ['Балет', 'Бачата', 'Болеро', 'Брейк-данс', 'Буги-вуги'], desc: 'Бальные танцы, современные направления, народные пляски и танго.', officialDieIndex: 5 },
  { id: 'jewelry_precious', name: 'Ювелирные украшения', shortName: 'Украшения и ювелирка', iconType: 'gem', examples: ['Браслет', 'Брошь', 'Бриллиант', 'Бусы', 'Брелок'], desc: 'Кольца, серьги, кулоны, колье, диадемы, цепочки и перстни.', officialDieIndex: 5 },
  { id: 'headwear_hats', name: 'Головные уборы и причёски', shortName: 'Головные уборы', iconType: 'crown', examples: ['Берет', 'Бандана', 'Бескозырка', 'Бомбер-кепка', 'Балаклава'], desc: 'Шляпы, кепки, панамы, тюбетейки, короны и стильные шапки.', officialDieIndex: 5 },
  { id: 'bag_luggage', name: 'Сумки, рюкзаки и багаж', shortName: 'Сумки и багаж', iconType: 'briefcase', examples: ['Барсетка', 'Баул', 'Бэг', 'Багаж', 'Бьюти-кейс'], desc: 'Портфели, чемоданы, клатчи, спортивные сумки и саквояжи.', officialDieIndex: 5 },
  { id: 'team_sports', name: 'Командные спортивные игры', shortName: 'Командные игры', iconType: 'trophy', examples: ['Баскетбол', 'Бейсбол', 'Бадминтон', 'Бенди', 'Бочче'], desc: 'Футбол, волейбол, регби, хоккей, поло и крикет.', officialDieIndex: 5 },
  { id: 'extreme_sports', name: 'Экстремальный спорт и туризм', shortName: 'Экстрим и приключения', iconType: 'zap', examples: ['Бейсджампинг', 'Байкерство', 'Боулдеринг', 'Бугель', 'Банджи-джампинг'], desc: 'Парашюты, рафтинг, альпинизм, паркур, скейтборд и вейкборд.', officialDieIndex: 5 },
  { id: 'outdoor_activities', name: 'Кемпинг, туризм и рыбалка', shortName: 'Кемпинг и рыбалка', iconType: 'tent', examples: ['Блесна', 'Байдарка', 'Бивак', 'Бинокль', 'Бочка для костра'], desc: 'Палатки, удочки, костры, спальники, компасы и походная романтика.', officialDieIndex: 5 },
  { id: 'fitness_gym', name: 'Фитнес, тренировки и гимнастика', shortName: 'Фитнес и тренировки', iconType: 'activity', examples: ['Бёрпи', 'Бодибилдинг', 'Брусья', 'Бодифлекс', 'Балансир'], desc: 'Упражнения, тренажёры, растяжка, кардио, йога и пилатес.', officialDieIndex: 5 },

  // КУБИК 6 (20)
  { id: 'movies_tv_actors', name: 'Названия фильмов и телепередач, имена актёров и телеведущих', shortName: 'Кино и актёры', iconPath: './assets/icons/cinema.svg', iconType: 'clapperboard', examples: ['Брат', 'Бумер', 'Бэтмен', 'Безруков', 'Бодров'], desc: 'Фильмы, сериалы, ток-шоу, мультфильмы, актёры, актрисы и телеведущие.', officialDieIndex: 6 },
  { id: 'books_authors', name: 'Названия книг и имена авторов', shortName: 'Книги и авторы', iconPath: './assets/icons/book.svg', iconType: 'book', examples: ['Булгаков', 'Блок', 'Бунин', 'Белая гвардия', 'Бесы'], desc: 'Литературные произведения, повести, романы, поэмы, писатели и поэты.', officialDieIndex: 6 },
  { id: 'fairytales_heroes', name: 'Сказочные, былинные и мифические герои', shortName: 'Сказочные герои', iconType: 'wand-2', examples: ['Буратино', 'Баба-Яга', 'Бармалей', 'Белоснежка', 'Балда'], desc: 'Герои сказок, былин, легенд, мифологии, боги и фольклорные существа.', officialDieIndex: 6 },
  { id: 'cartoons_series', name: 'Мультфильмы и анимация', shortName: 'Мультфильмы', iconType: 'film', examples: ['Бэмби', 'Босс-молокосос', 'Бэтмен', 'Балу', 'Болек'], desc: 'Полнометражные мультфильмы, мультсериалы, герои Союзмультфильма и Disney.', officialDieIndex: 6 },
  { id: 'video_games_heroes', name: 'Компьютерные игры и персонажи', shortName: 'Видеоигры и герои', iconType: 'gamepad', examples: ['Браво Старс', 'Баузер', 'Биошок', 'Бладборн', 'Байонетта'], desc: 'Видеоигры, киберспортивные дисциплины, культовые персонажи игр.', officialDieIndex: 6 },
  { id: 'celebrations_customs', name: 'Праздники, традиции и события', shortName: 'Праздники и события', iconType: 'party-popper', examples: ['Бал', 'Банкет', 'Благовещение', 'Бракосочетание', 'Биеннале'], desc: 'Календарные, народные, государственные праздники, обряды и фестивали.', officialDieIndex: 6 },
  { id: 'superheroes_comics', name: 'Супергерои, комиксы и злодеи', shortName: 'Супергерои и комиксы', iconType: 'shield-alert', examples: ['Бэтмен', 'Блэк Пантера', 'Бэйн', 'Блейд', 'Бруно Буччеллати'], desc: 'Персонажи Marvel, DC, манги, суперспособности и графические романы.', officialDieIndex: 6 },
  { id: 'detectives_mysteries', name: 'Детективы, тайны и расследования', shortName: 'Детективы и тайны', iconType: 'search', examples: ['Бейкер-стрит', 'Бонд', 'Борн', 'Брюс Уэйн', 'Бельведерский призрак'], desc: 'Следователи, шпионы, тайные ордены, расследования и загадки.', officialDieIndex: 6 },
  { id: 'music_genres_bands', name: 'Музыкальные жанры и рок-группы', shortName: 'Жанры и группы', iconType: 'disc', examples: ['Блюз', 'Бардовская песня', 'Би-2', 'Битлз', 'Баста'], desc: 'Рок, джаз, поп, рэп, шансон, классическая музыка и знаменитые группы.', officialDieIndex: 6 },
  { id: 'theatre_plays', name: 'Театральные пьесы, оперы и балеты', shortName: 'Театр и пьесы', iconType: 'drama', examples: ['Бесприданница', 'Борис Годунов', 'Баядерка', 'Балаганчик', 'Бег'], desc: 'Спектакли, драмы, водевили, декорации, амплуа и закулисье.', officialDieIndex: 6 },
  { id: 'art_styles_artists', name: 'Художники, картины и стили живописи', shortName: 'Живопись и художники', iconType: 'brush', examples: ['Брюллов', 'Боттичелли', 'Бакст', 'Барокко', 'Баталистика'], desc: 'Портреты, пейзажи, импрессионизм, авангард, скульптура и шедевры.', officialDieIndex: 6 },
  { id: 'folklore_legends', name: 'Мифы, былины и сказания', shortName: 'Мифы и легенды', iconType: 'flame-kindling', examples: ['Былина', 'Бастет', 'Брахма', 'Бальдр', 'Берсерк'], desc: 'Мифы Древней Греции, Скандинавии, славянский эпос и сказания.', officialDieIndex: 6 },
  { id: 'tv_shows_programs', name: 'Телешоу, передачи и сериалы', shortName: 'Телешоу и передачи', iconType: 'tv', examples: ['Бригада', 'Битва экстрасенсов', 'Большая стирка', 'Блеф-клуб', 'Белая студия'], desc: 'Реалити-шоу, викторины, сериалы, утренние передачи и ток-шоу.', officialDieIndex: 6 },
  { id: 'sci_fi_fantasy', name: 'Фантастика, фэнтези и миры', shortName: 'Фантастика и фэнтези', iconType: 'rocket', examples: ['Бильбо', 'Блейд Раннер', 'Бегущий по лезвию', 'Белый маг', 'Белый ходок'], desc: 'Звездные войны, эльфы, драконы, роботы, путешествия во времени и магия.', officialDieIndex: 6 },
  { id: 'poetry_poems', name: 'Стихи, поэмы и великие поэты', shortName: 'Поэзия и поэты', iconType: 'scroll', examples: ['Блок', 'Бродский', 'Брюсов', 'Байрон', 'Белые березы'], desc: 'Строфы, рифмы, баллады, сонеты, классики поэзии и серебряный век.', officialDieIndex: 6 },
  { id: 'circus_magic', name: 'Цирк, фокусы и иллюзии', shortName: 'Цирк и иллюзии', iconType: 'smile-plus', examples: ['Белый клоун', 'Булава', 'Батут', 'Бенефис', 'Баланс'], desc: 'Акробаты, жонглеры, фокусники, клоуны, дрессировщики и арена.', officialDieIndex: 6 },
  { id: 'cinema_professions', name: 'Кинематограф и съёмочная площадка', shortName: 'Профессии кино', iconType: 'video', examples: ['Блокбастер', 'Бутафор', 'Боди-дублёр', 'Бэкстейдж', 'Байопик'], desc: 'Режиссура, спецэффекты, каскадёры, грим, сценарии и съёмки кино.', officialDieIndex: 6 },
  { id: 'carnivals_festivals', name: 'Карнавалы, фестивали и ярмарки', shortName: 'Фестивали и карнавал', iconType: 'bell', examples: ['Бразильский карнавал', 'Биеннале', 'Базар', 'Бал-маскарад', 'Бумажное шоу'], desc: 'Маскарады, уличные шествия, музыкальные опен-эйры и праздничные парады.', officialDieIndex: 6 },
  { id: 'board_rpg_quests', name: 'Квесты, приключения и ролевые игры', shortName: 'Квесты и приключения', iconType: 'swords', examples: ['Босс', 'Броня', 'Бард', 'Берсерк', 'Булава'], desc: 'D&D, настольные приключения, эскейп-румы, герои и подземелья.', officialDieIndex: 6 },
  { id: 'comedy_humor', name: 'Комедии, юмор и сатира', shortName: 'Юмор и комедия', iconType: 'laugh', examples: ['Байка', 'Буффонада', 'Бриллиантовая рука', 'Бенни Хилл', 'Балаган'], desc: 'Стендап, скетчи, анекдоты, пародии, сатира и смешные передачи.', officialDieIndex: 6 }
];

const CATEGORIES = [
  ...CLASSIC_CATEGORIES_RU.map(c => ({ ...c, tags: CLASSIC_CATEGORY_TAGS[c.id] || [] })),
  ...EXTRA_CATEGORIES_RU
];

const CATEGORIES_MAP = new Map(CATEGORIES.map(c => [c.id, c]));

// Expanded 32-sided dice partitions (192 categories total)
const OFFICIAL_DICE_SIDES = {};
[1, 2, 3, 4, 5, 6].forEach(dieNum => {
  OFFICIAL_DICE_SIDES[dieNum] = CATEGORIES.filter(c => c.officialDieIndex === dieNum).map(c => c.id);
});

const LETTER_TILES = [
  { id: 'tile_a', letters: ['А'], displayLabel: 'А', isComposite: false },
  { id: 'tile_b', letters: ['Б'], displayLabel: 'Б', isComposite: false },
  { id: 'tile_v', letters: ['В'], displayLabel: 'В', isComposite: false },
  { id: 'tile_g', letters: ['Г'], displayLabel: 'Г', isComposite: false },
  { id: 'tile_d', letters: ['Д'], displayLabel: 'Д', isComposite: false },
  { id: 'tile_e_yo_zh', letters: ['Е', 'Ё', 'Ж'], displayLabel: 'Е, Ё, Ж', isComposite: true },
  { id: 'tile_z', letters: ['З'], displayLabel: 'З', isComposite: false },
  { id: 'tile_i_y', letters: ['И', 'Й'], displayLabel: 'И, Й', isComposite: true },
  { id: 'tile_k', letters: ['К'], displayLabel: 'К', isComposite: false },
  { id: 'tile_l', letters: ['Л'], displayLabel: 'Л', isComposite: false },
  { id: 'tile_m', letters: ['М'], displayLabel: 'М', isComposite: false },
  { id: 'tile_n', letters: ['Н'], displayLabel: 'Н', isComposite: false },
  { id: 'tile_o', letters: ['О'], displayLabel: 'О', isComposite: false },
  { id: 'tile_p', letters: ['П'], displayLabel: 'П', isComposite: false },
  { id: 'tile_r', letters: ['Р'], displayLabel: 'Р', isComposite: false },
  { id: 'tile_s', letters: ['С'], displayLabel: 'С', isComposite: false },
  { id: 'tile_t', letters: ['Т'], displayLabel: 'Т', isComposite: false },
  { id: 'tile_u', letters: ['У'], displayLabel: 'У', isComposite: false },
  { id: 'tile_f_kh', letters: ['Ф', 'Х'], displayLabel: 'Ф, Х', isComposite: true },
  { id: 'tile_ts_ch_sh_shch', letters: ['Ц', 'Ч', 'Ш', 'Щ'], displayLabel: 'Ц, Ч, Ш, Щ', isComposite: true },
  { id: 'tile_e_yu_ya', letters: ['Э', 'Ю', 'Я'], displayLabel: 'Э, Ю, Я', isComposite: true }
];

const AVAILABLE_AVATARS = ['🐱', '🦊', '🐼', '🦁', '🐻', '🐰', '🐸', '🦉', '🐯', '🐧', '🦄', '🐨', '🐙', '🐺', '🦝'];
const AVAILABLE_COLORS = ['#0d9488', '#ea580c', '#7c3aed', '#0284c7', '#e11d48', '#16a34a', '#d97706', '#4f46e5'];

// =============================================================================
// 4. OFFLINE SOUND & HAPTIC VIBRATION ENGINE (Web Audio API)
// =============================================================================

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.isVibrationEnabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  vibrate(pattern) {
    if (!this.isVibrationEnabled || typeof window === 'undefined') return;
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {}
    }
  }

  playClick() {
    this.vibrate(15);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {}
  }

  playDiceRoll() {
    this.vibrate([30, 25, 35, 30, 45, 35, 60]);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const count = 8;
      for (let i = 0; i < count; i++) {
        const delay = Math.pow(i / count, 1.35) * 0.46;
        const t = now + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(360 + Math.random() * 380, t);
        filter.Q.setValueAtTime(6, t);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150 + Math.random() * 160, t);
        osc.frequency.exponentialRampToValueAtTime(60, t + 0.045);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.06);
      }
    } catch (e) {}
  }

  playPickDie() {
    this.vibrate(25);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch (e) {}
  }

  playUnpickDie() {
    this.vibrate(20);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.05);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }

  playTick(isUrgent = false) {
    if (isUrgent) this.vibrate(20);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isUrgent ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isUrgent ? 880 : 660, now);
      osc.frequency.exponentialRampToValueAtTime(isUrgent ? 440 : 330, now + 0.03);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(isUrgent ? 0.22 : 0.07, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }

  playTimeUpGong() {
    this.vibrate([150, 60, 150, 60, 260]);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [320, 480, 640, 960].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.24 / (idx + 1), now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.9);
      });
    } catch (e) {}
  }

  playGemChime() {
    this.vibrate([40, 25, 60]);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [587.33, 880, 1174.66].forEach((freq, idx) => {
        const t = now + idx * 0.07;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.4);
      });
    } catch (e) {}
  }

  playVictory() {
    this.vibrate([100, 50, 100, 50, 150, 70, 320]);
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      let offset = 0;
      notes.forEach((freq) => {
        const t = now + offset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.24, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.35);
        offset += 0.14;
      });
    } catch (e) {}
  }
}

const sounds = new SoundEngine();

// =============================================================================
// 5. SCREEN WAKE LOCK & ACCIDENTAL RELOAD GUARD
// =============================================================================

class WakeLockManager {
  constructor() {
    this.sentinel = null;
    this.enabled = true;
    if (typeof window !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.enabled) {
          this.request();
        }
      });
      // Re-acquire on first user gesture (required by iOS Safari)
      const unlockOnce = () => {
        if (this.enabled) this.request();
        window.removeEventListener('pointerdown', unlockOnce);
      };
      window.addEventListener('pointerdown', unlockOnce, { passive: true });
    }
  }

  isSupported() {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  }

  async setEnabled(flag) {
    this.enabled = !!flag;
    if (this.enabled) {
      await this.request();
    } else {
      await this.release();
    }
  }

  async request() {
    if (!this.enabled || !this.isSupported()) return false;
    try {
      if (this.sentinel && !this.sentinel.released) return true;
      this.sentinel = await navigator.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => { this.sentinel = null; });
      return true;
    } catch (e) {
      this.sentinel = null;
      return false;
    }
  }

  async release() {
    try {
      if (this.sentinel && !this.sentinel.released) {
        await this.sentinel.release();
      }
    } catch (e) {}
    this.sentinel = null;
  }
}

const wakeLock = new WakeLockManager();

let reloadGuardEnabled = true;
let isIntentionalReload = false;
let lastBackGuardPressAt = 0;

function hasActiveGameProgress() {
  if (!gameState) return false;
  if (gameState.currentStage !== 'stage_home' && gameState.currentStage !== 'stage_players') return true;
  if (gameState.roundNumber > 1) return true;
  return gameState.players.some(p => (p.crystals || 0) > 0);
}

function setupReloadGuard() {
  window.addEventListener('beforeunload', (e) => {
    if (!reloadGuardEnabled || isIntentionalReload) return;
    if (hasActiveGameProgress()) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  });

  try {
    window.history.replaceState({ appGuard: true, guardBase: true }, '');
    window.history.pushState({ appGuard: true }, '');
  } catch (e) {}

  window.addEventListener('popstate', () => {
    // Close any open modal first
    const openModals = ['ios-install-modal', 'rules-modal', 'symbol-modal', 'dice-faces-modal', 'roster-modal', 'reset-modal', 'settings-modal'];
    for (const id of openModals) {
      const el = document.getElementById(id);
      if (el && el.classList.contains('open')) {
        el.classList.remove('open');
        try { window.history.pushState({ appGuard: true }, ''); } catch (e) {}
        return;
      }
    }

    if (!reloadGuardEnabled) return;

    // Navigate back inside sequential screens instead of leaving the app
    if (appView !== 'game') {
      exitUtilityView();
      try { window.history.pushState({ appGuard: true }, ''); } catch (e) {}
      return;
    }

    const backMap = {
      stage_setup: 'stage_home',
      stage_players: 'stage_setup',
      stage_dice: gameState.roundNumber === 1 ? 'stage_players' : 'stage_home',
      stage_round_brief: 'stage_dice',
      stage_timer: 'stage_round_brief',
      stage_scoring: 'stage_timer',
      stage_victory: 'stage_scoring'
    };

    const prevStage = backMap[gameState.currentStage];
    if (prevStage) {
      setStage(prevStage, 'back');
      try { window.history.pushState({ appGuard: true }, ''); } catch (e) {}
      return;
    }

    // On Home screen, require double back press to exit
    const now = Date.now();
    if (now - lastBackGuardPressAt > 2600) {
      lastBackGuardPressAt = now;
      showToast(str().toastBackGuard);
      try { window.history.pushState({ appGuard: true }, ''); } catch (e) {}
    }
  });
}

// =============================================================================
// 6. GAME STATE, ROSTER & SETTINGS (ISOLATED LOCAL STORAGE FOR GITHUB PAGES)
// =============================================================================

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createDefaultDice() {
  return [1, 2, 3, 4, 5, 6].map((dieNum) => {
    const sides = OFFICIAL_DICE_SIDES[dieNum] || ['cook_dishes', 'fruits_veggies'];
    const randomSide = sides[Math.floor(Math.random() * sides.length)];
    return {
      id: dieNum,
      categoryId: randomSide,
      assignedPlayerId: null,
      availableCategoryIds: sides
    };
  });
}

function getDefaultPlayerName(idx) {
  return str().defaultPlayerName(idx);
}

function isPlaceholderPlayerName(name) {
  return /^(?:Игрок|Player)(?:\s+\d+)?$/i.test((name || '').trim());
}

function syncPlaceholderPlayerNames(targetLang) {
  const prefix = targetLang === 'en' ? 'Player' : 'Игрок';
  gameState.players.forEach((p, idx) => {
    const trimmed = (p.name || '').trim();
    const match = trimmed.match(/^(?:Игрок|Player)(?:\s+(\d+))?$/i);
    if (match) {
      p.name = `${prefix} ${match[1] || idx + 1}`;
    }
  });
}

function getLetterDeckTemplate(lang = currentLang) {
  return lang === 'en' ? LETTER_TILES_EN : LETTER_TILES;
}

function mapTileToLang(tile, targetLang = currentLang) {
  if (!tile) return null;
  let idx = LETTER_TILES.findIndex(t => t.id === tile.id);
  if (idx === -1) idx = LETTER_TILES_EN.findIndex(t => t.id === tile.id);
  const template = getLetterDeckTemplate(targetLang);
  return idx >= 0 && template[idx] ? { ...template[idx] } : { ...template[0] };
}

function syncDeckLanguage(targetLang = currentLang) {
  if (Array.isArray(gameState.deck)) {
    gameState.deck = gameState.deck.map(tile => mapTileToLang(tile, targetLang));
  }
  if (gameState.currentLetterTile) {
    gameState.currentLetterTile = mapTileToLang(gameState.currentLetterTile, targetLang);
  }
}

function createDefaultState(previousPlayers = null, startStage = 'stage_home') {
  const players = Array.isArray(previousPlayers) && previousPlayers.length >= 2
    ? previousPlayers.slice(0, 6).map((p, index) => ({
      id: p.id || 'p' + (index + 1),
      name: p.name || getDefaultPlayerName(index + 1),
      color: p.color || AVAILABLE_COLORS[index % AVAILABLE_COLORS.length],
      avatar: p.avatar || AVAILABLE_AVATARS[index % AVAILABLE_AVATARS.length],
      crystals: 0,
      roundCrystals: 0,
      assignedCategoryId: null
    }))
    : [
      { id: 'p1', name: getDefaultPlayerName(1), color: AVAILABLE_COLORS[0], avatar: '🐱', crystals: 0, roundCrystals: 0, assignedCategoryId: null },
      { id: 'p2', name: getDefaultPlayerName(2), color: AVAILABLE_COLORS[1], avatar: '🦊', crystals: 0, roundCrystals: 0, assignedCategoryId: null },
      { id: 'p3', name: getDefaultPlayerName(3), color: AVAILABLE_COLORS[2], avatar: '🐼', crystals: 0, roundCrystals: 0, assignedCategoryId: null }
    ];

  return {
    version: 2,
    currentStage: startStage,
    resumeStage: null,
    roundNumber: 1,
    targetCrystals: 15,
    activeFirstPlayerIndex: 0,
    players,
    dice: createDefaultDice(),
    deck: shuffle(getLetterDeckTemplate()),
    discardPile: [],
    currentLetterTile: null,
    timerSeconds: 90,
    timerDuration: 90,
    isTimerRunning: false,
    winnerPlayerId: null,
    isFinished: false
  };
}

let appView = 'game'; // 'game' | 'standalone_timer' | 'symbols'
let previousAppView = 'game';
let transitionDirection = 'forward'; // 'forward' | 'back'
let pendingNewMatch = false;

// Animation flags (transient UI feedback)
let rollingAllDice = false;
let rollingSingleDieId = null;
let justPickedDieId = null;
let letterFlipPending = false;
let lastVictorySoundKey = null;

let gameState = (function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 2 && Array.isArray(parsed.players) && Array.isArray(parsed.dice)) {
        // Never restore an already-completed match as an unfinished saved game
        if (parsed.isFinished || parsed.currentStage === 'stage_victory') {
          const fresh = createDefaultState(parsed.players, 'stage_home');
          if (parsed.targetCrystals) fresh.targetCrystals = parsed.targetCrystals;
          if (parsed.timerDuration) {
            fresh.timerDuration = parsed.timerDuration;
            fresh.timerSeconds = parsed.timerDuration;
          }
          return fresh;
        }
        parsed.dice.forEach(d => {
          d.availableCategoryIds = OFFICIAL_DICE_SIDES[d.id] || d.availableCategoryIds;
        });
        const validStages = ['stage_home', 'stage_setup', 'stage_players', 'stage_dice', 'stage_round_brief', 'stage_timer', 'stage_scoring', 'stage_victory'];
        if (!validStages.includes(parsed.currentStage)) {
          parsed.currentStage = 'stage_home';
        }
        parsed.isFinished = false;
        return parsed;
      }
    }
  } catch (e) {
    console.error('Storage error:', e);
  }
  return createDefaultState(null, 'stage_home');
})();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

// Past Players Roster
function loadPastPlayers() {
  try {
    const raw = localStorage.getItem(ROSTER_KEY) || localStorage.getItem(LEGACY_ROSTER_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

function savePlayersToRoster(players) {
  try {
    const existing = loadPastPlayers();
    const map = new Map();
    existing.forEach(p => {
      const name = p.name.trim();
      if (name && !isPlaceholderPlayerName(name)) map.set(name.toLowerCase(), p);
    });
    players.forEach(p => {
      const trimmed = p.name.trim();
      if (!trimmed || isPlaceholderPlayerName(trimmed)) return;
      map.set(trimmed.toLowerCase(), {
        name: trimmed,
        avatar: p.avatar,
        color: p.color,
        lastPlayed: Date.now()
      });
    });
    const updated = Array.from(map.values()).sort((a, b) => b.lastPlayed - a.lastPlayed).slice(0, 24);
    localStorage.setItem(ROSTER_KEY, JSON.stringify(updated));
  } catch (e) {}
}

function removePlayerFromRoster(name) {
  try {
    const existing = loadPastPlayers();
    const filtered = existing.filter(p => p.name.trim().toLowerCase() !== name.trim().toLowerCase());
    localStorage.setItem(ROSTER_KEY, JSON.stringify(filtered));
  } catch (e) {}
}

// Settings Persistence
function syncMetaThemeColor(theme) {
  const meta = document.getElementById('meta-theme-color');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#091114' : '#f4f6f4');
  }
}

function loadSettings() {
  sounds.isVibrationEnabled = true;
  wakeLock.enabled = true;
  reloadGuardEnabled = true;

  try {
    const raw = localStorage.getItem(SETTINGS_KEY) || localStorage.getItem(LEGACY_SETTINGS_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      sounds.isMuted = !!s.isMuted;
      sounds.isVibrationEnabled = s.isVibrationEnabled !== false;
      wakeLock.enabled = s.wakeLockEnabled !== false;
      reloadGuardEnabled = s.reloadGuardEnabled !== false;
      if (s.lang === 'en' || s.lang === 'ru') {
        currentLang = s.lang;
      }
      if (s.theme === 'dark' || s.theme === 'light') {
        document.documentElement.setAttribute('data-theme', s.theme);
        syncMetaThemeColor(s.theme);
        return;
      }
    }
  } catch (e) {}

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const fallbackTheme = prefersDark ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', fallbackTheme);
  syncMetaThemeColor(fallbackTheme);
}

function saveSettings() {
  try {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const s = {
      isMuted: sounds.isMuted,
      isVibrationEnabled: sounds.isVibrationEnabled,
      wakeLockEnabled: wakeLock.enabled,
      reloadGuardEnabled,
      theme: currentTheme,
      lang: currentLang
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch (e) {}
}

// =============================================================================
// 7. TOAST & TIMER ENGINE
// =============================================================================

let toastTimeout = null;

function showToast(message) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.classList.remove('show');
  }, 2400);
}

let timerInterval = null;

function setupTimerInterval() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (gameState.isTimerRunning && gameState.timerSeconds > 0) {
      gameState.timerSeconds--;
      if (gameState.timerSeconds <= 10 && gameState.timerSeconds > 0) {
        sounds.playTick(true);
      }
      if (gameState.timerSeconds === 0) {
        gameState.isTimerRunning = false;
        sounds.playTimeUpGong();
        saveState();
        renderApp();
        return;
      }
      saveState();
      renderTimerDigits();
    }
  }, 1000);
}

// =============================================================================
// 8. NAVIGATION & SETTINGS CONTROLLERS
// =============================================================================

function setStage(stageId, direction = 'forward') {
  sounds.playClick();
  transitionDirection = direction;
  appView = 'game';
  const playableStages = ['stage_dice', 'stage_round_brief', 'stage_timer', 'stage_scoring'];
  if (stageId === 'stage_victory') {
    gameState.isFinished = true;
    gameState.resumeStage = null;
  } else if (playableStages.includes(stageId)) {
    gameState.isFinished = false;
    gameState.resumeStage = stageId;
  }
  if (stageId === 'stage_dice') {
    savePlayersToRoster(gameState.players);
  }
  if (stageId !== 'stage_timer') {
    gameState.isTimerRunning = false;
  }
  gameState.currentStage = stageId;
  saveState();
  renderApp();
}

function openUtilityView(view) {
  sounds.playClick();
  previousAppView = appView;
  transitionDirection = 'forward';
  appView = view;
  renderApp();
}

function exitUtilityView() {
  sounds.playClick();
  transitionDirection = 'back';
  appView = 'game';
  gameState.isTimerRunning = false;
  renderApp();
}

function toggleLanguage() {
  sounds.playClick();
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  syncPlaceholderPlayerNames(currentLang);
  syncDeckLanguage(currentLang);
  saveSettings();
  saveState();
  applyStaticTranslations();
  syncSettingsUI();
  renderApp();

  // Refresh open dynamic modals if any
  const rosterModal = document.getElementById('roster-modal');
  if (rosterModal && rosterModal.classList.contains('open')) openRosterModal(true);
  const facesModal = document.getElementById('dice-faces-modal');
  if (facesModal && facesModal.classList.contains('open') && activeDieForModalId !== null) openDiceFacesModal(activeDieForModalId, true);
  const symbolModal = document.getElementById('symbol-modal');
  if (symbolModal && symbolModal.classList.contains('open') && activeCategoryForModalId) showCategoryModal(activeCategoryForModalId, true);
}

function openSettingsModal() {
  sounds.playClick();
  syncSettingsUI();
  updatePWAInstallUI();
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.add('open');
}

function closeSettingsModal() {
  sounds.playClick();
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.remove('open');
}

function openRulesFromSettings() {
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.remove('open');
  openRulesModal();
}

function openSymbolsFromSettings() {
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.remove('open');
  openUtilityView('symbols');
}

function openTimerFromSettings() {
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.remove('open');
  openUtilityView('standalone_timer');
}

function toggleMute() {
  sounds.isMuted = !sounds.isMuted;
  if (!sounds.isMuted) sounds.playClick();
  else sounds.vibrate(15);
  saveSettings();
  syncSettingsUI();
}

function toggleVibration() {
  sounds.isVibrationEnabled = !sounds.isVibrationEnabled;
  sounds.playClick();
  saveSettings();
  syncSettingsUI();
}

async function toggleWakeLock() {
  sounds.playClick();
  const next = !wakeLock.enabled;
  if (next && !wakeLock.isSupported()) {
    showToast(str().toastWakeLockUnsupported);
  }
  await wakeLock.setEnabled(next);
  saveSettings();
  syncSettingsUI();
}

function toggleReloadGuard() {
  sounds.playClick();
  reloadGuardEnabled = !reloadGuardEnabled;
  saveSettings();
  syncSettingsUI();
}

function setThemeMode(mode) {
  sounds.playClick();
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  syncMetaThemeColor(next);
  saveSettings();
  syncSettingsUI();
}

function syncSettingsUI() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const lightBtn = document.getElementById('theme-opt-light');
  const darkBtn = document.getElementById('theme-opt-dark');
  if (lightBtn) lightBtn.classList.toggle('active', currentTheme === 'light');
  if (darkBtn) darkBtn.classList.toggle('active', currentTheme === 'dark');

  const setSwitch = (id, checked) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-checked', checked ? 'true' : 'false');
  };
  setSwitch('switch-sound', !sounds.isMuted);
  setSwitch('switch-vibration', sounds.isVibrationEnabled);
  setSwitch('switch-wakelock', wakeLock.enabled);
  setSwitch('switch-guard', reloadGuardEnabled);
}

function applyStaticTranslations() {
  const t = str();
  document.documentElement.lang = t.htmlLang;
  document.title = t.docTitle;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', t.docDesc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', t.docTitle);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', t.docDesc);

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setHTML = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
  const setTitle = (id, val) => { const el = document.getElementById(id); if (el) el.setAttribute('title', val); };

  setText('brand-title', t.brandTitle);
  setTitle('brand-reset-btn', t.brandTitleTooltip);
  setText('lang-toggle-code', t.langBtnText);
  setTitle('lang-toggle-btn', t.langBtnTooltip);
  setTitle('settings-open-btn', t.settingsBtnTooltip);

  // Settings Modal
  setText('settings-modal-title', t.settingsTitle);
  setText('settings-group-guide', t.settingsGroupGuide);
  setText('settings-rules-title', t.settingsRulesTitle);
  setText('settings-rules-desc', t.settingsRulesDesc);
  setText('settings-symbols-title', t.settingsSymbolsTitle);
  setText('settings-symbols-desc', t.settingsSymbolsDesc);
  setText('settings-timer-title', t.settingsTimerTitle);
  setText('settings-timer-desc', t.settingsTimerDesc);
  setText('settings-group-theme', t.settingsGroupTheme);
  setText('settings-theme-light', t.settingsThemeLight);
  setText('settings-theme-dark', t.settingsThemeDark);
  setText('settings-group-prefs', t.settingsGroupPrefs);
  setText('settings-sound-title', t.settingsSoundTitle);
  setText('settings-sound-desc', t.settingsSoundDesc);
  setText('settings-haptics-title', t.settingsHapticsTitle);
  setText('settings-haptics-desc', t.settingsHapticsDesc);
  setText('settings-wakelock-title', t.settingsWakeLockTitle);
  setText('settings-wakelock-desc', t.settingsWakeLockDesc);
  setText('settings-guard-title', t.settingsGuardTitle);
  setText('settings-guard-desc', t.settingsGuardDesc);
  setText('settings-group-pwa', t.settingsGroupPwa);
  setText('settings-isolation-note', t.settingsIsolationNote);

  const reinstallLabel = document.getElementById('settings-reinstall-label');
  const reinstallBtn = document.getElementById('reinstall-app-btn');
  if (reinstallLabel && (!reinstallBtn || !reinstallBtn.disabled)) {
    reinstallLabel.textContent = t.settingsReinstallBtn;
  }

  // Rules Modal
  setText('rules-modal-title', t.rulesModalTitle);
  setText('rules-goal-heading', t.rulesGoalHeading);
  setText('rules-goal-text', t.rulesGoalText);
  setText('rules-round-heading', t.rulesRoundHeading);
  setHTML('rules-round-li1', t.rulesRoundLi1);
  setHTML('rules-round-li2', t.rulesRoundLi2);
  setHTML('rules-round-li3', t.rulesRoundLi3);
  setHTML('rules-round-li4', t.rulesRoundLi4);
  setText('rules-composite-heading', t.rulesCompositeHeading);
  setHTML('rules-composite-text', t.rulesCompositeText);
  setText('rules-got-it-btn', t.rulesGotItBtn);

  // Install Guide Modal
  const ios = isIOSDevice();
  setText('ios-modal-title', ios ? t.iosTitle : t.genericInstallTitle);
  setText('ios-modal-intro', ios ? t.iosIntro : t.genericInstallIntro);
  setHTML('ios-step-1', ios ? t.iosStep1 : t.genericStep1);
  setHTML('ios-step-2', ios ? t.iosStep2 : t.genericStep2);
  setHTML('ios-step-3', ios ? t.iosStep3 : t.genericStep3);
  setText('ios-got-it-btn', t.rulesGotItBtn);

  // Other Modals
  setText('symbol-accept-heading', t.symbolAcceptHeading);
  setText('symbol-examples-heading', t.symbolExamplesHeading);
  setText('symbol-close-btn', t.closeBtn);

  setText('dice-faces-subtitle', t.diceFacesSubtitle);
  setText('dice-faces-done-btn', t.doneBtn);

  setText('roster-modal-title', t.rosterTitle);
  setText('roster-close-btn', t.closeBtn);

  setText('reset-modal-title', t.exitModalTitle);
  setText('reset-modal-body', t.exitModalBodyActive);
  setText('reset-cancel-btn', t.exitStayBtn);
  setText('reset-exit-btn', t.exitConfirmBtn);

  updatePWAInstallUI();
  syncBrandHeaderState();
}

function syncBrandHeaderState() {
  const brandBtn = document.getElementById('brand-reset-btn');
  if (!brandBtn) return;
  const t = str();
  const isHome = appView === 'game' && gameState.currentStage === 'stage_home';
  brandBtn.classList.toggle('is-home', isHome);
  brandBtn.setAttribute('title', isHome ? t.brandTitleHomeTooltip : t.brandTitleTooltip);
  brandBtn.setAttribute('aria-disabled', isHome ? 'true' : 'false');
}

// =============================================================================
// 9. MAIN RENDER DISPATCHER
// =============================================================================

function renderApp() {
  const container = document.getElementById('stage-view-container');
  if (!container) return;
  syncBrandHeaderState();

  if (appView === 'standalone_timer') {
    renderStandaloneTimer(container);
    return;
  }
  if (appView === 'symbols') {
    renderSymbolsLibrary(container);
    return;
  }

  switch (gameState.currentStage) {
    case 'stage_home':
      renderStageHome(container);
      break;
    case 'stage_setup':
      renderStageSetup(container);
      break;
    case 'stage_players':
      renderStagePlayers(container);
      break;
    case 'stage_dice':
      renderStageDice(container);
      break;
    case 'stage_round_brief':
      renderStageRoundBrief(container);
      break;
    case 'stage_timer':
      renderStageTimer(container);
      break;
    case 'stage_scoring':
      renderStageScoring(container);
      break;
    case 'stage_victory':
      renderStageVictory(container);
      break;
    default:
      renderStageHome(container);
      break;
  }
}

// =============================================================================
// 10. SCREEN 1: HOME & GAME SETUP
// =============================================================================

function getHeroLogoSVG() {
  return `
    <svg viewBox="0 0 128 128" aria-hidden="true">
      <defs>
        <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#19C7B5"/>
          <stop offset="55%" stop-color="#0D9488"/>
          <stop offset="100%" stop-color="#0A5C56"/>
        </linearGradient>
        <linearGradient id="heroGem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="120" height="120" rx="30" fill="url(#heroBg)"/>
      <rect x="7" y="7" width="114" height="114" rx="27" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>
      <g transform="rotate(-7 64 62)">
        <path d="M31 28 h66 a14 14 0 0 1 14 14 v38 a14 14 0 0 1 -14 14 h-35 l-15 12 c-3 2.3 -7 0 -7 -3.8 v-8.2 h-9 a14 14 0 0 1 -14 -14 v-38 a14 14 0 0 1 14 -14 z" fill="#063B37" fill-opacity="0.24" transform="translate(0 5)"/>
        <path d="M31 28 h66 a14 14 0 0 1 14 14 v38 a14 14 0 0 1 -14 14 h-35 l-15 12 c-3 2.3 -7 0 -7 -3.8 v-8.2 h-9 a14 14 0 0 1 -14 -14 v-38 a14 14 0 0 1 14 -14 z" fill="#CBE5DF" transform="translate(0 3)"/>
        <path d="M31 28 h66 a14 14 0 0 1 14 14 v38 a14 14 0 0 1 -14 14 h-35 l-15 12 c-3 2.3 -7 0 -7 -3.8 v-8.2 h-9 a14 14 0 0 1 -14 -14 v-38 a14 14 0 0 1 14 -14 z" fill="#FFFFFF"/>
        <circle cx="34" cy="42" r="3.8" fill="#0D9488" fill-opacity="0.24"/>
        <circle cx="94" cy="42" r="3.8" fill="#0D9488" fill-opacity="0.24"/>
        <circle cx="34" cy="80" r="3.8" fill="#0D9488" fill-opacity="0.24"/>
        <circle cx="94" cy="80" r="3.8" fill="#0D9488" fill-opacity="0.24"/>
        <polygon points="49,47 79,47 87,59 64,83 41,59" fill="url(#heroGem)"/>
        <polygon points="55,47 73,47 73,59 55,59" fill="#FEF9C3" fill-opacity="0.62"/>
      </g>
      <path d="M106 18 L108.5 25.5 L116 28 L108.5 30.5 L106 38 L103.5 30.5 L96 28 L103.5 25.5 Z" fill="#FEF08A"/>
    </svg>
  `;
}

function hasSavedParty() {
  if (gameState.isFinished || gameState.currentStage === 'stage_victory') return false;
  const playableStages = ['stage_dice', 'stage_round_brief', 'stage_timer', 'stage_scoring'];
  if (gameState.resumeStage && playableStages.includes(gameState.resumeStage)) return true;
  if (gameState.roundNumber > 1) return true;
  if (gameState.players.some(p => (p.crystals || 0) > 0 || p.assignedCategoryId)) return true;
  return false;
}

function renderStageHome(container) {
  const t = str();
  const canResume = hasSavedParty();

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="home-hero">
        <div class="home-logo-wrap">${getHeroLogoSVG()}</div>
        <h1 class="home-title">${t.brandTitle}</h1>
        <p class="home-tagline">${t.homeTagline}</p>
      </div>

      <div class="home-actions-stack">
        ${canResume ? `
          <div class="saved-party-card">
            <div class="saved-party-header">
              <span class="saved-party-title">${t.homeSavedPartyTitle(gameState.roundNumber)}</span>
              <button
                class="btn-delete-party"
                onclick="deleteSavedParty()"
                title="${escapeAttrValue(t.homeDeletePartyTitle)}"
                aria-label="${escapeAttrValue(t.homeDeletePartyTitle)}"
              >
                ${UI_ICONS.trash}
              </button>
            </div>
            <div class="saved-party-players">
              ${gameState.players.map(p => `
                <span class="saved-party-chip">
                  <span>${p.avatar}</span>
                  <span>${escapeAttrValue(p.name)}</span>
                  <span class="saved-party-score tabular">${p.crystals}💎</span>
                </span>
              `).join('')}
            </div>
            <button class="btn-primary btn-amber btn-block" onclick="resumeSavedGame()">
              <span>${t.homeResumeBtn}</span>
              ${UI_ICONS.arrowRight}
            </button>
          </div>

          <button class="btn-secondary btn-block" onclick="startNewGameSetup()">
            <span>${t.homeNewGameBtn}</span>
            ${UI_ICONS.arrowRight}
          </button>
        ` : `
          <button class="btn-primary btn-block home-start-btn" onclick="startNewGameSetup()">
            <span>${t.homeStartGameCta}</span>
            ${UI_ICONS.arrowRight}
          </button>
        `}
      </div>
    </div>
  `;
}

function resumeSavedGame() {
  pendingNewMatch = false;
  const target = gameState.resumeStage || 'stage_dice';
  setStage(target, 'forward');
}

function startNewGameSetup() {
  pendingNewMatch = true;
  setStage('stage_setup', 'forward');
}

function deleteSavedParty() {
  sounds.playClick();
  pendingNewMatch = false;
  lastVictorySoundKey = null;
  const savedTarget = gameState.targetCrystals;
  const savedDuration = gameState.timerDuration;
  gameState = createDefaultState(gameState.players, 'stage_home');
  gameState.targetCrystals = savedTarget;
  gameState.timerDuration = savedDuration;
  gameState.timerSeconds = savedDuration;
  gameState.resumeStage = null;
  saveState();
  showToast(str().homePartyDeletedToast);
  renderApp();
}

function setTargetCrystals(num) {
  sounds.playClick();
  gameState.targetCrystals = num;
  saveState();
  renderApp();
}

function setRoundDuration(secs) {
  sounds.playClick();
  gameState.timerDuration = secs;
  if (!gameState.isTimerRunning) {
    gameState.timerSeconds = secs;
  }
  saveState();
  renderApp();
}

// =============================================================================
// 10B. SCREEN 2: MATCH SETTINGS (Target Crystals & Round Duration)
// =============================================================================

function renderStageSetup(container) {
  const t = str();
  const goalOptions = [
    { val: 10, label: '10 💎', sub: t.setupGoalFast },
    { val: 15, label: '15 💎', sub: t.setupGoalStd },
    { val: 20, label: '20 💎', sub: t.setupGoalLong }
  ];
  const timerOptions = [
    { val: 60, label: `60${t.secSuffix}`, sub: t.setupTimerFast },
    { val: 90, label: `90${t.secSuffix}`, sub: t.setupTimerStd },
    { val: 120, label: `120${t.secSuffix}`, sub: t.setupTimerRelax }
  ];

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="setStage('stage_home', 'back')" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div class="screen-title-stack">
            <h2 class="screen-title">${t.setupScreenTitle}</h2>
            <div class="screen-subtitle">${t.setupScreenSub}</div>
          </div>
        </div>
      </div>

      <div class="setup-cards-stack">
        <div class="setup-option-card">
          <div class="setup-card-heading">${t.homeGoalLabel}</div>
          <div class="setup-choice-grid">
            ${goalOptions.map(opt => `
              <button class="setup-choice-btn ${gameState.targetCrystals === opt.val ? 'active' : ''}" onclick="setTargetCrystals(${opt.val})">
                <span class="setup-choice-val">${opt.label}</span>
                <span class="setup-choice-sub">${opt.sub}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="setup-option-card">
          <div class="setup-card-heading">${t.homeTimerLabel}</div>
          <div class="setup-choice-grid">
            ${timerOptions.map(opt => `
              <button class="setup-choice-btn ${gameState.timerDuration === opt.val ? 'active' : ''}" onclick="setRoundDuration(${opt.val})">
                <span class="setup-choice-val tabular">${opt.label}</span>
                <span class="setup-choice-sub">${opt.sub}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="screen-footer">
        <button class="btn-primary btn-block" onclick="setStage('stage_players', 'forward')">
          ${UI_ICONS.users}
          <span>${t.setupNextPlayersCta}</span>
          ${UI_ICONS.arrowRight}
        </button>
      </div>
    </div>
  `;
}

// =============================================================================
// 11. SCREEN 3: PLAYERS SETUP (Fits 2–6 Players Cleanly on One Screen)
// =============================================================================

function renderStagePlayers(container) {
  const t = str();
  const past = loadPastPlayers();
  const canAddMore = gameState.players.length < 6;
  const hasSavedRoster = past.length > 0;

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="setStage('stage_setup', 'back')" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div class="screen-title-stack">
            <h2 class="screen-title">${t.stagePlayersTitle}</h2>
            <div class="screen-subtitle">${t.stagePlayersHint}</div>
          </div>
        </div>
        <span class="screen-count-badge tabular">${t.stagePlayersCount(gameState.players.length)}</span>
      </div>

      <div class="players-list-shell">
        ${gameState.players.map((p, idx) => `
          <div class="player-row-card ${idx === gameState.activeFirstPlayerIndex ? 'is-first' : ''}">
            <div class="player-color-dot" style="background-color: ${p.color};"></div>
            <select class="avatar-select" onchange="changeAvatar('${p.id}', this.value)" aria-label="Avatar">
              ${AVAILABLE_AVATARS.map(av => `<option value="${av}" ${av === p.avatar ? 'selected' : ''}>${av}</option>`).join('')}
            </select>
            <input
              type="text"
              class="player-name-input"
              value="${escapeAttrValue(p.name)}"
              oninput="changePlayerName('${p.id}', this.value)"
              placeholder="${escapeAttrValue(t.playerPlaceholder)}"
              maxlength="24"
            >
            <button
              class="btn-first-toggle ${idx === gameState.activeFirstPlayerIndex ? 'active' : ''}"
              onclick="setFirstPlayer(${idx})"
              title="${escapeAttrValue(t.firstPlayerTitle)}"
            >
              ${idx === gameState.activeFirstPlayerIndex ? t.firstBadge : t.makeFirstBtn}
            </button>
            ${gameState.players.length > 2 ? `
              <button class="btn-del-player" onclick="removePlayer('${p.id}')" title="${t.removeBtnTitle}" aria-label="${t.removeBtnTitle}">${UI_ICONS.trash}</button>
            ` : ''}
          </div>
        `).join('')}
      </div>

      ${(canAddMore || hasSavedRoster) ? `
        <div class="players-toolbar-row">
          ${canAddMore ? `
            <button class="btn-secondary players-tool-btn" onclick="addNewPlayer()">
              ${UI_ICONS.plus}
              <span>${t.addPlayerBtn}</span>
            </button>
          ` : ''}
          ${hasSavedRoster ? `
            <button class="btn-secondary players-tool-btn" onclick="openRosterModal()">
              ${UI_ICONS.users}
              <span>${t.savedPlayersBtn(past.length)}</span>
            </button>
          ` : ''}
        </div>
      ` : ''}

      <div class="screen-footer">
        <button class="btn-primary btn-block" onclick="startMatchFromPlayers()">
          ${UI_ICONS.dices}
          <span>${t.toDiceCta}</span>
          ${UI_ICONS.arrowRight}
        </button>
      </div>
    </div>
  `;
}

function startMatchFromPlayers() {
  savePlayersToRoster(gameState.players);
  if (pendingNewMatch) {
    pendingNewMatch = false;
    lastVictorySoundKey = null;
    gameState.isFinished = false;
    gameState.roundNumber = 1;
    gameState.currentLetterTile = null;
    gameState.deck = shuffle(getLetterDeckTemplate());
    gameState.discardPile = [];
    gameState.timerSeconds = gameState.timerDuration;
    gameState.isTimerRunning = false;
    gameState.winnerPlayerId = null;
    gameState.players.forEach(p => {
      p.crystals = 0;
      p.roundCrystals = 0;
      p.assignedCategoryId = null;
    });
    gameState.dice = createDefaultDice();
    rollingAllDice = true;
  }
  setStage('stage_dice', 'forward');
}

function setFirstPlayer(idx) {
  sounds.playClick();
  gameState.activeFirstPlayerIndex = idx;
  saveState();
  renderApp();
}

function changeAvatar(id, av) {
  const p = gameState.players.find(x => x.id === id);
  if (p) {
    p.avatar = av;
    saveState();
  }
}

function changePlayerName(id, name) {
  const idx = gameState.players.findIndex(x => x.id === id);
  if (idx >= 0) {
    gameState.players[idx].name = name || getDefaultPlayerName(idx + 1);
    saveState();
  }
}

function addNewPlayer() {
  if (gameState.players.length >= 6) return;
  sounds.playClick();
  const idx = gameState.players.length + 1;
  gameState.players.push({
    id: 'p_' + Date.now(),
    name: getDefaultPlayerName(idx),
    color: AVAILABLE_COLORS[(idx - 1) % AVAILABLE_COLORS.length],
    avatar: AVAILABLE_AVATARS[(idx - 1) % AVAILABLE_AVATARS.length],
    crystals: 0,
    roundCrystals: 0,
    assignedCategoryId: null
  });
  saveState();
  renderApp();
}

function addPlayerFromRoster(name, avatar, color) {
  const normalizedName = name.trim().toLowerCase();
  if (gameState.players.some(p => p.name.trim().toLowerCase() === normalizedName)) return;

  const placeholderIndex = gameState.players.findIndex(p => isPlaceholderPlayerName(p.name));
  if (placeholderIndex === -1 && gameState.players.length >= 6) return;

  sounds.playClick();
  const player = {
    id: placeholderIndex >= 0 ? gameState.players[placeholderIndex].id : 'p_' + Date.now(),
    name: name.trim(),
    avatar: avatar || '🐱',
    color: color || AVAILABLE_COLORS[(placeholderIndex >= 0 ? placeholderIndex : gameState.players.length) % AVAILABLE_COLORS.length],
    crystals: 0,
    roundCrystals: 0,
    assignedCategoryId: null
  };

  if (placeholderIndex >= 0) gameState.players[placeholderIndex] = player;
  else gameState.players.push(player);
  saveState();
  renderApp();
}

function removePlayer(id) {
  if (gameState.players.length <= 2) return;
  sounds.playClick();
  gameState.players = gameState.players.filter(p => p.id !== id);
  if (gameState.activeFirstPlayerIndex >= gameState.players.length) {
    gameState.activeFirstPlayerIndex = 0;
  }
  saveState();
  renderApp();
}

// =============================================================================
// 12. SCREEN 3: ROLL & PICK 6 DICE (Fits 2x3 Completely on One Phone Screen)
// =============================================================================

function getNextUnassignedPlayer() {
  for (let i = 0; i < gameState.players.length; i++) {
    const idx = (gameState.activeFirstPlayerIndex + i) % gameState.players.length;
    if (!gameState.players[idx].assignedCategoryId) {
      return gameState.players[idx];
    }
  }
  return null;
}

function renderStageDice(container) {
  const t = str();
  const currentPicker = getNextUnassignedPlayer();
  const allPicked = gameState.players.every(p => p.assignedCategoryId !== null);
  const picksLeft = gameState.players.filter(p => !p.assignedCategoryId).length;
  const isAnimatingRoll = rollingAllDice;
  const singleRollId = rollingSingleDieId;
  const pickedAnimId = justPickedDieId;

  // Reset one-shot animation triggers after render pass
  rollingAllDice = false;
  rollingSingleDieId = null;
  justPickedDieId = null;

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="dice-top-strip">
        <div class="picker-status-wrap">
          ${gameState.roundNumber === 1 ? `
            <button class="btn-back-circle" style="width: 34px; height: 34px;" onclick="setStage('stage_players', 'back')" title="${t.backBtn}" aria-label="${t.backBtn}">
              ${UI_ICONS.arrowLeft}
            </button>
          ` : `<span class="round-short-badge tabular">${t.roundShortChip(gameState.roundNumber)}</span>`}

          ${!allPicked && currentPicker ? `
            <span class="picker-player-tag" style="background-color: ${currentPicker.color};">
              <span class="picker-avatar">${currentPicker.avatar}</span>
              <span class="picker-name">${escapeAttrValue(currentPicker.name)}</span>
            </span>
          ` : `
            <span class="all-picked-text">
              ${UI_ICONS.check}
              <span>${t.allPickedLabel}</span>
            </span>
          `}
        </div>

        <button id="btn-roll" class="btn-secondary btn-compact" onclick="rollAllDice()">
          ${UI_ICONS.dices}
          <span>${t.rollAllDice}</span>
        </button>
      </div>

      <div class="dice-grid-6" id="dice-grid-6">
        ${gameState.dice.map((die, idx) => {
          const cat = getLocalizedCategory(CATEGORIES_MAP.get(die.categoryId) || CATEGORIES[0]);
          const assignedP = die.assignedPlayerId ? gameState.players.find(p => p.id === die.assignedPlayerId) : null;
          const isSelectable = !allPicked && !assignedP && !!currentPicker;
          const shouldRoll = isAnimatingRoll || singleRollId === die.id;
          const shouldPop = pickedAnimId === die.id;

          return `
            <div
              class="die-tile ${isSelectable ? 'selectable' : ''} ${assignedP ? 'assigned' : ''} ${shouldRoll ? 'rolling' : ''} ${shouldPop ? 'just-picked' : ''}"
              style="--die-i: ${idx};"
              onclick="${isSelectable ? `pickDie(${die.id})` : assignedP ? `unpickDie(${die.id})` : ''}"
            >
              <div class="die-top-bar">
                <span class="die-index tabular">№${die.id}</span>
                <div class="die-mini-actions">
                  ${!assignedP ? `
                    <button class="die-mini-btn" onclick="event.stopPropagation(); rollSingleDie(${die.id})" title="${t.rerollDieTitle}" aria-label="${t.rerollDieTitle}">
                      ${UI_ICONS.rotate}
                    </button>
                  ` : ''}
                  <button class="die-mini-btn" onclick="event.stopPropagation(); openDiceFacesModal(${die.id})" title="${t.allFacesTitle(die.availableCategoryIds.length)}" aria-label="${t.allFacesTitle(die.availableCategoryIds.length)}">
                    ${UI_ICONS.layers}
                  </button>
                  <button class="die-mini-btn" onclick="event.stopPropagation(); showCategoryModal('${cat.id}')" title="${t.infoExamplesTitle}" aria-label="${t.infoExamplesTitle}">
                    ${UI_ICONS.info}
                  </button>
                </div>
              </div>

              <div class="die-center">
                <div class="die-icon-frame">
                  ${renderCategoryIcon(cat, 32)}
                </div>
                <div class="die-topic-title">${cat.shortName}</div>
              </div>

              <div class="die-action-bar">
                ${isSelectable ? `
                  <button class="btn-die-pick" onclick="event.stopPropagation(); pickDie(${die.id})">${t.pickBtn}</button>
                ` : assignedP ? `
                  <button
                    class="btn-die-owner"
                    style="background-color: ${assignedP.color};"
                    onclick="event.stopPropagation(); unpickDie(${die.id})"
                    title="${escapeAttrValue(t.unpickBtn)}"
                  >
                    <span class="btn-die-owner-label">${assignedP.avatar} ${escapeAttrValue(assignedP.name)}</span>
                    <span class="btn-die-owner-x" aria-hidden="true">✕</span>
                  </button>
                ` : `
                  <div class="die-free-slot">${t.freeDie}</div>
                `}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="screen-footer">
        <button class="btn-primary btn-block ${allPicked ? 'btn-amber' : ''}" ${!allPicked ? 'disabled' : ''} onclick="proceedToRoundBrief()">
          <span>${allPicked ? t.ctaToBrief : t.ctaWaitingPicks(picksLeft)}</span>
          ${UI_ICONS.arrowRight}
        </button>
      </div>
    </div>
  `;
}

function rollAllDice() {
  sounds.playDiceRoll();
  gameState.dice = [1, 2, 3, 4, 5, 6].map(dieNum => {
    const sides = OFFICIAL_DICE_SIDES[dieNum] || ['cook_dishes'];
    const randomSide = sides[Math.floor(Math.random() * sides.length)];
    return {
      id: dieNum,
      categoryId: randomSide,
      assignedPlayerId: null,
      availableCategoryIds: sides
    };
  });
  gameState.players.forEach(p => { p.assignedCategoryId = null; });
  rollingAllDice = true;
  saveState();
  renderApp();
}

function rollSingleDie(dieId) {
  sounds.playDiceRoll();
  const die = gameState.dice.find(d => d.id === dieId);
  if (die) {
    const sides = die.availableCategoryIds || OFFICIAL_DICE_SIDES[die.id] || ['cook_dishes'];
    die.categoryId = sides[Math.floor(Math.random() * sides.length)];
    rollingSingleDieId = dieId;
    saveState();
    renderApp();
  }
}

function pickDie(dieId) {
  const picker = getNextUnassignedPlayer();
  if (!picker) return;

  const targetDie = gameState.dice.find(d => d.id === dieId);
  if (!targetDie || targetDie.assignedPlayerId) return;

  sounds.playPickDie();
  targetDie.assignedPlayerId = picker.id;
  picker.assignedCategoryId = targetDie.categoryId;
  justPickedDieId = dieId;
  saveState();
  renderApp();
}

function unpickDie(dieId) {
  const targetDie = gameState.dice.find(d => d.id === dieId);
  if (!targetDie || !targetDie.assignedPlayerId) return;

  sounds.playUnpickDie();
  const player = gameState.players.find(p => p.id === targetDie.assignedPlayerId);
  if (player) player.assignedCategoryId = null;
  targetDie.assignedPlayerId = null;
  justPickedDieId = dieId;
  saveState();
  renderApp();
}

function ensureRoundLetterTile() {
  if (!gameState.currentLetterTile) {
    if (!Array.isArray(gameState.deck) || gameState.deck.length === 0) {
      gameState.deck = shuffle(getLetterDeckTemplate());
      gameState.discardPile = [];
    }
    gameState.currentLetterTile = mapTileToLang(gameState.deck.shift(), currentLang);
    letterFlipPending = true;
  } else {
    gameState.currentLetterTile = mapTileToLang(gameState.currentLetterTile, currentLang);
  }
}

function proceedToRoundBrief() {
  ensureRoundLetterTile();
  gameState.timerSeconds = gameState.timerDuration;
  gameState.isTimerRunning = false;
  setStage('stage_round_brief', 'forward');
}

// =============================================================================
// 13. SCREEN 4: ROUND BRIEF & LETTER REVEAL (Dedicated Screen Before Timer)
// =============================================================================

function renderStageRoundBrief(container) {
  const t = str();
  ensureRoundLetterTile();
  const tile = gameState.currentLetterTile;
  const isComposite = tile && tile.isComposite;
  const shouldFlip = letterFlipPending;
  letterFlipPending = false;

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="setStage('stage_dice', 'back')" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div class="screen-title-stack">
            <h2 class="screen-title">${t.briefTitle(gameState.roundNumber)}</h2>
            <div class="screen-subtitle">${t.briefSubtitle}</div>
          </div>
        </div>
        <span class="screen-count-badge tabular">${t.deckCount(gameState.deck.length)}</span>
      </div>

      <div class="letter-reveal-card" onclick="drawNewLetter()">
        <div class="letter-tile-3d ${isComposite ? 'composite' : ''} ${shouldFlip ? 'flip-anim' : ''}">
          ${tile ? tile.displayLabel : '?'}
        </div>
        <div class="letter-meta">
          <div class="letter-kicker">${isComposite ? t.compositeLetterLabel : t.roundLetterLabel}</div>
          <div class="letter-headline">
            ${isComposite ? t.anyOfLetters(tile.letters.join(', ')) : t.wordsStartingWith(tile ? tile.letters[0] : '?')}
          </div>
          <div class="letter-subline">${t.tapToChangeLetter}</div>
        </div>
        <span style="color: var(--amber-ink); flex-shrink: 0;">${UI_ICONS.rotate}</span>
      </div>

      <div class="brief-limits-banner">${t.briefLimitsLine(gameState.players.length)}</div>

      <div class="tabletop-topics-grid">
        ${gameState.players.map(p => {
          const assignedDie = gameState.dice.find(d => d.assignedPlayerId === p.id);
          const cat = assignedDie ? getLocalizedCategory(CATEGORIES_MAP.get(assignedDie.categoryId)) : null;
          return `
            <div class="tabletop-card" onclick="${cat ? `showCategoryModal('${cat.id}')` : ''}">
              <div class="tabletop-accent-line" style="background-color: ${p.color};"></div>
              <div class="tabletop-card-top">
                <div class="tabletop-player">
                  <span>${p.avatar}</span>
                  <span class="tabletop-player-name">${escapeAttrValue(p.name)}</span>
                </div>
                <span class="tabletop-crystals tabular">${p.crystals}💎</span>
              </div>
              <div class="tabletop-card-mid">
                <div class="tabletop-icon">${cat ? renderCategoryIcon(cat, 26) : '?'}</div>
                <div class="tabletop-topic-name">${cat ? cat.shortName : t.notPicked}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="screen-footer">
        <button class="btn-primary btn-amber btn-block" onclick="startRoundTimerScreen()">
          ${UI_ICONS.play}
          <span>${t.startTimerCta(gameState.timerDuration)}</span>
        </button>
      </div>
    </div>
  `;
}

function drawNewLetter() {
  sounds.playPickDie();
  if (!Array.isArray(gameState.deck) || gameState.deck.length === 0) {
    gameState.deck = shuffle(getLetterDeckTemplate());
  }
  gameState.currentLetterTile = mapTileToLang(gameState.deck.shift(), currentLang);
  letterFlipPending = true;
  saveState();
  renderApp();
}

function startRoundTimerScreen() {
  gameState.timerSeconds = gameState.timerDuration;
  gameState.isTimerRunning = true;
  if (wakeLock.enabled) wakeLock.request();
  setStage('stage_timer', 'forward');
}

// =============================================================================
// 14. SCREEN 5: ACTIVE SAND TIMER & TABLETOP TOPICS (Zero Scroll)
// =============================================================================

const RING_RADIUS = 30;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const STANDALONE_RADIUS = 88;
const STANDALONE_CIRCUMFERENCE = 2 * Math.PI * STANDALONE_RADIUS;

function renderStageTimer(container) {
  const t = str();
  ensureRoundLetterTile();
  const tile = gameState.currentLetterTile;
  const isComposite = tile && tile.isComposite;
  const minutes = Math.floor(gameState.timerSeconds / 60);
  const seconds = gameState.timerSeconds % 60;
  const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const isUrgent = gameState.timerSeconds <= 10 && gameState.timerSeconds > 0;
  const isDone = gameState.timerSeconds === 0;
  const ratio = Math.max(0, Math.min(1, gameState.timerSeconds / Math.max(1, gameState.timerDuration)));
  const dashOffset = RING_CIRCUMFERENCE * (1 - ratio);

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="timer-hero-strip">
        <div class="timer-letter-mini ${isComposite ? 'composite' : ''}" onclick="drawNewLetter()" title="${t.tapToChangeLetter}">
          ${tile ? tile.displayLabel : '?'}
        </div>

        <div class="timer-ring-box">
          <svg class="timer-ring-svg" viewBox="0 0 72 72">
            <circle class="timer-ring-bg" cx="36" cy="36" r="${RING_RADIUS}"/>
            <circle
              id="stage3-timer-ring"
              class="timer-ring-progress ${isUrgent || isDone ? 'urgent' : ''}"
              cx="36"
              cy="36"
              r="${RING_RADIUS}"
              stroke-dasharray="${RING_CIRCUMFERENCE}"
              stroke-dashoffset="${dashOffset}"
            />
          </svg>
          <span id="stage3-timer-digits" class="timer-ring-digits tabular ${isUrgent ? 'urgent' : ''}">${timeFormatted}</span>
        </div>

        <div class="timer-controls-col">
          <div class="timer-controls-row">
            ${!gameState.isTimerRunning ? `
              <button class="btn-primary btn-compact" onclick="resumeRoundTimer()">
                ${UI_ICONS.play}
                <span>${isDone ? t.restartBtn : t.startBtn}</span>
              </button>
            ` : `
              <button class="btn-secondary btn-compact" onclick="pauseTimer()">
                ${UI_ICONS.pause}
                <span>${t.pauseBtn}</span>
              </button>
            `}
            <button class="btn-secondary btn-compact" onclick="addTimerSecs(15)">${t.add15sBtn}</button>
          </div>
        </div>
      </div>

      <div class="brief-limits-banner ${isDone ? 'done' : ''}">
        ${isDone ? t.timerDoneLabel : t.tabletopLimitsHint(gameState.players.length)}
      </div>

      <div class="tabletop-topics-grid">
        ${gameState.players.map(p => {
          const assignedDie = gameState.dice.find(d => d.assignedPlayerId === p.id);
          const cat = assignedDie ? getLocalizedCategory(CATEGORIES_MAP.get(assignedDie.categoryId)) : null;
          return `
            <div class="tabletop-card" onclick="${cat ? `showCategoryModal('${cat.id}')` : ''}">
              <div class="tabletop-accent-line" style="background-color: ${p.color};"></div>
              <div class="tabletop-card-top">
                <div class="tabletop-player">
                  <span>${p.avatar}</span>
                  <span class="tabletop-player-name">${escapeAttrValue(p.name)}</span>
                </div>
                <span class="tabletop-crystals tabular">${p.crystals}💎</span>
              </div>
              <div class="tabletop-card-mid">
                <div class="tabletop-icon">${cat ? renderCategoryIcon(cat, 26) : '?'}</div>
                <div class="tabletop-topic-name">${cat ? cat.shortName : t.notPicked}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="screen-footer">
        <button class="btn-primary btn-block ${isDone ? 'btn-amber' : ''}" onclick="proceedToScoring()">
          <span>${isDone ? t.toScoringDoneCta : t.toScoringCta}</span>
          ${UI_ICONS.arrowRight}
        </button>
      </div>
    </div>
  `;
}

function renderTimerDigits() {
  const digits = document.getElementById('stage3-timer-digits');
  const ring = document.getElementById('stage3-timer-ring');
  const standaloneDigits = document.getElementById('standalone-digits');
  const standaloneRing = document.getElementById('standalone-timer-ring');

  const minutes = Math.floor(gameState.timerSeconds / 60);
  const seconds = gameState.timerSeconds % 60;
  const formatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const isUrgent = gameState.timerSeconds <= 10 && gameState.timerSeconds > 0;
  const ratio = Math.max(0, Math.min(1, gameState.timerSeconds / Math.max(1, gameState.timerDuration)));

  if (digits) {
    digits.textContent = formatted;
    digits.classList.toggle('urgent', isUrgent);
  }
  if (ring) {
    ring.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;
    ring.classList.toggle('urgent', isUrgent || gameState.timerSeconds === 0);
  }
  if (standaloneDigits) {
    standaloneDigits.textContent = formatted;
    standaloneDigits.classList.toggle('urgent', isUrgent);
  }
  if (standaloneRing) {
    standaloneRing.style.strokeDashoffset = `${STANDALONE_CIRCUMFERENCE * (1 - ratio)}`;
    standaloneRing.classList.toggle('urgent', isUrgent || gameState.timerSeconds === 0);
  }
}

function resumeRoundTimer() {
  if (gameState.timerSeconds === 0) {
    gameState.timerSeconds = gameState.timerDuration;
  }
  gameState.isTimerRunning = true;
  if (wakeLock.enabled) wakeLock.request();
  sounds.playClick();
  saveState();
  renderApp();
}

function startStandaloneTimer() {
  if (gameState.timerSeconds === 0) {
    gameState.timerSeconds = gameState.timerDuration;
  }
  gameState.isTimerRunning = true;
  if (wakeLock.enabled) wakeLock.request();
  sounds.playClick();
  saveState();
  renderApp();
}

function pauseTimer() {
  gameState.isTimerRunning = false;
  sounds.playClick();
  saveState();
  renderApp();
}

function resetStandaloneTimer() {
  gameState.isTimerRunning = false;
  gameState.timerSeconds = gameState.timerDuration;
  sounds.playClick();
  saveState();
  renderApp();
}

function setStandaloneDuration(secs) {
  gameState.isTimerRunning = false;
  gameState.timerDuration = secs;
  gameState.timerSeconds = secs;
  sounds.playClick();
  saveState();
  renderApp();
}

function addTimerSecs(secs) {
  sounds.playClick();
  gameState.timerSeconds += secs;
  if (gameState.timerSeconds > gameState.timerDuration) {
    gameState.timerDuration = gameState.timerSeconds;
  }
  saveState();
  renderTimerDigits();
}

function proceedToScoring() {
  gameState.isTimerRunning = false;
  setStage('stage_scoring', 'forward');
}

// =============================================================================
// 15. SCREEN 6: SCORING (Fits All 2–6 Players on One Screen)
// =============================================================================

function renderStageScoring(container) {
  const t = str();
  const firstPlayer = gameState.players[gameState.activeFirstPlayerIndex] || gameState.players[0];
  const winner = gameState.players.find(p => p.crystals >= gameState.targetCrystals);
  const compact2Col = gameState.players.length >= 5;

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="setStage('stage_timer', 'back')" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div>
            <h2 class="screen-title">${t.scoringTitle(gameState.roundNumber)}</h2>
          </div>
        </div>
        <span style="font-size: 0.78rem; font-weight: 900; color: var(--amber-ink);" class="tabular">${t.targetLabel(gameState.targetCrystals)}</span>
      </div>

      <div class="scoring-hint-line">
        <div class="scoring-hint-texts">
          <div class="scoring-hint-primary">${t.scoringTurnTitle(firstPlayer.avatar, escapeAttrValue(firstPlayer.name))}</div>
          <div class="scoring-hint-sub">${t.scoringTurnSub}</div>
        </div>
        <button class="icon-btn" style="width: 32px; height: 32px;" onclick="openRulesModal()" aria-label="${t.settingsRulesTitle}">${UI_ICONS.help}</button>
      </div>

      <div class="scoring-grid ${compact2Col ? 'compact-2col' : ''}">
        ${gameState.players.map((p) => {
          const assignedDie = gameState.dice.find(d => d.assignedPlayerId === p.id);
          const cat = assignedDie ? getLocalizedCategory(CATEGORIES_MAP.get(assignedDie.categoryId)) : null;
          const progress = Math.min(100, (p.crystals / Math.max(1, gameState.targetCrystals)) * 100);
          const roundCrystals = p.roundCrystals || 0;
          const reachedTarget = p.crystals >= gameState.targetCrystals;

          return `
            <div id="score-card-${p.id}" class="score-card ${reachedTarget ? 'leader' : ''}">
              <div class="score-card-top">
                <div class="score-player-info">
                  <span class="score-avatar">${p.avatar}</span>
                  <div class="score-player-meta">
                    <div class="score-name">${escapeAttrValue(p.name)}</div>
                    <div class="score-topic">${cat ? cat.shortName : t.noTopic}</div>
                  </div>
                </div>

                ${!compact2Col ? `
                  <div class="score-mod-btns">
                    <button class="btn-gem-step" onclick="modifyCrystals('${p.id}', -1)" ${p.crystals <= 0 ? 'disabled' : ''} aria-label="-1">
                      ${UI_ICONS.minus}
                    </button>
                    <button class="btn-gem-step plus" onclick="modifyCrystals('${p.id}', 1)" title="${t.addCrystalTitle}" aria-label="+1">
                      ${UI_ICONS.plus}
                    </button>
                  </div>
                ` : ''}
              </div>

              <div class="score-controls-row">
                <div class="score-numbers">
                  <span class="score-total-val tabular">${p.crystals}/${gameState.targetCrystals} 💎</span>
                  ${roundCrystals > 0 ? `
                    <span class="score-round-delta tabular">${compact2Col ? `+${roundCrystals}` : t.roundDeltaLabel(roundCrystals)}</span>
                  ` : ''}
                </div>

                ${compact2Col ? `
                  <div class="score-mod-btns">
                    <button class="btn-gem-step" onclick="modifyCrystals('${p.id}', -1)" ${p.crystals <= 0 ? 'disabled' : ''} aria-label="-1">
                      ${UI_ICONS.minus}
                    </button>
                    <button class="btn-gem-step plus" onclick="modifyCrystals('${p.id}', 1)" title="${t.addCrystalTitle}" aria-label="+1">
                      ${UI_ICONS.plus}
                    </button>
                  </div>
                ` : ''}
              </div>

              <div class="score-bar-track">
                <div class="score-bar-fill" style="width: ${progress}%;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="screen-footer">
        ${winner ? `
          <button class="btn-primary btn-amber btn-block" onclick="setStage('stage_victory', 'forward')">
            <span>${t.toVictoryCta}</span>
            ${UI_ICONS.arrowRight}
          </button>
        ` : `
          <button class="btn-primary btn-block" onclick="nextRoundAction()">
            <span>${t.nextRoundCta(gameState.roundNumber + 1)}</span>
            ${UI_ICONS.rotate}
          </button>
        `}
      </div>
    </div>
  `;
}

function spawnCrystalFloat(playerId) {
  const card = document.getElementById(`score-card-${playerId}`);
  if (!card) return;
  const pop = document.createElement('span');
  pop.className = 'floating-gem-pop';
  pop.textContent = '+1 💎';
  card.appendChild(pop);
  setTimeout(() => pop.remove(), 700);
}

function modifyCrystals(playerId, delta) {
  const p = gameState.players.find(x => x.id === playerId);
  if (!p) return;
  p.crystals = Math.max(0, p.crystals + delta);
  p.roundCrystals = Math.max(0, (p.roundCrystals || 0) + delta);
  if (delta > 0) sounds.playGemChime();
  else sounds.playClick();
  saveState();
  renderApp();
  if (delta > 0) {
    requestAnimationFrame(() => spawnCrystalFloat(playerId));
  }
}

function nextRoundAction() {
  sounds.playDiceRoll();
  lastVictorySoundKey = null;
  gameState.roundNumber++;
  gameState.activeFirstPlayerIndex = (gameState.activeFirstPlayerIndex + 1) % gameState.players.length;
  gameState.currentLetterTile = null;
  gameState.timerSeconds = gameState.timerDuration;
  gameState.isTimerRunning = false;
  gameState.players.forEach(p => {
    p.roundCrystals = 0;
    p.assignedCategoryId = null;
  });

  gameState.dice = createDefaultDice();
  rollingAllDice = true;
  setStage('stage_dice', 'forward');
}

// =============================================================================
// 16. SCREEN 7: VICTORY PODIUM
// =============================================================================

function renderStageVictory(container) {
  const t = str();
  const sorted = [...gameState.players].sort((a, b) => b.crystals - a.crystals);
  const winner = sorted[0];

  if (winner) {
    const key = `${gameState.roundNumber}:${winner.id}:${winner.crystals}`;
    if (lastVictorySoundKey !== key) {
      lastVictorySoundKey = key;
      sounds.playVictory();
    }
  }

  const confettiColors = ['#fbbf24', '#14b8a6', '#f43f5e', '#38bdf8', '#a855f7'];
  const confettiMarkup = Array.from({ length: 18 }).map((_, i) => {
    const left = ((i * 19) % 96) + 2;
    const delay = ((i % 6) * 0.35).toFixed(2);
    const dur = (2.4 + (i % 4) * 0.45).toFixed(2);
    const color = confettiColors[i % confettiColors.length];
    return `<span class="confetti-piece" style="left:${left}%; background:${color}; --delay:${delay}s; --dur:${dur}s;"></span>`;
  }).join('');

  container.innerHTML = `
    <div class="screen-root victory-stage">
      <div class="confetti-layer" aria-hidden="true">${confettiMarkup}</div>

      <div class="victory-hero-card">
        <div class="victory-trophy">🏆</div>
        <div class="victory-kicker">${t.victoryKicker}</div>
        <h2 class="victory-winner-name">${winner ? `${winner.avatar} ${escapeAttrValue(winner.name)}` : ''}</h2>
        <div class="victory-sub">${winner ? t.victorySubtitle(winner.crystals, gameState.targetCrystals) : ''}</div>
      </div>

      <div class="standings-card">
        <div style="font-size: 0.78rem; font-weight: 800; color: var(--text-muted);">${t.victoryRankingTitle}</div>
        ${sorted.map((p, idx) => `
          <div class="standing-row ${idx === 0 ? 'rank-1' : ''}">
            <div style="display: flex; align-items: center; gap: 9px; min-width: 0;">
              <span class="tabular" style="font-weight: 900; color: var(--text-muted); width: 20px;">#${idx + 1}</span>
              <span style="font-size: 1.25rem;">${p.avatar}</span>
              <span style="font-size: 0.9rem; font-weight: 900; line-height: 1.2; overflow-wrap: anywhere;">${escapeAttrValue(p.name)}</span>
            </div>
            <span class="tabular" style="font-size: 0.92rem; font-weight: 900; color: var(--amber-ink);">${p.crystals} 💎</span>
          </div>
        `).join('')}
      </div>

      <div class="screen-footer" style="flex-direction: column;">
        <button class="btn-primary btn-block" onclick="resetEntireGame()">
          <span>${t.playAgainSameBtn}</span>
        </button>
        <button class="btn-secondary btn-block" onclick="clearFinishedAndGoHome()">
          <span>${t.backHomeBtn}</span>
        </button>
      </div>
    </div>
  `;
}

// =============================================================================
// 17. UTILITY SCREENS: STANDALONE TIMER & 192 SYMBOLS REFERENCE
// =============================================================================

let symbolsFilter = 'all';
let symbolsSearchQuery = '';

function escapeAttrValue(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderStandaloneTimer(container) {
  const t = str();
  const isUrgent = gameState.timerSeconds <= 10 && gameState.timerSeconds > 0;
  const minutes = Math.floor(gameState.timerSeconds / 60);
  const seconds = gameState.timerSeconds % 60;
  const formatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const ratio = Math.max(0, Math.min(1, gameState.timerSeconds / Math.max(1, gameState.timerDuration)));
  const dashOffset = STANDALONE_CIRCUMFERENCE * (1 - ratio);

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="exitUtilityView()" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div>
            <h2 class="screen-title">${t.standaloneTitle}</h2>
            <div class="screen-subtitle">${t.standaloneDesc}</div>
          </div>
        </div>
      </div>

      <div class="standalone-timer-body">
        <div class="standalone-ring-wrap">
          <svg class="standalone-ring-svg" viewBox="0 0 200 200">
            <circle class="timer-ring-bg" cx="100" cy="100" r="${STANDALONE_RADIUS}" stroke-width="10"/>
            <circle
              id="standalone-timer-ring"
              class="timer-ring-progress ${isUrgent || gameState.timerSeconds === 0 ? 'urgent' : ''}"
              cx="100"
              cy="100"
              r="${STANDALONE_RADIUS}"
              stroke-width="10"
              stroke-dasharray="${STANDALONE_CIRCUMFERENCE}"
              stroke-dashoffset="${dashOffset}"
            />
          </svg>
          <div id="standalone-digits" class="standalone-digits tabular ${isUrgent ? 'urgent' : ''}">${formatted}</div>
        </div>

        <div class="segmented-group">
          <button class="seg-btn ${gameState.timerDuration === 60 ? 'active' : ''}" onclick="setStandaloneDuration(60)">${t.dur60}</button>
          <button class="seg-btn ${gameState.timerDuration === 90 ? 'active' : ''}" onclick="setStandaloneDuration(90)">${t.dur90}</button>
          <button class="seg-btn ${gameState.timerDuration === 120 ? 'active' : ''}" onclick="setStandaloneDuration(120)">${t.dur120}</button>
        </div>

        <div style="display: flex; gap: 8px; width: 100%; max-width: 340px;">
          ${!gameState.isTimerRunning ? `
            <button class="btn-primary btn-block" onclick="startStandaloneTimer()">
              ${UI_ICONS.play}
              <span>${gameState.timerSeconds === 0 ? t.restartBtn : t.startBtn}</span>
            </button>
          ` : `
            <button class="btn-secondary btn-block" onclick="pauseTimer()">
              ${UI_ICONS.pause}
              <span>${t.pauseBtn}</span>
            </button>
          `}
          <button class="btn-secondary" onclick="addTimerSecs(15)">${t.add15sBtn}</button>
          <button class="btn-secondary" onclick="resetStandaloneTimer()" title="${t.resetTimerBtn(gameState.timerDuration)}" aria-label="${t.resetTimerBtn(gameState.timerDuration)}">
            ${UI_ICONS.rotate}
          </button>
        </div>
      </div>
    </div>
  `;
}

function getFilteredSymbolsForDie(dieNum) {
  const q = symbolsSearchQuery.trim().toLowerCase();
  return CATEGORIES
    .filter(c => c.officialDieIndex === dieNum)
    .filter(c => {
      if (symbolsFilter !== 'all') return Array.isArray(c.tags) && c.tags.includes(symbolsFilter);
      return true;
    })
    .map(getLocalizedCategory)
    .filter(c => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q) ||
        (c.acceptHint && c.acceptHint.toLowerCase().includes(q)) ||
        (Array.isArray(c.examples) && c.examples.some(ex => ex.toLowerCase().includes(q)))
      );
    });
}

function renderSymbolsResults() {
  const resultsEl = document.getElementById('symbols-library-results');
  if (!resultsEl) return;
  const t = str();

  const sections = [1, 2, 3, 4, 5, 6]
    .map(dieNum => {
      const cats = getFilteredSymbolsForDie(dieNum);
      if (cats.length === 0) return '';
      return `
        <section class="symbols-die-section">
          <div class="symbols-die-heading">
            <span>#${dieNum}</span>
            <span>·</span>
            <span>${t.facesCountLabel(getDieTitle(dieNum), cats.length)}</span>
          </div>

          <div class="symbols-grid">
            ${cats.map(c => `
              <button class="symbol-lib-item" onclick="showCategoryModal('${c.id}')">
                <div style="width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  ${renderCategoryIcon(c, 26)}
                </div>
                <div style="min-width: 0; flex: 1;">
                  <div class="symbol-lib-name">${c.name}</div>
                  <div style="font-size: 0.72rem; color: var(--teal-ink); font-weight: 700;">${c.shortName}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </section>
      `;
    })
    .filter(Boolean);

  if (sections.length === 0) {
    resultsEl.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 10px;">
        <p style="font-size: 0.84rem; color: var(--text-muted);">${t.symbolsEmptyText}</p>
        <button class="btn-secondary btn-compact" onclick="resetSymbolsFilter()">${t.symbolsResetFilterBtn}</button>
      </div>
    `;
    return;
  }

  resultsEl.innerHTML = sections.join('');
}

function setSymbolsFilter(filter) {
  sounds.playClick();
  symbolsFilter = filter;
  document.querySelectorAll('.symbols-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderSymbolsResults();
}

function setSymbolsSearch(query) {
  symbolsSearchQuery = query;
  renderSymbolsResults();
}

function resetSymbolsFilter() {
  sounds.playClick();
  symbolsFilter = 'all';
  symbolsSearchQuery = '';
  const inputEl = document.getElementById('symbols-search-input');
  if (inputEl) inputEl.value = '';
  document.querySelectorAll('.symbols-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === 'all');
  });
  renderSymbolsResults();
}

function renderSymbolsLibrary(container) {
  const t = str();
  const totalCount = CATEGORIES.length;
  const facesPerDie = OFFICIAL_DICE_SIDES[1]?.length || 32;

  const filterButtons = [
    { key: 'all', label: t.symbolsFilterAll(totalCount) },
    { key: 'home_life', label: t.symbolsFilterHome },
    { key: 'emotions_actions', label: t.symbolsFilterEmotions },
    { key: 'trends_geek', label: t.symbolsFilterTrends },
    { key: 'family_kids', label: t.symbolsFilterFamily }
  ];

  container.innerHTML = `
    <div class="screen-root ${transitionDirection === 'back' ? 'anim-back' : ''}">
      <div class="screen-header-row">
        <div class="screen-title-group">
          <button class="btn-back-circle" onclick="exitUtilityView()" title="${t.backBtn}" aria-label="${t.backBtn}">
            ${UI_ICONS.arrowLeft}
          </button>
          <div>
            <h2 class="screen-title">${t.symbolsLibTitle(totalCount)}</h2>
            <div class="screen-subtitle">${t.symbolsLibDesc(facesPerDie)}</div>
          </div>
        </div>
      </div>

      <div class="symbols-toolbar-card">
        <input
          id="symbols-search-input"
          class="symbols-search-input"
          type="search"
          value="${escapeAttrValue(symbolsSearchQuery)}"
          placeholder="${escapeAttrValue(t.symbolsSearchPlaceholder)}"
          oninput="setSymbolsSearch(this.value)"
        >
        <div class="symbols-filter-bar">
          ${filterButtons.map(f => `
            <button
              class="symbols-filter-btn ${symbolsFilter === f.key ? 'active' : ''}"
              data-filter="${f.key}"
              onclick="setSymbolsFilter('${f.key}')"
            >${f.label}</button>
          `).join('')}
        </div>
      </div>

      <div id="symbols-library-results" class="symbols-scroll-area"></div>
    </div>
  `;

  renderSymbolsResults();
}

// =============================================================================
// 18. MODALS (RULES, FACES, SYMBOL INFO, ROSTER, EXIT/RESET)
// =============================================================================

function openRulesModal() {
  sounds.playClick();
  document.getElementById('rules-modal')?.classList.add('open');
}

function closeRulesModal() {
  sounds.playClick();
  document.getElementById('rules-modal')?.classList.remove('open');
}

let activeCategoryForModalId = null;
let activeDieForModalId = null;

function showCategoryModal(categoryId, silent = false) {
  const cat = getLocalizedCategory(CATEGORIES_MAP.get(categoryId));
  if (!cat) return;
  activeCategoryForModalId = categoryId;
  if (!silent) sounds.playClick();
  document.getElementById('symbol-title').textContent = cat.name;
  document.getElementById('symbol-desc').textContent = cat.desc;

  const acceptWrap = document.getElementById('symbol-accept-wrap');
  const acceptText = document.getElementById('symbol-accept-text');
  if (acceptWrap && acceptText) {
    if (cat.acceptHint) {
      acceptText.textContent = cat.acceptHint;
      acceptWrap.style.display = 'block';
    } else {
      acceptText.textContent = '';
      acceptWrap.style.display = 'none';
    }
  }

  document.getElementById('symbol-examples').innerHTML = cat.examples.map(ex => `<li><strong>${ex}</strong></li>`).join('');
  document.getElementById('symbol-modal')?.classList.add('open');
}

function closeCategoryModal() {
  sounds.playClick();
  activeCategoryForModalId = null;
  document.getElementById('symbol-modal')?.classList.remove('open');
}

function openDiceFacesModal(dieId, silent = false) {
  if (!silent) sounds.playClick();
  activeDieForModalId = dieId;
  const die = gameState.dice.find(d => d.id === dieId);
  if (!die) return;
  const t = str();

  document.getElementById('dice-faces-title').textContent = t.diceFacesTitle(die.id, die.availableCategoryIds.length);
  const grid = document.getElementById('dice-faces-grid');
  grid.innerHTML = die.availableCategoryIds.map((catId, idx) => {
    const cat = getLocalizedCategory(CATEGORIES_MAP.get(catId));
    if (!cat) return '';
    const isActive = die.categoryId === catId;
    return `
      <div class="face-option-card ${isActive ? 'active' : ''}" onclick="setDieFaceFromModal(${die.id}, '${cat.id}')">
        <div class="tabular" style="font-size: 0.66rem; color: var(--text-muted); font-weight: 800;">#${idx + 1}</div>
        <div style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;">
          ${renderCategoryIcon(cat, 26)}
        </div>
        <div style="font-size: 0.74rem; font-weight: 800; line-height: 1.15;">${cat.shortName}</div>
        <div style="font-size: 0.66rem; color: var(--teal-ink); font-weight: 800;">
          ${isActive ? t.diceFaceActive : t.diceFacePick}
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('dice-faces-modal')?.classList.add('open');
}

function setDieFaceFromModal(dieId, catId) {
  sounds.playPickDie();
  const die = gameState.dice.find(d => d.id === dieId);
  if (die) {
    die.categoryId = catId;
    rollingSingleDieId = dieId;
    saveState();
    renderApp();
  }
  closeDiceFacesModal();
}

function closeDiceFacesModal() {
  activeDieForModalId = null;
  document.getElementById('dice-faces-modal')?.classList.remove('open');
}

function openRosterModal(silent = false) {
  if (!silent) sounds.playClick();
  const t = str();
  const past = loadPastPlayers();
  const currentNames = new Set(gameState.players.map(p => p.name.trim().toLowerCase()));
  const list = document.getElementById('roster-list');

  if (past.length === 0) {
    list.innerHTML = `<div style="text-align: center; padding: 1.5rem; font-size: 0.8rem; color: var(--text-muted);">${t.rosterEmpty}</div>`;
  } else {
    list.innerHTML = past.map(p => {
      const isAlreadyIn = currentNames.has(p.name.trim().toLowerCase());
      return `
        <div class="roster-row">
          <div style="display: flex; align-items: center; gap: 9px; min-width: 0;">
            <span style="font-size: 1.25rem;">${p.avatar}</span>
            <div style="min-width: 0;">
              <div style="font-size: 0.84rem; font-weight: 800; line-height: 1.2; overflow-wrap: anywhere;">${escapeAttrValue(p.name)}</div>
              <div style="font-size: 0.68rem; color: var(--text-muted);">${isAlreadyIn ? t.rosterAlreadyIn : t.rosterSaved}</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
            ${!isAlreadyIn && (gameState.players.length < 6 || gameState.players.some(player => isPlaceholderPlayerName(player.name))) ? `
              <button class="btn-primary btn-compact" onclick="addPlayerFromRoster('${escapeAttrValue(p.name)}', '${escapeAttrValue(p.avatar)}', '${escapeAttrValue(p.color)}'); openRosterModal(true);">
                ${t.rosterAddBtn}
              </button>
            ` : ''}
            <button class="btn-del-player" onclick="deleteFromRoster('${escapeAttrValue(p.name)}')" title="${t.removeBtnTitle}">${UI_ICONS.trash}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('roster-modal')?.classList.add('open');
}

function deleteFromRoster(name) {
  sounds.playClick();
  removePlayerFromRoster(name);
  openRosterModal(true);
  renderApp();
}

function closeRosterModal() {
  document.getElementById('roster-modal')?.classList.remove('open');
}

function openResetModal() {
  // Never trigger Exit confirmation on the Main Screen
  if (appView === 'game' && gameState.currentStage === 'stage_home') return;

  sounds.playClick();
  const t = str();
  const playableStages = ['stage_dice', 'stage_round_brief', 'stage_timer', 'stage_scoring'];
  const isMidGame = appView === 'game' && playableStages.includes(gameState.currentStage);

  const titleEl = document.getElementById('reset-modal-title');
  const bodyEl = document.getElementById('reset-modal-body');
  const stayEl = document.getElementById('reset-cancel-btn');
  const exitEl = document.getElementById('reset-exit-btn');
  if (titleEl) titleEl.textContent = t.exitModalTitle;
  if (bodyEl) bodyEl.textContent = isMidGame ? t.exitModalBodyActive : t.exitModalBodySimple;
  if (stayEl) stayEl.textContent = t.exitStayBtn;
  if (exitEl) exitEl.textContent = t.exitConfirmBtn;

  document.getElementById('reset-modal')?.classList.add('open');
}

function closeResetModal() {
  sounds.playClick();
  document.getElementById('reset-modal')?.classList.remove('open');
}

function clearFinishedAndGoHome() {
  sounds.playClick();
  pendingNewMatch = false;
  lastVictorySoundKey = null;
  const savedTarget = gameState.targetCrystals;
  const savedDuration = gameState.timerDuration;
  gameState = createDefaultState(gameState.players, 'stage_home');
  gameState.targetCrystals = savedTarget;
  gameState.timerDuration = savedDuration;
  gameState.timerSeconds = savedDuration;
  gameState.resumeStage = null;
  gameState.isFinished = false;
  saveState();
  appView = 'game';
  transitionDirection = 'back';
  renderApp();
}

function confirmExitToHome() {
  document.getElementById('reset-modal')?.classList.remove('open');
  if (gameState.isFinished || gameState.currentStage === 'stage_victory') {
    clearFinishedAndGoHome();
    return;
  }
  const playableStages = ['stage_dice', 'stage_round_brief', 'stage_timer', 'stage_scoring'];
  if (appView === 'game' && playableStages.includes(gameState.currentStage)) {
    gameState.resumeStage = gameState.currentStage;
  }
  gameState.isTimerRunning = false;
  setStage('stage_home', 'back');
}

function resetEntireGame() {
  sounds.playClick();
  pendingNewMatch = true;
  lastVictorySoundKey = null;
  const savedTarget = gameState.targetCrystals;
  const savedDuration = gameState.timerDuration;
  gameState = createDefaultState(gameState.players, 'stage_setup');
  gameState.targetCrystals = savedTarget;
  gameState.timerDuration = savedDuration;
  gameState.timerSeconds = savedDuration;
  gameState.resumeStage = null;
  gameState.isFinished = false;
  saveState();
  document.getElementById('reset-modal')?.classList.remove('open');
  appView = 'game';
  transitionDirection = 'forward';
  renderApp();
}

// =============================================================================
// 19. PWA INSTALLATION, OFFLINE CACHE & SAFE REINSTALL (ISOLATED GITHUB PAGES)
// =============================================================================

let deferredInstallPrompt = null;

function isStandaloneMode() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIOSDevice() {
  return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase()) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function updatePWAInstallUI() {
  const t = str();
  const statusEl = document.getElementById('pwa-status-line');
  const installBtn = document.getElementById('settings-install-btn');
  const installLabel = document.getElementById('settings-install-label');
  const installed = isStandaloneMode();

  if (statusEl) {
    if (installed) statusEl.textContent = t.pwaStatusStandalone;
    else if (!navigator.onLine) statusEl.textContent = t.pwaStatusOffline;
    else statusEl.textContent = t.pwaStatusOnline;
  }

  if (installBtn && installLabel) {
    if (installed) {
      installBtn.disabled = true;
      installLabel.textContent = t.settingsInstalledBtn;
    } else {
      installBtn.disabled = false;
      installLabel.textContent = t.settingsInstallBtn;
    }
  }
}

async function handlePWAInstallClick() {
  sounds.playClick();
  if (isStandaloneMode()) return;

  if (deferredInstallPrompt) {
    try {
      await deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        deferredInstallPrompt = null;
        updatePWAInstallUI();
        closeSettingsModal();
      }
      return;
    } catch (e) {}
  }

  // Fallback: show tailored iOS Safari or browser install guide
  closeSettingsModal();
  const t = str();
  const ios = isIOSDevice();
  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setHTML = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
  setText('ios-modal-title', ios ? t.iosTitle : t.genericInstallTitle);
  setText('ios-modal-intro', ios ? t.iosIntro : t.genericInstallIntro);
  setHTML('ios-step-1', ios ? t.iosStep1 : t.genericStep1);
  setHTML('ios-step-2', ios ? t.iosStep2 : t.genericStep2);
  setHTML('ios-step-3', ios ? t.iosStep3 : t.genericStep3);
  document.getElementById('ios-install-modal')?.classList.add('open');
}

function closeIOSInstallModal() {
  sounds.playClick();
  document.getElementById('ios-install-modal')?.classList.remove('open');
}

async function reinstallApp() {
  sounds.playClick();
  const t = str();
  const btn = document.getElementById('reinstall-app-btn');
  const btnLabel = document.getElementById('settings-reinstall-label');
  const statusEl = document.getElementById('reinstall-status');

  const showStatus = (text, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = `reinstall-status${isError ? ' error' : ''}`;
    statusEl.style.display = 'block';
  };

  if (!navigator.onLine) {
    showStatus(t.reinstallOfflineErr, true);
    return;
  }

  if (btn) btn.disabled = true;
  if (btnLabel) btnLabel.textContent = t.settingsReinstallingBtn;
  showStatus(t.reinstallProgress);

  // Snapshot all saves for THIS app strictly in memory so they are guaranteed intact
  const savedBackup = {
    state: localStorage.getItem(STORAGE_KEY),
    roster: localStorage.getItem(ROSTER_KEY),
    settings: localStorage.getItem(SETTINGS_KEY)
  };

  try {
    const appScopeUrl = new URL('./', window.location.href);
    const appScope = appScopeUrl.href;
    const scopeSlug = appScopeUrl.pathname.replace(/[^a-z0-9]/gi, '_').replace(/^_+|_+$/g, '') || 'root';

    // Strictly remove ONLY caches belonging to THIS app & scope (other GitHub Pages apps remain 100% untouched)
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(name => {
            const isScopedMatch = name.startsWith('cathwocom-lovlyu-na-slove-') && name.endsWith(`-${scopeSlug}`);
            const isLegacyExact = name === 'cathwocom-lovlyu-na-slove-v4' || name === 'cathwocom-lovlyu-na-slove-v3';
            return isScopedMatch || isLegacyExact;
          })
          .map(name => caches.delete(name))
      );
    }

    // Strictly unregister ONLY the Service Worker registered for THIS exact app scope
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations
          .filter(reg => reg.scope === appScope)
          .map(reg => reg.unregister())
      );
    }

    // Guarantee all local saves remain restored in localStorage
    if (savedBackup.state !== null) localStorage.setItem(STORAGE_KEY, savedBackup.state);
    if (savedBackup.roster !== null) localStorage.setItem(ROSTER_KEY, savedBackup.roster);
    if (savedBackup.settings !== null) localStorage.setItem(SETTINGS_KEY, savedBackup.settings);

    isIntentionalReload = true;
    window.location.reload();
  } catch (err) {
    console.error('Reinstall error:', err);
    if (btn) btn.disabled = false;
    if (btnLabel) btnLabel.textContent = t.settingsReinstallBtn;
    showStatus(t.reinstallFailErr, true);
  }
}

// =============================================================================
// 20. INITIALIZATION & GLOBAL EXPORTS
// =============================================================================

Object.assign(window, {
  openResetModal,
  closeResetModal,
  confirmExitToHome,
  clearFinishedAndGoHome,
  resetEntireGame,
  openSettingsModal,
  closeSettingsModal,
  openRulesFromSettings,
  openSymbolsFromSettings,
  openTimerFromSettings,
  toggleLanguage,
  toggleMute,
  toggleVibration,
  toggleWakeLock,
  toggleReloadGuard,
  setThemeMode,
  setStage,
  openUtilityView,
  exitUtilityView,
  resumeSavedGame,
  startNewGameSetup,
  deleteSavedParty,
  startMatchFromPlayers,
  setRoundDuration,
  openRulesModal,
  closeRulesModal,
  showCategoryModal,
  closeCategoryModal,
  openDiceFacesModal,
  setDieFaceFromModal,
  closeDiceFacesModal,
  openRosterModal,
  closeRosterModal,
  deleteFromRoster,
  setTargetCrystals,
  setFirstPlayer,
  changeAvatar,
  changePlayerName,
  addNewPlayer,
  addPlayerFromRoster,
  removePlayer,
  rollAllDice,
  rollSingleDie,
  pickDie,
  unpickDie,
  proceedToRoundBrief,
  startRoundTimerScreen,
  drawNewLetter,
  resumeRoundTimer,
  startStandaloneTimer,
  pauseTimer,
  resetStandaloneTimer,
  setStandaloneDuration,
  addTimerSecs,
  proceedToScoring,
  modifyCrystals,
  nextRoundAction,
  setSymbolsFilter,
  setSymbolsSearch,
  resetSymbolsFilter,
  handlePWAInstallClick,
  closeIOSInstallModal,
  reinstallApp
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  updatePWAInstallUI();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  updatePWAInstallUI();
});

window.addEventListener('online', updatePWAInstallUI);
window.addEventListener('offline', updatePWAInstallUI);

window.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  syncPlaceholderPlayerNames(currentLang);
  syncDeckLanguage(currentLang);
  applyStaticTranslations();
  syncSettingsUI();
  setupTimerInterval();
  setupReloadGuard();
  if (wakeLock.enabled) wakeLock.request();

  // Register scoped vanilla Service Worker (zero-build GitHub Pages "Deploy from a branch" compatible)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .then(registration => {
        if (registration) {
          registration.update().catch(() => {});
        }
      })
      .catch(() => {});
  }

  updatePWAInstallUI();
  renderApp();
});
