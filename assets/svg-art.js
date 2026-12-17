/* svg-art.js — Avatar thành viên & Sticker trang trí SVG mini tái sử dụng từ DUA_AN5 */
(function () {
  'use strict';

  const C = {
    vangSang: '#F8D46B',
    vang: '#E4AE38',
    vangToi: '#B68218',
    do: '#B92B27',
    doToi: '#851B18',
    trang: '#FDFBF7',
    xamVoi: '#E2DACB',
    song: '#1F6E7A',
    go: '#7D4E2B',
    cham: '#14213D',
    chauAu: '#2E5689',
    da: '#E9B993',
    daToi: '#CE9870',
    tocDen: '#1F2129',
  };

  function svgWrap(vb, body, cls = '') {
    return `<svg viewBox="${vb}" class="sticker-svg ${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  }

  /* ================= STICKER MINI TỪ DUA_AN5 ================= */
  const STICKERS = {
    'sticker-rama5': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#FFF7DF" stroke="${C.vang}" stroke-width="4"/>
      <g transform="translate(55,66) scale(0.62)">
        <path d="M-34,12 L34,12 L40,54 L-40,54 Z" fill="${C.trang}" stroke="#DDD" stroke-width="2"/>
        <path d="M-28,12 L24,54 L14,62 L-34,20 Z" fill="${C.do}"/>
        <rect x="-24" y="-32" width="48" height="54" rx="22" fill="${C.da}"/>
        <path d="M-15,-4 Q-9,-9 -4,-4 M4,-4 Q9,-9 15,-4" stroke="${C.tocDen}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M-16,10 Q-8,4 0,8 Q8,4 16,10 Q10,14 0,12 Q-10,14 -16,10 Z" fill="${C.tocDen}"/>
        <path d="M-9,14 Q0,22 9,14 Z" fill="#FFF" stroke="${C.doToi}" stroke-width="2"/>
        <path d="M-25,-12 Q-25,-36 0,-37 Q25,-36 25,-12 Q14,-24 0,-22 Q-14,-24 -25,-12 Z" fill="${C.tocDen}"/>
      </g>
    `),

    'sticker-rama4': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#FFF2F0" stroke="${C.do}" stroke-width="4"/>
      <g transform="translate(55,70) scale(0.62)">
        <path d="M-34,10 L34,10 L40,50 L-40,50 Z" fill="${C.trang}" stroke="${C.vang}" stroke-width="3"/>
        <path d="M-32,12 L24,50 L14,56 L-36,20 Z" fill="${C.vang}"/>
        <rect x="-24" y="-30" width="48" height="50" rx="22" fill="${C.da}"/>
        <circle cx="-9" cy="-4" r="3.4" fill="${C.tocDen}"/><circle cx="9" cy="-4" r="3.4" fill="${C.tocDen}"/>
        <line x1="-8" y1="13" x2="8" y2="13" stroke="#6E3B36" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M-26,-20 L26,-20 L18,-38 L-18,-38 Z" fill="${C.vang}"/>
        <polygon points="-12,-38 0,-84 12,-38" fill="${C.vangSang}"/>
      </g>
    `),

    'sticker-flag': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#FFF8E8" stroke="${C.vang}" stroke-width="4"/>
      <g transform="translate(24,26)">
        <rect x="0" y="0" width="6" height="62" rx="3" fill="${C.vangToi}"/>
        <rect x="6" y="4" width="54" height="36" rx="3" fill="${C.do}"/>
        <ellipse cx="34" cy="23" rx="12" ry="8" fill="${C.trang}"/>
        <circle cx="22" cy="20" r="6" fill="${C.trang}"/>
        <rect x="20" y="28" width="4" height="7" fill="${C.trang}"/>
        <rect x="28" y="28" width="4" height="7" fill="${C.trang}"/>
        <rect x="37" y="28" width="4" height="7" fill="${C.trang}"/>
      </g>
    `),

    'sticker-train': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#ECFDF5" stroke="#0F766E" stroke-width="4"/>
      <g transform="translate(55,62)">
        <rect x="-34" y="-26" width="24" height="30" rx="4" fill="${C.do}"/>
        <rect x="-10" y="-18" width="40" height="22" rx="6" fill="${C.cham}"/>
        <rect x="16" y="-34" width="9" height="16" fill="#1E293B"/>
        <circle cx="-22" cy="8" r="7" fill="#1E293B" stroke="${C.vang}" stroke-width="2.5"/>
        <circle cx="0" cy="8" r="7" fill="#1E293B" stroke="${C.vang}" stroke-width="2.5"/>
        <circle cx="20" cy="8" r="7" fill="#1E293B" stroke="${C.vang}" stroke-width="2.5"/>
        <circle cx="14" cy="-42" r="5" fill="#CBD5E1"/>
        <circle cx="4" cy="-48" r="6.5" fill="#E2E8F0"/>
      </g>
    `),

    'sticker-ship': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#EFF6FF" stroke="${C.chauAu}" stroke-width="4"/>
      <g transform="translate(55,60)">
        <rect x="-14" y="-28" width="8" height="20" fill="#3B495C"/>
        <rect x="4" y="-26" width="8" height="18" fill="#3B495C"/>
        <rect x="-24" y="-10" width="48" height="12" rx="3" fill="#FFF" stroke="#CBD5E1"/>
        <path d="M-38,2 L40,2 L30,18 L-30,18 Z" fill="${C.cham}"/>
        <path d="M-40,22 Q-20,16 0,22 T40,22" stroke="${C.song}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      </g>
    `),

    'sticker-scale': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#EEF2FF" stroke="#3B5BDB" stroke-width="4"/>
      <g transform="translate(55,56)">
        <rect x="-3" y="-26" width="6" height="52" rx="3" fill="${C.vangToi}"/>
        <rect x="-20" y="22" width="40" height="7" rx="3" fill="${C.go}"/>
        <rect x="-34" y="-22" width="68" height="6" rx="3" fill="${C.vang}"/>
        <line x1="-26" y1="-16" x2="-26" y2="6" stroke="${C.vangToi}" stroke-width="2.5"/>
        <line x1="26" y1="-16" x2="26" y2="6" stroke="${C.vangToi}" stroke-width="2.5"/>
        <rect x="-38" y="6" width="24" height="6" rx="3" fill="#9E2436"/>
        <rect x="14" y="6" width="24" height="6" rx="3" fill="#1F4788"/>
        <circle cx="0" cy="-19" r="5" fill="${C.vangSang}" stroke="${C.do}" stroke-width="2"/>
      </g>
    `),

    'sticker-crown': () => svgWrap('0 0 110 110', `
      <circle cx="55" cy="55" r="52" fill="#FFF9DB" stroke="${C.vang}" stroke-width="4"/>
      <g transform="translate(55,70)">
        <rect x="-32" y="-12" width="64" height="14" rx="4" fill="${C.vang}"/>
        <polygon points="-28,-12 -14,-44 0,-18 14,-44 28,-12" fill="${C.vangSang}" stroke="${C.vangToi}" stroke-width="2"/>
        <polygon points="-10,-12 0,-56 10,-12" fill="${C.do}"/>
        <circle cx="0" cy="-58" r="4" fill="${C.vangSang}"/>
      </g>
    `),
  };

  /* ================= 10 AVATAR THÀNH VIÊN ================= */
  const AVATAR_PALETTES = [
    { bg: '#EEF2FF', shirt: '#3B5BDB', hair: '#1F2129', style: 'male' },
    { bg: '#FFF0F6', shirt: '#D6336C', hair: '#2B201B', style: 'female' },
    { bg: '#FFF9DB', shirt: '#E67700', hair: '#1F2129', style: 'female' },
    { bg: '#E6FCF5', shirt: '#0CA678', hair: '#1F2129', style: 'male' },
    { bg: '#F3F0FF', shirt: '#7048E8', hair: '#2A221E', style: 'male' },
    { bg: '#FFE8CC', shirt: '#D9480F', hair: '#1F2129', style: 'female' },
    { bg: '#E7F5FF', shirt: '#1C7ED6', hair: '#1F2129', style: 'female' },
    { bg: '#EBFBEE', shirt: '#2F9E44', hair: '#222228', style: 'male' },
    { bg: '#FFF5F5', shirt: '#C92A2A', hair: '#1F2129', style: 'female' },
    { bg: '#F8F9FA', shirt: '#14213D', hair: '#1F2129', style: 'male' },
  ];

  function renderAvatar(idx) {
    const p = AVATAR_PALETTES[idx % AVATAR_PALETTES.length];
    const hairPath =
      p.style === 'female'
        ? `<path d="M-28,6 Q-32,-38 0,-40 Q32,-38 28,6 L24,22 L-24,22 Z" fill="${p.hair}"/>`
        : `<path d="M-26,-12 Q-26,-38 0,-39 Q26,-38 26,-12 Q14,-24 0,-23 Q-14,-24 -26,-12 Z" fill="${p.hair}"/>`;
    return svgWrap('0 0 120 120', `
      <circle cx="60" cy="60" r="58" fill="${p.bg}" stroke="${p.shirt}" stroke-width="4"/>
      <g transform="translate(60,64) scale(0.92)">
        <path d="M-34,48 Q-32,18 0,18 Q32,18 34,48 Z" fill="${p.shirt}"/>
        ${hairPath}
        <circle cx="0" cy="-6" r="24" fill="${C.da}"/>
        <circle cx="-8" cy="-8" r="2.8" fill="${C.tocDen}"/>
        <circle cx="8" cy="-8" r="2.8" fill="${C.tocDen}"/>
        <path d="M-7,4 Q0,11 7,4" stroke="${C.doToi}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </g>
    `);
  }

  function hydrate() {
    document.querySelectorAll('[data-art]').forEach((el) => {
      const key = el.getAttribute('data-art');
      if (key.startsWith('avatar-')) {
        const idx = parseInt(key.replace('avatar-', ''), 10) - 1;
        el.innerHTML = renderAvatar(Math.max(0, idx));
      } else if (STICKERS[key]) {
        el.innerHTML = STICKERS[key]();
      }
    });
  }

  if (document.readyState !== 'loading') hydrate();
  else document.addEventListener('DOMContentLoaded', hydrate);
})();
