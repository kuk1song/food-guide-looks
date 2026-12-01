// Look 02 Night Market: night ground, signage yellow, thick ink outlines, condensed caps, tickets, tape and
// die-cut stickers (design/look-test/v2). Stickers are hand-written SVG on a 100 unit grid: a white die-cut
// edge, flat fills with a 5 unit ink outline, then ink detail lines. Duck, zhajiang noodles, hotpot, jiaozi and
// douzhi are carried over from v2 unchanged; the others are drawn in the same hand. An open-data place gets the
// same drawing as a plain outline (see nightmarket.css), so a researched place always reads as the coloured one.
(function () {
var INK = '#120E0B', PAPER = '#FFF6E2', RED = '#FF4A1F', YEL = '#FFD23F', JADE = '#14B87A', COB = '#2D4BFF', PINK = '#FF8CC6',
  BROWN = '#B5651D', SOUP = '#C9D3A6', TAN = '#E9B45A', SALMON = '#FF8C5A', DEEP = '#C8321A', RIM = '#C98A3A';
function C(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0Z'; }
function E(cx, cy, rx, ry) { return 'M' + (cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 0 ' + 2 * rx + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + -2 * rx + ' 0Z'; }

// name: [[path, fill], ...], detail lines
var D = {
  // from v2
  duck: [[[E(50, 76, 46, 15), PAPER], ['M22 66 C12 50 12 36 22 28 L31 33 C25 41 27 52 34 60 Z', RED], [C(25, 26, 9), RED], ['M32 22 L46 26 L33 31 Z', YEL],
    ['M14 68 C12 46 34 36 56 38 C78 40 90 50 90 64 C90 76 76 80 52 80 C30 80 16 76 14 68 Z', RED], ['M34 47 C44 42 56 41 66 42 L65 47 C55 46 45 47 36 52 Z', YEL]],
    'M46 58 C58 50 74 52 82 62'],
  noodles: [[['M8 50 a42 36 0 0 0 84 0 Z', PAPER], ['M12 64 Q50 78 88 64 L85 72 Q50 86 15 72 Z', COB], ['M36 84 H64 V92 H36 Z', PAPER], [E(50, 50, 42, 11), YEL],
    ['M34 53 Q34 37 50 37 Q66 37 66 53 Q50 57 34 53 Z', INK], ['M66 44 l14 -5 l2 5 l-14 5 Z', JADE], ['M70 53 l13 -2 l1 5 l-13 2 Z', JADE], ['M18 46 l12 -3 l1 5 l-12 3 Z', JADE]],
    'M22 52 q7 -4 14 0 M66 56 q7 -4 14 0'],
  hotpot: [[['M26 94 L32 74 H68 L74 94 Z', BROWN], ['M42 94 V86 Q50 78 58 86 V94 Z', RED], ['M6 54 Q8 76 50 76 Q92 76 94 54 Z', YEL], [E(50, 54, 44, 10), PAPER],
    ['M40 56 L42 18 H58 L60 56 Z', YEL], ['M34 18 H66 L62 9 H38 Z', BROWN], ['M14 54 q6 -4 13 -1 q-6 4 -13 1 Z', RED], ['M72 55 q6 -3 13 0 q-6 4 -13 0 Z', RED]],
    'M40 34 H60 M40 44 H60'],
  dumplings: [[[E(50, 66, 48, 26), PAPER], ['M6 58 C8 38 40 38 42 58 C32 64 16 64 6 58 Z', PINK], ['M34 50 C36 28 70 28 72 50 C62 57 44 57 34 50 Z', YEL],
    ['M58 64 C60 44 92 44 94 64 C84 70 68 70 58 64 Z', JADE], ['M26 78 C28 58 62 58 64 78 C54 84 36 84 26 78 Z', PAPER]],
    'M14 46 l2 5 M22 44 l1 5 M30 46 l-1 5 M44 36 l2 5 M53 34 l0 5 M62 36 l-2 5 M68 52 l2 5 M76 50 l0 5 M84 52 l-2 5'],
  snacks: [[[E(72, 24, 24, 12), YEL], [E(72, 24, 10, 4.5), INK], ['M6 50 a40 34 0 0 0 80 0 Z', PAPER], ['M32 82 H60 V90 H32 Z', PAPER], [E(46, 50, 40, 10), SOUP]],
    'M30 36 q-5 -7 0 -13 M44 34 q-5 -7 0 -13'],
  // drawn for this look, same hand
  bbq: [[['M6 75 L70 11 L74 15 L10 79 Z', TAN], ['M17 50 H35 V68 H17 Z', BROWN], ['M31 36 H49 V54 H31 Z', RED], ['M45 22 H63 V40 H45 Z', BROWN],
    ['M26 95 L90 31 L94 35 L30 99 Z', TAN], ['M37 70 H55 V88 H37 Z', BROWN], ['M51 56 H69 V74 H51 Z', RED], ['M65 42 H83 V60 H65 Z', BROWN]],
    'M23 56 l3 3 M37 42 l3 3 M51 28 l3 3 M43 76 l3 3 M57 62 l3 3 M71 48 l3 3'],
  halal: [[[C(50, 50, 44), JADE], ['M58 28 A24 24 0 1 0 58 72 A28 28 0 0 1 58 28 Z', YEL]],
    'M14 50 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0'],
  veg: [[['M47 92 C20 86 6 54 16 22 C32 30 46 56 47 92 Z', JADE], ['M53 92 C80 86 94 54 84 22 C68 30 54 56 53 92 Z', JADE],
    ['M38 94 C33 72 38 46 50 30 C62 46 67 72 62 94 Z', PAPER], ['M50 4 C67 12 71 36 50 54 C29 36 33 12 50 4 Z', JADE]],
    'M50 16 V46 M50 58 V90 M23 34 Q33 54 41 80 M77 34 Q67 54 59 80'],
  sichuan: [[['M66 20 C82 26 82 46 74 62 C66 78 50 88 28 90 C46 80 56 66 60 52 C64 40 62 28 66 20 Z', DEEP], ['M62 12 C66 6 78 8 80 16 L76 26 C72 28 66 26 64 22 Z', JADE],
    ['M24 24 C36 26 40 44 44 58 C50 76 64 86 86 92 C62 100 38 90 28 72 C20 58 16 38 24 24 Z', RED], ['M14 18 C18 12 30 12 32 20 L30 30 C26 32 20 30 18 26 Z', JADE]],
    'M22 14 Q20 6 12 2 M72 10 Q76 2 86 0 M30 38 Q32 54 40 68'],
  cantonese: [[['M8 52 H92 V78 Q92 90 80 90 H20 Q8 90 8 78 Z', TAN], [E(50, 52, 42, 10), RIM], ['M18 52 C18 26 46 24 48 52 Z', PAPER], ['M52 52 C54 22 82 24 82 52 Z', PINK]],
    'M10 68 H90 M10 80 H90 M26 34 l5 6 M34 30 l1 8 M62 30 l2 7 M70 30 l-1 8'],
  japanese: [[['M4 80 H96 V90 H4 Z', TAN], ['M14 68 C14 56 30 52 50 52 C70 52 86 56 86 68 C86 78 70 82 50 82 C30 82 14 78 14 68 Z', PAPER],
    ['M8 56 C10 42 34 34 56 36 C76 38 94 46 92 58 C80 62 60 62 40 62 C24 62 12 62 8 56 Z', SALMON]],
    'M30 40 Q38 50 32 60 M46 37 Q54 48 48 61 M62 38 Q70 48 64 61'],
  western: [[['M12 70 H88 V76 Q88 88 76 88 H24 Q12 88 12 76 Z', TAN], ['M8 58 H92 Q96 64 92 70 H8 Q4 64 8 58 Z', BROWN],
    ['M6 54 Q14 46 22 54 Q30 46 38 54 Q46 46 54 54 Q62 46 70 54 Q78 46 86 54 Q92 48 96 54 L92 60 H8 Z', JADE], ['M10 50 C10 24 30 12 50 12 C70 12 90 24 90 50 Z', TAN]],
    'M32 28 l5 2 M48 22 l5 1 M62 30 l5 2 M40 38 l5 1 M70 40 l4 2'],
  coffee: [[[E(48, 84, 42, 9), PAPER], ['M72 46 C92 42 94 72 70 70 L71 63 C84 64 84 50 72 53 Z', COB], ['M16 40 H78 V60 Q78 82 56 82 H38 Q16 82 16 60 Z', COB], [E(47, 40, 31, 7), BROWN]],
    'M36 28 q-5 -7 0 -14 M54 26 q-5 -7 0 -14'],
  bar: [[['M64 42 H76 Q88 42 88 54 V66 Q88 78 76 78 H64 V70 H76 Q80 70 80 66 V54 Q80 50 76 50 H64 Z', PAPER], ['M18 30 H66 V86 Q66 92 60 92 H24 Q18 92 18 86 Z', YEL],
    ['M14 32 C12 20 22 12 32 16 C36 6 52 6 56 14 C64 8 76 14 72 26 C74 34 68 38 62 36 L24 38 C18 38 14 36 14 32 Z', PAPER]],
    'M32 50 V80 M48 50 V80'],
  beijing: [[['M18 50 H30 V92 H18 Z', RED], ['M70 50 H82 V92 H70 Z', RED], ['M10 42 H90 V54 H10 Z', RED], ['M36 46 H64 V64 H36 Z', YEL],
    ['M4 38 Q18 36 24 22 H76 Q82 36 96 38 L90 46 H10 Z', JADE], ['M26 14 H74 L76 22 H24 Z', JADE]],
    'M4 38 L0 31 M96 38 L100 31 M26 30 H74 M12 93 H36 M64 93 H88'],
  shandong: [[[E(50, 72, 47, 16), PAPER], ['M70 56 L94 40 L89 57 L94 74 Z', RED], ['M10 58 C22 38 56 36 74 56 C56 76 22 78 10 58 Z', RED], [C(24, 54, 3.5), INK]],
    'M34 46 Q29 57 34 68 M46 46 l5 18 M57 46 l5 18'],
  // fallback for places with no kind: a steaming rice bowl
  bowl: [[['M8 50 a42 34 0 0 0 84 0 Z', PAPER], ['M12 64 Q50 78 88 64 L85 72 Q50 86 15 72 Z', RED], ['M36 84 H64 V92 H36 Z', PAPER], [E(50, 50, 42, 11), PAPER],
    ['M20 50 Q30 30 50 30 Q70 30 80 50 Q50 57 20 50 Z', PAPER]],
    'M36 24 q-5 -7 0 -14 M50 20 q-5 -7 0 -14 M64 24 q-5 -7 0 -14 M34 44 l3 -2 M46 38 l3 -1 M58 41 l3 1 M66 46 l3 1'],
  // the brand mark: a market lantern
  lantern: [[['M40 12 H60 V22 H40 Z', YEL], [E(50, 50, 36, 30), RED], ['M40 78 H60 V88 H40 Z', YEL], ['M45 88 H55 L58 100 H42 Z', YEL]],
    'M50 1 V12 M50 21 V79 M34 22 Q18 50 34 78 M66 22 Q82 50 66 78']
};
// texture characters behind a researched card: a word for the kind, decoration only
var TEX = { duck: '烤鸭', noodles: '面条', dumplings: '饺子', hotpot: '火锅', snacks: '小吃', bbq: '烤串', halal: '清真', veg: '素菜', sichuan: '川菜',
  cantonese: '粤菜', japanese: '日料', western: '西餐', coffee: '咖啡', bar: '酒吧', beijing: '京味', shandong: '鲁菜' };

function st(name, cls) {
  var d = D[name] || D.bowl;
  var edge = '', body = '';
  d[0].forEach(function (p) { edge += '<path d="' + p[0] + '"/>'; body += '<path d="' + p[0] + '" fill="' + p[1] + '"/>'; });
  return '<svg class="st' + (cls ? ' ' + cls : '') + '" viewBox="-10 -10 120 120" aria-hidden="true" focusable="false">' +
    '<g class="e">' + edge + '</g><g class="a">' + body + '</g>' + (d[1] ? '<path class="l" d="' + d[1] + '"/>' : '') + '</svg>';
}
function kindOf(k) { return D[k] && k !== 'lantern' ? k : 'bowl'; }

window.SKINS.nightmarket = {
  label: 'Night Market',
  mark: st('lantern'),
  icon: function (kind) { return st(kindOf(kind)); },
  art: function (p) { return '<span class="texw" aria-hidden="true"><span class="tex" lang="zh-Hans">' + (TEX[p.kind] || '小馆') + '</span></span>' + st(kindOf(p.kind), 'art-st'); },
  // a strip of tape: every researched entry is still a draft
  code: function (p) { return '<span class="tape">Draft' + (p.dist ? '<span class="tape-d"> · ' + p.dist.en + '</span>' : '') + '</span>'; },
  pin: function (p) { return st(kindOf(p.kind)); },
  // dark map: paper labels on night halos, jade landmarks, yellow stations, muted open-data dots
  map: { bg: '#211A15', park: '#1E3A2C', water: '#1B2D6B', building: '#2E2520', roadMinor: '#3D3229', roadMajor: '#6A543F', roadMotor: '#B8502E', rail: '#7D7062',
    roadLabel: '#EFE5CF', label: '#FFF6E2', landmark: '#4CD69C', waterLabel: '#A9B7FF', station: '#FFD23F', halo: '#17120E',
    dot: '#CBBFA8', dotStroke: '#17120E', dotSel: '#FFD23F', dotSelStroke: '#120E0B' },
  copy: {}
};
})();
