// Look 08 Soft: friendly and rounded, sticker illustration (same hand as design/look-test/v8-soft.html).
// Each sticker is drawn twice on a 120 x 100 box: a white die-cut edge, then flat fills with a thick ink outline.
// One drawing per kind, with a generic bowl as the fallback. Researched places show it coloured in;
// open-data places show the same drawing uncoloured (soft.css, "outline mode"), so the difference reads at a glance.
// Stroke classes: t thin, w wide, k extra thick ink, c coloured line (colour inline), n no outline.
(function () {
var CHOP = 'style="stroke:#E3B072"', GREEN = 'style="stroke:#4F9A4A"', CREAM = 'style="stroke:#FFE6CC"';
var ART = {
  bowl: '<path d="M10 44h100c0 26-22 44-50 44S10 70 10 44z" fill="#FF9E7A"/>' +
    '<path d="M24 44c4-8 8-8 12 0s8 8 12 0 8-8 12 0 8 8 12 0 8-8 12 0" fill="none"/>' +
    '<path class="w" d="M70 6L52 40M86 10L62 42" fill="none"/>',
  duck: '<ellipse cx="60" cy="84" rx="50" ry="10" fill="#FFFFFF"/>' +
    '<path d="M18 66c-2-16 14-28 36-28 20 0 34 8 40 20 4 10-2 20-18 22-20 3-46 2-54-4-3-3-4-6-4-10z" fill="#C0532A"/>' +
    '<path d="M80 54c2-12 0-22 4-30 4-8 14-9 18-2 3 5 1 11-4 12-4 1-6 4-6 10 0 6-1 12-4 16z" fill="#C0532A"/>' +
    '<path d="M101 23l13 4-13 5z" fill="#F2A33A"/>' +
    '<circle class="n" cx="95" cy="24.5" r="2.6" fill="#2B1A12"/>' +
    '<path class="c" ' + CREAM + ' d="M34 52c10-6 26-7 38-2" fill="none"/>',
  noodles: '<path class="w" d="M78 8L58 50M92 12L66 52" fill="none"/><path class="c" ' + CHOP + ' d="M78 8L58 50M92 12L66 52" fill="none"/>' +
    '<path d="M16 52h88c0 22-18 38-44 38S16 74 16 52z" fill="#7CC7A8"/>' +
    '<path d="M22 52c2-12 18-18 38-18s36 6 38 18z" fill="#F6D27A"/>' +
    '<path d="M30 48c4-6 8-6 12 0s8 6 12 0 8-6 12 0 8 6 12 0" fill="none"/>' +
    '<path d="M46 40c1-8 24-9 27-1 2 6-6 8-14 8s-14-2-13-7z" fill="#6A3B22"/>' +
    '<path class="c" ' + GREEN + ' d="M28 40l8 3M82 38l9-2M88 46l8 1" fill="none"/>' +
    '<path class="t" d="M28 66c18 6 46 6 64 0" fill="none"/>',
  sichuan: '<path d="M16 54h88c0 22-18 36-44 36S16 76 16 54z" fill="#FF9E7A"/>' +
    '<ellipse cx="60" cy="54" rx="44" ry="9" fill="#E2483A"/>' +
    '<path class="c" style="stroke:#F6D27A" d="M30 52c4-6 8-6 12 0s8 6 12 0 8-6 12 0" fill="none"/>' +
    '<path d="M64 16c14-6 32 0 40 14 3 6 3 12 0 16-6-10-18-18-32-20-8-1-12-6-8-10z" fill="#E2483A"/>' +
    '<path class="c" ' + GREEN + ' d="M65 17c-4-5-4-10-1-14" fill="none"/>' +
    '<path class="t" d="M36 40c-4-5 4-8 0-14M48 38c-4-5 4-8 0-14" fill="none"/>',
  hotpot: '<ellipse cx="60" cy="88" rx="44" ry="7" fill="#FFFFFF"/>' +
    '<path class="t" d="M36 30c-3-4 3-6 0-10M84 30c-3-4 3-6 0-10" fill="none"/>' +
    '<path d="M50 10h20l3 34H47z" fill="#D98545"/>' +
    '<path d="M14 46h92c-2 20-20 34-46 34S16 66 14 46z" fill="#D98545"/>' +
    '<rect x="10" y="40" width="100" height="10" rx="5" fill="#E9A15E"/>' +
    '<path d="M40 80l-4 8h48l-4-8z" fill="#B5652E"/>' +
    '<path d="M20 40c4-6 10-6 14 0M86 40c4-6 10-6 14 0" fill="#F6B9B0"/>',
  dumplings: '<ellipse cx="60" cy="86" rx="52" ry="9" fill="#FFFFFF"/>' +
    '<g transform="translate(34 56) rotate(-14)"><path d="M-28 12C-28-6-14-18 0-18S28-6 28 12C18 18-18 18-28 12Z" fill="#F7A9B8"/><path class="t" d="M-12-12l2 6M0-17v8M12-12l-2 6" fill="none"/></g>' +
    '<g transform="translate(86 56) rotate(14)"><path d="M-28 12C-28-6-14-18 0-18S28-6 28 12C18 18-18 18-28 12Z" fill="#A8D98A"/><path class="t" d="M-12-12l2 6M0-17v8M12-12l-2 6" fill="none"/></g>' +
    '<g transform="translate(60 72)"><path d="M-30 10C-30-8-15-20 0-20S30-8 30 10C20 16-20 16-30 10Z" fill="#B79BE6"/><path class="t" d="M-13-14l2 6M0-19v8M13-14l-2 6" fill="none"/></g>',
  snacks: '<ellipse cx="60" cy="88" rx="50" ry="7" fill="#FFFFFF"/>' +
    '<path class="t" d="M32 36c-4-5 4-8 0-14M46 34c-4-5 4-8 0-14M60 36c-4-5 4-8 0-14" fill="none"/>' +
    '<path d="M10 48h70c0 20-14 34-35 34S10 68 10 48z" fill="#FFFFFF"/>' +
    '<ellipse cx="45" cy="48" rx="35" ry="7" fill="#B5C29A"/>' +
    '<circle class="k" cx="94" cy="66" r="15" fill="none"/><circle class="c" style="stroke:#E3A64A;stroke-width:7px" cx="94" cy="66" r="15" fill="none"/>',
  bbq: '<path class="w" d="M14 88L90 12M44 96L112 28" fill="none"/><path class="c" ' + CHOP + ' d="M14 88L90 12M44 96L112 28" fill="none"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(34 68) rotate(45)" fill="#B5562C"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(52 50) rotate(45)" fill="#FFE3C9"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(70 32) rotate(45)" fill="#B5562C"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(64 76) rotate(45)" fill="#B5562C"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(82 58) rotate(45)" fill="#B5562C"/>' +
    '<rect x="-10" y="-10" width="20" height="20" rx="5" transform="translate(100 40) rotate(45)" fill="#FFE3C9"/>' +
    '<circle class="n" cx="31" cy="66" r="2.2" fill="#E2483A"/><circle class="n" cx="38" cy="70" r="1.8" fill="#FFD233"/>' +
    '<circle class="n" cx="68" cy="29" r="2.2" fill="#E2483A"/><circle class="n" cx="73" cy="35" r="1.8" fill="#FFD233"/>' +
    '<circle class="n" cx="61" cy="75" r="2.2" fill="#E2483A"/><circle class="n" cx="85" cy="56" r="2.2" fill="#E2483A"/><circle class="n" cx="79" cy="61" r="1.8" fill="#FFD233"/>',
  halal: '<path d="M90 8A24 24 0 1 0 108 44A22 22 0 0 1 90 8z" fill="#F6C445"/>' +
    '<path class="t" d="M26 42c-4-5 4-8 0-14M40 40c-4-5 4-8 0-14" fill="none"/>' +
    '<path d="M8 54h84c0 20-18 34-42 34S8 74 8 54z" fill="#FF9E7A"/>' +
    '<ellipse cx="50" cy="54" rx="42" ry="8" fill="#F6D27A"/>' +
    '<path d="M20 55c3-6 13-7 17-2-4 4-13 5-17 2z" fill="#9A4A26"/>' +
    '<path d="M54 53c3-6 13-6 17-1-4 4-13 4-17 1z" fill="#9A4A26"/>' +
    '<circle class="n" cx="45" cy="55" r="2.5" fill="#4F9A4A"/><circle class="n" cx="78" cy="56" r="2.5" fill="#4F9A4A"/><circle class="n" cx="40" cy="58" r="2" fill="#E2483A"/>',
  veg: '<path d="M58 50C40 50 26 38 28 18c20 0 32 12 30 32z" fill="#6DBE8C"/>' +
    '<path d="M62 50c0-22 16-38 42-36 0 24-16 38-42 36z" fill="#A8E3B4"/>' +
    '<path class="t" d="M33 23l23 25M98 19L66 47" fill="none"/>' +
    '<path d="M14 54h92c0 22-20 36-46 36S14 76 14 54z" fill="#FFBE9C"/>' +
    '<path d="M18 54c2-8 10-10 16-6 4-8 14-8 18-2 6-6 14-6 18 0 6-6 14-6 18 2 6-4 12-2 14 6z" fill="#A8D98A"/>' +
    '<path class="t" d="M34 72c14 5 38 5 52 0" fill="none"/>',
  cantonese: '<path d="M22 50c0-14 8-22 18-22s18 8 18 22z" fill="#FBE3DA"/>' +
    '<path d="M62 50c0-14 8-22 18-22s18 8 18 22z" fill="#FBE3DA"/>' +
    '<path d="M38 50c0-17 10-26 22-26s22 9 22 26z" fill="#FFF7EE"/>' +
    '<circle class="n" cx="60" cy="41" r="5" fill="#F7A9B8"/>' +
    '<path class="t" d="M54 30l2 5M60 27v7M66 30l-2 5M28 34l2 4M92 34l-2 4" fill="none"/>' +
    '<path d="M14 56h92v20c0 7-5 12-12 12H26c-7 0-12-5-12-12z" fill="#E3B072"/>' +
    '<rect x="8" y="46" width="104" height="11" rx="5.5" fill="#EFC489"/>' +
    '<path class="t" d="M14 70h92M34 61v5M54 61v5M74 61v5M94 61v5M44 75v9M64 75v9M84 75v9M24 75v7" fill="none"/>',
  japanese: '<rect x="8" y="72" width="104" height="13" rx="6.5" fill="#E3B072"/>' +
    '<rect x="14" y="52" width="44" height="22" rx="11" fill="#FFFFFF"/>' +
    '<path d="M10 54c0-10 10-16 26-16s26 6 26 14c0 5-6 6-26 6S10 59 10 54z" fill="#FF8E5E"/>' +
    '<path class="c" ' + CREAM + ' d="M24 42l-4 12M36 40l-4 15M48 42l-4 13" fill="none"/>' +
    '<rect x="62" y="52" width="44" height="22" rx="11" fill="#FFFFFF"/>' +
    '<path d="M58 52c0-8 8-12 26-12s26 4 26 12c0 6-8 6-26 6s-26 0-26-6z" fill="#FFD970"/>' +
    '<rect x="78" y="36" width="12" height="38" rx="2" fill="#2F3A2C"/>',
  western: '<path d="M20 72h80c0 9-6 16-15 16H35c-9 0-15-7-15-16z" fill="#E9A15E"/>' +
    '<rect x="14" y="58" width="92" height="16" rx="8" fill="#7A3E22"/>' +
    '<path d="M16 58h88l-10 11-9-6-11 9-11-8-11 8-11-8-11 8-9-6z" fill="#FFD233"/>' +
    '<path d="M12 56c4-6 10-6 14 0s10 6 14 0 10-6 14 0 10 6 14 0 10-6 14 0 10 6 14 0 10-6 14 0v5H12z" fill="#8FD07A"/>' +
    '<path d="M16 52c0-22 20-38 44-38s44 16 44 38z" fill="#F2B26A"/>' +
    '<ellipse class="n" cx="44" cy="30" rx="3.4" ry="2" fill="#FFF4E0" transform="rotate(-20 44 30)"/><ellipse class="n" cx="62" cy="24" rx="3.4" ry="2" fill="#FFF4E0"/>' +
    '<ellipse class="n" cx="78" cy="32" rx="3.4" ry="2" fill="#FFF4E0" transform="rotate(20 78 32)"/><ellipse class="n" cx="56" cy="38" rx="3.4" ry="2" fill="#FFF4E0"/>',
  coffee: '<ellipse cx="56" cy="84" rx="48" ry="9" fill="#FFFFFF"/>' +
    '<path class="k" d="M88 48c14-4 20 6 16 14-3 7-10 9-18 8" fill="none"/><path class="c" style="stroke:#9FE0BF;stroke-width:5px" d="M88 48c14-4 20 6 16 14-3 7-10 9-18 8" fill="none"/>' +
    '<path d="M18 40h74v14c0 18-15 30-37 30S18 72 18 54z" fill="#9FE0BF"/>' +
    '<ellipse cx="55" cy="40" rx="37" ry="8" fill="#B5652E"/>' +
    '<path class="n" d="M55 46c-7-4-11-7-9-10 2-2 6-1 9 2 3-3 7-4 9-2 2 3-2 6-9 10z" fill="#FFE9D2"/>' +
    '<path class="t" d="M42 26c-4-5 4-8 0-14M56 24c-4-5 4-8 0-14M70 26c-4-5 4-8 0-14" fill="none"/>',
  bar: '<path class="k" d="M80 48h7c10 0 14 6 14 13s-4 13-14 13h-7" fill="none"/><path class="c" style="stroke:#F6C445;stroke-width:5px" d="M80 48h7c10 0 14 6 14 13s-4 13-14 13h-7" fill="none"/>' +
    '<path d="M22 34h60v48c0 6-4 10-10 10H32c-6 0-10-4-10-10z" fill="#F6C445"/>' +
    '<path class="c" style="stroke:#FFE9A8" d="M36 50v30M52 50v30M68 50v30" fill="none"/>' +
    '<path d="M20 44c-5-2-6-10 0-13 0-8 10-12 16-7 4-8 16-9 22-2 6-6 18-4 20 4 7 0 10 8 6 13z" fill="#FFFFFF"/>',
  beijing: '<ellipse cx="60" cy="70" rx="54" ry="20" fill="#D3C2F5"/>' +
    '<ellipse cx="60" cy="68" rx="40" ry="13" fill="#FFFFFF"/>' +
    '<ellipse cx="60" cy="67" rx="32" ry="9" fill="#C0532A"/>' +
    '<circle cx="60" cy="44" r="15" fill="#8E4424"/>' +
    '<circle cx="43" cy="57" r="15" fill="#9A4A26"/>' +
    '<circle cx="77" cy="57" r="15" fill="#9A4A26"/>' +
    '<path class="c" style="stroke:#E58A5C" d="M35 51c2-3 5-5 9-5M69 51c2-3 5-5 9-5M52 38c2-3 5-5 9-5" fill="none"/>' +
    '<path class="c" ' + GREEN + ' d="M60 28c1-6 5-10 11-12M58 29c-3-5-8-7-14-6" fill="none"/>',
  shandong: '<ellipse cx="60" cy="70" rx="55" ry="20" fill="#FFFFFF"/>' +
    '<path d="M12 60c8-14 26-22 46-22 16 0 28 6 36 14l12-10c3 9 2 20-1 26l-11-7c-8 7-20 12-36 12-22 0-38-5-46-13z" fill="#E86A3A"/>' +
    '<path class="c" style="stroke:#FFB38A" d="M46 44c8-3 18-3 26-1" fill="none"/>' +
    '<path class="t" d="M38 46c5 6 5 16 0 22M54 50l6 16M66 48l6 18M78 51l5 13" fill="none"/>' +
    '<circle cx="25" cy="54" r="5" fill="#FFFFFF"/><circle class="n" cx="25.5" cy="54" r="2.4" fill="#2B1A12"/>' +
    '<path class="c" ' + GREEN + ' d="M52 36c6-5 14-6 21-3" fill="none"/>'
};
function st(kind) {
  var a = ART[kind] || ART.bowl;
  return '<svg class="st" viewBox="0 0 120 100" aria-hidden="true" focusable="false"><g class="e">' + a + '</g><g class="a">' + a + '</g></svg>';
}
window.SKINS.soft = {
  label: 'Soft',
  mark: st('bowl'),
  icon: function (kind) { return st(kind); },
  art: function (p) { return st(p.kind); },
  pin: function (p) { return st(p.kind); },
  // a small paper tag, as in the v8 header, keeps the draft status on every researched card and panel
  code: function (p) { return p.pick ? '<span class="tag">Draft</span>' : ''; },
  map: {
    bg: '#F8ECDD', park: '#CBEAD6', water: '#BFDDF3', building: '#EEDCC6',
    roadMinor: '#FFFFFF', roadMajor: '#FFEBB4', roadMotor: '#FFD98A', casing: '#E2CBB0', rail: '#B39B85',
    roadLabel: '#5C4636', label: '#2B1A12', landmark: '#2E6B4C', waterLabel: '#2B5F8A', station: '#2B1A12',
    halo: '#FFF8EF', dot: '#6E3F26', dotStroke: '#FFFFFF', dotSel: '#2B1A12', dotSelStroke: '#FFD970', areaCase: 'none'
  },
  copy: {
    picksHd: 'We looked into these for you',
    picksSub: 'Nearest first. For each one we noted what to order and wrote a card you can show the staff.',
    allHd: function (n) { return n === 0 ? 'Nothing within a 15 minute walk' : n === 1 ? 'Here’s 1 place within a 15 minute walk' : 'Here are ' + n + ' places within a 15 minute walk'; },
    allSub: function (label, picks, rest) { return 'of ' + label + '. Across Beijing: ' + picks + ' we looked into, ' + rest + ' we only know from open map data.'; },
    badgePick: 'Researched',
    listedSub: 'From open map data · not researched',
    listedNote: 'We haven’t looked into this one. It comes from open map data, so we can’t tell you whether it’s good, what to order, or whether it’s still open.',
    note: 'This is a prototype. The places we looked into are unchecked drafts. Everything else comes from open map data (Overture Maps, November 2026): we know each place was listed, not whether it’s good or still open. Kinds are guessed from the name.',
    none: 'Hmm, nothing matches that. Try clearing a filter or searching for something else.'
  }
};
})();
