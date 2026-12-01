// Look: Canteen. The Chinese workers' canteen and its enamelware: white enamel plates with a cobalt rim,
// a red rubber stamp, a strip of terrazzo floor, the green painted lower wall.
// One drawing system: a top-down enamel plate (100 x 100), white with a cobalt rim line and one black chip
// on the rim, carrying a flat drawing of the dish for that kind. The same plate is used at every size:
// cropped by the tray edge on cards and in the panel hero, about 40 px in rows and chips, and as the map pin.
// Places with no kind get the empty plate. Food is drawn with flat fills and one ink outline weight.
(function () {
var INK = '#2B2420', COB = '#1E3A8A', IRON = '#17171B';
// the chip: enamel knocked off the rim, upper right, black iron showing through
var CHIP = '<path d="M76.6 11.2c1.6-1.4 4.4-2 6.4-1.1 1.3.6 1.6 2 .9 3.3-.8 1.6-2.4 2.9-4.2 3.6-1.5.6-3.1.3-3.8-.8-.7-1.3-.4-3.7.7-5z" fill="' + IRON + '"/>' +
  '<circle cx="85.4" cy="18.6" r=".9" fill="' + IRON + '"/>';

function ring(n, r, cx, cy, fn) { var s = ''; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; s += fn(cx + r * Math.cos(a), cy + r * Math.sin(a), i * 360 / n); } return s; }
function f1(x) { return Math.round(x * 10) / 10; }

var DUMP = '<path d="M-15 5C-15-6-7-12 0-12S15-6 15 5c-5 4-25 4-30 0z" fill="#FBF1DC"/>' +
  '<path d="M-11-3.5c7-3 15-3 22 0M-6-10.5l1.2 4M0-12v4.6M6-10.5l-1.2 4" fill="none" stroke-width="1.3"/>';
var CHOY = '<path d="M0-37.5c-11.25 0-16.25 10-15 18.75 1.25 7.5 6.25 11.25 7.5 16.25h15c1.25-5 6.25-8.75 7.5-16.25 1.25-8.75-3.75-18.75-15-18.75z" fill="#4E8B5C"/>' +
  '<path d="M-7.5-2.5c-1.25 6.25 1.25 12.5 7.5 12.5s8.75-6.25 7.5-12.5z" fill="#E4EDCF"/>' +
  '<path d="M0-31v27.5" fill="none" stroke="#CFE0B4" stroke-width="1.4"/>';
var NIGIRI = '<rect x="-13" y="-5.5" width="26" height="12" rx="6" fill="#FFFFFF"/>' +
  '<rect x="-15" y="-8" width="30" height="11" rx="5.5" fill="#F08A5D"/>' +
  '<path d="M-8-6.5l-2.4 8M-1-7l-2.4 9M6-6.5l-2.4 8" fill="none" stroke="#FBD3BD" stroke-width="1.6"/>';
function cube(x, y, c) { return '<rect x="' + (x - 5.5) + '" y="' + (y - 5.5) + '" width="11" height="11" rx="2.6" transform="rotate(45 ' + x + ' ' + y + ')" fill="' + c + '"/>'; }
function fleck(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="1.2" fill="' + c + '" stroke="none"/>'; }
function haw(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="7.4" fill="#C8281E"/><ellipse cx="' + (x - 2.6) + '" cy="' + (y - 2.8) + '" rx="2.2" ry="1.3" transform="rotate(-40 ' + (x - 2.6) + ' ' + (y - 2.8) + ')" fill="#F6C9C2" stroke="none"/>'; }
function tofu(x, y, a) { return '<rect x="' + (x - 4.6) + '" y="' + (y - 4.6) + '" width="9.2" height="9.2" rx="1.6" transform="rotate(' + a + ' ' + x + ' ' + y + ')" fill="#FBF1DC" stroke-width="1.3"/>'; }
function siumai(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11.5" fill="#F3D57E"/>' +
  '<circle cx="' + x + '" cy="' + y + '" r="9.3" fill="none" stroke="#C9A145" stroke-width="1.4" stroke-dasharray="2 1.8"/>' +
  '<circle cx="' + x + '" cy="' + y + '" r="6.6" fill="#E7B39A" stroke-width="1.3"/>' +
  '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#E0662C" stroke="none"/>'; }
function peanut(x, y, a) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')"><circle cx="' + (x - 2.8) + '" cy="' + y + '" r="3.5" fill="#D9A65E"/><circle cx="' + (x + 2.8) + '" cy="' + y + '" r="3.5" fill="#D9A65E"/></g>'; }
function slice(a) { return '<g transform="rotate(' + a + ' 50 50)"><ellipse cx="50" cy="33" rx="6.5" ry="3.6" fill="#D7827B"/><path d="M46.5 33h7" fill="none" stroke="#FBE3DC" stroke-width="1.4"/></g>'; }

var FOOD = {
  duck: '<g transform="translate(-3 3)">' +
    '<path d="M63 50c3-6 5-13 7-20" fill="none" stroke-width="12.2"/>' +
    '<ellipse cx="45" cy="57" rx="25" ry="15" fill="#A9461F"/>' +
    '<circle cx="71" cy="27" r="7" fill="#A9461F"/>' +
    '<path d="M63 50c3-6 5-13 7-20" fill="none" stroke="#A9461F" stroke-width="9"/>' +
    '<path d="M77.5 24.5l9 2.8-8.6 3.2z" fill="#E3A13A"/>' +
    '<circle cx="72.6" cy="25" r="1.5" fill="' + INK + '" stroke="none"/>' +
    '<path d="M28 52c7-6 19-8 29-5" fill="none" stroke="#E9B07A" stroke-width="3"/>' +
    '<path d="M31 64c8 4 21 4 29 0" fill="none" stroke="#7E3216" stroke-width="1.6"/></g>',
  hotpot: '<rect x="13" y="45" width="10" height="10" rx="3" fill="#B8682F"/><rect x="77" y="45" width="10" height="10" rx="3" fill="#B8682F"/>' +
    '<circle cx="50" cy="50" r="30" fill="#C9773A"/><circle cx="50" cy="50" r="24" fill="#F2E0B8"/>' +
    slice(20) + slice(110) + slice(200) + slice(290) +
    '<g transform="rotate(65 50 50)"><path d="M45 33c2.5-3 7.5-3 10 0-2.5 3-7.5 3-10 0z" fill="#5E9C6E"/></g>' +
    '<g transform="rotate(245 50 50)"><path d="M45 33c2.5-3 7.5-3 10 0-2.5 3-7.5 3-10 0z" fill="#5E9C6E"/></g>' +
    '<circle cx="50" cy="50" r="9.5" fill="#A65B2A"/><circle cx="50" cy="50" r="4.8" fill="#3A2620"/><circle cx="50" cy="50" r="1.9" fill="#E2552E" stroke="none"/>',
  noodles: '<circle cx="50" cy="50" r="28" fill="#EFCB76"/>' +
    '<path d="M28 44c8-9 26-12 40-5M26 56c10 8 30 10 46 1M34 68c9 4 22 4 32-1M33 33c8-5 20-7 30-4" fill="none" stroke="#C4943A" stroke-width="1.6"/>' +
    '<path d="M41 43c5-6 15-6 19 0 4 5 2 12-3 14-6 3-14 2-17-3-2-3-1-8 1-11z" fill="#6B3518"/>' +
    '<path d="M45.5 45c2-2 5-2.2 7.5-.4" fill="none" stroke="#A8673A" stroke-width="1.6"/>' +
    '<path d="M62 28l9 5M65 35l9 2.5M58 26l6 6" fill="none" stroke="#4E8B3E" stroke-width="3"/>' +
    '<path d="M28 62l8 3M31 69l7 .5" fill="none" stroke="#D2646B" stroke-width="3"/>',
  dumplings: '<g transform="translate(36 43) rotate(-24)">' + DUMP + '</g><g transform="translate(64 43) rotate(24)">' + DUMP + '</g><g transform="translate(50 66)">' + DUMP + '</g>',
  bbq: '<path d="M20 68L68 20M32 80L80 32" fill="none" stroke-width="4.4"/><path d="M20 68L68 20M32 80L80 32" fill="none" stroke="#D2A66B" stroke-width="2.2"/>' +
    cube(32, 56, '#8E3B1C') + cube(42, 46, '#F1DDB9') + cube(52, 36, '#8E3B1C') +
    cube(44, 68, '#8E3B1C') + cube(54, 58, '#8E3B1C') + cube(64, 48, '#F1DDB9') +
    fleck(31, 54, '#E2552E') + fleck(34, 58, '#E8C77A') + fleck(51, 34, '#E2552E') + fleck(54, 38, '#E8C77A') +
    fleck(43, 66, '#E2552E') + fleck(55, 56, '#E2552E') + fleck(52, 60, '#E8C77A'),
  snacks: '<path d="M22 78L76 24" fill="none" stroke-width="4.4"/><path d="M22 78L76 24" fill="none" stroke="#D9B27A" stroke-width="2.2"/>' +
    haw(33, 67) + haw(42, 58) + haw(51, 49) + haw(60, 40) + haw(69, 31),
  halal: '<circle cx="50" cy="50" r="27" fill="#D79A48"/><circle cx="50" cy="50" r="17" fill="#EBC27C" stroke="#B9803A" stroke-width="1.4"/>' +
    ring(8, 10.5, 50, 50, function (x, y) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="1.7" fill="#9C6428" stroke="none"/>'; }) +
    '<circle cx="50" cy="50" r="2.2" fill="#9C6428" stroke="none"/>' +
    ring(10, 22, 50, 50, function (x, y, a) { return '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="1.6" ry=".9" transform="rotate(' + (a + 70) + ' ' + f1(x) + ' ' + f1(y) + ')" fill="#FFF3D6" stroke="none"/>'; }),
  veg: '<g transform="translate(50 76) rotate(-32)">' + CHOY + '</g><g transform="translate(50 76) rotate(32)">' + CHOY + '</g><g transform="translate(50 76)">' + CHOY + '</g>',
  sichuan: '<path d="M50 22c15 0 28 10 28 27 0 16-12 29-29 29-16 0-27-12-27-27 0-17 13-29 28-29z" fill="#C8401E"/>' +
    '<path d="M33 41c4-6 12-9 18-8M60 68c5-2 9-6 10-10" fill="none" stroke="#E2683E" stroke-width="3"/>' +
    tofu(38, 43, -12) + tofu(52, 36, 8) + tofu(65, 45, -6) + tofu(42, 57, 10) + tofu(57, 54, -15) + tofu(48, 69, 4) + tofu(64, 64, 12) +
    '<g fill="#7DB05F" stroke="none"><circle cx="46" cy="47" r="1.8"/><circle cx="60" cy="44" r="1.8"/><circle cx="34" cy="53" r="1.8"/><circle cx="54" cy="64" r="1.8"/><circle cx="71" cy="54" r="1.8"/><circle cx="40" cy="66" r="1.8"/></g>' +
    '<g fill="#4A1E12" stroke="none"><circle cx="50" cy="50" r="1.3"/><circle cx="36" cy="62" r="1.3"/><circle cx="66" cy="37" r="1.3"/></g>',
  cantonese: siumai(38, 42) + siumai(62, 42) + siumai(50, 63),
  japanese: '<g transform="translate(40 38) rotate(-22)">' + NIGIRI + '</g><g transform="translate(38 60) rotate(-22)">' + NIGIRI + '</g>' +
    '<circle cx="66" cy="58" r="10.5" fill="#23272B"/><circle cx="66" cy="58" r="7.4" fill="#FFFFFF" stroke-width="1.2"/><circle cx="66" cy="58" r="3.2" fill="#F08A5D" stroke="none"/>' +
    '<path d="M62 31c3-3 8-3 9 1 1 3-3 5-6 4-3 0-5-2-3-5z" fill="#8DB255"/>',
  western: '<g transform="rotate(18 66 62)"><rect x="57" y="52" width="4.6" height="20" rx="1.5" fill="#F0C24A"/><rect x="63.5" y="50" width="4.6" height="22" rx="1.5" fill="#F0C24A"/><rect x="70" y="53" width="4.6" height="19" rx="1.5" fill="#F0C24A"/></g>' +
    '<path d="M27 44c5-10 21-14 32-8 8 4 10 12 6 20-5 9-18 13-29 10-9-3-12-12-9-22z" fill="#8E4A2B"/>' +
    '<path d="M34 42l15 15M42 37l15 15M31 52l9 9" fill="none" stroke="#5C2C17" stroke-width="2.6"/>' +
    '<path d="M31 40c5-7 15-9 24-6" fill="none" stroke="#E7B48E" stroke-width="2.2"/>' +
    '<path d="M65 30c4-4 10-3 11 1-4 3-9 3-11-1z" fill="#5E9C6E"/><path d="M58 35c1.5-3.5 4.5-5 7.5-4.6" fill="none" stroke="#5E9C6E" stroke-width="2"/>',
  coffee: '<path d="M64 44h9c3.3 0 6 2.7 6 6s-2.7 6-6 6h-9" fill="#FFFFFF" stroke="' + COB + '" stroke-width="3"/>' +
    '<circle cx="47" cy="50" r="20" fill="#FFFFFF" stroke="' + COB + '" stroke-width="3"/>' +
    '<circle cx="47" cy="50" r="15.5" fill="#6B3B22" stroke="none"/>' +
    '<path d="M47 58c-6-3.6-9.6-6.8-9.6-10.6 0-2.8 2.2-4.8 4.8-4.8 2 0 3.8 1.1 4.8 2.9 1-1.8 2.8-2.9 4.8-2.9 2.6 0 4.8 2 4.8 4.8 0 3.8-3.6 7-9.6 10.6z" fill="#E9C394" stroke="none"/>' +
    '<path d="M59.5 35.4c1-.9 2.6-1 3.3-.2.6.8 0 2-1.1 2.5-1 .5-2.2.3-2.6-.4-.3-.6-.2-1.3.4-1.9z" fill="' + IRON + '" stroke="none"/>',
  bar: '<g transform="translate(6 -8) rotate(-35 46 50)">' +
    '<path d="M17 41h22c3 0 5 2 7 4h12c2 0 3 1 3 3v4c0 2-1 3-3 3H46c-2 2-4 4-7 4H17c-3 0-5-2-5-5V46c0-3 2-5 5-5z" fill="#3D7A50"/>' +
    '<rect x="21" y="42.2" width="12" height="15.6" fill="#F2E6C8" stroke="none"/><rect x="23.5" y="47" width="7" height="6" fill="#C8281E" stroke="none"/>' +
    '<path d="M47 47.6h9" fill="none" stroke="#8FC29E" stroke-width="1.4"/>' +
    '<rect x="61" y="46" width="4" height="8" rx="1" fill="#E3B04B"/></g>' +
    peanut(64, 68, 20) + peanut(72, 58, -30) + peanut(56, 76, 60),
  beijing: '<rect x="20" y="38" width="18" height="13" rx="2" transform="rotate(-14 29 44)" fill="#F6E8C6"/>' +
    '<rect x="21" y="52" width="18" height="13" rx="2" transform="rotate(6 30 58)" fill="#F6E8C6"/>' +
    '<rect x="26" y="64" width="18" height="13" rx="2" transform="rotate(22 35 70)" fill="#F6E8C6"/>' +
    '<path d="M46 32c9-5 22-2 27 6 6 9 3 21-5 26-9 6-21 5-26-3-6-9-5-23 4-29z" fill="#7A3A1C"/>' +
    '<path d="M48 41c4 2 8 2 12 1M47 51c5 2 11 2 16 0M50 59c4 1 8 1 12-1M58 36c3 1 6 2 8 4" fill="none" stroke="#4E2410" stroke-width="1.4"/>' +
    '<path d="M52 45l15 6M54 53l15 1M56 39l9 8" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>',
  shandong: '<g transform="translate(3 -2) rotate(-24 50 52)">' +
    '<path d="M24 52l-10-10c-1.5 7-1.5 13 0 20z" fill="#D9622B"/>' +
    '<path d="M44 41l6-8 5 8z" fill="#C9541F"/>' +
    '<path d="M24 52c8-12 26-16 40-10 6 2 10 6 13 10-3 4-7 8-13 10-14 6-32 2-40-10z" fill="#D9622B"/>' +
    '<path d="M42 44c3 5 3 11 0 16M51 42c3 6 3 14 0 20M34 47c2 3 2 7 0 10" fill="none" stroke="#F3A15E" stroke-width="2.2"/>' +
    '<circle cx="68" cy="49" r="2.6" fill="#FFFFFF"/><circle cx="68.4" cy="49" r="1.1" fill="' + INK + '" stroke="none"/>' +
    '<path d="M74 55c-2 1-4 1-6 0" fill="none" stroke-width="1.3"/></g>' +
    '<g fill="#6FA65A" stroke="none"><circle cx="30" cy="34" r="2"/><circle cx="36" cy="30" r="2"/><circle cx="70" cy="72" r="2"/><circle cx="64" cy="76" r="2"/></g>'
};

function plate(kind) {
  var f = FOOD[kind] || '';
  return '<svg class="pl" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<circle cx="50" cy="50" r="47.5" fill="#FFFFFF" stroke="' + COB + '" stroke-width="4"/>' +
    '<circle cx="50" cy="50" r="37" fill="none" stroke="#E6DFD1" stroke-width="1.5"/>' + CHIP +
    (f ? '<g stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + f + '</g>' : '') +
    '</svg>';
}

// the brand mark: a white enamel mug, cobalt rim and handle, a red printed label, one chip
var MUG = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
  '<path d="M27.5 14.5h4c2.6 0 4.2 1.9 4.2 4.4v2.6c0 2.6-1.6 4.5-4.2 4.5h-4" fill="none" stroke="' + COB + '" stroke-width="3" stroke-linecap="round"/>' +
  '<path d="M6.5 9h22v21.2c0 2-1.6 3.6-3.6 3.6H10.1c-2 0-3.6-1.6-3.6-3.6z" fill="#FFFFFF" stroke="' + COB + '" stroke-width="1.6"/>' +
  '<rect x="5.5" y="7" width="24" height="3.6" rx="1.8" fill="' + COB + '"/>' +
  '<path d="M7.2 31.4h20.6" stroke="' + COB + '" stroke-width="2.6"/>' +
  '<rect x="11" y="15" width="13" height="9.5" rx="1.4" fill="#C8281E"/>' +
  '<path d="M13.8 18.4h7.4M13.8 21.3h5" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>' +
  '<path d="M24.6 10.4c.9-.4 2-.3 2.4.4.3.6-.2 1.4-1 1.7-.8.3-1.7.1-2-.5-.2-.5 0-1.2.6-1.6z" fill="' + IRON + '"/>' +
  '</svg>';

window.SKINS.canteen = {
  label: 'Canteen',
  mark: MUG,
  icon: function (kind) { return plate(kind); },
  art: function (p) { return plate(p.kind); },
  pin: function (p) { return plate(p.kind); },
  // the red rubber stamp, with the draft status on its second line
  code: function (p) { return p.pick ? '<span class="stamp"><span class="stamp-a">Researched</span><span class="stamp-b">Draft</span></span>' : ''; },
  map: {
    bg: '#F4EEE1', park: '#D6E4CB', water: '#C6D4EE', building: '#E9E1D1',
    roadMinor: '#FFFFFF', roadMajor: '#FFFFFF', roadMotor: '#FBF0D6', casing: '#D3C8B5', rail: '#A69C8B',
    roadLabel: '#3E4A6E', label: '#1E3A8A', landmark: '#2A6151', waterLabel: '#2B4C94', station: '#1E3A8A',
    halo: '#FAF7EF', dot: '#C9D3EE', dotStroke: '#2C4A9A', dotSel: '#C8281E', dotSelStroke: '#FFFFFF', areaCase: 'uppercase'
  },
  copy: {
    allHd: function (n) { return n === 0 ? 'Nothing within a 15 min walk' : n + (n === 1 ? ' place' : ' places') + ' within a 15 min walk'; },
    allSub: function (label, picks, rest) { return 'of ' + label + '. Across Beijing: ' + picks + ' researched by us, ' + rest + ' from open map data.'; }
  }
};
})();
