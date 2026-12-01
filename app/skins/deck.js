// Look 06 Deck: near-black ground, warm off-white ink, one lime accent, big full-colour cards
// (design/look-test/v6-deck.html). Drawings are flat two-tone silhouettes on a 240 x 190 box, as in v6:
// the shape in the card's ink (currentColor), accents in var(--hi), cut lines in the card fill var(--c).
// Duck, zhajiang noodles, chili noodles (Sichuan), hotpot, dumplings and douzhi are carried over from v6
// unchanged; the others are drawn here in the same hand. Colours per kind live in deck.css ([data-kind]).
(function () {
function steam(xs, y) {
  return '<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round">' +
    xs.map(function (x) { return '<path d="M' + x + ' ' + y + 'c-9-11 9-17 0-30"/>'; }).join('') + '</g>';
}
function dump(x, y, rot, fill) {
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path fill="' + fill + '" d="M-58 20C-58-12-30-34 0-34S58-12 58 20C38 32-38 32-58 20Z"/>' +
    '<path d="M-28-24c4 10 4 20 2 30M0-32v30M28-24c-4 10-4 20-2 30" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round"/></g>';
}
function cube(x, y, fill) {
  return '<rect x="-15" y="-15" width="30" height="30" rx="7" transform="translate(' + x + ' ' + y + ') rotate(-31)" fill="' + fill + '"/>';
}
var BOWL = '<path fill="currentColor" d="M26 110h188c-2 40-38 66-94 66S28 150 26 110z"/><rect x="90" y="172" width="60" height="11" rx="5.5" fill="currentColor"/><path d="M48 132c34 12 110 12 144 0" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round"/>';
var NOODLES = '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M50 104c10-18 26-18 36 0s26 18 36 0 26-18 36 0 22 14 32 0"/><path d="M62 90c10-16 24-16 34 0s24 16 34 0 24-16 34 0"/></g>';
var PLATE = '<ellipse cx="120" cy="150" rx="108" ry="24" fill="currentColor"/><ellipse cx="120" cy="146" rx="84" ry="14" fill="none" stroke="var(--c)" stroke-width="5"/>';

var ART = {
  // ---- from v6, unchanged ----
  duck: '<rect x="16" y="162" width="208" height="12" rx="6" fill="currentColor"/>' +
    '<path fill="currentColor" d="M30 124C28 92 62 70 108 72c44 2 76 18 88 42 10 22-6 40-36 46-40 8-96 6-116-10-8-7-14-16-14-26z"/>' +
    '<path fill="currentColor" d="M164 102c4-26 2-48 10-62 8-14 28-16 36-4 6 9 2 20-8 22-8 1-12 8-12 20 0 14-2 26-8 36z"/>' +
    '<path fill="currentColor" d="M208 38l26 8-26 8z"/><circle cx="196" cy="40" r="4.5" fill="var(--hi)"/>' +
    '<g fill="none" stroke="var(--hi)" stroke-linecap="round"><path d="M64 97c22-12 54-12 78-2" stroke-width="7"/><path d="M56 117c14-7 30-9 44-7" stroke-width="5"/><path d="M150 132c8-4 16-10 20-18" stroke-width="5"/></g>',
  noodles: '<path d="M152 12L100 110M180 18L118 112" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>' + NOODLES +
    '<path fill="currentColor" d="M94 82c2-17 46-19 52-2 4 10-8 15-27 15s-27-3-25-13z"/><path d="M107 79c7-4 17-5 25-3" stroke="var(--c)" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<g stroke="var(--hi)" stroke-width="7" stroke-linecap="round"><path d="M58 76l18 8M156 72l20-6M168 88l18 3M44 96l14 2"/></g>' + BOWL,
  sichuan: steam([58, 84], 70) + NOODLES +
    '<path fill="var(--hi)" d="M122 40c28-12 62-2 80 26 8 12 10 26 4 34-10-20-36-38-66-42-15-2-25-12-18-18z"/><path d="M124 42c-7-8-9-18-3-26" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/>' + BOWL,
  hotpot: steam([110, 132], 28) +
    '<rect x="94" y="34" width="52" height="12" rx="6" fill="currentColor"/><path fill="var(--hi)" d="M102 44h36l5 50h-46z"/>' +
    '<path fill="var(--hi)" d="M30 96h180c-4 38-40 60-90 60S34 134 30 96z"/><rect x="20" y="86" width="200" height="14" rx="7" fill="currentColor"/>' +
    '<path d="M46 120c40 10 108 10 148 0" stroke="var(--c)" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<g fill="none" stroke="currentColor" stroke-width="7"><circle cx="22" cy="118" r="12"/><circle cx="218" cy="118" r="12"/></g>' +
    '<path fill="currentColor" d="M80 152h80l12 28H68z"/><g fill="var(--c)"><rect x="92" y="161" width="10" height="12" rx="3"/><rect x="115" y="161" width="10" height="12" rx="3"/><rect x="138" y="161" width="10" height="12" rx="3"/></g>' +
    '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M44 84c8-12 22-12 30 0"/><path d="M166 84c8-12 22-12 30 0"/></g>',
  dumplings: '<rect x="18" y="166" width="204" height="10" rx="5" fill="currentColor"/>' +
    dump(68, 96, -12, 'var(--hi)') + dump(172, 96, 12, 'var(--hi2, #BFE29A)') + dump(120, 134, 0, 'currentColor'),
  snacks: steam([70, 100, 130], 66) +
    '<path fill="currentColor" d="M24 92h150c-2 40-30 64-75 64S26 132 24 92z"/><ellipse cx="99" cy="92" rx="75" ry="12" fill="var(--hi)" stroke="currentColor" stroke-width="6"/>' +
    '<rect x="72" y="152" width="54" height="10" rx="5" fill="currentColor"/><rect x="12" y="166" width="216" height="8" rx="4" fill="currentColor"/>' +
    '<circle cx="190" cy="128" r="29" fill="none" stroke="currentColor" stroke-width="18"/><circle cx="190" cy="128" r="29" fill="none" stroke="var(--hi)" stroke-width="4" stroke-dasharray="5 9"/>',

  // ---- drawn for this look, same hand ----
  // chuan'r: two lamb skewers, fat pieces in the accent, cumin as cut dots
  bbq: '<path d="M30 120L190 24M56 163L216 67" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>' +
    cube(64, 99, 'currentColor') + cube(97, 80, 'var(--hi)') + cube(129, 60, 'currentColor') + cube(162, 41, 'var(--hi)') +
    cube(90, 142, 'var(--hi)') + cube(123, 123, 'currentColor') + cube(155, 103, 'var(--hi)') + cube(188, 84, 'currentColor') +
    '<g fill="var(--c)"><circle cx="60" cy="96" r="3.5"/><circle cx="68" cy="103" r="3"/><circle cx="125" cy="58" r="3.5"/><circle cx="133" cy="64" r="3"/><circle cx="119" cy="120" r="3.5"/><circle cx="127" cy="127" r="3"/><circle cx="184" cy="81" r="3.5"/><circle cx="192" cy="88" r="3"/></g>',
  // a crescent over a steaming bowl
  halal: '<path fill="var(--hi)" d="M173.6 20.1A34 34 0 1 0 207.3 67.3A29 29 0 1 1 173.6 20.1z"/>' +
    steam([78, 106, 134], 94) + BOWL,
  // two leaves over a bowl
  veg: '<path fill="var(--hi)" d="M116 102C82 104 56 82 60 44c38-2 60 22 56 58z"/>' +
    '<path fill="currentColor" d="M126 102c-2-42 28-70 76-66 0 44-30 70-76 66z"/>' +
    '<path d="M70 54l42 44M190 46l-60 52" stroke="var(--c)" stroke-width="5" stroke-linecap="round" fill="none"/>' + BOWL,
  // a bamboo steamer with buns
  cantonese: steam([96, 144], 40) +
    '<path fill="var(--hi)" d="M30 106c0-26 16-40 34-40s34 14 34 40z"/><path fill="var(--hi)" d="M142 106c0-26 16-40 34-40s34 14 34 40z"/>' +
    '<path fill="var(--hi)" stroke="var(--c)" stroke-width="6" d="M74 108c0-34 20-50 46-50s46 16 46 50z"/>' +
    '<path d="M110 70l4 9M120 64v12M130 70l-4 9" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '<rect x="18" y="104" width="204" height="16" rx="8" fill="currentColor"/>' +
    '<path fill="currentColor" d="M28 118h184v34c0 11-9 20-20 20H48c-11 0-20-9-20-20z"/>' +
    '<path d="M36 140h168M68 126v8M104 126v8M140 126v8M176 126v8M86 148v16M122 148v16M158 148v16M50 148v14M190 148v14" stroke="var(--c)" stroke-width="5" stroke-linecap="round" fill="none"/>',
  // salmon nigiri and a maki slice on a board
  japanese: '<rect x="14" y="150" width="212" height="14" rx="7" fill="currentColor"/><rect x="36" y="162" width="22" height="16" rx="4" fill="currentColor"/><rect x="182" y="162" width="22" height="16" rx="4" fill="currentColor"/>' +
    '<rect x="30" y="108" width="84" height="40" rx="20" fill="currentColor"/>' +
    '<path fill="var(--hi)" d="M20 110c0-18 20-30 52-30s50 10 50 24c0 8-10 12-50 12s-52 2-52-6z"/>' +
    '<path d="M46 92l-8 18M68 88l-8 24M90 90l-8 22" stroke="var(--c)" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '<circle cx="176" cy="110" r="38" fill="currentColor"/><circle cx="176" cy="110" r="27" fill="var(--c)"/><circle cx="176" cy="110" r="11" fill="var(--hi)"/>',
  // a burger
  western: '<path fill="currentColor" d="M38 98c0-38 36-60 82-60s82 22 82 60z"/>' +
    '<g fill="var(--c)"><ellipse cx="88" cy="62" rx="6" ry="3.5" transform="rotate(-20 88 62)"/><ellipse cx="120" cy="54" rx="6" ry="3.5"/><ellipse cx="152" cy="62" rx="6" ry="3.5" transform="rotate(20 152 62)"/><ellipse cx="104" cy="80" rx="6" ry="3.5"/><ellipse cx="138" cy="80" rx="6" ry="3.5"/></g>' +
    '<path fill="var(--hi)" d="M30 102h180l-14 16-16-10-18 13-18-12-18 12-18-12-18 12-18-12-18 13-16-10z"/>' +
    '<rect x="30" y="118" width="180" height="24" rx="12" fill="currentColor"/>' +
    '<path fill="currentColor" d="M38 148h164c0 14-10 24-24 24H62c-14 0-24-10-24-24z"/>',
  // a cup on a saucer
  coffee: steam([92, 120, 148], 62) +
    '<path d="M180 96c24-6 34 10 28 24-5 12-18 16-32 14" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>' +
    '<path fill="currentColor" d="M54 76h132v36c0 32-28 52-66 52s-66-20-66-52z"/>' +
    '<ellipse cx="120" cy="78" rx="64" ry="10" fill="var(--hi)"/>' +
    '<path d="M74 114c2 18 12 30 28 38" stroke="var(--c)" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '<rect x="22" y="164" width="196" height="12" rx="6" fill="currentColor"/>',
  // a beer mug with a head of foam
  bar: '<path d="M164 92h12c18 0 26 12 26 28s-8 28-26 28h-12" fill="none" stroke="currentColor" stroke-width="13" stroke-linejoin="round"/>' +
    '<path fill="currentColor" d="M52 70h116v88c0 11-9 20-20 20H72c-11 0-20-9-20-20z"/>' +
    '<path fill="var(--hi)" d="M66 92h88v62c0 6-4 10-10 10H76c-6 0-10-4-10-10z"/>' +
    '<g fill="var(--c)"><circle cx="88" cy="140" r="5"/><circle cx="104" cy="120" r="4"/><circle cx="128" cy="146" r="4"/><circle cx="138" cy="116" r="5"/></g>' +
    '<path fill="currentColor" d="M44 90c-10-6-8-24 6-26 0-16 18-24 30-16 8-14 30-16 40-4 10-10 32-6 34 8 14 0 22 14 14 26l-6 12H50z"/>' +
    '<path fill="currentColor" d="M84 96v16a8 8 0 0 0 16 0V96zM124 96v10a8 8 0 0 0 16 0V96z"/>',
  // Beijing home cooking: four-joy meatballs on a plate
  beijing: PLATE +
    '<g fill="currentColor" stroke="var(--c)" stroke-width="6"><circle cx="76" cy="116" r="30"/><circle cx="164" cy="116" r="30"/><circle cx="120" cy="84" r="30"/><circle cx="120" cy="128" r="32"/></g>' +
    '<g fill="none" stroke="var(--hi)" stroke-width="6" stroke-linecap="round"><path d="M58 106c3-8 9-13 17-15"/><path d="M146 106c3-8 9-13 17-15"/><path d="M102 74c3-8 9-13 17-15"/><path d="M101 118c3-8 9-13 17-15"/><path d="M120 54c2-10 10-18 22-20M118 56c-6-8-14-11-24-10"/></g>',
  // Shandong cooking: a whole fish on a plate
  shandong: PLATE +
    '<path fill="var(--hi)" d="M26 116c14-26 50-42 90-42 30 0 52 10 66 22l30-22c6 18 4 40-2 54l-28-18c-14 14-38 22-66 22-40 0-74-6-90-16z"/>' +
    '<circle cx="52" cy="104" r="7" fill="currentColor"/>' +
    '<path d="M76 88c8 10 8 24 0 34" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path d="M104 88l9 28M128 86l9 32M152 90l8 26" stroke="var(--c)" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '<path d="M96 64c10-8 24-10 36-6M140 60c8-6 18-7 26-3" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/>',
  // no kind: a plain steaming bowl
  bowl: steam([92, 120, 148], 94) + BOWL
};
function draw(kind, cls) {
  return '<svg class="emb' + (cls ? ' ' + cls : '') + '" viewBox="0 0 240 190" aria-hidden="true" focusable="false">' + (ART[kind] || ART.bowl) + '</svg>';
}
function known(kind) { return kind && ART[kind] && kind !== 'bowl' ? kind : ''; }

window.SKINS.deck = {
  label: 'Deck',
  // the v6 brand mark: three cards fanned out
  mark: '<svg viewBox="0 0 30 30" aria-hidden="true" focusable="false"><rect x="9" y="3" width="17" height="22" rx="4" fill="#E5482C" transform="rotate(12 17 14)"/><rect x="5" y="5" width="17" height="22" rx="4" fill="#F2B53A" transform="rotate(-4 13 16)"/><rect x="4" y="6" width="17" height="22" rx="4" fill="#C8F03C" transform="rotate(-14 12 17)"/></svg>',
  // a small tile in the kind's fill; it carries its own data-kind so it colours itself in chips too
  icon: function (kind) { var k = known(kind); return '<span class="tile" data-kind="' + k + '">' + draw(k) + '</span>'; },
  art: function (p) { return draw(known(p.kind)); },
  pin: function (p) { return draw(known(p.kind)); },
  code: function (p) { return p.pick ? '<span class="tag">Draft</span>' : ''; },
  map: {
    bg: '#161618', park: '#18261C', water: '#11263A', building: '#202024',
    roadMinor: '#2C2C31', roadMajor: '#3B3B42', roadMotor: '#4D4838', casing: '#0E0E0F', rail: '#4A4A52',
    roadLabel: '#B3AEA4', label: '#E6E2D8', landmark: '#9CCB86', waterLabel: '#86B8E0', station: '#F4F1EA',
    halo: '#161618', dot: '#7A766F', dotStroke: '#161618', dotSel: '#F4F1EA', dotSelStroke: '#0E0E0F', areaCase: 'uppercase'
  },
  copy: {
    picksHd: 'Researched by us',
    picksSub: 'Nearest first. Each one has what to order and a card for the staff.',
    allSub: function (label, picks, rest) { return 'of ' + label + '. All Beijing: ' + picks + ' researched, ' + rest + ' from open map data.'; },
    none: 'Nothing matches. Clear a filter or search for something else.'
  }
};
})();
