/* ---------------------------------------------------------------------
   owner-brands.js — four made-up sample brands, added to the library once.

   OwnerBrands.seed() adds any of these whose name is not already in the library
   (case-insensitive), then sets a localStorage flag so a brand the user deletes
   later never comes back. They are saved with source 'owner', so they are real
   brands, not showcase/demo ones. (The name OwnerBrands and the flag key are kept
   so a library seeded by an earlier version is left alone.)

   Depends on onboarding.js (createFromPreset), library-store.js. Plain <script>.
   Each logo is a small hand-made SVG built from the constants below.
------------------------------------------------------------------------ */

const OwnerBrands = (function () {
  'use strict';

  const FLAG = 'bd.ownerBrandsSeeded.v1';

  function svgUrl(svg) {
    return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
  }

  const SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">';
  const LABEL = 'font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" text-anchor="middle"';

  // Crumb & Co.: a round loaf with score marks.
  const CRUMB_LOGO = SVG_OPEN + '<rect width="256" height="256" rx="56" fill="#f1d9b0"/>' +
    '<path d="M54 140C54 90 92 62 128 62S202 90 202 140Z" fill="#a8602a"/>' +
    '<rect x="54" y="136" width="148" height="30" rx="15" fill="#8a4a1f"/>' +
    '<g fill="none" stroke="#f1d9b0" stroke-width="7" stroke-linecap="round"><path d="M96 78L82 120M128 70V120M160 78L174 120"/></g>' +
    '<text x="128" y="214" ' + LABEL + ' font-size="27" letter-spacing="1" fill="#5a2e12">CRUMB &amp; CO.</text></svg>';

  // Spoke Street Cycles: a wheel with spokes.
  const SPOKE_LOGO = SVG_OPEN + '<rect width="256" height="256" rx="56" fill="#e8e4d8"/>' +
    '<circle cx="128" cy="104" r="64" fill="none" stroke="#1f3b34" stroke-width="12"/>' +
    '<g stroke="#d9552b" stroke-width="5" stroke-linecap="round"><path d="M128 40V168M64 104H192M83 59L173 149M173 59L83 149"/></g>' +
    '<circle cx="128" cy="104" r="12" fill="#1f3b34"/>' +
    '<text x="128" y="214" ' + LABEL + ' font-size="24" letter-spacing="3" fill="#1f3b34">SPOKE STREET</text></svg>';

  // Greenhouse 9: a glass house outline with a sprout and the number.
  const GREENHOUSE_LOGO = SVG_OPEN + '<rect width="256" height="256" rx="56" fill="#dbe7d0"/>' +
    '<path d="M52 150V100L128 48L204 100V150Z" fill="none" stroke="#2c5a3a" stroke-width="8" stroke-linejoin="round"/>' +
    '<path d="M128 150V98M128 120C108 120 100 106 100 94C118 94 128 104 128 120ZM128 112C128 100 138 92 154 92C154 106 146 112 128 112Z" fill="#4f9a5e" stroke="#2c5a3a" stroke-width="4" stroke-linejoin="round"/>' +
    '<text x="128" y="214" ' + LABEL + ' font-size="25" letter-spacing="1" fill="#2c5a3a">GREENHOUSE 9</text></svg>';

  // Blue Hour Records: a vinyl disc with a crescent moon on a dark blue ground.
  const BLUEHOUR_LOGO = SVG_OPEN + '<rect width="256" height="256" rx="56" fill="#141b3a"/>' +
    '<circle cx="128" cy="104" r="66" fill="#0a0f26"/><circle cx="128" cy="104" r="44" fill="none" stroke="#2c3a78" stroke-width="3"/>' +
    '<circle cx="128" cy="104" r="26" fill="#6f8bff"/><circle cx="140" cy="96" r="22" fill="#141b3a"/>' +
    '<circle cx="128" cy="104" r="4" fill="#f2c879"/>' +
    '<text x="128" y="212" ' + LABEL + ' font-size="24" letter-spacing="4" fill="#f2c879">BLUE HOUR</text></svg>';

  // First listed ends up most recent.
  const BRANDS = [
    {
      name: 'Crumb & Co.', tagline: 'Baked before you woke up',
      aesthetic: 'clay', bgMode: 'light',
      colors: { primary: '#c8742f', secondary: '#f1d9b0', accent: '#e9a23b', neutralDark: '#3b2414', neutralLight: '#fbf4e8' },
      headingFont: 'Fraunces', bodyFont: 'Nunito Sans',
      logo: () => svgUrl(CRUMB_LOGO),
    },
    {
      name: 'Spoke Street Cycles', tagline: 'Flat fixed by lunch',
      aesthetic: 'gorpcore', bgMode: 'light',
      colors: { primary: '#d9552b', secondary: '#e8e4d8', accent: '#e8c547', neutralDark: '#1f3b34', neutralLight: '#f6f3ea' },
      headingFont: 'Barlow Condensed', bodyFont: 'Barlow',
      logo: () => svgUrl(SPOKE_LOGO),
    },
    {
      name: 'Greenhouse 9', tagline: 'Plants that stay alive',
      aesthetic: 'japanese-minimal', bgMode: 'light',
      colors: { primary: '#3f8a52', secondary: '#dbe7d0', accent: '#e7a8b8', neutralDark: '#1d3326', neutralLight: '#f5f8f0' },
      headingFont: 'Shippori Mincho', bodyFont: 'Figtree',
      logo: () => svgUrl(GREENHOUSE_LOGO),
    },
    {
      name: 'Blue Hour Records', tagline: 'Jazz for the last light',
      aesthetic: 'aurora-noir', bgMode: 'dark',
      colors: { primary: '#6f8bff', secondary: '#2c3a78', accent: '#f2c879', neutralDark: '#0e1330', neutralLight: '#e9ecf7' },
      headingFont: 'Instrument Serif', bodyFont: 'Inter',
      logo: () => svgUrl(BLUEHOUR_LOGO),
    },
  ];

  function presetOf(b) {
    return {
      name: b.name, tagline: b.tagline, aesthetic: b.aesthetic, bgMode: b.bgMode,
      colors: b.colors, headingFont: b.headingFont, bodyFont: b.bodyFont,
      logoDataUrl: b.logo(), source: 'owner',
    };
  }

  async function seed() {
    try { if (localStorage.getItem(FLAG)) return 0; } catch (e) { return 0; }
    const have = new Set((await LibraryStore.list()).map(r => String(r.name || '').trim().toLowerCase()));
    const todo = BRANDS.filter(b => !have.has(b.name.toLowerCase()));
    const base = Date.now();
    for (let i = 0; i < todo.length; i++) {
      await Onboarding.createFromPreset(presetOf(todo[i]), { open: false, at: base - i * 1000 });
    }
    try { localStorage.setItem(FLAG, '1'); } catch (e) { /* no storage: may re-check next launch, name-match keeps it safe */ }
    return todo.length;
  }

  return { seed, names: () => BRANDS.map(b => b.name) };
})();
