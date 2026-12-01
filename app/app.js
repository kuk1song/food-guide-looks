// Skeleton for the merged form: one dataset, a flat list and a map over it, one place panel.
// It renders neutral markup and knows nothing about colours or fonts.
// A look (skins/<name>.css + skins/<name>.js) may supply, all optional:
//   SKINS.<name> = { label, mark, icon(kind), art(place), code(place), pin(place), map:{...palette}, copy:{...} }
(function () {
'use strict';
var S = window.SKINS[window.LOOK] || {};
var LIVE = 'https://kuk1song.github.io/food-guide-looks/guide';
var KIND = { duck: 'Roast duck', hotpot: 'Hotpot', noodles: 'Noodles', dumplings: 'Dumplings and buns', bbq: 'Grill and skewers', snacks: 'Beijing snacks', halal: 'Halal', veg: 'Vegetarian', sichuan: 'Sichuan', cantonese: 'Cantonese', japanese: 'Japanese', western: 'Western', coffee: 'Coffee', bar: 'Bar', beijing: 'Beijing cooking', shandong: 'Shandong cooking' };
var CUIS = { 'peking-duck': 'duck', vegetarian: 'veg', barbecue: 'bbq' };
var GENERAL = { beijing: 1, shandong: 1, other: 1 }; // too broad to pick an icon by
var CHIPS = [['pick', 'Researched'], ['duck', 'Duck'], ['hotpot', 'Hotpot'], ['noodles', 'Noodles'], ['dumplings', 'Dumplings'], ['bbq', 'Grill'], ['snacks', 'Snacks'], ['halal', 'Halal'], ['veg', 'Vegetarian'], ['coffee', 'Coffee'], ['bar', 'Bars'], ['chain', '+ chains']];
var SPOTS = [['Qianmen', 39.8962, 116.3978], ['Forbidden City (east gate)', 39.9163, 116.4030], ['Wangfujing', 39.9120, 116.4110], ['Houhai and Drum Tower', 39.9400, 116.3900], ['Lama Temple', 39.9475, 116.4170], ['Ghost Street (Guijie)', 39.9402, 116.4220], ['Sanlitun', 39.9360, 116.4540], ['CBD (Guomao)', 39.9090, 116.4600], ['Temple of Heaven (east gate)', 39.8822, 116.4170]];
var PRICE = { budget: '¥ Budget', mid: '¥¥ Mid', high: '¥¥¥ High' };
var DISTRICTS = [['东城', 'Dongcheng', 'DC'], ['西城', 'Xicheng', 'XC'], ['朝阳', 'Chaoyang', 'CY'], ['海淀', 'Haidian', 'HD'], ['丰台', 'Fengtai', 'FT']];
var COPY = {
  picksHd: 'Researched by us',
  picksSub: 'Nearest first. We checked what to order and wrote a card for the staff.',
  allHd: function (n) { return n + (n === 1 ? ' place' : ' places') + ' within a 15 minute walk'; },
  allSub: function (label, picks, rest) { return 'of ' + label + '. All Beijing: ' + picks + ' researched, ' + rest + ' from open map data.'; },
  badgePick: 'Researched',
  listedSub: 'On the map · not researched',
  listedNote: 'We have not researched this place. It comes from open map data, so we cannot say whether it is good, what to order, or whether it is still open.',
  note: 'Prototype. Researched places are unchecked drafts. The rest comes from open map data (Overture Maps, November 2026): we know they were listed, not whether they are good or still open. Kinds are guessed from the name.',
  none: 'Nothing matches. Clear a filter or search for something else.'
};
if (S.copy) for (var ck in S.copy) COPY[ck] = S.copy[ck];

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function hook(name, arg) { return typeof S[name] === 'function' ? (S[name](arg) || '') : ''; }
function district(addr) { for (var i = 0; i < DISTRICTS.length; i++) if (addr && addr.indexOf(DISTRICTS[i][0]) >= 0) return { zh: DISTRICTS[i][0], en: DISTRICTS[i][1], code: DISTRICTS[i][2] }; return null; }
function hasZh(s) { return /[㐀-鿿]/.test(s || ''); }

// ---------- one flat list of places: researched first, then open data ----------
var P = [];
window.RESEARCHED.forEach(function (r) {
  var kinds = r.cuisines.map(function (c) { return CUIS[c] || c; }).filter(function (k) { return k !== 'other'; }); if (r.halal && kinds.indexOf('halal') < 0) kinds.push('halal');
  kinds.sort(function (a, b) { return (GENERAL[a] || 0) - (GENERAL[b] || 0); }); // the specific kind leads
  var m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(r.en);
  P.push({ pick: true, r: r, id: r.id, name: m ? m[1] : r.en, branch: m ? m[2] : '', zh: r.zh, kinds: kinds, kind: kinds[0] || '', price: r.price, lat: r.lat, lng: r.lng, chain: false, dist: district(r.addrZh),
    hay: (r.en + ' ' + r.zh + ' ' + r.cuisines.join(' ') + ' ' + r.dishes.join(' ') + ' ' + kinds.map(function (k) { return KIND[k] || k; }).join(' ')).toLowerCase() });
});
window.LISTED.forEach(function (a) {
  var zh = hasZh(a[0]);
  P.push({ pick: false, name: zh && a[1] ? a[1] : a[0], zh: zh ? a[0] : '', py: a[1], kinds: a[2] ? [a[2]] : [], kind: a[2] || '', lat: a[3], lng: a[4], addr: a[5], chain: !!a[6], dist: district(a[5]),
    hay: (a[0] + ' ' + a[1] + ' ' + (KIND[a[2]] || '')).toLowerCase() });
});
P.forEach(function (p, i) { p.i = i; });

// ---------- state ----------
var on = {}, text = '', shown = [], sel = null;
var ref = { lat: SPOTS[0][1], lng: SPOTS[0][2], label: SPOTS[0][0] };
var wide = window.matchMedia('(min-width: 900px)');

function match(p) {
  if (p.chain && !on.chain) return false;
  if (on.pick && !p.pick) return false;
  var ks = Object.keys(on).filter(function (k) { return on[k] && k !== 'pick' && k !== 'chain'; });
  if (ks.length && !ks.some(function (k) { return p.kinds.indexOf(k) >= 0; })) return false;
  if (!ks.length && !on.pick && !text && !p.pick && (p.kind === 'coffee' || p.kind === 'bar')) return false; // food first by default
  if (text && p.hay.indexOf(text) < 0) return false;
  return true;
}
function metres(a, b, c, d) { var x = (d - b) * Math.cos((a + c) / 2 * Math.PI / 180), y = c - a; return Math.sqrt(x * x + y * y) * 111320; }
function walk(m) { var min = Math.max(1, Math.round(m * 1.3 / 80)); return min > 60 ? (m / 1000).toFixed(1) + ' km' : min + ' min walk'; }
function kindLabel(p) { return p.kinds.slice(0, 2).map(function (k) { return KIND[k] || k; }).join(', '); }

// ---------- list ----------
function cardHtml(x) {
  var p = x.p, eyebrow = [kindLabel(p), PRICE[p.price] || ''].filter(Boolean).join(' · ');
  return '<button class="card" data-i="' + p.i + '" data-kind="' + esc(p.kind) + '">' +
    '<span class="art">' + hook('art', p) + '</span>' +
    '<span class="card-b"><span class="code">' + hook('code', p) + '</span>' +
    '<span class="eyebrow">' + esc(eyebrow) + '</span>' +
    '<span class="name">' + esc(p.name) + '</span><span class="branch">' + esc(p.branch) + '</span>' +
    '<span class="zh" lang="zh-Hans">' + esc(p.zh) + '</span>' +
    '<span class="say">' + esc(p.r.say) + '</span>' +
    '<span class="foot"><span class="walk">' + walk(x.d) + '</span><span class="go" aria-hidden="true"></span></span></span></button>';
}
function rowHtml(x) {
  var p = x.p, k = kindLabel(p);
  var meta = p.pick ? [p.zh, k].filter(Boolean) : [p.zh, k ? 'looks like ' + k.toLowerCase() : ''].filter(Boolean);
  return '<button class="row' + (p.pick ? ' pick' : '') + '" data-i="' + p.i + '" data-kind="' + esc(p.kind) + '">' +
    '<span class="ico">' + hook('icon', p.kind) + '</span>' +
    '<span class="row-b"><span class="name">' + (p.pick ? '<span class="badge">' + esc(COPY.badgePick) + '</span>' : '') + esc(p.name) + '</span>' +
    '<span class="meta">' + (p.zh ? '<span lang="zh-Hans">' + esc(p.zh) + '</span>' : '') + esc((p.zh && meta.length > 1 ? ' · ' : '') + meta.slice(p.zh ? 1 : 0).join(' · ')) + '</span></span>' +
    '<span class="walk">' + walk(x.d).replace(' walk', '') + '</span></button>';
}
function renderList() {
  shown = P.filter(match);
  var near = shown.map(function (p) { return { p: p, d: metres(ref.lat, ref.lng, p.lat, p.lng) }; }).sort(function (a, b) { return a.d - b.d; });
  var picks = near.filter(function (x) { return x.p.pick; });
  var close = near.filter(function (x) { return x.d <= 1000; }).length;
  $('picksWrap').hidden = !!on.pick || !picks.length;
  $('picksHd').textContent = COPY.picksHd; $('picksSub').textContent = COPY.picksSub;
  $('picks').innerHTML = picks.slice(0, 6).map(cardHtml).join('');
  $('allHd').textContent = COPY.allHd(close);
  $('allSub').textContent = COPY.allSub(ref.label, picks.length, shown.length - picks.length);
  $('rows').innerHTML = near.length ? near.slice(0, 60).map(rowHtml).join('') : '<p class="none">' + esc(COPY.none) + '</p>';
  $('note').textContent = COPY.note;
  drawMap();
}

// ---------- place panel ----------
function amapUrl(p) { return 'https://uri.amap.com/search?keyword=' + encodeURIComponent(p.zh || p.name) + '&city=' + encodeURIComponent('北京') + '&view=map&src=food-guide&callnative=1'; }
function open(p) {
  sel = p;
  var d = $('detail'), h = '', away = walk(metres(ref.lat, ref.lng, p.lat, p.lng)) + ' from ' + ref.label;
  if (p.pick) {
    var r = p.r, eyebrow = [kindLabel(p), PRICE[p.price] || '', p.dist ? p.dist.en : ''].filter(Boolean).join(' · ');
    h = '<div class="hero" data-kind="' + esc(p.kind) + '"><span class="art">' + hook('art', p) + '</span><span class="code">' + hook('code', p) + '</span>' +
      '<p class="eyebrow">' + esc(eyebrow) + '</p><h2 class="name">' + esc(p.name) + '</h2><p class="branch">' + esc(p.branch) + '</p><p class="zh" lang="zh-Hans">' + esc(p.zh) + '</p></div>' +
      '<div class="dsec"><p class="status">' + esc(COPY.badgePick) + ' · draft, not yet checked on site</p><p class="say">' + esc(r.say) + '</p><p class="away">' + esc(away) + '</p></div>' +
      (r.dishes.length ? '<div class="dsec"><h3 class="lbl">Known for</h3><ul class="dishes">' + r.dishes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<button class="plate" id="plate"><span class="plate-k">Show the driver</span><span class="plate-zh" lang="zh-Hans">' + esc(r.addrZh) + '</span>' + (r.approx ? '<span class="plate-n">The pin on our map is approximate. The address is the one to trust.</span>' : '') + '</button>' +
      '<div class="acts"><a class="btn main" href="' + LIVE + '/preview/beijing/#/order/' + r.id + '">What to order</a><a class="btn" href="' + LIVE + '/preview/beijing/#/card/' + r.id + '">Card for staff</a><a class="btn" href="' + amapUrl(p) + '">Open in Amap</a><a class="btn" href="' + LIVE + r.url + '">Full page</a></div>';
  } else {
    h = '<div class="hero listed" data-kind="' + esc(p.kind) + '"><span class="art">' + hook('icon', p.kind) + '</span>' +
      '<p class="eyebrow">' + esc(COPY.listedSub) + '</p><h2 class="name">' + esc(p.name) + '</h2>' + (p.zh ? '<p class="zh" lang="zh-Hans">' + esc(p.zh) + '</p>' : '') + '</div>' +
      '<div class="dsec">' + (p.kind ? '<p class="say">Looks like ' + esc((KIND[p.kind] || p.kind).toLowerCase()) + ', guessed from the name.</p>' : '') + '<p class="away">' + esc(away) + '</p><p class="warn">' + esc(COPY.listedNote) + '</p></div>' +
      (p.addr ? '<button class="plate" id="plate"><span class="plate-k">Show the driver</span><span class="plate-zh" lang="zh-Hans">' + esc(p.addr) + '</span></button>' : '') +
      '<div class="acts"><a class="btn main" href="' + amapUrl(p) + '">Open in Amap</a>' + (p.zh ? '<button class="btn" id="showName">Show the name in Chinese</button>' : '') + '</div>';
  }
  $('dbody').innerHTML = h; d.hidden = false; d.scrollTop = 0;
  d.setAttribute('data-state', !wide.matches && $('app').getAttribute('data-view') === 'map' ? 'half' : 'full');
  var pl = $('plate'); if (pl) pl.onclick = function () { big(p.pick ? p.r.addrZh : p.addr, ''); };
  var sn = $('showName'); if (sn) sn.onclick = function () { big(p.zh, p.py || ''); };
  drawMap();
  if (map && mapReady) map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 15), offset: wide.matches ? [0, 0] : [0, -window.innerHeight * 0.2], duration: 400 });
}
function close() { sel = null; $('detail').hidden = true; drawMap(); }
function big(zh, py) { $('bigZh').textContent = zh; $('bigPy').textContent = py; $('big').hidden = false; }
$('bigX').onclick = function () { $('big').hidden = true; };
$('back').onclick = close;
$('grab').onclick = function () { var d = $('detail'); d.setAttribute('data-state', d.getAttribute('data-state') === 'half' ? 'full' : 'half'); };
$('list').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) open(P[+b.dataset.i]); });

