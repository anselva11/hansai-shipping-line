/**
 * HANSAI SHIPPING LINE — Verified Corporate Clients & Partners Registry
 * Card design matches horizontal numbered corporate partner strip (01..16 + Country + Official Logo + Name)
 */

window.HANSAI_CLIENTS = [
  {
    num: '01',
    id: 'pertamina',
    name: 'Pertamina',
    fullName: 'PT Pertamina (Persero)',
    country: 'INDONESIA',
    sector: 'Energy & Petrochemical',
    logoSvg: `<svg viewBox="0 0 180 46" class="h-10 w-auto max-w-[155px]" aria-label="Pertamina">
      <polygon points="10,34 18,34 22,22 14,22" fill="#0072CE"/>
      <polygon points="16,20 24,20 29,9 21,9" fill="#8CC63F"/>
      <polygon points="24,21 35,21 38,12 27,12" fill="#EE1C25"/>
      <polygon points="18,34 29,34 32,25 21,25" fill="#0072CE"/>
      <text x="45" y="28" fill="#005596" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="16" letter-spacing="0.4">PERTAMINA</text>
    </svg>`
  },
  {
    num: '02',
    id: 'astra',
    name: 'Astra International',
    fullName: 'PT Astra International Tbk',
    country: 'INDONESIA',
    sector: 'Automotive & Heavy Industry',
    logoSvg: `<svg viewBox="0 0 170 46" class="h-10 w-auto max-w-[150px]" aria-label="Astra International">
      <circle cx="24" cy="23" r="14" fill="#0054A6"/>
      <path d="M24 12L27 20L35 23L27 26L24 34L21 26L13 23L21 20Z" fill="#FFFFFF"/>
      <circle cx="24" cy="23" r="2.6" fill="#0054A6"/>
      <text x="46" y="29" fill="#0054A6" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="19" letter-spacing="1.2">ASTRA</text>
    </svg>`
  },
  {
    num: '03',
    id: 'pelindo',
    name: 'Pelindo',
    fullName: 'PT Pelabuhan Indonesia (Persero)',
    country: 'INDONESIA',
    sector: 'Ports & Maritime Infrastructure',
    logoSvg: `<svg viewBox="0 0 175 46" class="h-10 w-auto max-w-[155px]" aria-label="Pelindo">
      <rect x="8" y="8" width="30" height="30" rx="7" fill="#004B8D"/>
      <path d="M13 27C16 23 20 23 23 27C26 31 30 31 33 27" stroke="#00B5E2" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M13 20C16 16 20 16 23 20C26 24 30 24 33 20" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <text x="46" y="29" fill="#004B8D" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="18" letter-spacing="0.8">PELINDO</text>
    </svg>`
  },
  {
    num: '04',
    id: 'unilever',
    name: 'Unilever Indonesia',
    fullName: 'PT Unilever Indonesia Tbk',
    country: 'UNITED KINGDOM',
    sector: 'FMCG & Consumer Goods',
    logoSvg: `<svg viewBox="0 0 175 46" class="h-10 w-auto max-w-[155px]" aria-label="Unilever">
      <path d="M16 11C14.5 11 13.5 12 13.5 13.5V24C13.5 31 18 35.5 24 35.5C30 35.5 34.5 31 34.5 24V13.5C34.5 12 33.5 11 32 11C30.5 11 29.5 12 29.5 13.5V24C29.5 27.8 27.2 30.5 24 30.5C20.8 30.5 18.5 27.8 18.5 24V13.5C18.5 12 17.5 11 16 11Z" fill="#1F36C7"/>
      <circle cx="16" cy="14" r="1.1" fill="#FFFFFF"/>
      <circle cx="32" cy="14" r="1.1" fill="#FFFFFF"/>
      <circle cx="24" cy="33" r="1.2" fill="#FFFFFF"/>
      <text x="43" y="29" fill="#1F36C7" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="19" letter-spacing="-0.3">Unilever</text>
    </svg>`
  },
  {
    num: '05',
    id: 'indofood',
    name: 'Indofood',
    fullName: 'PT Indofood Sukses Makmur Tbk',
    country: 'INDONESIA',
    sector: 'Food & Agribusiness',
    logoSvg: `<svg viewBox="0 0 170 46" class="h-10 w-auto max-w-[150px]" aria-label="Indofood">
      <rect x="8" y="9" width="154" height="28" rx="6" fill="#0B2E6B"/>
      <path d="M16 31C42 26 128 26 154 31" stroke="#E31837" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <text x="85" y="26.5" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="17" letter-spacing="0.4">Indofood</text>
    </svg>`
  },
  {
    num: '06',
    id: 'toyota',
    name: 'Toyota Motor',
    fullName: 'PT Toyota Motor Manufacturing Indonesia',
    country: 'JAPAN',
    sector: 'Automotive & Heavy Industry',
    logoSvg: `<svg viewBox="0 0 175 46" class="h-10 w-auto max-w-[155px]" aria-label="Toyota">
      <ellipse cx="27" cy="23" rx="16" ry="11" fill="none" stroke="#EB0A1E" stroke-width="2.3"/>
      <ellipse cx="27" cy="23" rx="4.6" ry="10.5" fill="none" stroke="#EB0A1E" stroke-width="2.1"/>
      <ellipse cx="27" cy="18.2" rx="10.5" ry="3.8" fill="none" stroke="#EB0A1E" stroke-width="2.1"/>
      <text x="51" y="29" fill="#111827" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="18" letter-spacing="1.4">TOYOTA</text>
    </svg>`
  },
  {
    num: '07',
    id: 'samsung',
    name: 'Samsung Electronics',
    fullName: 'Samsung Electronics Co., Ltd.',
    country: 'SOUTH KOREA',
    sector: 'Electronics & High-Tech',
    logoSvg: `<svg viewBox="0 0 170 46" class="h-10 w-auto max-w-[150px]" aria-label="Samsung">
      <ellipse cx="85" cy="23" rx="66" ry="16" transform="rotate(-7 85 23)" fill="#1428A0"/>
      <text x="85" y="28.5" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="16" letter-spacing="2">SAMSUNG</text>
    </svg>`
  },
  {
    num: '08',
    id: 'lg',
    name: 'LG Electronics',
    fullName: 'LG Electronics Inc.',
    country: 'SOUTH KOREA',
    sector: 'Electronics & High-Tech',
    logoSvg: `<svg viewBox="0 0 140 46" class="h-10 w-auto max-w-[130px]" aria-label="LG">
      <circle cx="34" cy="23" r="15" fill="#A50034"/>
      <path d="M34 12A11 11 0 1 0 45 23H36.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M32.5 16.5V25.5H36.5" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="29.5" cy="18.5" r="1.5" fill="#FFFFFF"/>
      <text x="58" y="30" fill="#4B5563" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="22" letter-spacing="0.5">LG</text>
    </svg>`
  },
  {
    num: '09',
    id: 'honda',
    name: 'Honda Motor',
    fullName: 'PT Honda Prospect Motor',
    country: 'JAPAN',
    sector: 'Automotive & Heavy Industry',
    logoSvg: `<svg viewBox="0 0 170 46" class="h-10 w-auto max-w-[150px]" aria-label="Honda">
      <rect x="10" y="9" width="28" height="26" rx="5" fill="none" stroke="#CC0000" stroke-width="2.4"/>
      <path d="M16.5 13L18 31M31.5 13L30 31M17.5 22H30.5" stroke="#CC0000" stroke-width="2.6" stroke-linecap="round"/>
      <text x="47" y="29" fill="#CC0000" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="18" letter-spacing="1.4">HONDA</text>
    </svg>`
  },
  {
    num: '10',
    id: 'mayora',
    name: 'Mayora Indah',
    fullName: 'PT Mayora Indah Tbk',
    country: 'INDONESIA',
    sector: 'Food & Agribusiness',
    logoSvg: `<svg viewBox="0 0 170 46" class="h-10 w-auto max-w-[150px]" aria-label="Mayora">
      <rect x="8" y="10" width="32" height="26" rx="6" fill="#C8102E"/>
      <path d="M14 29V17L24 24.5L34 17V29" fill="none" stroke="#FFD100" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="48" y="29" fill="#C8102E" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="17.5" letter-spacing="1">MAYORA</text>
    </svg>`
  },
  {
    num: '11',
    id: 'krakatau',
    name: 'Krakatau Steel',
    fullName: 'PT Krakatau Steel (Persero) Tbk',
    country: 'INDONESIA',
    sector: 'Steel & Industrial Materials',
    logoSvg: `<svg viewBox="0 0 190 46" class="h-10 w-auto max-w-[165px]" aria-label="Krakatau Steel">
      <polygon points="22,7 37,23 22,39 7,23" fill="#004B87"/>
      <polygon points="22,12 32,23 22,34 12,23" fill="#FFFFFF"/>
      <polygon points="22,16 28,23 22,30 16,23" fill="#E31837"/>
      <text x="45" y="21" fill="#004B87" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="13.5" letter-spacing="0.8">KRAKATAU</text>
      <text x="45" y="34" fill="#E31837" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12" letter-spacing="2.2">STEEL</text>
    </svg>`
  },
  {
    num: '12',
    id: 'sig',
    name: 'Semen Indonesia',
    fullName: 'PT Semen Indonesia (Persero) Tbk',
    country: 'INDONESIA',
    sector: 'Steel & Industrial Materials',
    logoSvg: `<svg viewBox="0 0 140 46" class="h-10 w-auto max-w-[130px]" aria-label="SIG Semen Indonesia">
      <polygon points="12,15 26,7 40,15 40,31 26,39 12,31" fill="#D71920"/>
      <path d="M18 22H34M18 27H30" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <text x="50" y="31" fill="#1F2937" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="24" letter-spacing="1.5">SIG</text>
    </svg>`
  },
  {
    num: '13',
    id: 'nestle',
    name: 'Nestlé Indonesia',
    fullName: 'PT Nestlé Indonesia',
    country: 'SWITZERLAND',
    sector: 'Food & Agribusiness',
    logoSvg: `<svg viewBox="0 0 165 46" class="h-10 w-auto max-w-[145px]" aria-label="Nestle">
      <circle cx="24" cy="23" r="14" fill="#004C97"/>
      <path d="M15 28C18.5 31 29.5 31 33 28" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="21" cy="21" r="2" fill="#FFFFFF"/>
      <circle cx="27" cy="21" r="2" fill="#FFFFFF"/>
      <text x="46" y="29" fill="#004C97" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="20" letter-spacing="-0.2">Nestlé</text>
    </svg>`
  },
  {
    num: '14',
    id: 'shell',
    name: 'Shell Indonesia',
    fullName: 'Shell Indonesia',
    country: 'NETHERLANDS',
    sector: 'Energy & Petrochemical',
    logoSvg: `<svg viewBox="0 0 155 46" class="h-10 w-auto max-w-[140px]" aria-label="Shell">
      <path d="M25 9C16.5 9 11 15.5 11 24C11 29.5 14 33.5 18 36H32C36 33.5 39 29.5 39 24C39 15.5 33.5 9 25 9Z" fill="#FBCE07" stroke="#DD1D21" stroke-width="2.6"/>
      <line x1="25" y1="12" x2="25" y2="34" stroke="#DD1D21" stroke-width="1.8"/>
      <line x1="17" y1="15" x2="21" y2="34" stroke="#DD1D21" stroke-width="1.8"/>
      <line x1="33" y1="15" x2="29" y2="34" stroke="#DD1D21" stroke-width="1.8"/>
      <text x="48" y="30" fill="#DD1D21" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="20">Shell</text>
    </svg>`
  },
  {
    num: '15',
    id: 'schneider',
    name: 'Schneider Electric',
    fullName: 'PT Schneider Electric Indonesia',
    country: 'FRANCE',
    sector: 'Electronics & High-Tech',
    logoSvg: `<svg viewBox="0 0 185 46" class="h-10 w-auto max-w-[160px]" aria-label="Schneider Electric">
      <rect x="8" y="10" width="28" height="26" rx="6" fill="#3DCD58"/>
      <path d="M15 28C15 24 18 20.5 23 20.5H28.5V24.5H23C20.5 24.5 19 26 19 28Z" fill="#FFFFFF"/>
      <circle cx="27" cy="15.5" r="2" fill="#FFFFFF"/>
      <text x="44" y="22" fill="#3DCD58" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="14.5">Schneider</text>
      <text x="44" y="34" fill="#6B7280" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="11">Electric</text>
    </svg>`
  },
  {
    num: '16',
    id: 'panasonic',
    name: 'Panasonic',
    fullName: 'PT Panasonic Manufacturing Indonesia',
    country: 'JAPAN',
    sector: 'Electronics & High-Tech',
    logoSvg: `<svg viewBox="0 0 175 46" class="h-10 w-auto max-w-[155px]" aria-label="Panasonic">
      <text x="87" y="29" text-anchor="middle" fill="#0F58A8" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="20" letter-spacing="0.3">Panasonic</text>
    </svg>`
  }
];

