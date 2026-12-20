import { AgencyId } from '../data/types';

export function getAgencyColor(agency: AgencyId): string {
  switch (agency) {
    case 'NASA':
      return '#2563eb';
    case 'ESA':
      return '#0ea5e9';
    case 'JAXA':
      return '#3b82f6';
    case 'CSA':
      return '#ef4444';
    case 'ROSCOSMOS':
      return '#e11d48';
    case 'SPACEX':
      return '#38bdf8';
    case 'NG':
      return '#6366f1';
    case 'BIGELOW':
      return '#a855f7';
    case 'NANORACKS':
      return '#14b8a6';
  }
}

export function renderAgencyBadgeSvg(agency: AgencyId): string {
  switch (agency) {
    case 'NASA':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="NASA">
        <circle cx="20" cy="20" r="18" fill="#0b3d91" stroke="#60a5fa" stroke-width="1.4"/>
        <ellipse cx="20" cy="20" rx="15" ry="5.5" transform="rotate(-22 20 20)" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.9"/>
        <path d="M9 28 L21 10 L31 25" fill="none" stroke="#fc3d21" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="20" y="23.5" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="800" font-family="sans-serif">NASA</text>
      </svg>`;
    case 'ESA':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="ESA">
        <circle cx="20" cy="20" r="18" fill="#003247" stroke="#38bdf8" stroke-width="1.4"/>
        <circle cx="29" cy="11" r="2.2" fill="#38bdf8"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="13" font-weight="700" font-family="sans-serif">esa</text>
      </svg>`;
    case 'JAXA':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="JAXA">
        <circle cx="20" cy="20" r="18" fill="#00479d" stroke="#60a5fa" stroke-width="1.4"/>
        <circle cx="25" cy="12" r="4" fill="#ef4444"/>
        <text x="20" y="25.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800" font-family="sans-serif">JAXA</text>
      </svg>`;
    case 'CSA':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="CSA">
        <circle cx="20" cy="20" r="18" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.4"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="sans-serif">CSA</text>
      </svg>`;
    case 'ROSCOSMOS':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="Roscosmos">
        <circle cx="20" cy="20" r="18" fill="#0f172a" stroke="#3b82f6" stroke-width="1.8"/>
        <polygon points="20,7 30,29 20,23 10,29" fill="#ef4444"/>
      </svg>`;
    case 'SPACEX':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="SpaceX">
        <circle cx="20" cy="20" r="18" fill="#090d16" stroke="#38bdf8" stroke-width="1.4"/>
        <path d="M12 28 L27 12 M13 13 L25 27" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M21 15 Q29 10 34 10" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'NG':
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="Northrop Grumman">
        <circle cx="20" cy="20" r="18" fill="#172554" stroke="#818cf8" stroke-width="1.4"/>
        <text x="20" y="24" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800" font-family="sans-serif">NG</text>
      </svg>`;
    default:
      return `<svg viewBox="0 0 40 40" class="agency-svg" aria-label="${agency}">
        <circle cx="20" cy="20" r="18" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.4"/>
        <text x="20" y="23.5" text-anchor="middle" fill="#e2e8f0" font-size="9" font-weight="800" font-family="sans-serif">${agency.slice(0, 4)}</text>
      </svg>`;
  }
}