// ---------- map: created the first time it is shown, so the list never waits for it ----------
var map = null, mapReady = false, mapFailed = false, markers = [], meMarker = null;
function pal(k, d) { return (S.map && S.map[k]) || d; }
function styleFor() {
  var EN = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']];
  var f = pal('font', ['Noto Sans Regular']), fb = pal('fontBold', ['Noto Sans Bold']);
  var src = { source: 'omt' }, halo = { 'text-halo-color': pal('halo', '#ffffff'), 'text-halo-width': 1.6 };
  function w(a, b) { return ['interpolate', ['exponential', 1.6], ['zoom'], 10, a, 18, b]; }
  function cls(list) { return ['in', ['get', 'class'], ['literal', list]]; }
  function road(id, list, a, b, color, minzoom) {
    var out = [], base = { source: 'omt', 'source-layer': 'transportation', filter: ['all', cls(list), ['!=', ['get', 'brunnel'], 'tunnel']], layout: { 'line-cap': 'round', 'line-join': 'round' } };
    if (minzoom) base.minzoom = minzoom;
    if (pal('casing', '')) out.push(Object.assign({ id: id + '-case', type: 'line', paint: { 'line-color': pal('casing', ''), 'line-width': w(a + 0.8, b + 2.5) } }, base));
    out.push(Object.assign({ id: id, type: 'line', paint: { 'line-color': color, 'line-width': w(a, b) } }, base));
    return out;
  }
  var layers = [
    { id: 'bg', type: 'background', paint: { 'background-color': pal('bg', '#f2f1ec') } },
    Object.assign({ id: 'green', type: 'fill', 'source-layer': 'landcover', filter: cls(['grass', 'wood']), paint: { 'fill-color': pal('park', '#d9e8d4') } }, src),
    Object.assign({ id: 'park', type: 'fill', 'source-layer': 'park', paint: { 'fill-color': pal('park', '#d9e8d4') } }, src),
    Object.assign({ id: 'water', type: 'fill', 'source-layer': 'water', paint: { 'fill-color': pal('water', '#c5dcf0') } }, src),
    Object.assign({ id: 'waterway', type: 'line', 'source-layer': 'waterway', paint: { 'line-color': pal('water', '#c5dcf0'), 'line-width': 1.5 } }, src),
    Object.assign({ id: 'building', type: 'fill', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': pal('building', '#e6e4dc') } }, src)
  ]
    .concat(road('path', ['path', 'pedestrian'], 0.2, 3, pal('roadMinor', '#ffffff'), 15))
    .concat(road('minor', ['minor', 'service', 'track'], 0.3, 9, pal('roadMinor', '#ffffff'), 13))
    .concat(road('major', ['tertiary', 'secondary', 'primary', 'trunk'], 1, 18, pal('roadMajor', '#ffffff')))
    .concat(road('motor', ['motorway'], 1.4, 20, pal('roadMotor', '#f6d98a')))
    .concat([
      Object.assign({ id: 'rail', type: 'line', 'source-layer': 'transportation', filter: ['all', cls(['rail', 'transit']), ['!', ['has', 'service']]], paint: { 'line-color': pal('rail', '#b9b7ae'), 'line-width': 1, 'line-dasharray': [4, 3] } }, src),
      Object.assign({ id: 'road-name', type: 'symbol', 'source-layer': 'transportation_name', minzoom: 13, layout: { 'symbol-placement': 'line', 'text-field': EN, 'text-font': f, 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 17, 13] }, paint: Object.assign({ 'text-color': pal('roadLabel', '#6b6a64') }, halo) }, src),
      Object.assign({ id: 'water-name', type: 'symbol', 'source-layer': 'water_name', layout: { 'text-field': EN, 'text-font': f, 'text-size': 11 }, paint: Object.assign({ 'text-color': pal('waterLabel', '#5b84a8') }, halo) }, src),
      Object.assign({ id: 'landmark', type: 'symbol', 'source-layer': 'poi', minzoom: 13, filter: ['all', cls(['attraction', 'museum', 'castle', 'monument', 'park', 'place_of_worship']), ['<=', ['get', 'rank'], 12], ['has', 'name:en']], layout: { 'text-field': EN, 'text-font': f, 'text-size': 11, 'text-max-width': 8 }, paint: Object.assign({ 'text-color': pal('landmark', '#5f7a52') }, halo) }, src),
      Object.assign({ id: 'station-dot', type: 'circle', 'source-layer': 'poi', minzoom: 12, filter: ['all', ['==', ['get', 'class'], 'railway'], ['in', ['get', 'subclass'], ['literal', ['subway', 'station']]]], paint: { 'circle-radius': 4, 'circle-color': pal('halo', '#ffffff'), 'circle-stroke-color': pal('station', '#333333'), 'circle-stroke-width': 2 } }, src),
      Object.assign({ id: 'station', type: 'symbol', 'source-layer': 'poi', minzoom: 13, filter: ['all', ['==', ['get', 'class'], 'railway'], ['in', ['get', 'subclass'], ['literal', ['subway', 'station']]]], layout: { 'text-field': EN, 'text-font': fb, 'text-size': 11, 'text-anchor': 'top', 'text-offset': [0, 0.7], 'text-max-width': 8 }, paint: Object.assign({ 'text-color': pal('station', '#333333') }, halo) }, src),
      Object.assign({ id: 'area', type: 'symbol', 'source-layer': 'place', filter: ['all', cls(['suburb', 'neighbourhood', 'quarter', 'town', 'village']), ['has', 'name:en']], layout: { 'text-field': EN, 'text-font': fb, 'text-size': 12, 'text-transform': pal('areaCase', 'uppercase'), 'text-letter-spacing': 0.08, 'text-max-width': 8 }, paint: Object.assign({ 'text-color': pal('label', '#3d3c38') }, halo) }, src),
      Object.assign({ id: 'city', type: 'symbol', 'source-layer': 'place', maxzoom: 11, filter: cls(['city']), layout: { 'text-field': EN, 'text-font': fb, 'text-size': 16 }, paint: Object.assign({ 'text-color': pal('label', '#3d3c38') }, halo) }, src)
    ]);
  return { version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } }, layers: layers };
}
function mapMsg(t) { var m = $('mapmsg'); m.textContent = t; m.hidden = !t; }
function ensureMap() {
  if (map || mapFailed) return;
  if (!window.maplibregl) { mapFailed = true; mapMsg('The map could not load in this browser. The list still works.'); return; }
  try {
    map = new maplibregl.Map({ container: 'map', style: styleFor(), center: [ref.lng, ref.lat], zoom: 14.6, minZoom: 9, maxZoom: 18, maxBounds: [[115.2, 39.3], [117.7, 41.2]], attributionControl: false, dragRotate: false, pitchWithRotate: false });
  } catch (e) { mapFailed = true; mapMsg('The map could not start on this device. The list still works.'); return; }
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'Places: Overture Maps Foundation' }), 'top-right');
  var slow = setTimeout(function () { if (!mapReady) mapMsg('The map is slow or blocked on this network. The list still works.'); }, 12000);
  map.on('load', function () {
    mapReady = true; clearTimeout(slow); mapMsg('');
    var att = document.querySelector('.maplibregl-ctrl-attrib'); if (att) { att.classList.remove('maplibregl-compact-show'); att.removeAttribute('open'); }
    map.addSource('places', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({ id: 'dots', type: 'circle', source: 'places', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 1.6, 14, 4.5, 17, 7], 'circle-color': pal('dot', '#5b7a99'), 'circle-stroke-color': pal('dotStroke', '#ffffff'), 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 11, 0, 14, 1.5] } });
    map.addLayer({ id: 'dot-sel', type: 'circle', source: 'places', filter: ['==', ['get', 'i'], -1], paint: { 'circle-radius': 10, 'circle-color': pal('dotSel', '#111111'), 'circle-stroke-color': pal('dotSelStroke', '#ffffff'), 'circle-stroke-width': 3 } });
    map.on('click', 'dots', function (e) { open(P[e.features[0].properties.i]); });
    map.on('mouseenter', 'dots', function () { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'dots', function () { map.getCanvas().style.cursor = ''; });
    drawMap();
  });
  map.on('moveend', function (e) {
    if (!e.originalEvent || sel) return; // only a move made by hand changes "near"
    var c = map.getCenter(); ref = { lat: c.lat, lng: c.lng, label: 'this map area' }; $('nearLabel').textContent = 'Map area'; renderList();
  });
}
function drawMap() {
  if (!mapReady) return;
  map.getSource('places').setData({ type: 'FeatureCollection', features: shown.filter(function (p) { return !p.pick; }).map(function (p) { return { type: 'Feature', properties: { i: p.i }, geometry: { type: 'Point', coordinates: [p.lng, p.lat] } }; }) });
  map.setFilter('dot-sel', ['==', ['get', 'i'], sel && !sel.pick ? sel.i : -1]);
  markers.forEach(function (m) { m.remove(); }); markers = [];
  shown.forEach(function (p) {
    if (!p.pick) return;
    // MapLibre moves the wrapper with a transform; the look styles the button inside it
    var wrap = document.createElement('div'); wrap.className = 'pinwrap' + (p === sel ? ' sel' : '');
    var el = document.createElement('button'); el.className = 'pin' + (p === sel ? ' sel' : ''); el.setAttribute('aria-label', p.name); el.setAttribute('data-kind', p.kind); el.innerHTML = hook('pin', p);
    el.addEventListener('click', function (ev) { ev.stopPropagation(); open(p); });
    wrap.appendChild(el);
    markers.push(new maplibregl.Marker({ element: wrap, anchor: 'bottom' }).setLngLat([p.lng, p.lat]).addTo(map));
  });
}
function setView(v) {
  $('app').setAttribute('data-view', v);
  $('vList').setAttribute('aria-selected', v === 'list'); $('vMap').setAttribute('aria-selected', v === 'map');
  if (v === 'map') { ensureMap(); if (map) map.resize(); }
}
$('vList').onclick = function () { setView('list'); };
$('vMap').onclick = function () { setView('map'); };
function setRef(lat, lng, label) {
  ref = { lat: lat, lng: lng, label: label }; $('nearLabel').textContent = label.split(' (')[0];
  if (sel) close();
  if (map) map.jumpTo({ center: [lng, lat], zoom: 15 });
  renderList(); $('list').scrollTop = 0;
}

