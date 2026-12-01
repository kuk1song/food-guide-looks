// Look 05 Lookbook: fashion magazine (same family as design/look-test/v5-lookbook.html).
// Condensed caps for the masthead, section heads, cards and panel hero; an italic serif against them;
// flat acid and ink blocks; the Chinese name of a place, set huge and cropped, is the picture.
// Rows stay in mixed-case serif so sixty of them scan. No images: every graphic here is type.
(function () {
// one character per kind, shown as a small type stamp in chips and rows
var KG = { duck: '鸭', hotpot: '锅', noodles: '面', dumplings: '饺', bbq: '串', snacks: '吃', halal: '清', veg: '素', sichuan: '川', cantonese: '粤', japanese: '日', western: '西', coffee: '咖', bar: '酒', beijing: '京', shandong: '鲁' };
var FALLBACK = '食'; // "food": about half the open-data places have no kind
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function glyph(kind) { return KG[kind] || FALLBACK; }
// the name without its branch in brackets, Chinese characters only (drops "·", digits, Latin)
function core(zh) { return String(zh || '').replace(/[（(][^）)]*[）)]/g, '').replace(/[^㐀-鿿]/g, ''); }
function hash(s) { var h = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

window.SKINS.lookbook = {
  label: 'Lookbook',
  mark: '<span class="lb-mk" lang="zh-Hans">京</span>',
  icon: function (kind) { return '<span class="lb-k' + (KG[kind] ? '' : ' lb-k-u') + '" lang="zh-Hans" aria-hidden="true">' + glyph(kind) + '</span>'; },
  // the picture: the place's own Chinese name, set far too big for its block and cropped by it
  art: function (p) {
    var t = core(p.zh) || glyph(p.kind), n = Math.min(t.length, 6);
    return '<span class="lb-art" data-n="' + (n > 4 ? 5 : n) + '" data-v="' + (hash(p.id || p.name) % 3) + '" aria-hidden="true">' +
      '<span class="lb-zh" lang="zh-Hans">' + esc(t.slice(0, 6)) + '</span>' +
      '<span class="lb-no"><em>No.</em><b></b></span></span>';
  },
  code: function (p) { return p.dist ? '<span class="lb-tag">' + esc(p.dist.en) + '</span>' : ''; },
  // a pin is a sticker with the first character of the name, the same one that opens the card's picture
  pin: function (p) { var t = core(p.zh) || glyph(p.kind); return '<span class="lb-pin" lang="zh-Hans" data-r="' + (hash(p.id) % 3) + '" aria-hidden="true">' + esc(t.charAt(0)) + '</span>'; },
  // a restrained monochrome map on the paper tone; only the researched pins carry the acid
  map: { bg: '#EAE7DE', park: '#DAD8CC', water: '#C9CDCB', building: '#DFDCD2', roadMinor: '#F8F6F1', roadMajor: '#FFFFFF', roadMotor: '#FFFFFF', casing: '#CBC7BC', rail: '#9A978E', roadLabel: '#4F4D48', label: '#0D0D0D', landmark: '#3A3834', waterLabel: '#4F4D48', station: '#0D0D0D', halo: '#F3F0E8', dot: '#6A675F', dotStroke: '#F3F0E8', dotSel: '#0D0D0D', dotSelStroke: '#CCFF00' }
};
})();
