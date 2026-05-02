// Inline SVG icon library — used for category cards, lot visuals, etc.
export const ICONS = {
  helmet: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M30 110c0-44 32-75 70-75s70 31 70 75v30c0 8-6 14-14 14H44c-8 0-14-6-14-14v-30z" stroke-linejoin="round"/>
    <path d="M55 90h90v25c0 5-4 9-9 9H64c-5 0-9-4-9-9V90z" fill="currentColor" fill-opacity="0.4"/>
    <line x1="30" y1="110" x2="170" y2="110"/>
    <circle cx="100" cy="60" r="3" fill="currentColor"/>
  </svg>`,

  suit: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M70 30h60v25l-30 15-30-15V30z" stroke-linejoin="round"/>
    <path d="M70 55l-30 25v100h120V80L130 55" stroke-linejoin="round"/>
    <path d="M70 55c-5 15-5 35 0 50M130 55c5 15 5 35 0 50" stroke-linecap="round"/>
    <path d="M85 30v-12h30v12" stroke-linejoin="round"/>
    <line x1="100" y1="55" x2="100" y2="180"/>
    <circle cx="100" cy="80" r="2.5" fill="currentColor"/>
    <circle cx="100" cy="100" r="2.5" fill="currentColor"/>
    <circle cx="100" cy="120" r="2.5" fill="currentColor"/>
  </svg>`,

  gloves: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M55 90l-15 5v60l15 10h70c5 0 10-5 10-10v-15l25-15c5-3 5-10 0-13l-25-15V60c0-5-5-10-10-10h-50c-5 0-10 5-10 10l-10 30z" stroke-linejoin="round"/>
    <line x1="65" y1="100" x2="65" y2="150"/>
    <line x1="80" y1="100" x2="80" y2="150"/>
    <line x1="95" y1="95" x2="95" y2="150"/>
    <line x1="110" y1="95" x2="110" y2="150"/>
    <path d="M55 130h70" stroke-dasharray="4 3"/>
  </svg>`,

  cap: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M30 110c0-30 30-50 70-50s70 20 70 50v15h-140v-15z" stroke-linejoin="round"/>
    <path d="M30 125l-15 10c-3 2-2 7 2 7h165c4 0 5-5 2-7l-15-10" stroke-linejoin="round"/>
    <line x1="100" y1="60" x2="100" y2="125"/>
    <circle cx="100" cy="80" r="5" fill="currentColor"/>
    <text x="100" y="105" font-family="Arial Black" font-size="20" fill="currentColor" text-anchor="middle" stroke="none">F1</text>
  </svg>`,

  poster: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <rect x="40" y="20" width="120" height="160" rx="4" stroke-linejoin="round"/>
    <line x1="40" y1="50" x2="160" y2="50"/>
    <path d="M50 80l30-15 30 15 30-25v55l-30 25-30-15-30 15z" fill="currentColor" fill-opacity="0.4"/>
    <circle cx="135" cy="35" r="4" fill="currentColor"/>
    <line x1="55" y1="155" x2="120" y2="155"/>
    <line x1="55" y1="165" x2="100" y2="165"/>
  </svg>`,

  model: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M20 130l30-25 20-5h60l25 25 35 5v15l-25 5h-15l-5 15h-30l-5-15H75l-5 15H40l-5-15H20v-20z" fill="currentColor" fill-opacity="0.3" stroke-linejoin="round"/>
    <circle cx="55" cy="155" r="14" fill="none"/>
    <circle cx="55" cy="155" r="6" fill="currentColor"/>
    <circle cx="145" cy="155" r="14" fill="none"/>
    <circle cx="145" cy="155" r="6" fill="currentColor"/>
    <path d="M70 105l-15 25M130 100l20 30" stroke-linecap="round"/>
    <rect x="80" y="85" width="40" height="20" rx="3"/>
  </svg>`,

  pilot: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <path d="M50 90c0-30 22-50 50-50s50 20 50 50v25c0 6-4 10-10 10H60c-6 0-10-4-10-10V90z" fill="currentColor" fill-opacity="0.2" stroke-linejoin="round"/>
    <path d="M70 90h60v15c0 5-4 9-9 9H79c-5 0-9-4-9-9V90z" fill="currentColor" fill-opacity="0.5"/>
    <line x1="50" y1="100" x2="150" y2="100"/>
    <path d="M70 130c-15 5-30 20-35 50h130c-5-30-20-45-35-50" stroke-linejoin="round"/>
    <circle cx="100" cy="60" r="3" fill="currentColor"/>
    <text x="100" y="160" font-family="Arial Black" font-size="14" fill="currentColor" text-anchor="middle" stroke="none">№1</text>
  </svg>`,

  car: `<svg viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2">
    <path d="M10 70l30-20h30l10-15h60l10 15h40l30 20v15H10V70z" fill="currentColor" fill-opacity="0.3" stroke-linejoin="round"/>
    <rect x="200" y="40" width="35" height="35" rx="2" fill="currentColor" fill-opacity="0.2"/>
    <rect x="5" y="70" width="40" height="6" rx="1"/>
    <circle cx="60" cy="80" r="14" fill="none" stroke-width="2.5"/>
    <circle cx="60" cy="80" r="6" fill="currentColor"/>
    <circle cx="180" cy="80" r="14" fill="none" stroke-width="2.5"/>
    <circle cx="180" cy="80" r="6" fill="currentColor"/>
    <path d="M90 50h40v-10c0-3-2-5-5-5h-30c-3 0-5 2-5 5v10z" fill="currentColor" fill-opacity="0.5"/>
  </svg>`,

  flag: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.5">
    <line x1="40" y1="20" x2="40" y2="180"/>
    <rect x="40" y="20" width="120" height="80" stroke-linejoin="round"/>
    <g fill="currentColor">
      <rect x="40" y="20" width="20" height="20"/>
      <rect x="80" y="20" width="20" height="20"/>
      <rect x="120" y="20" width="20" height="20"/>
      <rect x="60" y="40" width="20" height="20"/>
      <rect x="100" y="40" width="20" height="20"/>
      <rect x="140" y="40" width="20" height="20"/>
      <rect x="40" y="60" width="20" height="20"/>
      <rect x="80" y="60" width="20" height="20"/>
      <rect x="120" y="60" width="20" height="20"/>
      <rect x="60" y="80" width="20" height="20"/>
      <rect x="100" y="80" width="20" height="20"/>
      <rect x="140" y="80" width="20" height="20"/>
    </g>
  </svg>`,
};

export function getCategoryIcon(category) {
  return ICONS[category] || ICONS.car;
}
