// Look Pop: neo-brutalist sticker pop. Flat saturated blocks, 2.5 px ink outlines, hard offset shadows.
// One geometric pictogram per kind, all drawn on one 48 x 48 grid with the same ink line (2.5 px at every
// size: non-scaling stroke) and flat fills only, so they read as one icon family. pop.css paints the kind's
// colour block behind it (five fills: tomato, sun, cobalt, mint, pink) and the halftone corner on cards.
// The same drawing is used in chips, rows, cards, the place panel and the map pins; no kind gets a plain bowl.
// Fill classes (colours live in pop.css): w white, y sun, t tomato, m mint, i ink, o no fill (a line),
// s white shine with no outline, d ink dot with no outline.
(function () {
function bowl(rim) { // the shared bowl: rim at y = rim, radius 17, a small foot
  return '<rect class="w" x="17" y="' + (rim + 15) + '" width="14" height="6" rx="1.5"/>' +
    '<path class="w" d="M7 ' + rim + 'h34a17 17 0 0 1-34 0z"/>';
}
var STEAM = function (a, b, y) { return '<path class="o" d="M' + a + ' ' + (y + 7.5) + 'c-2-2.5 2-4.5 0-7.5M' + b + ' ' + (y + 7.5) + 'c-2-2.5 2-4.5 0-7.5"/>'; };
var PX = {
  bowl: STEAM(19, 29, 4) + bowl(21),
  duck: '<path class="w" d="M7 29c0-4 3-7 8-7h11c6 0 9-6 16-8-1 9-1 14-3 18-2 4-6 6-12 6H15c-5 0-8-4-8-9z"/>' +
    '<path class="o" d="M19 30c4 3 10 3 14-1"/>' +
    '<circle class="w" cx="17" cy="15" r="7.5"/>' +
    '<path class="y" d="M10.5 13L3.5 16.5l7 3.5z"/>' +
    '<circle class="i" cx="17" cy="13.5" r="1.3"/>',
  hotpot: STEAM(17, 31, 3) +
    '<rect class="w" x="2" y="23" width="8" height="6" rx="2"/><rect class="w" x="38" y="23" width="8" height="6" rx="2"/>' +
    '<rect class="i" x="15" y="37" width="18" height="6" rx="1.5"/>' +
    '<path class="w" d="M6 22h36v4c0 8-6 14-14 14h-8c-8 0-14-6-14-14z"/>' +
    '<ellipse class="t" cx="24" cy="21" rx="18" ry="6.5"/>' +
    '<path class="o" d="M14.5 15.5c6 1.5 13 9.5 19 11"/>',
  noodles: '<path class="o" d="M10 9.5L41 4M10 9.5l32 4"/>' +
    '<path class="o" d="M17.5 10.5c-2 3 2 6 0 11.5M24 11.5c-2 3 2 6 0 10.5M30.5 12.5c-2 3 2 6 0 9.5"/>' +
    bowl(21),
  dumplings: '<rect class="y" x="6" y="33" width="36" height="7" rx="3.5"/>' +
    '<path class="w" d="M3 30C7 17 15 12 24 12s17 5 21 18c-7 5-35 5-42 0z"/>' +
    '<path class="o" d="M14.5 15.5l3 6M24 12v7M33.5 15.5l-3 6"/>',
  bbq: '<path class="o" d="M5 43L43 5"/>' +
    '<rect class="w" x="-6.5" y="-6.5" width="13" height="13" rx="2" transform="translate(14 34) rotate(45)"/>' +
    '<rect class="y" x="-6.5" y="-6.5" width="13" height="13" rx="2" transform="translate(24 24) rotate(45)"/>' +
    '<rect class="w" x="-6.5" y="-6.5" width="13" height="13" rx="2" transform="translate(34 14) rotate(45)"/>',
  snacks: '<path class="o" d="M24 41v5"/>' +
    '<circle class="t" cx="24" cy="34.5" r="7"/><circle class="t" cx="24" cy="22" r="7"/><circle class="t" cx="24" cy="9.5" r="7"/>' +
    '<circle class="s" cx="21" cy="7" r="1.8"/><circle class="s" cx="21" cy="19.5" r="1.8"/><circle class="s" cx="21" cy="32" r="1.8"/>',
  halal: '<path class="y" d="M28.5 5.2A9 9 0 1 0 32.5 16.1A7 7 0 0 1 28.5 5.2z"/>' +
    '<rect class="w" x="18" y="38" width="12" height="5" rx="1.5"/>' +
    '<path class="w" d="M9 27h30a15 15 0 0 1-30 0z"/>',
  veg: '<path class="o" d="M7 41l-3 3"/>' +
    '<path class="w" d="M7 41C6 22 18 8 39 7c1 20-11 33-32 34z"/>' +
    '<path class="o" d="M7 41L29 18"/>' +
    '<path class="y" d="M26 42c0-9 7-15 17-15 0 9-7 15-17 15z"/>' +
    '<path class="o" d="M26 42l10-9"/>',
  coffee: STEAM(16, 24, 3) +
    '<path class="o" d="M33 20h2.5a5.5 5.5 0 0 1 0 11H33"/>' +
    '<path class="w" d="M8 16h25v11c0 7-5.5 12-12.5 12S8 34 8 27z"/>' +
    '<rect class="y" x="4" y="37" width="33" height="5" rx="2.5"/>',
  bar: '<path class="o" d="M31 20h4a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-4"/>' +
    '<rect class="w" x="9" y="15" width="22" height="27" rx="3"/>' +
    '<path class="o" d="M16 23v12M24 23v12"/>' +
    '<path class="w" d="M10 19c-3 0-4.5-4-2-6.5C7 8 11 5.5 15 7.5c1.5-3.5 7.5-4 10-.5 2.5-2 7.5-.5 7.5 3.5 2.5 1 2.5 8.5-1 8.5z"/>',
  sichuan: '<path class="o" d="M14 11c-1-4 1-7 5-8"/>' +
    '<path class="t" d="M9 15c4-4 10-3 13 2 3 6 5 14 19 24-14 1-26-5-31-14-2-4-3-9-1-12z"/>' +
    '<path class="m" d="M7 14.5c2-4 8-5.5 12.5-2.5-1 3-3.5 5-6.5 5s-5-1-6-2.5z"/>',
  cantonese: '<rect class="w" x="20" y="6" width="8" height="6" rx="2"/>' +
    '<path class="y" d="M5 25c0-8.5 8.5-14 19-14s19 5.5 19 14z"/>' +
    '<rect class="w" x="5" y="25" width="38" height="15" rx="2.5"/>' +
    '<path class="o" d="M5 31h38M15 31v9M24 31v9M33 31v9"/>',
  japanese: '<rect class="w" x="8" y="22" width="32" height="15" rx="7.5"/>' +
    '<path class="t" d="M5 23c2-8 11-11 19-11s17 3 19 11c-7 3.5-31 3.5-38 0z"/>' +
    '<rect class="i" x="21" y="11" width="6" height="27" rx="1"/>',
  western: '<path class="y" d="M7 32h34v2.5c0 3.5-2.5 6-6 6H13c-3.5 0-6-2.5-6-6z"/>' +
    '<rect class="i" x="5" y="25" width="38" height="8" rx="4"/>' +
    '<rect class="m" x="6" y="19" width="36" height="7" rx="3.5"/>' +
    '<path class="y" d="M7 21c0-8.5 7.5-13.5 17-13.5S41 12.5 41 21z"/>' +
    '<circle class="d" cx="17" cy="14" r="1.4"/><circle class="d" cx="24" cy="11.5" r="1.4"/><circle class="d" cx="31" cy="14" r="1.4"/>',
  shandong: '<path class="y" d="M36 24l9-9.5v19z"/>' +
    '<path class="w" d="M3 24c5-8 12-12 20-12 8 0 14 5 17 12-3 7-9 12-17 12-8 0-15-4-20-12z"/>' +
    '<path class="o" d="M17 16.5c3 4.5 3 10.5 0 15"/>' +
    '<circle class="i" cx="10.5" cy="22" r="1.6"/>',
  beijing: '<rect class="w" x="6" y="38" width="36" height="5" rx="1.5"/>' +
    '<rect class="w" x="10" y="21" width="28" height="18"/>' +
    '<path class="i" d="M19 39v-7a5 5 0 0 1 10 0v7z"/>' +
    '<rect class="i" x="15" y="7" width="18" height="4" rx="1"/>' +
    '<path class="y" d="M3 20c5 0 9-3 11-9h20c2 6 6 9 11 9v3H3z"/>'
};
var cache = {};
function px(kind) {
  var k = PX[kind] ? kind : 'bowl';
  if (!cache[k]) cache[k] = '<svg class="px" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    PX[k].replace(/<(path|rect|circle)\b/g, '<$1 vector-effect="non-scaling-stroke"') + '</svg>';
  return cache[k];
}
window.SKINS.pop = {
  label: 'Pop',
  mark: px('bowl'),
  icon: function (kind) { return px(kind); },
  art: function (p) { return px(p.kind); },
  pin: function (p) { return px(p.kind); },
  // a small outlined tag keeps the draft status on every researched card and panel
  code: function (p) { return p.pick ? '<span class="tag">Draft</span>' : ''; },
  // a flat poster map: warm white ground, mint parks, cobalt water, white roads with a thin dark edge
  map: {
    bg: '#FBF0D6', park: '#B9EDD2', water: '#B3C1FF', building: '#F1E1BE',
    roadMinor: '#FFFFFF', roadMajor: '#FFFFFF', roadMotor: '#FFD23F', casing: '#5A5244', rail: '#6F675A',
    roadLabel: '#111111', label: '#111111', landmark: '#111111', waterLabel: '#16259C', station: '#111111',
    halo: '#FFF8E7', dot: '#111111', dotStroke: '#FFF8E7', dotSel: '#FF5A36', dotSelStroke: '#111111'
  },
  copy: {
    picksHd: 'Researched by us',
    picksSub: 'Nearest first. We checked what to order and wrote a card you can show the staff.',
    allHd: function (n) { return n === 0 ? 'Nothing within a 15 minute walk' : n + (n === 1 ? ' place' : ' places') + ' within a 15 minute walk'; },
    allSub: function (label, picks, rest) { return 'of ' + label + '. All Beijing: ' + picks + ' researched, ' + rest + ' from open map data.'; }
  }
};
})();