window.createHansaiClientCard = function (client, isMarquee) {
  const cardClass = isMarquee
    ? 'w-[260px] sm:w-[300px] lg:w-[320px] flex-shrink-0 bg-white border-r border-gray-200/80 hover:bg-slate-50/70 transition-colors flex flex-col justify-between'
    : 'bg-white border border-gray-200/90 rounded-2xl hover:border-[#06345B]/40 hover:shadow-editorial-card transition-all flex flex-col justify-between';

  return `
    <div data-sector="${client.sector}" class="${cardClass}" title="${client.fullName}">
      <div class="flex items-center justify-between px-6 pt-5">
        <span class="text-xs font-mono font-semibold text-emerald-700">${client.num}</span>
        <span class="text-[11px] font-mono tracking-wider text-gray-400 uppercase">${client.country}</span>
      </div>

      <div class="h-32 sm:h-36 flex items-center justify-center px-6 py-4">
        <div class="transform scale-110 sm:scale-125 flex items-center justify-center">
          ${client.logoSvg}
        </div>
      </div>

      <div class="mx-6 border-t border-gray-100"></div>

      <div class="px-5 py-4 text-center">
        <div class="text-sm font-bold text-[#1A232E] truncate">${client.name}</div>
      </div>
    </div>
  `;
};

window.renderHansaiClientMarquee = function (row1Id, row2Id) {
  const row1 = document.getElementById(row1Id);
  const row2 = document.getElementById(row2Id);

  if (row1 && !row2) {
    const cards = window.HANSAI_CLIENTS.map((c) => window.createHansaiClientCard(c, true)).join('');
    row1.innerHTML = cards + cards;
    return;
  }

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
