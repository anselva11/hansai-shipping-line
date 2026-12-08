/**
 * HANSAI SHIPPING LINE — Verified Corporate Clients & Partners Registry
 * Shared across index.html (#clients section) and clients.html (dedicated page)
 */

window.HANSAI_CLIENTS = [
  {
    id: 'pertamina',
    name: 'PT Pertamina (Persero)',
    shortName: 'PERTAMINA',
    sector: 'Energy & Petrochemical',
    corridor: 'Middle East ↔ Jakarta / Cilacap',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <polygon points="10,36 18,36 22,23 14,23" fill="#0072CE"/>
      <polygon points="16,21 24,21 29,9 21,9" fill="#8CC63F"/>
      <polygon points="24,22 36,22 39,12 28,12" fill="#EE1C25"/>
      <polygon points="18,36 30,36 33,26 21,26" fill="#0072CE"/>
    </svg>`
  },
  {
    id: 'astra',
    name: 'PT Astra International Tbk',
    shortName: 'ASTRA',
    sector: 'Automotive & Heavy Industry',
    corridor: 'Japan / ASEAN ↔ Tanjung Priok',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#0054A6"/>
      <path d="M24 9L28.5 20.5L40 24L28.5 27.5L24 39L19.5 27.5L8 24L19.5 20.5Z" fill="#FFFFFF"/>
      <circle cx="24" cy="24" r="4" fill="#0054A6"/>
    </svg>`
  },
  {
    id: 'pelindo',
    name: 'PT Pelabuhan Indonesia (Persero)',
    shortName: 'PELINDO',
    sector: 'Ports & Maritime Infrastructure',
    corridor: 'Tanjung Priok • Surabaya • Makassar',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#004B8D"/>
      <path d="M11 29C15 24 21 24 25 29C29 34 34 34 38 29" stroke="#00B5E2" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M11 21C15 16 21 16 25 21C29 26 34 26 38 21" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'unilever',
    name: 'PT Unilever Indonesia Tbk',
    shortName: 'Unilever',
    sector: 'FMCG & Consumer Goods',
    corridor: 'Rotterdam ↔ Cikarang / Surabaya',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <path d="M13 10C11 10 10 11.5 10 13.5V25C10 33.5 16 39 24 39C32 39 38 33.5 38 25V13.5C38 11.5 37 10 35 10C33 10 32 11.5 32 13.5V25C32 29.8 28.6 33 24 33C19.4 33 16 29.8 16 25V13.5C16 11.5 15 10 13 10Z" fill="#1F36C7"/>
      <circle cx="13" cy="14" r="1.4" fill="#FFFFFF"/>
      <circle cx="35" cy="14" r="1.4" fill="#FFFFFF"/>
      <circle cx="24" cy="36" r="1.5" fill="#FFFFFF"/>
      <circle cx="17" cy="33" r="1.3" fill="#FFFFFF"/>
      <circle cx="31" cy="33" r="1.3" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: 'indofood',
    name: 'PT Indofood Sukses Makmur Tbk',
    shortName: 'Indofood',
    sector: 'Food & Agribusiness',
    corridor: 'Jakarta ↔ Singapore / Middle East / Europe',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <rect x="4" y="10" width="40" height="28" rx="8" fill="#0B2E6B"/>
      <path d="M10 31C16 25 32 25 38 31" stroke="#E31837" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <text x="24" y="24" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="11">IF</text>
    </svg>`
  },
  {
    id: 'toyota',
    name: 'PT Toyota Motor Manufacturing Indonesia',
    shortName: 'TOYOTA',
    sector: 'Automotive & Heavy Industry',
    corridor: 'Nagoya / Laem Chabang ↔ Jakarta',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="19" ry="13" fill="none" stroke="#EB0A1E" stroke-width="2.8"/>
      <ellipse cx="24" cy="24" rx="5.5" ry="12.5" fill="none" stroke="#EB0A1E" stroke-width="2.5"/>
      <ellipse cx="24" cy="18.5" rx="12.5" ry="4.5" fill="none" stroke="#EB0A1E" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'samsung',
    name: 'Samsung Electronics Co., Ltd.',
    shortName: 'SAMSUNG',
    sector: 'Electronics & High-Tech',
    corridor: 'Busan / Incheon ↔ Jakarta / Rotterdam',
    logoSvg: `<svg viewBox="0 0 64 36" class="w-12 h-8 flex-shrink-0" aria-hidden="true">
      <ellipse cx="32" cy="18" rx="28" ry="13" transform="rotate(-10 32 18)" fill="#1428A0"/>
      <text x="32" y="21.5" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="9.5" letter-spacing="0.8">SAMSUNG</text>
    </svg>`
  },
  {
    id: 'lg',
    name: 'LG Electronics Inc.',
    shortName: 'LG',
    sector: 'Electronics & High-Tech',
    corridor: 'Busan ↔ Cikarang / Bekasi',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#A50034"/>
      <path d="M24 10A14 14 0 1 0 38 24H27" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M22 16V27H27" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="18" cy="18.5" r="2" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: 'honda',
    name: 'PT Honda Prospect Motor',
    shortName: 'HONDA',
    sector: 'Automotive & Heavy Industry',
    corridor: 'Tokyo / Bangkok ↔ Karawang / Jakarta',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <rect x="7" y="9" width="34" height="30" rx="7" fill="none" stroke="#CC0000" stroke-width="2.8"/>
      <path d="M15 14L17 34M33 14L31 34M16.2 24.5H31.8" stroke="#CC0000" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'mayora',
    name: 'PT Mayora Indah Tbk',
    shortName: 'MAYORA',
    sector: 'Food & Agribusiness',
    corridor: 'Jakarta ↔ Manila / Shanghai / Dubai',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <rect x="5" y="10" width="38" height="28" rx="8" fill="#C8102E"/>
      <path d="M12 31V17L24 26L36 17V31" fill="none" stroke="#FFD100" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'krakatau',
    name: 'PT Krakatau Steel (Persero) Tbk',
    shortName: 'KRAKATAU STEEL',
    sector: 'Steel & Industrial Materials',
    corridor: 'Cigading Port ↔ ASEAN / East Asia',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <polygon points="24,5 43,24 24,43 5,24" fill="#004B87"/>
      <polygon points="24,11 37,24 24,37 11,24" fill="#FFFFFF"/>
      <polygon points="24,16 32,24 24,32 16,24" fill="#E31837"/>
    </svg>`
  },
  {
    id: 'sig',
    name: 'PT Semen Indonesia (Persero) Tbk',
    shortName: 'SIG',
    sector: 'Steel & Industrial Materials',
    corridor: 'Tuban / Gresik ↔ Domestic & Export Ports',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <polygon points="8,16 24,7 40,16 40,32 24,41 8,32" fill="#D71920"/>
      <text x="24" y="28" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="12" letter-spacing="0.5">SIG</text>
    </svg>`
  },
  {
    id: 'nestle',
    name: 'PT Nestlé Indonesia',
    shortName: 'Nestlé',
    sector: 'Food & Agribusiness',
    corridor: 'Zurich / Rotterdam ↔ Panjang / Surabaya',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#004C97"/>
      <path d="M13 30C17 34 31 34 35 30" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="20" cy="22" r="2.5" fill="#FFFFFF"/>
      <circle cx="27" cy="22" r="2.5" fill="#FFFFFF"/>
      <path d="M16 17C20 13 28 13 32 17" stroke="#93C5FD" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'shell',
    name: 'Shell Indonesia',
    shortName: 'SHELL',
    sector: 'Energy & Petrochemical',
    corridor: 'Singapore / Jurong ↔ Marunda / Gresik',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <path d="M24 7C14 7 7 15 7 25C7 31 11 36 16 39H32C37 36 41 31 41 25C41 15 34 7 24 7Z" fill="#FBCE07" stroke="#DD1D21" stroke-width="3"/>
      <line x1="24" y1="10" x2="24" y2="37" stroke="#DD1D21" stroke-width="2"/>
      <line x1="15" y1="14" x2="20" y2="37" stroke="#DD1D21" stroke-width="2"/>
      <line x1="33" y1="14" x2="28" y2="37" stroke="#DD1D21" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'schneider',
    name: 'PT Schneider Electric Indonesia',
    shortName: 'Schneider',
    sector: 'Electronics & High-Tech',
    corridor: 'Batam / Singapore ↔ European Hubs',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-9 h-9 flex-shrink-0" aria-hidden="true">
      <rect x="6" y="10" width="36" height="28" rx="7" fill="#3DCD58"/>
      <path d="M16 29C16 24 20 20 26 20H32V25H26C23 25 21 27 21 29Z" fill="#FFFFFF"/>
      <circle cx="30" cy="16" r="2.5" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: 'panasonic',
    name: 'PT Panasonic Manufacturing Indonesia',
    shortName: 'Panasonic',
    sector: 'Electronics & High-Tech',
    corridor: 'Osaka / Kobe ↔ Tanjung Priok',
    logoSvg: `<svg viewBox="0 0 64 36" class="w-12 h-8 flex-shrink-0" aria-hidden="true">
      <rect x="4" y="6" width="56" height="24" rx="6" fill="#0F58A8"/>
      <text x="32" y="21.5" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="8.5" letter-spacing="0.4">Panasonic</text>
    </svg>`
  }
];

window.createHansaiClientCard = function (client, compact) {
  if (compact) {
    return `
      <div class="flex items-center space-x-3.5 px-5 py-3.5 rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:border-[#06345B]/40 hover:shadow-md transition-all duration-200 min-w-[260px] sm:min-w-[290px] flex-shrink-0">
        <div class="w-12 h-12 rounded-xl bg-[#F4F5F6] border border-gray-100 flex items-center justify-center p-1.5 flex-shrink-0">
          ${client.logoSvg}
        </div>
        <div class="min-w-0">
          <div class="text-sm font-bold text-[#032746] truncate">${client.name}</div>
          <div class="text-[11px] font-mono text-gray-500 truncate mt-0.5">${client.sector}</div>
        </div>
      </div>
    `;
  }

  return `
    <article data-sector="${client.sector}"
      class="bg-white rounded-3xl border border-gray-200 p-6 shadow-editorial-card hover:shadow-editorial-hover hover:border-[#06345B]/30 transition-all duration-300 flex flex-col justify-between space-y-5">
      <div class="flex items-start space-x-4">
        <div class="w-14 h-14 rounded-2xl bg-[#F4F5F6] border border-gray-200/70 flex items-center justify-center p-2 flex-shrink-0">
          ${client.logoSvg}
        </div>
        <div class="min-w-0">
          <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0084FF]">${client.sector}</span>
          <h3 class="text-base sm:text-lg font-extrabold text-[#032746] leading-snug mt-0.5">${client.name}</h3>
        </div>
      </div>
      <div class="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-mono">
        <span class="truncate">${client.corridor}</span>
        <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold flex-shrink-0 ml-2">Active Partner</span>
      </div>
    </article>
  `;
};

window.renderHansaiClientMarquee = function (row1Id, row2Id) {
  const row1 = document.getElementById(row1Id);
  const row2 = document.getElementById(row2Id);
  if (!row1 && !row2) return;

  const half = Math.ceil(window.HANSAI_CLIENTS.length / 2);
  const firstHalf = window.HANSAI_CLIENTS.slice(0, half);
  const secondHalf = window.HANSAI_CLIENTS.slice(half);

  if (row1) {
    const cards1 = firstHalf.map((c) => window.createHansaiClientCard(c, true)).join('');
    row1.innerHTML = cards1 + cards1;
  }

  if (row2) {
    const cards2 = secondHalf.map((c) => window.createHansaiClientCard(c, true)).join('');
    row2.innerHTML = cards2 + cards2;
  }
};