// ---------- header controls ----------
$('mark').innerHTML = S.mark || '';
$('looks').innerHTML = window.LOOK_ORDER.filter(function (k) { return window.SKINS[k]; }).map(function (k) { return '<a href="?look=' + k + '"' + (k === window.LOOK ? ' aria-current="true"' : '') + '>' + esc(window.SKINS[k].label || k) + '</a>'; }).join('');
$('chips').innerHTML = CHIPS.map(function (c) { return '<button class="chip' + (c[0] === 'pick' ? ' pick' : '') + '" data-k="' + c[0] + '" aria-pressed="false">' + (c[0] !== 'pick' && c[0] !== 'chain' ? '<span class="ico">' + hook('icon', c[0]) + '</span>' : '') + '<span>' + c[1] + '</span></button>'; }).join('');
$('chips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; var k = b.dataset.k; on[k] = !on[k]; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); if (sel) close(); renderList(); });
var timer; $('q').addEventListener('input', function () { clearTimeout(timer); var v = this.value.trim().toLowerCase(); timer = setTimeout(function () { text = v; if (sel) close(); renderList(); }, 150); });
$('menu').innerHTML = '<button data-me="1">My location</button>' + SPOTS.map(function (s, i) { return '<button data-s="' + i + '">' + esc(s[0]) + '</button>'; }).join('');
$('nearBtn').onclick = function () { var m = $('menu'); m.hidden = !m.hidden; this.setAttribute('aria-expanded', !m.hidden); };
document.addEventListener('click', function (e) { if (!e.target.closest('#menu') && !e.target.closest('#nearBtn')) { $('menu').hidden = true; $('nearBtn').setAttribute('aria-expanded', 'false'); } });
$('menu').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return; $('menu').hidden = true; $('nearBtn').setAttribute('aria-expanded', 'false');
  if (b.dataset.s) { var s = SPOTS[+b.dataset.s]; setRef(s[1], s[2], s[0]); return; }
  if (!navigator.geolocation) { $('allSub').textContent = 'This browser cannot share a location. Pick a landmark.'; return; }
  navigator.geolocation.getCurrentPosition(function (g) {
    var la = g.coords.latitude, ln = g.coords.longitude;
    if (la < 39.4 || la > 41.1 || ln < 115.4 || ln > 117.6) { $('allSub').textContent = 'You are not in Beijing right now. Pick a landmark from Near to try it.'; return; }
    setRef(la, ln, 'you');
    if (map) { if (meMarker) meMarker.remove(); var el = document.createElement('div'); el.className = 'me'; meMarker = new maplibregl.Marker({ element: el }).setLngLat([ln, la]).addTo(map); }
  }, function () { $('allSub').textContent = 'Location is off. Pick a landmark from Near instead.'; }, { enableHighAccuracy: true, timeout: 8000 });
});

renderList();
if (wide.matches) ensureMap();
wide.addEventListener('change', function () { if (wide.matches) ensureMap(); if (map) map.resize(); });
window.__proto = { P: P, shown: function () { return shown.length; }, map: function () { return map; }, ready: function () { return mapReady; } };
})();
