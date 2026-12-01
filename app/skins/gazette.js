// Look 01 Gazette: illustrated editorial (from design/look-test/v1). Drawings follow DESIGN.md: flat palette fills,
// colour plate shifted up and left by (3, 2) printed units, ink plate (#2B211A) centred, round ends, no gradients.
// Imagery is per kind: a large panel for researched places, a small spot for rows and pins, a generic bowl as fallback.
(function () {
'use strict';
var HEX = { w: '#FFFFFF', cu: '#E9B33F', ch: '#B3361C', sc: '#3F5A2E', ca: '#8A5A25', sk: '#9CCBE6', so: '#2B211A', ss: '#5C5955', se: '#E3E2E0' };
function n(x) { return Math.round(x * 100) / 100; }
function e(cx, cy, rx, ry) { if (ry == null) ry = rx; return 'M' + n(cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 0 ' + n(2 * rx) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + n(-2 * rx) + ' 0Z'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

// A pen draws at scale s (drawing units per printed unit). Widths are given in printed units (v1: 4 main, 2.2 to 3 detail).
// An optional frame t = [x, y, rotate, scale] goes on a wrapping <g>, so the plate shift stays in the parent direction
// and CSS can drop the shift (line mode) without losing the placement.
function pen(s) {
  function fr(t) {
    var dx = -3 / s, dy = -2 / s;
    if (!t) return { o: '', c: '', off: 'translate(' + n(dx) + ' ' + n(dy) + ')', k: s };
    var r = (t[2] || 0) * Math.PI / 180, k = t[3] || 1;
    var lx = (dx * Math.cos(r) + dy * Math.sin(r)) / k, ly = (-dx * Math.sin(r) + dy * Math.cos(r)) / k;
    return { o: '<g transform="translate(' + t[0] + ' ' + t[1] + ')' + (t[2] ? ' rotate(' + t[2] + ')' : '') + (k !== 1 ? ' scale(' + k + ')' : '') + '">', c: '</g>', off: 'translate(' + n(lx) + ' ' + n(ly) + ')', k: s * k };
  }
  function line(c, d, w, cls, shift, f) { return '<path class="' + cls + '"' + (shift ? ' transform="' + f.off + '"' : '') + ' fill="none" stroke="' + HEX[c] + '" stroke-width="' + n(w / f.k) + '" stroke-linecap="round" stroke-linejoin="round" d="' + d + '"/>'; }
  return {
    // L: a printed shape, colour plate plus ink outline
    L: function (c, d, w, t) { var f = fr(t); return f.o + '<path class="p" transform="' + f.off + '" fill="' + HEX[c] + '" d="' + d + '"/><path class="i" stroke-width="' + n(w / f.k) + '" d="' + d + '"/>' + f.c; },
    // P: colour plate only (bands, washes)
    P: function (c, d, t) { var f = fr(t); return f.o + '<path class="s" transform="' + f.off + '" fill="' + HEX[c] + '" d="' + d + '"/>' + f.c; },
    // K: ink only
    K: function (d, w, t, o) { var f = fr(t); return f.o + '<path class="i" stroke-width="' + n(w / f.k) + '"' + (o ? ' stroke-opacity="' + o + '"' : '') + ' d="' + d + '"/>' + f.c; },
    // F: a flat fill on the ink plate
    F: function (c, d, o, t) { var f = fr(t); return f.o + '<path class="f" fill="' + HEX[c] + '"' + (o ? ' fill-opacity="' + o + '"' : '') + ' d="' + d + '"/>' + f.c; },
    // S: a coloured stroke on the colour plate (chopsticks, scallion); C: on the ink plate (highlights, noodle strands)
    S: function (c, d, w, t) { var f = fr(t); return f.o + line(c, d, w, 's', true, f) + f.c; },
    C: function (c, d, w, t) { var f = fr(t); return f.o + line(c, d, w, 'c', false, f) + f.c; },
    // T: steam, ink that prints in chili
    T: function (d, w) { return '<path class="i st" stroke-width="' + n(w / s) + '" d="' + d + '"/>'; }
  };
}

// ---------- drawings, 48 box ----------
var D = {};
D.duck = function (p) {
  return p.L('w', e(25, 37, 20, 6), 4) + p.K(e(25, 36.6, 15, 3.8), 2.2, 0, .45) +
    p.L('ch', 'M10 33C6 27 5.5 20 8.5 14.5L12.5 16C10.5 21 11.5 26 15.5 30Z', 4) +
    p.L('ch', e(10, 12.5, 3.6), 4) +
    p.L('ca', 'M13 10.8L18.5 12.3L13.3 14.4Z', 3) +
    p.L('ch', 'M8.5 34C7.5 27.5 15 22.5 24.5 23C33.5 23.5 40 27.5 40 32.5C40 36 35 37.5 25 37.5C16 37.5 9.5 36.8 8.5 34Z', 4) +
    p.F('ca', 'M10.5 34.6C17 36.6 31 36.8 38.6 34.4C37 36.6 33 37.5 25 37.5C16.5 37.5 11 36.8 10.5 34.6Z') +
    p.S('cu', 'M16 27.5C20 25.6 24 25 28 25', 4) +
    p.K('M20 32.5C25 29.6 31 30 35.5 33.5', 3) +
    p.S('sc', 'M15 40.6l5-.5M22 41.3h5', 4.5) + p.K('M15 40.6l5-.5M22 41.3h5', 1.4);
};
D.hotpot = function (p) {
  return p.L('ca', 'M14 45L17 38.5H31L34 45Z', 3) + p.F('so', 'M21.5 45v-2.4q2.5-2.6 5 0V45Z') +
    p.L('cu', 'M5 28Q6 39 24 39Q42 39 43 28Z', 4) + p.K('M8.5 32.6Q24 37 39.5 32.6', 2.2, 0, .6) +
    p.L('cu', e(4.6, 31, 2), 3) + p.L('cu', e(43.4, 31, 2), 3) +
    p.L('w', e(24, 28, 19, 4.4), 4) +
    p.F('ch', 'M9.5 28.4q2-1.4 4.6-.4q-2 1.4-4.6.4ZM33.5 28.8q2.2-1 4.6 0q-2.2 1.3-4.6 0Z') +
    p.L('cu', 'M19.5 29.5L20.5 14H27.5L28.5 29.5Z', 4) + p.K('M20.3 19.5H27.7M20 24.5H28', 2.2, 0, .6) +
    p.L('ca', 'M17.5 14H30.5L28.8 10.5H19.2Z', 3) + p.F('so', e(24, 10.5, 4.6, 1)) +
    p.K('M11.5 24q-1.6-2 0-4t0-4M36.5 24q1.6-2 0-4t0-4', 2.2);
};
D.noodles = function (p) {
  var B = 'M6 27a18 14 0 0 0 36 0Z', N = 'M29.5 21.5c-1 3-3.5 4.5-4 8M31 22c-.5 3-2 5-2 8M32.5 22.5c.8 3-.4 5-.6 7.6', CS = 'M37 3L29.5 21.5M41 4.5L32.5 22.5';
  return p.L('w', B, 4) + p.P('sk', 'M11 33.8Q24 38.4 37 33.8L35.8 36.4Q24 41 12.2 36.4Z') + p.K(B, 4) +
    p.L('w', 'M18.5 41.3H29.5V43.8H18.5Z', 3) +
    p.L('cu', e(24, 27, 18, 4.4), 4) + p.K('M10.5 27q2.6-1.6 5.2 0t5.2 0M27.5 27.6q2.6-1.6 5.2 0t5.2 0', 2.2, 0, .75) +
    p.L('so', 'M11.5 28.6Q11.5 23.8 17.5 23.8Q23.5 23.8 23.5 28.6Q17.5 30 11.5 28.6Z', 2.6) +
    p.F('ca', 'M15 26h1.6v1.4H15ZM18.6 25.4h1.6v1.4h-1.6ZM20 27.4h1.4v1.2H20Z') +
    p.S('sc', 'M34 26.4l3.4-1.2M34.6 28.6l3.4-.6', 3.4) +
    p.S('ca', CS, 5) + p.K(CS, 2.4) + p.K(N, 7) + p.C('cu', N, 4);
};
D.dumplings = function (p) {
  var J = 'M-9 2C-8-7 8-7 9 2C4.5 4.5-4.5 4.5-9 2Z', PL = 'M-5.4-2.6l.8 1.8M-1.8-4.2l.4 1.9M1.8-4.2v1.9M5.4-2.6l-.6 1.8', CS = 'M25 6L44 14M26.5 3L45.5 10.5';
  function jz(c, t) { return p.L(c, J, 3.2, t) + p.K(PL, 2, t); }
  return p.L('w', e(25, 33, 21, 9), 4) + p.K(e(25, 32.6, 16.4, 6.3), 2.2, 0, .45) +
    jz('w', [15, 30, -10]) + jz('cu', [33, 29.5, 8]) + jz('w', [24, 37, 2]) +
    p.L('w', e(11.5, 11, 8, 3.4), 3) + p.F('so', e(11.5, 10.9, 5.4, 2)) + p.F('ch', e(10, 10.4, 1.6, .6)) +
    p.S('ca', CS, 4.6) + p.K(CS, 2.2);
};
D.bbq = function (p) {
  var CH = 'M-3.6-3.2Q0-4.4 3.6-3.2Q4.6 0 3.6 3.2Q0 4.4-3.6 3.2Q-4.6 0-3.6-3.2Z', ST = 'M6 42L26 4M6 42L46 24';
  function ck(c, x, y, r) { return p.L(c, CH, 3, [x, y, r]); }
  return p.S('ca', ST, 4) + p.K(ST, 1.8) +
    ck('ca', 14.4, 26, -62) + ck('w', 18.4, 18.4, -62) + ck('ca', 22.4, 10.8, -62) +
    ck('ca', 22.8, 34.4, -24) + ck('w', 30.8, 30.8, -24) + ck('ca', 38.8, 27.2, -24) +
    p.F('ch', 'M13.4 24.6h1.4V26h-1.4ZM21.6 9.6H23V11h-1.4ZM22 33.2h1.4v1.4H22ZM38.4 26h1.4v1.4h-1.4ZM16.4 27.6h1.1v1.1h-1.1Z') +
    p.F('cu', 'M15.4 25.8h1v1h-1ZM24 35h1v1h-1ZM37 28h1v1h-1Z');
};
D.snacks = function (p) {
  var R = 'M-6 0a6 3.4 0 1 0 12 0a6 3.4 0 1 0-12 0ZM-3 0a3 1.5 0 1 1 6 0a3 1.5 0 1 1-6 0Z';
  return p.L('w', e(34.5, 20, 11.5, 4.2), 3.4) + p.K(e(34.5, 19.6, 8.6, 2.8), 2, 0, .45) +
    p.L('ca', R, 2.6, [30.5, 17.5, -10]) + p.L('ca', R, 2.6, [38.5, 15.8, 8]) + p.L('ca', R, 2.6, [34.5, 20.4, 2]) +
    p.L('w', 'M4 29a17 13 0 0 0 34 0Z', 4) + p.L('w', 'M15 42.4H27V45H15Z', 3) +
    p.L('w', e(21, 29, 17, 4), 4) + p.F('sc', e(21, 29.2, 15.2, 3), .42) +
    p.K('M10.5 24q-1.6-2 0-3.8t0-3.8M17.5 23q-1.6-2 0-3.8t0-3.8', 2.2);
};
D.halal = function (p) {
  return p.L('cu', 'M22.07 11A15 15 0 1 0 35.87 31.71A12.5 12.5 0 1 1 22.07 11Z', 4) +
    p.L('cu', 'M37 10L38.2 13.3L41.8 13.5L39 15.7L39.9 19L37 17.1L34.1 19L35 15.7L32.2 13.5L35.8 13.3Z', 2.6);
};
D.veg = function (p) {
  return p.L('sc', 'M24 30C15 30 8.5 22 10 13C11 7 16 4.5 20 7C21.5 3.5 26.5 3.5 28 7C32 4.5 37 7 38 13C39.5 22 33 30 24 30Z', 4) +
    p.C('w', 'M24 26V10.5M24 21.5L18 15M24 17.5L30 12M24 22L30.5 17.5', 2) +
    p.L('w', 'M16.5 25C17 32 18.5 39 21.5 44H26.5C29.5 39 31 32 31.5 25C28 28 20 28 16.5 25Z', 4) +
    p.K('M21.5 29C21.8 34 22.5 39 23.6 43.4M26.5 29C26.2 34 25.5 39 24.4 43.4', 2);
};
D.sichuan = function (p) {
  var C = 'M0 2C2-6 16-9 38-4C26 2 12 8 4 10Q-1 8 0 2Z', ST = 'M1-2L-6-4L-5 6L2 7Z', HI = 'M6 0Q14-4 26-3';
  function chili(t) { return p.L('ch', C, 4, t) + p.C('w', HI, 2.2, t) + p.L('sc', ST, 3, t); }
  return chili([9, 14, 16, .8]) + chili([9, 32, -4, .8]) +
    p.L('ca', e(39, 39, 1.9), 2) + p.L('ca', e(34.5, 42, 1.9), 2) + p.L('ca', e(40.5, 43.5, 1.9), 2) + p.L('ca', e(44, 39.5, 1.7), 2);
};
D.cantonese = function (p) {
  var H = 'M-6 1.5C-5.5-6 5.5-6 6 1.5C3 3-3 3-6 1.5Z', PL = 'M-3-2.4l.6 1.6M0-3.4v1.7M3-2.4l-.6 1.6';
  function hg(t) { return p.L('w', H, 2.6, t) + p.K(PL, 1.6, t); }
  return p.L('cu', 'M5 25V35Q24 42 43 35V25Z', 4) + p.K('M5 30Q24 36.5 43 30', 2.2) +
    p.K('M11 32.4v4.4M17.5 34v4.8M24 34.6v5.2M30.5 34v4.8M37 32.4v4.4', 1.6, 0, .6) +
    p.L('cu', e(24, 25, 19, 5.4), 4) + p.F('w', e(24, 25.2, 16, 3.8)) +
    hg([16.5, 23.5, -8]) + hg([31.5, 23.5, 8]) + hg([24, 27, 0]) +
    p.K('M12 16q-1.6-2 0-3.8t0-3.8M36 16q1.6-2 0-3.8t0-3.8', 2.2);
};
D.japanese = function (p) {
  var CS = 'M8 9L36 16M9 5.5L37 12.5';
  return p.L('ca', 'M8 37H13V42H8ZM35 37H40V42H35Z', 2.6) + p.L('ca', 'M3.5 32.5H44.5V37.5H3.5Z', 3.4) +
    p.L('w', 'M6.5 32.5C5.8 27.5 8 25.5 14.5 25.5S23.2 27.5 22.5 32.5Z', 3) +
    p.L('ch', 'M4.6 27.4C6 22.6 10 21 15 21.4S25 23.2 24.8 27.6C21.5 26 18 25.4 14.8 25.4S8 26 4.6 27.4Z', 3) +
    p.C('w', 'M9.4 24l2.4-2M14.4 23.4l2.4-2.2M19.4 23.8l2.2-1.8', 1.8) +
    p.L('w', 'M25.5 32.5C24.8 27.5 27 25.5 33.5 25.5S42.2 27.5 41.5 32.5Z', 3) +
    p.L('cu', 'M24 27.2C24.6 23.4 28 22 33.6 22.2S42.8 23.6 43 27.2C40 26 36.6 25.6 33.5 25.6S27 26 24 27.2Z', 3) +
    p.L('so', 'M31 22.4H36V32.5H31Z', 2) +
    p.S('ca', CS, 4.4) + p.K(CS, 2);
};
D.western = function (p) {
  return p.K('M7.5 7v8c0 2.6 1.3 4 3 4.6V42.5M13.5 7v8c0 2.6-1.3 4-3 4.6M10.5 7v8.6', 2.8) +
    p.L('w', e(24, 28, 11.4), 4) + p.K(e(24, 28, 8.4), 2.2, 0, .45) +
    p.L('ca', 'M17.6 27C17.6 22.6 21.6 21 26 21.8S31.6 26 30.8 30.2S25.4 35.2 21.6 34.2S17.6 31 17.6 27Z', 3.4) +
    p.C('w', 'M20.4 25.6c2-2 5-2.6 7.4-1.6', 2) + p.S('sc', 'M28.4 31.6l2.4 1.4', 3.6) +
    p.L('w', 'M40 6C36.4 10 35.8 17 36.6 23.6H40Z', 3) + p.K('M38.3 24.2V42.5', 4.4);
};
D.coffee = function (p) {
  var CUP = 'M10 22H36V28C36 34.6 30.6 38.6 23 38.6S10 34.6 10 28Z';
  return p.L('w', e(24, 38.5, 19, 5), 4) + p.K(e(24, 38.2, 13, 3), 2.2, 0, .45) +
    p.K('M35.5 24.5C41.5 24 42.5 33 35 32.6', 4) +
    p.L('w', CUP, 4) + p.P('sk', 'M12.4 29.4Q23 32.6 33.6 29.4L33 31.8Q23 35.4 13 31.8Z') + p.K(CUP, 4) +
    p.L('w', e(23, 22, 13, 3.4), 4) + p.F('ca', e(23, 22.2, 11, 2.4)) + p.C('w', 'M19 22.4q4-1.6 8 0', 1.8) +
    p.K('M19 15.5q-1.6-2 0-3.8t0-3.8M27 15.5q-1.6-2 0-3.8t0-3.8', 2.2);
};
D.bar = function (p) {
  return p.K('M32.5 19.5H37C39 19.5 40 20.6 40 23V30.5C40 32.6 39 33.6 37 33.6H31.6', 4) +
    p.L('cu', 'M12.5 15H33.5L31.2 43H14.8Z', 4) + p.C('w', 'M17.8 22V38.5', 2.4) +
    p.F('w', e(23, 31, 1) + e(27, 25.5, .9) + e(25, 37, .8)) +
    p.L('w', 'M11 16C10.5 11.5 14.5 9.5 17.5 11C19 7.5 24.5 7 26.5 10.5C29.5 8.5 34.5 10.5 34 15C34.5 18 31.5 19 29.5 18C27.5 20 23.5 20 22 18C20 20 16 20 15 18C12 19 10.5 17.5 11 16Z', 3.4);
};
D.beijing = function (p) {
  var studs = e(14.5, 25, .9) + e(19.5, 25, .9) + e(28.5, 25, .9) + e(33.5, 25, .9) + e(14.5, 38, .9) + e(19.5, 38, .9) + e(28.5, 38, .9) + e(33.5, 38, .9);
  return p.L('ss', 'M5 13L24 5.5L43 13V16.5H5Z', 3.4) + p.C('w', 'M11 11.4v3M17 9.2v5.2M24 8v6.4M31 9.2v5.2M37 11.4v3', 1.4) +
    p.L('ca', 'M8 16.5H40V20.5H8Z', 3) +
    p.L('ch', 'M10.5 20.5H24V43H10.5Z', 4) + p.L('ch', 'M24 20.5H37.5V43H24Z', 4) +
    p.F('cu', studs) + p.L('cu', e(21.2, 31.5, 1.6), 2.2) + p.L('cu', e(26.8, 31.5, 1.6), 2.2) +
    p.L('w', 'M7 43H41V46H7Z', 3);
};
D.shandong = function (p) {
  return p.L('w', e(24, 31, 21.5, 9.5), 4) + p.K(e(24, 30.6, 16.8, 6.8), 2.2, 0, .45) +
    p.L('cu', 'M8.5 30C12.5 23.5 23 22 33 27L39.5 23L38.6 30.5L41 37.5L33 33.5C24 38.5 12.5 37 8.5 30Z', 4) +
    p.K('M16.5 25.2C15 28 15 31.6 16.5 34.6', 2.6) + p.F('so', e(12.6, 28.8, 1.1)) +
    p.K('M21.5 26.5l2.6 8.4M26.5 26.5l2.4 7.6', 2) +
    p.S('ch', 'M14 31.5q4-2.6 8 0t8 0t5-1', 3.4) +
    p.S('sc', 'M29 40l3.4-.6M34 39.2l3.4-1', 4) + p.K('M29 40l3.4-.6M34 39.2l3.4-1', 1.4);
};
D.generic = function (p) {
  var B = 'M7 27a17 14 0 0 0 34 0Z', CS = 'M5 20.6L43 26.6M5.6 17.4L43.6 23.4';
  return p.L('w', B, 4) + p.P('sk', 'M11.6 33.8Q24 38.2 36.4 33.8L35.2 36.4Q24 40.8 12.8 36.4Z') + p.K(B, 4) +
    p.L('w', 'M18.5 40.6H29.5V43.2H18.5Z', 3) +
    p.L('w', e(24, 27, 17, 4.2), 4) + p.F('se', e(24, 27.3, 14.6, 2.8)) +
    p.S('ca', CS, 4.6) + p.K(CS, 2.2) +
    p.T('M17 13.5q-1.8-2.2 0-4.2t0-4.2M24 12.5q-1.8-2.2 0-4.2t0-4.2M31 13.5q-1.8-2.2 0-4.2t0-4.2', 3);
};
// helpers for the larger panels only
D.mapo = function (p) {
  var B = 'M7 27a17 14 0 0 0 34 0Z';
  return p.L('w', B, 4) + p.P('sk', 'M11.6 33.8Q24 38.2 36.4 33.8L35.2 36.4Q24 40.8 12.8 36.4Z') + p.K(B, 4) +
    p.L('w', 'M18.5 40.6H29.5V43.2H18.5Z', 3) + p.L('ch', e(24, 27, 17, 4.2), 4) +
    p.L('w', 'M13 26.2h3.4v2.6H13Z', 1.8) + p.L('w', 'M20 24.4h3.4V27H20Z', 1.8) + p.L('w', 'M27.6 26.6H31v2.6h-3.4Z', 1.8) + p.L('w', 'M33 24.8h3v2.4h-3Z', 1.8) +
    p.F('so', e(18, 28.6, .8) + e(25.5, 29.2, .8) + e(34, 28.4, .8)) + p.S('sc', 'M22.5 28.4l2.6-.8M30.5 25l2.4-.6', 3) +
    p.K('M19 16q-1.6-2 0-3.8t0-3.8M29 16q-1.6-2 0-3.8t0-3.8', 2.2);
};
D.teacup = function (p) {
  var CUP = 'M9 20H39L36.5 35Q24 42 11.5 35Z';
  return p.L('w', CUP, 4) + p.P('sk', 'M12 26.4Q24 29.6 36 26.4L35.6 28.8Q24 32.6 12.4 28.8Z') + p.K(CUP, 4) +
    p.L('w', e(24, 20, 15, 3.8), 4) + p.F('sc', e(24, 20.3, 12.6, 2.6), .55) +
    p.K('M20 13q-1.6-2 0-3.8t0-3.8M28 13q-1.6-2 0-3.8t0-3.8', 2.2);
};
D.tofu = function (p) {
  function cube(x, y, u) {
    return p.L('w', 'M' + x + ' ' + y + 'v' + n(.9 * u) + 'l' + u + ' ' + u / 2 + 'v' + n(-.9 * u) + 'Z', 3) +
      p.L('se', 'M' + (x + u) + ' ' + (y + u / 2) + 'v' + n(.9 * u) + 'l' + u + ' ' + -u / 2 + 'v' + n(-.9 * u) + 'Z', 3) +
      p.L('w', 'M' + x + ' ' + y + 'l' + u + ' ' + -u / 2 + 'l' + u + ' ' + u / 2 + 'l' + -u + ' ' + u / 2 + 'Z', 3);
  }
  return p.L('w', e(24, 34, 21, 8), 4) + p.K(e(24, 33.6, 16, 5.6), 2.2, 0, .45) +
    cube(15, 22, 7) + cube(7, 27, 7) + cube(23, 27.5, 7) +
    p.S('sc', 'M11 26.4l2.6-1M27 26.6l2.6-1M20 21.6l2.4-1', 3.4) + p.K('M11 26.4l2.6-1M27 26.6l2.6-1M20 21.6l2.4-1', 1.2);
};

// The six drawings of the v1 study, copied verbatim from design/look-test/svg/v1/ (160 box, ink class "i").
var V1 = {
  duck: '<path transform="translate(-3 -2)" fill="#FFFFFF" d="M52 30 a22 9 0 1 0 44 0 a22 9 0 1 0 -44 0 Z"/><path class="i" stroke-width="4" d="M52 30 a22 9 0 1 0 44 0 a22 9 0 1 0 -44 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M56.84 29 a17.16 6.3 0 1 0 34.32 0 a17.16 6.3 0 1 0 -34.32 0 Z"/><path fill="#2B211A" d="M61 29 a13 5 0 1 0 26 0 a13 5 0 1 0 -26 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M98 46 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path class="i" stroke-width="3" d="M98 46 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M98 39 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path class="i" stroke-width="3" d="M98 39 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M98 32 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path class="i" stroke-width="3" d="M98 32 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M12 114 a70 24 0 1 0 140 0 a70 24 0 1 0 -140 0 Z"/><path class="i" stroke-width="4" d="M12 114 a70 24 0 1 0 140 0 a70 24 0 1 0 -140 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M27.4 113 a54.6 16.8 0 1 0 109.2 0 a54.6 16.8 0 1 0 -109.2 0 Z"/><path transform="translate(-3 -2)" fill="#B3361C" d="M24 100 C14 80 10 62 20 48 L32 52 C26 62 28 76 40 88 Z"/><path class="i" stroke-width="4" d="M24 100 C14 80 10 62 20 48 L32 52 C26 62 28 76 40 88 Z"/><path transform="translate(-3 -2)" fill="#B3361C" d="M16 44 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 Z"/><path class="i" stroke-width="4" d="M16 44 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 Z"/><path transform="translate(-3 -2)" fill="#8A5A25" d="M34 40 L50 44 L35 50 Z"/><path class="i" stroke-width="3" d="M34 40 L50 44 L35 50 Z"/><path transform="translate(-3 -2)" fill="#B3361C" d="M20 106 C16 82 44 66 74 68 C102 70 116 82 116 100 C116 112 100 118 70 118 C40 118 22 114 20 106 Z"/><path class="i" stroke-width="4" d="M20 106 C16 82 44 66 74 68 C102 70 116 82 116 100 C116 112 100 118 70 118 C40 118 22 114 20 106 Z"/><path fill="#8A5A25" d="M26 108 C44 115 90 116 112 106 C108 114 94 118 70 118 C42 118 26 114 26 108 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#E9B33F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M40 80 C52 74 64 72 76 72"/><path transform="translate(-3 -2)" fill="none" stroke="#E9B33F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M18 62 C18 56 20 52 22 50"/><path class="i" stroke-width="3" d="M48 94 C64 84 88 86 102 100"/><path class="i" stroke-width="3" d="M90 106 q12 -2 16 8"/><path transform="translate(-3 -2) translate(122 110) rotate(-14)" fill="#FFFFFF" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(122 110) rotate(-14)" class="i" stroke-width="2.6" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(122 110) rotate(-14)" fill="#B3361C" d="M-11 0 Q0 -9 11 0 Q0 -4 -11 0 Z"/><path transform="translate(-3 -2) translate(134 116) rotate(0)" fill="#FFFFFF" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(134 116) rotate(0)" class="i" stroke-width="2.6" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(134 116) rotate(0)" fill="#B3361C" d="M-11 0 Q0 -9 11 0 Q0 -4 -11 0 Z"/><path transform="translate(-3 -2) translate(144 124) rotate(14)" fill="#FFFFFF" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(144 124) rotate(14)" class="i" stroke-width="2.6" d="M-11 0 Q0 -9 11 0 Q0 5 -11 0 Z"/><path transform="translate(144 124) rotate(14)" fill="#B3361C" d="M-11 0 Q0 -9 11 0 Q0 -4 -11 0 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#3F5A2E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M40 126 l14 -2 M58 128 l14 0"/><path class="i" stroke-width="1.4" d="M40 126 l14 -2 M58 128 l14 0"/>',
  hotpot: '<path transform="translate(-3 -2)" fill="#E9B33F" d="M100 40 a26 13 0 1 0 52 0 a26 13 0 1 0 -52 0 Z"/><path class="i" stroke-width="4" d="M100 40 a26 13 0 1 0 52 0 a26 13 0 1 0 -52 0 Z"/><path fill="#8A5A25" fill-opacity="0.35" d="M106 40 a20 8 0 1 0 40 0 a20 8 0 1 0 -40 0 Z"/><path fill="#FFFFFF" d="M112.2 38 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M118.2 34 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M126.2 36 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M134.2 40 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M120.2 44 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M130.2 46 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M138.2 34 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M110.2 44 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path fill="#FFFFFF" d="M126.2 30 a1.8 1.1 0 1 0 3.6 0 a1.8 1.1 0 1 0 -3.6 0 Z"/><path transform="translate(-3 -2)" fill="#8A5A25" d="M30 140 L40 112 H88 L98 140 Z"/><path class="i" stroke-width="4" d="M30 140 L40 112 H88 L98 140 Z"/><path transform="translate(-3 -2)" fill="#2B211A" d="M54 140 V130 Q64 120 74 130 V140 Z"/><path class="i" stroke-width="2.6" d="M54 140 V130 Q64 120 74 130 V140 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M10 90 Q12 120 64 120 Q116 120 118 90 Z"/><path class="i" stroke-width="4" d="M10 90 Q12 120 64 120 Q116 120 118 90 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.6" d="M18 104 Q64 116 110 104"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M4 98 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z"/><path class="i" stroke-width="3" d="M4 98 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M112 98 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z"/><path class="i" stroke-width="3" d="M112 98 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M10 90 a54 12 0 1 0 108 0 a54 12 0 1 0 -108 0 Z"/><path class="i" stroke-width="4" d="M10 90 a54 12 0 1 0 108 0 a54 12 0 1 0 -108 0 Z"/><path fill="#B3361C" d="M24 90 q6 -4 14 -1 q-6 4 -14 1 Z M90 92 q7 -3 14 0 q-7 4 -14 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M52 92 L54 52 H74 L76 92 Z"/><path class="i" stroke-width="4" d="M52 92 L54 52 H74 L76 92 Z"/><path transform="translate(-3 -2)" fill="#8A5A25" d="M46 52 H82 L77 42 H51 Z"/><path class="i" stroke-width="3" d="M46 52 H82 L77 42 H51 Z"/><path fill="#2B211A" d="M52 42 a12 3 0 1 0 24 0 a12 3 0 1 0 -24 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.6" d="M53 68 H75 M53 80 H75"/><path class="i" stroke-width="4" d="M10 90 a54 12 0 1 0 108 0 a54 12 0 1 0 -108 0 Z"/><path class="i" stroke-width="2.2" d="M34 80 q-4 -6 0 -11 q4 -5 0 -10 M96 80 q4 -6 0 -11 q-4 -5 0 -10"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M100 132 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 Z"/><path class="i" stroke-width="4" d="M100 132 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M106.16 131 a21.84 7 0 1 0 43.68 0 a21.84 7 0 1 0 -43.68 0 Z"/><path transform="translate(-3 -2) translate(116 130) rotate(-8)" fill="#B3361C" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(116 130) rotate(-8)" class="i" stroke-width="2" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(116 130) rotate(-8)" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" d="M-6 -1 q4 2 9 0"/><path transform="translate(-3 -2) translate(128 127) rotate(4)" fill="#B3361C" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(128 127) rotate(4)" class="i" stroke-width="2" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(128 127) rotate(4)" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" d="M-6 -1 q4 2 9 0"/><path transform="translate(-3 -2) translate(140 131) rotate(12)" fill="#B3361C" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(140 131) rotate(12)" class="i" stroke-width="2" d="M-10 -3 Q0 -6 10 -3 L9 3 Q0 5 -9 3 Z"/><path transform="translate(140 131) rotate(12)" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" d="M-6 -1 q4 2 9 0"/><path transform="translate(-3 -2)" fill="none" stroke="#8A5A25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M154 58 L108 84 M160 60.4 L111.6 85.5"/><path class="i" stroke-width="2.4" d="M154 58 L108 84 M160 60.4 L111.6 85.5"/><path transform="translate(-3 -2)" fill="#B3361C" d="M100 84 q6 -4 12 -1 l-2 6 q-6 2 -11 0 Z"/><path class="i" stroke-width="2" d="M100 84 q6 -4 12 -1 l-2 6 q-6 2 -11 0 Z"/>',
  zhajiang: '<path transform="translate(-3 -2)" fill="#FFFFFF" d="M6 42 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="4" d="M6 42 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M10.84 41 a17.16 5.6 0 1 0 34.32 0 a17.16 5.6 0 1 0 -34.32 0 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#3F5A2E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M16 40 l9 -3 M22 44 l10 -2 M28 38 l9 -1 M18 46 l8 0 M32 44 l7 -3"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M58 30 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="4" d="M58 30 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M62.84 29 a17.16 5.6 0 1 0 34.32 0 a17.16 5.6 0 1 0 -34.32 0 Z"/><path class="i" stroke-width="2" d="M68 29 l10 -2 M74 33 l10 0 M80 27 l10 1 M70 34 l7 -1 M86 32 l6 -2"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M110 42 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="4" d="M110 42 a22 8 0 1 0 44 0 a22 8 0 1 0 -44 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M114.84 41 a17.16 5.6 0 1 0 34.32 0 a17.16 5.6 0 1 0 -34.32 0 Z"/><path class="i" stroke-width="2" d="M120 40 q5 -4 10 -1 M128 44 q5 -4 10 -1 M134 38 q4 -3 8 0"/><path fill="#E9B33F" d="M117.6 40 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 ZM125.6 44 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 ZM131.6 38 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 ZM137.8 44 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M26 92 a54 46 0 0 0 108 0 Z"/><path class="i" stroke-width="4" d="M26 92 a54 46 0 0 0 108 0 Z"/><path transform="translate(-3 -2)" fill="#9CCBE6" d="M32 112 Q80 128 128 112 L124 121 Q80 136 36 121 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M62 136 H98 V144 H62 Z"/><path class="i" stroke-width="3" d="M62 136 H98 V144 H62 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M26 92 a54 12 0 1 0 108 0 a54 12 0 1 0 -108 0 Z"/><path class="i" stroke-width="4" d="M26 92 a54 12 0 1 0 108 0 a54 12 0 1 0 -108 0 Z"/><path class="i" stroke-width="2.6" stroke-opacity="0.75" d="M36 92 q8 -5 16 0 q8 5 16 0 M92 94 q8 -5 16 0 q8 5 15 0 M44 99 q7 4 14 0 M100 99 q7 4 14 0"/><path transform="translate(-3 -2)" fill="#2B211A" d="M60 96 Q60 80 80 80 Q100 80 100 96 Q80 100 60 96 Z"/><path class="i" stroke-width="3" d="M60 96 Q60 80 80 80 Q100 80 100 96 Q80 100 60 96 Z"/><path fill="#8A5A25" d="M70 86 H75 V90 H70 ZM82 84 H87 V88 H82 ZM88 90 H93 V94 H88 ZM76 91 H80 V95 H76 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#3F5A2E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M100 90 l12 -4 M104 96 l12 -2"/><path transform="translate(-3 -2)" fill="none" stroke="#8A5A25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M112 56 L146 98 M119 58.8 L150.2 99.75"/><path class="i" stroke-width="2.4" d="M112 56 L146 98 M119 58.8 L150.2 99.75"/>',
  wanza: '<path transform="translate(-3 -2)" fill="none" stroke="#8A5A25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M118 14 L84 70 M126 17.2 L88.8 72"/><path class="i" stroke-width="2.4" d="M118 14 L84 70 M126 17.2 L88.8 72"/><path class="i" stroke-width="7.5" d="M84 70 C80 80 71 84 69 95 M88 71 C86 81 78 87 77 96 M92 72 C95 81 89 88 88 96"/><g fill="none" stroke="#E9B33F" stroke-width="4" stroke-linecap="round"><path d="M84 70 C80 80 71 84 69 95"/><path d="M88 71 C86 81 78 87 77 96"/><path d="M92 72 C95 81 89 88 88 96"/></g><path transform="translate(-3 -2)" fill="#FFFFFF" d="M20 98 a60 40 0 0 0 120 0 Z"/><path class="i" stroke-width="4" d="M20 98 a60 40 0 0 0 120 0 Z"/><path transform="translate(-3 -2)" fill="#3F5A2E" d="M26 114 Q80 130 134 114 L130 120 Q80 136 30 120 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M60 134 H100 V142 H60 Z"/><path class="i" stroke-width="3" d="M60 134 H100 V142 H60 Z"/><path transform="translate(-3 -2)" fill="#B3361C" d="M20 98 a60 13 0 1 0 120 0 a60 13 0 1 0 -120 0 Z"/><path class="i" stroke-width="4" d="M20 98 a60 13 0 1 0 120 0 a60 13 0 1 0 -120 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.5" d="M30 98 q10 -4 20 0 M110 100 q10 -4 18 0"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M40.4 96 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M40.4 96 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M48.4 101 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M48.4 101 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M54.4 94 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M54.4 94 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M100.4 96 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M100.4 96 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M108.4 102 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M108.4 102 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M114.4 95 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M114.4 95 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M92.4 103 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M92.4 103 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path transform="translate(-3 -2)" fill="#E9B33F" d="M60.4 103 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path class="i" stroke-width="1.8" d="M60.4 103 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 Z"/><path fill="#8A5A25" d="M70 92 l6 -2 l3 4 l-6 2 Z M98 92 l5 -3 l4 3 l-5 3 Z M76 100 l5 -1 l2 4 l-6 1 Z M84 93 l4 -1 l2 3 l-4 2 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M48 106 l6 -1 M90 108 l6 1 M120 104 l5 -2 M36 102 l5 1"/><path class="i" stroke-width="1.4" d="M48 106 l6 -1 M90 108 l6 1 M120 104 l5 -2 M36 102 l5 1"/><path transform="translate(-3 -2) translate(18 40) rotate(-24)" fill="#B3361C" d="M0 2 C2 -6 16 -9 38 -4 C26 2 12 8 4 10 Q-1 8 0 2 Z"/><path transform="translate(18 40) rotate(-24)" class="i" stroke-width="3" d="M0 2 C2 -6 16 -9 38 -4 C26 2 12 8 4 10 Q-1 8 0 2 Z"/><path transform="translate(-3 -2) translate(18 40) rotate(-24)" fill="#3F5A2E" d="M1 -2 L-6 -4 L-5 6 L2 7 Z"/><path transform="translate(18 40) rotate(-24)" class="i" stroke-width="2.4" d="M1 -2 L-6 -4 L-5 6 L2 7 Z"/><path transform="translate(-3 -2) translate(22 62) rotate(-8)" fill="#B3361C" d="M0 2 C2 -6 16 -9 38 -4 C26 2 12 8 4 10 Q-1 8 0 2 Z"/><path transform="translate(22 62) rotate(-8)" class="i" stroke-width="3" d="M0 2 C2 -6 16 -9 38 -4 C26 2 12 8 4 10 Q-1 8 0 2 Z"/><path transform="translate(-3 -2) translate(22 62) rotate(-8)" fill="#3F5A2E" d="M1 -2 L-6 -4 L-5 6 L2 7 Z"/><path transform="translate(22 62) rotate(-8)" class="i" stroke-width="2.4" d="M1 -2 L-6 -4 L-5 6 L2 7 Z"/>',
  jiaozi: '<path transform="translate(-3 -2)" fill="#FFFFFF" d="M10 104 a70 30 0 1 0 140 0 a70 30 0 1 0 -140 0 Z"/><path class="i" stroke-width="4" d="M10 104 a70 30 0 1 0 140 0 a70 30 0 1 0 -140 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M25.4 103 a54.6 21 0 1 0 109.2 0 a54.6 21 0 1 0 -109.2 0 Z"/><path transform="translate(-3 -2) translate(46 96) rotate(-12)" fill="#FFFFFF" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(46 96) rotate(-12)" class="i" stroke-width="3.2" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(46 96) rotate(-12)" class="i" stroke-width="2" d="M-12 -6 l2 4 M-5 -9 l1 4 M2 -9 l0 4 M9 -7 l-1 4"/><path transform="translate(-3 -2) translate(80 88) rotate(4)" fill="#E9B33F" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(80 88) rotate(4)" class="i" stroke-width="3.2" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(80 88) rotate(4)" class="i" stroke-width="2" d="M-12 -6 l2 4 M-5 -9 l1 4 M2 -9 l0 4 M9 -7 l-1 4"/><path transform="translate(-3 -2) translate(114 96) rotate(14)" fill="#3F5A2E" fill-opacity="0.6" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(114 96) rotate(14)" class="i" stroke-width="3.2" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(114 96) rotate(14)" class="i" stroke-width="2" d="M-12 -6 l2 4 M-5 -9 l1 4 M2 -9 l0 4 M9 -7 l-1 4"/><path transform="translate(-3 -2) translate(58 118) rotate(-4)" fill="#B3361C" fill-opacity="0.55" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(58 118) rotate(-4)" class="i" stroke-width="3.2" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(58 118) rotate(-4)" class="i" stroke-width="2" d="M-12 -6 l2 4 M-5 -9 l1 4 M2 -9 l0 4 M9 -7 l-1 4"/><path transform="translate(-3 -2) translate(100 120) rotate(8)" fill="#FFFFFF" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(100 120) rotate(8)" class="i" stroke-width="3.2" d="M-20 4 C-18 -16 18 -16 20 4 C10 9 -10 9 -20 4 Z"/><path transform="translate(100 120) rotate(8)" class="i" stroke-width="2" d="M-12 -6 l2 4 M-5 -9 l1 4 M2 -9 l0 4 M9 -7 l-1 4"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M16 42 a24 10 0 1 0 48 0 a24 10 0 1 0 -48 0 Z"/><path class="i" stroke-width="4" d="M16 42 a24 10 0 1 0 48 0 a24 10 0 1 0 -48 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M21.28 41 a18.72 7 0 1 0 37.44 0 a18.72 7 0 1 0 -37.44 0 Z"/><path fill="#2B211A" d="M25 41 a15 6 0 1 0 30 0 a15 6 0 1 0 -30 0 Z"/><path fill="#B3361C" d="M32 39 a4 1.6 0 1 0 8 0 a4 1.6 0 1 0 -8 0 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#8A5A25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M100 28 L146 52 M107 30.8 L150.2 53.75"/><path class="i" stroke-width="2.4" d="M100 28 L146 52 M107 30.8 L150.2 53.75"/>',
  douzhi: '<path transform="translate(-3 -2)" fill="#FFFFFF" d="M10 46 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 Z"/><path class="i" stroke-width="4" d="M10 46 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M16.16 45 a21.84 7 0 1 0 43.68 0 a21.84 7 0 1 0 -43.68 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M18 46 Q18 28 30 28 Q42 28 42 46 Z"/><path class="i" stroke-width="3" d="M18 46 Q18 28 30 28 Q42 28 42 46 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M36 46 Q36 30 48 30 Q60 30 60 46 Z"/><path class="i" stroke-width="3" d="M36 46 Q36 30 48 30 Q60 30 60 46 Z"/><path fill="#5C5955" d="M24.7 36 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 ZM32.7 40 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 ZM44.7 36 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 ZM50.7 40 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M92 64 a30 11 0 1 0 60 0 a30 11 0 1 0 -60 0 Z"/><path class="i" stroke-width="4" d="M92 64 a30 11 0 1 0 60 0 a30 11 0 1 0 -60 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M98.6 63 a23.4 7.7 0 1 0 46.8 0 a23.4 7.7 0 1 0 -46.8 0 Z"/><path transform="translate(-3 -2) translate(112 58) rotate(-10)" fill="#8A5A25" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(112 58) rotate(-10)" class="i" stroke-width="2.6" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(-3 -2) translate(130 54) rotate(8)" fill="#8A5A25" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(130 54) rotate(8)" class="i" stroke-width="2.6" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(-3 -2) translate(122 66) rotate(2)" fill="#8A5A25" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(122 66) rotate(2)" class="i" stroke-width="2.6" d="M-14 0 a14 8 0 1 0 28 0 a14 8 0 1 0 -28 0 Z M-7 0 a7 3.6 0 1 1 14 0 a7 3.6 0 1 1 -14 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M22 100 a50 40 0 0 0 100 0 Z"/><path class="i" stroke-width="4" d="M22 100 a50 40 0 0 0 100 0 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M56 136 H88 V144 H56 Z"/><path class="i" stroke-width="3" d="M56 136 H88 V144 H56 Z"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M22 100 a50 11 0 1 0 100 0 a50 11 0 1 0 -100 0 Z"/><path class="i" stroke-width="4" d="M22 100 a50 11 0 1 0 100 0 a50 11 0 1 0 -100 0 Z"/><path fill="#3F5A2E" fill-opacity="0.42" d="M26 100 a46 9 0 1 0 92 0 a46 9 0 1 0 -92 0 Z"/><path class="i" stroke-width="4" d="M22 100 a50 11 0 1 0 100 0 a50 11 0 1 0 -100 0 Z"/><path class="i" stroke-width="2.2" d="M52 88 q-4 -6 0 -11 q4 -5 0 -10 M66 86 q-4 -6 0 -11 q4 -5 0 -10"/><path transform="translate(-3 -2)" fill="#FFFFFF" d="M108 122 a22 9 0 1 0 44 0 a22 9 0 1 0 -44 0 Z"/><path class="i" stroke-width="4" d="M108 122 a22 9 0 1 0 44 0 a22 9 0 1 0 -44 0 Z"/><path class="i" stroke-width="2.2" stroke-opacity="0.45" d="M112.84 121 a17.16 6.3 0 1 0 34.32 0 a17.16 6.3 0 1 0 -34.32 0 Z"/><path transform="translate(-3 -2)" fill="none" stroke="#B3361C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M120 120 l10 -3 M124 124 l10 -1 M132 119 l8 1 M128 126 l9 -2"/>'
};

// ---------- what each kind gets ----------
var SMALL = { duck: 'cu', hotpot: 'sk', noodles: 'sk', dumplings: 'cu', bbq: 'cu', snacks: 'cu', halal: 'sk', veg: 'cu', sichuan: 'cu', cantonese: 'sk', japanese: 'sk', western: 'cu', coffee: 'sk', bar: 'sk', beijing: 'cu', shandong: 'sk' };
var LARGE = { snacks: 'ca' }; // the larger panels may take the darker blocks, as in v1
var OWN = { duck: 'duck', hotpot: 'hotpot', noodles: 'zhajiang', dumplings: 'jiaozi', snacks: 'douzhi' };
// the six places the v1 study drew, with its block colours
var PLACE = { 'siji-minfu-gugong': ['duck', 'cu'], 'no69-fangzhuanchang': ['zhajiang', 'sk'], 'pang-mei-noodles': ['wanza', 'sc'], 'man-heng-ji': ['hotpot', 'ch'], 'bao-yuan': ['jiaozi', 'cu'], 'huguosi-snacks': ['douzhi', 'ca'] };
var P1 = pen(1);
function at(x, y, k, fn) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + fn(pen(k)) + '</g>'; }
function chop(d) { return P1.S('ca', d, 5) + P1.K(d, 2.4); }
var PANEL = {
  bbq: function () { return at(8, 10, 2.9, D.bbq) + P1.L('w', e(124, 132, 27, 9), 4) + P1.K(e(124, 131.6, 21, 6.3), 2.2, 0, .45) + P1.F('ch', e(124, 131, 15, 4.2), .85) + P1.F('cu', e(117, 130, 1.6, 1) + e(127, 132, 1.6, 1) + e(132, 129.6, 1.4, 1)); },
  veg: function () { return at(-6, 10, 2.5, D.veg) + chop('M104 20L150 60M110 14L154 54') + at(78, 76, 1.75, D.tofu); },
  sichuan: function () { return at(0, 2, 1.9, D.sichuan) + at(58, 46, 2.05, D.mapo); },
  cantonese: function () { return at(-2, 22, 2.4, D.cantonese) + chop('M104 22L152 44M106 15L154 37') + at(94, 66, 1.45, D.teacup); },
  shandong: function () { return at(5, -8, 3.1, D.shandong) + P1.L('w', e(124, 30, 22, 8), 4) + P1.F('ch', e(124, 29.6, 15, 4.6)) + P1.C('w', 'M116 28.4q5-2 10 0', 1.8) + chop('M16 138L98 152M18 131L100 145'); },
  generic: function () { return at(0, 18, 2.45, D.generic) + at(100, 28, 1.2, D.teacup) + P1.L('w', e(126, 126, 24, 8), 4) + P1.S('sc', 'M114 124l8-3M124 127l9-2M118 128l6 1', 4.4) + P1.K('M114 124l8-3M124 127l9-2M118 128l6 1', 1.4); }
};
var cache = {};
function spot(kind) {
  var k = D[kind] && kind !== 'mapo' && kind !== 'teacup' && kind !== 'tofu' ? kind : 'generic';
  return cache[k] || (cache[k] = '<svg class="gz-i" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + D[k](pen(1 / .6)) + '</svg>');
}
function panel(p) {
  var own = PLACE[p.id], k = D[p.kind] ? p.kind : 'generic';
  var c = own ? own[1] : LARGE[k] || SMALL[k] || 'se';
  var inner = own ? V1[own[0]] : OWN[k] ? V1[OWN[k]] : PANEL[k] ? PANEL[k]() : at(22.4, 22.4, 2.4, D[k]);
  return '<span class="gz-b" data-c="' + c + '"><svg class="gz-a" viewBox="0 0 160 160" aria-hidden="true" focusable="false">' + inner + '</svg></span>';
}
function fmt(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

var lastNear = 0;
window.SKINS.gazette = {
  label: 'Gazette',
  // the signature: three wisps of steam, chili (DESIGN.md)
  mark: '<svg viewBox="0 0 44 34" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M8 32C13 26 3 20 8 13C11 8 10 5 8 3"/><path d="M22 34C28 27 16 20 22 12C26 6 24 3 22 1"/><path d="M36 32C41 26 31 20 36 13C39 8 38 5 36 3"/></g></svg>',
  icon: function (kind) { return '<span class="gz-s" data-c="' + (SMALL[kind] || 'se') + '">' + spot(kind) + '</span>'; },
  art: panel,
  pin: function (p) { return '<span class="gz-pin" data-c="' + (SMALL[p.kind] || 'se') + '">' + spot(p.kind) + '</span><span class="gz-pn">' + esc(p.name) + '</span>'; },
  // a dateline tag on the picture: the district
  code: function (p) { return p.dist ? '<span class="gz-tag">' + esc(p.dist.en) + ' <span lang="zh-Hans">' + esc(p.dist.zh) + '</span></span>' : ''; },
  map: { bg: '#F2F1EE', park: '#DCE4D3', water: '#C6DDEB', building: '#E6E4E0', roadMinor: '#FFFFFF', roadMajor: '#FFFFFF', roadMotor: '#F1DDA4', casing: '#D2D0CD', rail: '#ADABA7', roadLabel: '#5C5955', label: '#2B211A', landmark: '#3F5A2E', waterLabel: '#3B6784', station: '#2B211A', halo: '#FFFFFF', dot: '#2B211A', dotStroke: '#FFFFFF', dotSel: '#B3361C', dotSelStroke: '#FFFFFF', areaCase: 'uppercase' },
  copy: {
    // section heads read like the v1 study ("02 Where to eat"); the count moves into the italic dek under it
    allHd: function (k) { lastNear = k; return 'Where to eat'; },
    allSub: function (label, picks, rest) {
      if (!picks && !rest) return 'No place across Beijing matches this.';
      return (lastNear ? lastNear + (lastNear === 1 ? ' place' : ' places') + ' within a 15 minute walk of ' + label + ', nearest first.' : 'Nothing within a 15 minute walk of ' + label + ', so the nearest come first.') +
        ' Across Beijing: ' + fmt(picks) + ' researched, ' + fmt(rest) + ' from open map data.';
    }
  }
};
})();
