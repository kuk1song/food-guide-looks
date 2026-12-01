// Look 07 Wayfinding: transit signage. Pictograms on a 48 grid, stroke 4, round ends (same family as design/look-test/v7).
(function () {
var PG = {
  duck: '<path d="M6 28c0-6 6-8 14-8 6 0 10 1 13 4l1-12c0-4 2-6 5-6s5 2 5 5l3 1-3 2c-2 1-4 2-4 5v9c0 7-6 11-15 11h-6C10 39 6 35 6 28z"/><path d="M14 29c5 3 11 3 16 0"/><circle class="f" cx="39.5" cy="10" r="1.8"/>',
  noodles: '<path d="M6 24h36c0 9-8 16-18 16S6 33 6 24z"/><path d="M18 43h12"/><path d="M12 24c0-4 3-4 3 0s3 4 3 0 3-4 3 0"/><path d="M27 18L41 4M31 21L45 8"/>',
  dumplings: '<path d="M6 33c0-12 8-20 18-20s18 8 18 20c-6 4-30 4-36 0z"/><path d="M16 16l2 6M24 13v8M32 16l-2 6"/><path d="M4 42h40"/>',
  hotpot: '<path d="M20 6h8v14h-8z"/><path d="M5 20h38"/><path d="M8 20c0 10 7 16 16 16s16-6 16-16"/><path d="M17 36l-2 6h18l-2-6"/><path d="M5 25H2M43 25h3"/>',
  snacks: '<path d="M4 22h26c0 8-6 14-13 14S4 30 4 22z"/><path d="M11 40h12"/><path d="M12 16c-2-3 2-5 0-8M21 16c-2-3 2-5 0-8"/><circle cx="38" cy="30" r="6"/>',
  bbq: '<path d="M6 42L42 6"/><rect x="12.5" y="24.5" width="11" height="11" rx="1.5" transform="rotate(45 18 30)"/><rect x="24.5" y="12.5" width="11" height="11" rx="1.5" transform="rotate(45 30 18)"/>',
  halal: '<path d="M31 7a18 18 0 1 0 10 27A15 15 0 0 1 31 7z"/>',
  veg: '<path d="M8 40c0-18 10-30 32-32 0 20-10 32-32 32z"/><path d="M8 40l20-20"/>',
  coffee: '<path d="M8 16h26v12c0 7-6 12-13 12S8 35 8 28z"/><path d="M34 20h3c6 0 6 10 0 10h-3"/><path d="M6 44h30"/>',
  bar: '<path d="M8 8h32L24 26z"/><path d="M24 26v15M14 42h20"/>',
  sichuan: '<path d="M33 13c5 11-4 26-24 28 10-6 13-15 13-25 4-5 9-5 11-3z"/><path d="M32 12c0-4 3-6 7-6"/>',
  cantonese: '<rect x="6" y="22" width="36" height="17" rx="2"/><path d="M6 30h36"/><path d="M14 22c0-6 4-10 10-10s10 4 10 10"/>',
  japanese: '<path d="M5 24c8-10 20-10 28 0-8 10-20 10-28 0z"/><path d="M33 24l9-8v16z"/><circle class="f" cx="13" cy="22" r="2"/>',
  western: '<path d="M11 6v10c0 4 3 6 5 6v20M16 6v16M21 6v10c0 4-3 6-5 6"/><path d="M35 42V6c-5 4-7 12-6 22h6"/>',
  bowl: '<path d="M6 22h36c0 10-8 18-18 18S6 32 6 22z"/><path d="M18 44h12"/>',
  taxi: '<path d="M6 32v-7l5-10h26l5 10v7z"/><path d="M13 25l3-6h16l3 6"/><circle cx="14" cy="35" r="4"/><circle cx="34" cy="35" r="4"/><path d="M20 15v-5h8v5"/>'
};
function pg(n) { return '<svg class="pg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (PG[n] || PG.bowl) + '</svg>'; }
window.SKINS.wayfinding = {
  label: 'Wayfinding',
  mark: pg('noodles'),
  icon: function (kind) { return pg(kind); },
  art: function (p) { return pg(p.kind); },
  pin: function (p) { return pg(p.kind); },
  // a district works like a metro line: a coloured code square
  code: function (p) { return p.dist ? '<span class="line" data-d="' + p.dist.code + '">' + p.dist.code + '</span><span class="line-n">' + p.dist.en + ' district</span>' : '<span class="line" data-d="BJ">BJ</span><span class="line-n">Beijing</span>'; },
  map: { bg: '#EDEDE8', park: '#CFE3D3', water: '#B9D2EC', building: '#DFDFD8', roadMinor: '#FFFFFF', roadMajor: '#FFFFFF', roadMotor: '#FFD100', casing: '#A9A9A0', rail: '#8A8A84', roadLabel: '#4A4A4A', label: '#111111', landmark: '#00703F', waterLabel: '#0B3D91', station: '#111111', halo: '#FFFFFF', dot: '#111111', dotStroke: '#FFFFFF', dotSel: '#FFD100', dotSelStroke: '#111111' },
  copy: { badgePick: 'Researched', picksHd: 'Researched stops', allHd: function (n) { return n + (n === 1 ? ' place' : ' places') + ' within 15 min on foot'; } }
};
})();
