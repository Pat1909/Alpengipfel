(function () {
'use strict';
const $ = id => document.getElementById(id);
const SHELL = "<div class=\"app\" id=\"app\" data-view=\"list\" data-sheet=\"half\">\n  <header class=\"top\">\n    <h1><button type=\"button\" id=\"navhome\" class=\"brand\" aria-label=\"Alpengipfel, zur Startseite\"><svg class=\"logo\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><rect width=\"32\" height=\"32\" rx=\"8\" fill=\"#1f2a27\"/><path d=\"M4.5 25 12.2 11.3l3.6 5.8 3.4-5.3L27.5 25z\" fill=\"#f3f6f3\"/><path d=\"m10.4 14.5 1.8-3.2 1.9 3-1.2-.6zM17.7 14.1l1.5-2.3 1.6 2.4-1.1-.5z\" fill=\"#8fb8d6\"/><circle cx=\"12.2\" cy=\"8.6\" r=\"2.3\" fill=\"#c62828\" stroke=\"#f3f6f3\" stroke-width=\"1\"/><\/svg><span>Alpengipfel<\/span><\/button><\/h1>\n    <span class=\"sub\" id=\"sub\">Alle benannten Gipfel der Alpen aus OpenStreetMap<\/span>\n    <nav class=\"nav\" aria-label=\"Bereiche\"><button id=\"navstart\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 11.5 12 4l9 7.5\"/><path d=\"M5.5 10v9.5h13V10\"/><\/svg><span>Start<\/span><\/button><button id=\"navexp\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.5 19.5 9 8l3.5 6 2.5-4 6.5 9.5z\"/><\/svg><span>Gipfel<\/span><\/button><button id=\"navfeed\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8.5\" cy=\"8\" r=\"3\"/><circle cx=\"16.5\" cy=\"9\" r=\"2.5\"/><path d=\"M3 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5\"/><path d=\"M14.5 14.3c.6-.2 1.3-.3 2-.3 2.3 0 4 1.4 4.5 4\"/><\/svg><span>Touren<\/span><\/button><button id=\"navplan\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 7.5V6a5 5 0 0 1 10 0v1.5\"/><rect x=\"4.5\" y=\"7.5\" width=\"15\" height=\"13\" rx=\"3\"/><path d=\"M4.5 13h15\"/><path d=\"M10 13v2h4v-2\"/><\/svg><span>Planen<\/span><\/button><button id=\"openbook\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4.5h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z\"/><path d=\"M5 17.5a2 2 0 0 1 2-2h11\"/><path d=\"m9 9.5 2 2 3.5-3.5\"/><\/svg><span>Gipfelbuch<\/span><\/button><button id=\"openprofile\" type=\"button\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8.5\" r=\"3.5\"/><path d=\"M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5\"/><\/svg><span>Profil<\/span><\/button><\/nav>\n    <button type=\"button\" id=\"openbell\" class=\"fbbtn bellbtn\" aria-label=\"Benachrichtigungen\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z\"/><path d=\"M10 20.5a2.2 2.2 0 0 0 4 0\"/><\/svg><span class=\"bcnt\" id=\"bellcnt\" hidden><\/span><\/button>\n    <button type=\"button\" id=\"openfb\" class=\"fbbtn\" aria-label=\"Feedback geben\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9.5h8M8 12.5h5\"/><\/svg><span>Feedback<\/span><\/button>\n    <div class=\"tabs\" role=\"group\" aria-label=\"Ansicht\">\n      <button id=\"tab-list\" type=\"button\" aria-pressed=\"true\">Liste<\/button>\n      <button id=\"tab-map\" type=\"button\" aria-pressed=\"false\">Karte<\/button>\n    <\/div>\n  <\/header>\n\n  <main class=\"page\" id=\"page\" hidden><\/main>\n\n  <section class=\"side\" id=\"side\">\n    <div class=\"grab\" id=\"grab\" aria-hidden=\"true\"><span><\/span><\/div>\n    <div class=\"filters\" id=\"filters\">\n      <div class=\"f wide fq\"><label for=\"q\">Name<\/label><div class=\"qrow\"><input id=\"q\" type=\"search\" placeholder=\"Gipfel suchen, z. B. Großglockner\" autocomplete=\"off\"><button type=\"button\" class=\"ftoggle\" id=\"ftoggle\" aria-expanded=\"false\" aria-controls=\"filters\">Filter<b id=\"fcount\" hidden><\/b><\/button><\/div><\/div>\n      <div class=\"f wide\">\n        <span class=\"lab\">Höhe in Metern<\/span>\n        <div class=\"hrow\"><input id=\"hmin\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"4900\" step=\"50\" placeholder=\"von\" aria-label=\"Mindesthöhe\"><span>bis<\/span><input id=\"hmax\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"4900\" step=\"50\" placeholder=\"bis\" aria-label=\"Maximalhöhe\"><\/div>\n        <div class=\"bands\" id=\"bands\"><\/div>\n      <\/div>\n      <div class=\"f\"><label for=\"country\">Land<\/label><select id=\"country\"><\/select><\/div>\n      <div class=\"f\"><label for=\"state\">Bundesland / Region<\/label><select id=\"state\"><\/select><\/div>\n      <div class=\"f wide\"><label for=\"group\">Gebirgsgruppe<\/label><select id=\"group\"><\/select><\/div>\n      <div class=\"f wide\"><label for=\"kind\">Weg zum Gipfel<\/label><select id=\"kind\"><option value=\"\">Alle Gipfel<\/option><option value=\"0\">Wandern (bis T3)<\/option><option value=\"1\">Hochalpin (T4–T6)<\/option><option value=\"2\">Klettersteig<\/option><option value=\"3\">Skitour<\/option><option value=\"4\">Nur Weg in Gipfelnähe<\/option><option value=\"none\">Kein Weg, keine Route erfasst<\/option><\/select><\/div>\n      <div class=\"f\"><label for=\"book\">Gipfelbuch<\/label><select id=\"book\"><option value=\"\">Alle Gipfel<\/option><option value=\"done\">Bestiegen<\/option><option value=\"todo\">Noch nicht bestiegen<\/option><option value=\"wish\">Wunschliste<\/option><\/select><\/div>\n      <div class=\"f\"><span class=\"lab\">In meiner Nähe<\/span><div class=\"hrow\"><button class=\"nearbtn\" id=\"near\" type=\"button\">Standort verwenden<\/button><select id=\"radius\" aria-label=\"Umkreis\" hidden><option value=\"\">beliebig weit<\/option><option value=\"10\">10 km<\/option><option value=\"25\">25 km<\/option><option value=\"50\">50 km<\/option><option value=\"100\">100 km<\/option><\/select><\/div><\/div>\n      <div class=\"f wide note\" id=\"nearmsg\" hidden><\/div>\n      <div class=\"f wide fdone\"><button type=\"button\" id=\"fdone\">Gipfel anzeigen<\/button><\/div>\n    <\/div>\n    <div class=\"status\">\n      <span><strong id=\"count\">–<\/strong> Gipfel<\/span>\n      <button class=\"reset\" id=\"reset\" type=\"button\" hidden>Filter zurücksetzen<\/button>\n      <select id=\"sort\" aria-label=\"Sortierung\">\n        <option value=\"rel\" hidden disabled>Beste Treffer<\/option>\n        <option value=\"hd\" selected>Höchste zuerst<\/option>\n        <option value=\"ha\">Niedrigste zuerst<\/option>\n        <option value=\"na\">Name A–Z<\/option>\n        <option value=\"near\">Nächste zuerst<\/option>\n      <\/select>\n    <\/div>\n    <p class=\"simnote\" id=\"similar\" role=\"status\" hidden>Kein genauer Treffer. Ähnliche Namen:<\/p>\n    <div class=\"list\" id=\"list\" tabindex=\"0\"><div class=\"spacer\" id=\"spacer\"><\/div><\/div>\n    <footer class=\"foot\" id=\"foot\" hidden><\/footer>\n    <div class=\"detail\" id=\"detail\" hidden><\/div>\n    <div class=\"detail\" id=\"bookpanel\" hidden><\/div>\n    <div class=\"loading\" id=\"loading\">Gipfeldaten werden geladen …<\/div>\n  <\/section>\n\n  <section class=\"mapwrap\" id=\"mapwrap\">\n    <div id=\"map\"><\/div>\n    <div class=\"legend\" id=\"legendbox\" data-open=\"true\"><button type=\"button\" class=\"legtoggle\" id=\"legtoggle\" aria-expanded=\"true\" aria-controls=\"legbody\">Legende<\/button><div class=\"lrow note\" id=\"tmsg\" role=\"status\" hidden><\/div><div class=\"legbody\" id=\"legbody\"><div class=\"lrow\" id=\"legend\"><\/div><div class=\"lrow\" id=\"tlegend\" hidden><\/div><div class=\"lrow\"><span><i class=\"bd\"><\/i>Landesgrenze<\/span><span><i class=\"rb\"><\/i>Bundesland / Region<\/span><\/div><label class=\"lrow hutrow\"><input type=\"checkbox\" id=\"huts\" checked><i class=\"sq\"><\/i>Hütten anzeigen (ab mittlerer Zoomstufe)<\/label><\/div><\/div>\n    <div class=\"tip\" id=\"tip\" hidden><\/div>\n    <div class=\"view3d\" id=\"view3d\" hidden><div id=\"v3map\"><\/div><button class=\"back\" id=\"v3close\" type=\"button\">← Zur flachen Karte<\/button><div class=\"v3hint\">Ziehen: verschieben · rechte Maustaste oder zwei Finger: drehen und kippen<\/div><div class=\"v3msg\" id=\"v3msg\" role=\"status\"><\/div><\/div>\n  <\/section>\n<\/div>\n";
// the summit page's own text (written for search engines) stays visible in the summit's overview tab
const SEO_TEXT = (() => { const a = document.querySelector('#app-root article.seo'); return a ? { id: window.AG_PEAK, html: a.innerHTML.replace(/<h1>[\s\S]*?<\/h1>/, '') } : null; })();
if ($('app-root') && !$('app')) $('app-root').innerHTML = SHELL;      // index.html already carries it
// Hosted on a web server each summit has its own address; the single-file build keeps everything on one page.
const HOSTED = !$('data-peaks') && location.protocol.startsWith('http');
const ROOT = new URL(window.AG_BASE || './', location.href).pathname;
const fmt = new Intl.NumberFormat('de-DE');
const BANDS = [[0, 1000, '--h0', 'unter 1000'], [1000, 2000, '--h1', '1000–2000'], [2000, 3000, '--h2', '2000–3000'], [3000, 4000, '--h3', '3000–4000'], [4000, 9999, '--h5', 'über 4000']];
const ROW = 52;
let D, GEO, N = 0, idx = [], selected = -1, rankByEle = null;
let map, peakLayer, cssColors = {}, mapShown = false;
let me = null, distKm = null, idIndex = null, showHuts = true;
try { showHuts = localStorage.getItem('alpengipfel.huts') !== '0'; } catch (err) { /* default: shown */ }
const ALPS_BOUNDS = [[43.4, 5.0], [48.4, 16.6]];

function bandOf(e) { if (e == null) return -1; for (let i = 0; i < BANDS.length; i++) if (e < BANDS[i][1]) return i; return BANDS.length - 1; }
function readColors() {
  const cs = getComputedStyle(document.documentElement);
  ['--h0','--h1','--h2','--h3','--h4','--h5','--ink','--surface','--accent','--map-alps','--map-water','--map-border','--map-region','--map-group','--map-label','--map-land','--muted','--tw','--ta','--tk','--tt','--hut','--park','--stop']
    .forEach(k => cssColors[k] = cs.getPropertyValue(k).trim());
}
function colorOf(e) { const b = bandOf(e); return cssColors[b < 0 ? '--h4' : BANDS[b][2]]; }
const arr = v => v == null || v === -1 ? [] : (Array.isArray(v) ? v : [v]);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
/* ---------- search by name: umlauts in any spelling, known names of massifs, best matches first, similar names as a last resort ---------- */
const fold = s => norm(s).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/œ/g, 'o').replace(/['’´`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// massifs and mountains people look for whose summit carries another name in OpenStreetMap: name -> summits
const ALIAS = { 'Drei Zinnen': [11050889060, 2025315435, 2025315453], 'Tre Cime di Lavaredo': [11050889060, 2025315435, 2025315453], Pilatus: [26864935], Marmolada: [534251275], Marmolata: [534251275], 'Dents du Midi': [26863114],
  'Wilder Kaiser': [713546737], Rax: [26863147], Untersberg: [21634385, 2119792086], Tegelberg: [517227749], Watzmann: [364134323], Dachstein: [26862760], Kampenwand: [1772512527], 'Monte Rosa': [414760065], Rosengarten: [2194879257],
  Schlern: [313719257], Sella: [307292232], 'Monte Baldo': [26862714], Civetta: [26863830] };
let aliasOf = new Map();
function buildSearch() {
  const P = D.peaks;
  for (const [name, ids] of Object.entries(ALIAS)) for (const id of ids) { const i = indexOfId(id); if (i >= 0) { if (!aliasOf.has(i)) aliasOf.set(i, []); aliasOf.get(i).push(name); } }
  P.nn = P.n.map((n, i) => ' ' + fold(n + (P.an[i] ? ' ' + P.an[i] : '') + (aliasOf.has(i) ? ' ' + aliasOf.get(i).join(' ') : '')) + ' ');
}
const nameParts = i => { const P = D.peaks; return [...P.n[i].split(/ - | \/ |[();]/), ...(P.an[i] ? String(P.an[i]).split(/[,;]/) : []), ...(aliasOf.get(i) || [])].map(fold).filter(Boolean); };
function typos(a, b, max) {                         // edit distance (swapped neighbours count once), max + 1 when further apart
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = [], p = Array.from({ length: b.length + 1 }, (_, k) => k);
  for (let x = 1; x <= a.length; x++) {
    const c = [x]; let low = x;
    for (let y = 1; y <= b.length; y++) {
      let v = Math.min(p[y] + 1, c[y - 1] + 1, p[y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1));
      if (x > 1 && y > 1 && a[x - 1] === b[y - 2] && a[x - 2] === b[y - 1]) v = Math.min(v, p2[y - 2] + 1);
      c.push(v); if (v < low) low = v;
    }
    if (low > max) return max + 1;
    p2 = p; p = c;
  }
  return p[b.length];
}
let lastSearch = null;
function searchPeaks(text) {                        // -> { q, rank: Map summit -> 0 (exactly this name) … 5, similar: only similar names found }
  const q = fold(text); if (lastSearch && lastSearch.q === q) return lastSearch;
  const P = D.peaks, rank = new Map(); let similar = false;
  if (q) {
    for (let i = 0; i < N; i++) if (P.nn[i].includes(q)) {
      const nn = P.nn[i]; rank.set(i, !nn.includes(' ' + q) ? 4 : !nn.includes(' ' + q + ' ') ? 3 : nameParts(i).includes(q) ? 0 : nn.startsWith(' ' + q + ' ') ? 1 : 2);
    }
    const words = q.split(' ');
    if (!rank.size && words.length > 1) {           // "Zugspitze Bayern", "Hochkönig Salzburg": each word in the name, the group or the region
      for (let i = 0; i < N; i++) { if (!words.some(w => P.nn[i].includes(' ' + w))) continue;
        const pl = placeNames(i), all = P.nn[i] + fold([pl.g, pl.s, ...arr(P.c[i]).map(c => D.countries[c].n)].join(' ')) + ' ';
        if (words.every(w => all.includes(' ' + w))) rank.set(i, words.some(w => nameParts(i).includes(w)) ? 1 : 3); }
    }
    const tight = q.replace(/ /g, '');
    if (!rank.size && tight.length >= 4) for (let i = 0; i < N; i++) if (P.nn[i].replace(/ /g, '').includes(tight)) rank.set(i, 3);      // "montblanc"
    if (!rank.size && tight.length >= 4) {          // typing errors
      const max = tight.length >= 8 ? 2 : 1;
      for (let i = 0; i < N; i++) { let best = 9; for (const n of nameParts(i)) { best = Math.min(best, typos(tight, n.replace(/ /g, ''), max)); if (n.includes(' ')) for (const w of n.split(' ')) if (w.length >= 4) best = Math.min(best, typos(tight, w, max) + .5); } if (best <= max + .5) rank.set(i, best); }
      similar = rank.size > 0;
    }
  }
  return lastSearch = { q, rank, similar };
}
const byMatch = rank => (a, b) => { const P = D.peaks; return rank.get(a) - rank.get(b) || (P.k[b] & 32) - (P.k[a] & 32) || (P.e[b] ?? -1) - (P.e[a] ?? -1); };
const suggest = (text, n) => { const { rank } = searchPeaks(text); return [...rank.keys()].sort(byMatch(rank)).slice(0, n); };
const aliasText = i => { const al = aliasOf.get(i); if (!al || !lastSearch || !lastSearch.q) return ''; return al.find(a => fold(a).includes(lastSearch.q)) || ''; };
const slug = i => (norm(D.peaks.n[i]).replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-+|-+$/g, '') || 'gipfel') + '-' + D.peaks.id[i];
const peakUrl = i => ROOT + 'gipfel/' + slug(i) + '.html';

/* ---------- filters ---------- */
function fillSelect(sel, items, allLabel) {
  sel.innerHTML = '';
  sel.add(new Option(allLabel, ''));
  items.forEach(([v, label]) => sel.add(new Option(label, v)));
}
function buildFilters() {
  const cc = D.countries.map((c, i) => [i, c.n, c.count]).filter(x => x[2]).sort((a, b) => a[1].localeCompare(b[1], 'de'));
  fillSelect($('country'), cc.map(x => [x[0], `${x[1]} (${fmt.format(x[2])})`]), 'Alle Länder');
  fillStates();
  const gg = D.groups.map((g, i) => [i, g.n, g.count]).filter(x => x[2]).sort((a, b) => a[1].localeCompare(b[1], 'de'));
  const items = gg.map(x => [x[0], `${x[1]} (${fmt.format(x[2])})`]);
  if (D.ungrouped) items.push(['none', `Ohne Zuordnung (${fmt.format(D.ungrouped)})`]);
  fillSelect($('group'), items, 'Alle Gebirgsgruppen');
  const bands = $('bands');
  BANDS.forEach((b, i) => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = b[3] + ' m'; btn.dataset.i = i; btn.setAttribute('aria-pressed', 'false');
    btn.onclick = () => {
      const on = btn.getAttribute('aria-pressed') === 'true';
      $('hmin').value = on || b[0] === 0 ? '' : b[0];
      $('hmax').value = on || b[1] > 9000 ? '' : b[1];
      apply();
    };
    bands.appendChild(btn);
  });
  $('legend').innerHTML = BANDS.map(b => `<span><i style="background:var(${b[2]})"></i>${b[3]} m</span>`).join('') + `<span><i style="background:var(--h4)"></i>Höhe unbekannt</span>`;
}
function fillStates() {
  const c = $('country').value, prev = $('state').value;
  const ss = D.states.map((s, i) => [i, s.n, s.c, s.count]).filter(x => x[3] && (c === '' || x[2] === +c))
    .sort((a, b) => a[1].localeCompare(b[1], 'de'));
  fillSelect($('state'), ss.map(x => [x[0], `${x[1]}${c === '' ? ' · ' + D.countries[x[2]].c : ''} (${fmt.format(x[3])})`]), 'Alle');
  if ([...$('state').options].some(o => o.value === prev)) $('state').value = prev;
}
let sortChosen = false;
function has(v, t) { return Array.isArray(v) ? v.includes(t) : v === t; }
function apply() {
  const P = D.peaks;
  const found = searchPeaks($('q').value), q = found.q, typed = $('q').value.trim();
  const hmin = $('hmin').value === '' ? null : +$('hmin').value;
  const hmax = $('hmax').value === '' ? null : +$('hmax').value;
  const c = $('country').value === '' ? null : +$('country').value;
  const s = $('state').value === '' ? null : +$('state').value;
  const gv = $('group').value;
  const g = gv === '' ? null : gv === 'none' ? -1 : +gv;
  const kind = $('kind').value;
  const bk = $('book').value, rad = me && $('radius').value ? +$('radius').value : null;
  const out = [];
  for (let i = 0; i < N; i++) {
    const e = P.e[i];
    if (rad != null && distKm[i] > rad) continue;
    if (bk) { const d = book.done[P.id[i]] != null; if (bk === 'done' ? !d : bk === 'todo' ? d : !book.wish[P.id[i]]) continue; }
    if (hmin != null && (e == null || e < hmin)) continue;
    if (hmax != null && (e == null || e > hmax)) continue;
    if (c != null && !has(P.c[i], c)) continue;
    if (s != null && !has(P.s[i], s)) continue;
    if (g != null && !has(P.g[i], g)) continue;
    if (kind !== '' && (kind === 'none' ? (P.k[i] & 31) !== 0 : !(P.k[i] & (1 << +kind)))) continue;
    if (typed && !found.rank.has(i)) continue;
    out.push(i);
  }
  // with a name typed in, the best matches come first unless another order was chosen
  const rel = $('sort').querySelector('[value=rel]'); rel.hidden = rel.disabled = !typed;
  if (typed && $('sort').value === 'hd' && !sortChosen) $('sort').value = 'rel'; else if (!typed && $('sort').value === 'rel') $('sort').value = 'hd';
  const sort = $('sort').value;
  if (sort === 'rel') out.sort(byMatch(found.rank)); else if (sort === 'near' && me) out.sort((a, b) => distKm[a] - distKm[b]);
  else if (sort === 'hd' || sort === 'near') out.sort((a, b) => (P.e[b] ?? -1) - (P.e[a] ?? -1));
  else if (sort === 'ha') out.sort((a, b) => (P.e[a] ?? 1e9) - (P.e[b] ?? 1e9));
  else { const col = new Intl.Collator('de'); out.sort((a, b) => col.compare(P.n[a], P.n[b])); }
  idx = out;
  $('similar').hidden = !(typed && found.similar && out.length);
  $('count').textContent = fmt.format(out.length) + (out.length === N ? '' : ' von ' + fmt.format(N));
  $('fdone').textContent = out.length ? `${fmt.format(out.length)} Gipfel anzeigen` : 'Keine Gipfel – Filter anpassen';
  $('reset').hidden = !(typed || hmin != null || hmax != null || c != null || s != null || g != null || kind !== '' || bk || rad != null);
  const nAct = [hmin != null || hmax != null, c != null, s != null, g != null, kind !== '', !!bk, rad != null].filter(Boolean).length;
  $('fcount').hidden = !nAct; $('fcount').textContent = nAct;
  [...$('bands').children].forEach(btn => {
    const b = BANDS[+btn.dataset.i];
    btn.setAttribute('aria-pressed', String((hmin ?? 0) === b[0] && (hmax ?? 9999) === b[1]));
  });
  $('list').scrollTop = 0;
  renderList();
  if (peakLayer) peakLayer.redraw();
}
function fitToFilter() {
  if (!map || !idx.length || idx.length === N) return;
  const P = D.peaks; let a = 90, b = 180, c = -90, d = -180;
  for (const i of idx) { const la = P.la[i], lo = P.lo[i]; if (la < a) a = la; if (la > c) c = la; if (lo < b) b = lo; if (lo > d) d = lo; }
  const cover = MOBILE() ? Math.min(sheetPx($('app').dataset.sheet || 'half'), $('mapwrap').clientHeight - 120) : 0;
  map.fitBounds([[a, b], [c, d]], { paddingTopLeft: [30, 30], paddingBottomRight: [30, 30 + Math.max(0, cover)], maxZoom: 13 });
}

/* ---------- list (windowed) ---------- */
function placeNames(i) {
  const P = D.peaks;
  const g = arr(P.g[i]).map(x => D.groups[x].n).join(' / ');
  const s = arr(P.s[i]).map(x => D.states[x].n).join(' / ');
  const c = arr(P.c[i]).map(x => D.countries[x].n).join(' / ');
  return { g, s, c };
}
function renderList() {
  const list = $('list'), spacer = $('spacer');
  spacer.style.height = idx.length * ROW + 'px';
  if (!idx.length) {
    const typed = $('q').value.trim(), other = !$('fcount').hidden, lowHigh = $('hmin').value !== '' && $('hmax').value !== '' && +$('hmin').value > +$('hmax').value;
    spacer.innerHTML = `<div class="empty">${lowHigh ? 'Die Mindesthöhe liegt über der Maximalhöhe. Tausche die beiden Werte.' : typed && !searchPeaks(typed).rank.size ? `Kein Gipfel mit dem Namen „${esc(typed)}“ gefunden. Prüfe die Schreibweise oder gib nur einen Teil des Namens ein. Erfasst sind nur Gipfel in den Alpen.`
      : other ? 'Kein Gipfel passt zu diesen Filtern. Ändere einen Filter oder setze sie zurück.' : 'Kein Gipfel gefunden.'}</div>`; return; }
  const top = list.scrollTop, h = list.clientHeight || 600;
  const from = Math.max(0, Math.floor(top / ROW) - 6), to = Math.min(idx.length, Math.ceil((top + h) / ROW) + 6);
  const P = D.peaks, typedQ = !!$('q').value.trim(); let html = '';
  for (let k = from; k < to; k++) {
    const i = idx[k], e = P.e[i], pl = placeNames(i);
    const subl = [me ? km(distKm[i]) : '', typedQ ? aliasText(i) : '', pl.g, pl.s || pl.c].filter(Boolean).join(' · ') || '–';
    const mk = book.done[P.id[i]] != null ? '<span class="mk done" title="Bestiegen">✓</span>' : book.wish[P.id[i]] ? '<span class="mk" title="Wunschliste">☆</span>' : '';
    html += `<button type="button" class="row${i === selected ? ' sel' : ''}" data-i="${i}" style="top:${k * ROW}px">` +
      `<span class="dot" style="background:${colorOf(e)}"></span>` +
      `<span class="nm"><b>${mk}${esc(P.n[i])}</b><small>${esc(subl)}</small></span>` +
      `<span class="el">${e == null ? '–' : fmt.format(e)}<i>m</i></span></button>`;
  }
  spacer.innerHTML = html;
}
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* ---------- detail ---------- */
function dms(v, pos, neg) {
  const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = ((a - d) * 60 - m) * 60;
  return `${d}° ${String(m).padStart(2, '0')}′ ${s.toFixed(1).padStart(4, '0')}″ ${v >= 0 ? pos : neg}`;
}
/* ---------- Camptocamp route titles: common French, Italian and English terms in German ---------- */
// Translates the common French, Italian and English terms in Camptocamp route titles into German.
const DIRS = { N: 'Nord', S: 'Süd', E: 'Ost', W: 'West', O: 'West', NE: 'Nordost', NO: 'Nordwest', NW: 'Nordwest', SE: 'Südost', SO: 'Südwest', SW: 'Südwest' };
const NOUNS = { face: ['wand', 'die'], paroi: ['wand', 'die'], parete: ['wand', 'die'], 'arête': ['grat', 'den'], arete: ['grat', 'den'], 'crête': ['grat', 'den'], cresta: ['grat', 'den'], ridge: ['grat', 'den'],
  versant: ['flanke', 'die'], versante: ['flanke', 'die'], flanc: ['flanke', 'die'], couloir: ['rinne', 'die'], canale: ['rinne', 'die'], canalone: ['rinne', 'die'], gully: ['rinne', 'die'],
  pilier: ['pfeiler', 'den'], pilastro: ['pfeiler', 'den'], 'éperon': ['sporn', 'den'], sperone: ['sporn', 'den'], spigolo: ['kante', 'die'], glacier: ['gletscher', 'den'], ghiacciaio: ['gletscher', 'den'] };
const NOUN = Object.keys(NOUNS).join('|'), DIR = Object.keys(DIRS).sort((a, b) => b.length - a.length).join('|');
const ART = "(?:le |la |les |l'|l’|il |lo |i |gli |the )?";
function deTitle(t) {
  let s = ' ' + t.trim() + ' ';
  const compound = (noun, dir) => DIRS[dir] + NOUNS[noun.toLowerCase()][0];
  // "par le versant SE" -> "über die Südostflanke"
  s = s.replace(new RegExp(`\\b(?:par|per|via)\\s+${ART}(${NOUN})\\s+(${DIR})(?![\\wÀ-ÿ])`, 'giu'), (m, n, d) => DIRS[d] ? ` über ${NOUNS[n.toLowerCase()][1]} ${compound(n, d)}` : m);
  // "Face N", "l'arête SW" -> "Nordwand", "Südwestgrat"
  s = s.replace(new RegExp(`(^|[\\s(\\-–>])${ART}(${NOUN})\\s+(${DIR})(?![\\wÀ-ÿ])`, 'giu'), (m, pre, n, d) => DIRS[d] ? pre + compound(n, d) : m);
  // English "SW ridge", "N face"
  s = s.replace(new RegExp(`(^|\\s)(${DIR})\\s+(face|ridge|gully|couloir)\\b`, 'gu'), (m, pre, d, n) => pre + compound(n, d));
  // "Arête du Hörnli" -> "Hörnligrat", "Couloir Coolidge" -> "Coolidge-Rinne"
  s = s.replace(/(^|[\s(])(?:l'|l’)?([Aa]rête|[Cc]resta|[Cc]rête)\s+(?:du |de la |des |de l'|del |della |dei )([A-ZÄÖÜ][\wäöüß]+)(?=[\s,.)]|$)/gu, (m, pre, n, x) => pre + x + 'grat');
  s = s.replace(/(^|\s)([Cc]ouloir|[Cc]anale)\s+([A-Z][\wäöüß]+)(?=[\s,.)]|$)/gu, (m, pre, n, x) => DIRS[x] ? m : pre + x + '-Rinne');
  const rep = [
    [/\b(?:voie|via) normale\b/giu, 'Normalweg'], [/\bitinéraire normal(?:e)?\b/giu, 'Normalweg'], [/\b(?:normal|standard) (?:route|ascent)\b/giu, 'Normalweg'],
    [/\btravers(?:ée|ata|e)\b/giu, 'Überschreitung'], [/\btravers(?:ées|ate)\b/giu, 'Überschreitungen'],
    [/(^|\s)en boucle\b/giu, '$1Rundtour'], [/\b(?:boucle|giro ad anello|anello|circuit|loop)\b/giu, 'Rundtour'],
    [/\bretour par\b/giu, 'Rückweg über'], [/\b(?:descente par|discesa per|discesa da)\b/giu, 'Abstieg über'], [/\b(?:montée par|salita per|salita da)\b/giu, 'Aufstieg über'],
    [/\bdepuis (?:le |la |les |l'|l’)?/giu, 'von '], [/\b(?:dalla|dallo|dal|dai|dagli|dall'|dall’) ?/gu, 'von '], [/(^|\s)da (?=[A-ZÄÖÜ])/gu, '$1von '], [/\bfrom\b/giu, 'von'],
    [/\bpar (?:le |la |les |l'|l’)?/giu, 'über '], [/\bper (?:il |la |lo |le |i |gli |l'|l’)?/giu, 'über '],
    [/\b(?:hiver|inverno)\b/giu, 'Winter'], [/(^|\s)été(?=\s|$)/giu, '$1Sommer'], [/\bdirecte\b/giu, 'Direkte'], [/\bintégrale\b/giu, 'Integrale'],
    [/ (?:et|ed) /gu, ' und '], [/\s+/g, ' ']
  ];
  for (const [re, to] of rep) s = s.replace(re, to);
  s = s.trim();
  return s ? s[0].toUpperCase() + s.slice(1) : t;
}

/* ---------- ways and routes to the summit ---------- */
const KINDS = ['Wandern', 'Hochalpin', 'Klettersteig', 'Skitour'];
const KIND_HINT = ['Wanderwege und -routen bis T3 oder ohne Schwierigkeitsangabe', 'Alpinwanderwege T4–T6, Hochtouren und Klettereien', 'Gesicherte Steige mit Drahtseil, Klettersteigset nötig', 'Skitouren und Schneeschuhrouten im Winter'];
const gradeLabel = (cat, grade, vf) => [grade ? 'T' + grade : '', vf === '0' ? 'gesicherter Steig' : vf ? 'Klettersteig-Skala ' + vf + ' von 6' : ''].filter(Boolean).join(' · ');
function routesHtml(i, d) {
  if (HOSTED) return routesHostedHtml(i, d);
  const P = D.peaks, osm = [[], [], [], []], c2c = [[], [], [], []];
  (d.rt || []).forEach(([rel, rname, cat, grade, vf]) => {
    const x = [rel, rname];
    osm[cat].push(`<li><a href="https://hiking.waymarkedtrails.org/#route?id=${x[0]}" target="_blank" rel="noopener">${esc(x[1] || 'Markierte Route ohne Namen')}</a>` +
      (HOSTED ? `<button type="button" class="onmap" data-rel="${x[0]}">Auf Karte</button>` : '') +
      `<small>markierte Route${gradeLabel(cat, grade, vf) ? ' · ' + gradeLabel(cat, grade, vf) : ''}</small></li>`);
  });
  (d.ap || []).forEach(([cat, grade, vf, name]) => {
    osm[cat].push(`<li>${esc(name || (cat === 2 ? 'Klettersteig ohne Namen' : 'Weg ohne Namen'))}<small>${gradeLabel(cat, grade, vf) || 'ohne Schwierigkeitsangabe'}</small></li>`);
  });
  (d.cc || []).forEach(([id, title, cat, act, rating, up]) => {
    c2c[cat].push(`<li><a href="https://www.camptocamp.org/routes/${id}" target="_blank" rel="noopener"${title && deTitle(title) !== title.trim() ? ` title="Originaltitel: ${esc(title)}"` : ''}>${esc(title ? deTitle(title) : 'Route ohne Namen')}</a>` +
      `<small>${[D.c2cActs[act], rating, up ? fmt.format(up) + ' Hm Aufstieg' : ''].filter(Boolean).map(esc).join(' · ')}</small></li>`);
  });
  const near = d.nr || [], total = osm.concat(c2c).reduce((s, g) => s + g.length, 0);
  let out = `<section class="ways"><h3 class="h3">Wege und Routen auf den Gipfel</h3>`;
  if (!total && !near.length) out += `<p class="note">Weder in OpenStreetMap noch bei Camptocamp ist ein Weg oder eine Route zu diesem Gipfel erfasst. Das heißt meist: wegloser Anstieg oder ein selten besuchter Nebengipfel.</p>`;
  KINDS.forEach((kind, cat) => {
    const n = osm[cat].length + c2c[cat].length;
    if (!n) return;
    const moreOsm = osm[cat].length - 15, moreC = c2c[cat].length - 8;
    out += `<div class="kind"><div class="kh"><span class="kb k${cat}">${kind}</span><small>${KIND_HINT[cat]}</small></div><ul class="rts">` +
      osm[cat].slice(0, 15).join('') + (moreOsm > 0 ? `<li>und ${moreOsm} weitere Wege</li>` : '') +
      c2c[cat].slice(0, 8).join('') + (moreC > 0 ? `<li><a href="https://www.camptocamp.org/waypoints/${d.cw}" target="_blank" rel="noopener">${moreC} weitere Routen bei Camptocamp</a></li>` : '') + `</ul></div>`;
  });
  if (near.length) out += `<div class="kind"><div class="kh"><span class="kb kn">In Gipfelnähe</span><small>Diese Wege führen nicht bis zum Gipfel, das letzte Stück ist weglos</small></div><ul class="rts">` +
    near.map(([dist, cat, grade, vf, name]) => `<li>${esc(name || 'Weg ohne Namen')}<small>${dist} m vom Gipfel entfernt · ${KINDS[cat]}${gradeLabel(cat, grade, vf) ? ' · ' + gradeLabel(cat, grade, vf) : ''}</small></li>`).join('') + `</ul></div>`;
  if (d.fw) out += `<p class="note fw"><b>Fernwanderwege über den Gipfel:</b> ${d.fw.map(esc).join(' · ')}. Sie führen nur hier vorbei und sind deshalb nicht als Aufstieg aufgeführt.</p>`;
  if (total || near.length) out += `<p class="note">Markierte Routen sind nur aufgeführt, wenn sie bis zum Gipfel führen; Fernwanderwege, die nur vorbeiführen, stehen gesondert. Wege und markierte Routen: OpenStreetMap, mit der Schwierigkeit des Abschnitts am Gipfel (SAC-Wanderskala T1–T6). ` +
    `Hochtouren, Klettereien, Skitouren und weitere Routen: <a href="https://www.camptocamp.org/" target="_blank" rel="noopener">Camptocamp.org</a> (CC BY-SA 3.0), Schwierigkeit dort nach Alpinskala von F (leicht) bis ED (extrem schwierig). ` +
    `Die Angaben stammen von Freiwilligen und können fehlen oder veraltet sein.</p>`;
  return out + '</section>';
}

const ccItem = ([id, title, cat, act, rating, up]) => `<li><a href="https://www.camptocamp.org/routes/${id}" target="_blank" rel="noopener"${title && deTitle(title) !== title.trim() ? ` title="Originaltitel: ${esc(title)}"` : ''}>${esc(title ? deTitle(title) : 'Route ohne Namen')}</a>` +
  `<small>${[D.c2cActs[act], rating, up ? fmt.format(up) + ' Hm Aufstieg' : ''].filter(Boolean).map(esc).join(' · ')}</small></li>`;
const NORMAL = /normal|voie normale|via normale|ordinaire|normale/i;
function routesHostedHtml(i, d) {
  let out = `<section class="ways ascent"><h3 class="h3">Aufstiege vom Parkplatz</h3><div id="asclist" aria-live="polite"><p class="note">Wege zum Gipfel werden berechnet …</p></div></section>` +
    `<section class="ways" id="trackbox"><h3 class="h3">Touren von Nutzern</h3><div id="tracklist" aria-live="polite"><p class="note">Tracks werden geladen …</p></div><div id="trackup"></div></section>`;
  const cc = (d.cc || []).map((c, k) => [c, k]).sort((a, b) => (NORMAL.test(b[0][1]) - NORMAL.test(a[0][1])) || a[1] - b[1]).map(x => x[0]);
  if (cc.length) out += `<section class="ways"><h3 class="h3">Hochtouren, Klettereien und Skitouren</h3><ul class="rts">${cc.slice(0, 5).map(ccItem).join('')}` +
    (cc.length > 5 ? `<li><a href="https://www.camptocamp.org/waypoints/${d.cw}" target="_blank" rel="noopener">Alle ${cc.length} Routen bei Camptocamp</a></li>` : '') + `</ul>` +
    `<p class="note">Beschreibungen von <a href="https://www.camptocamp.org/" target="_blank" rel="noopener">Camptocamp.org</a> (CC BY-SA 3.0), Normalwege zuerst; Schwierigkeit nach Alpinskala von F (leicht) bis ED (extrem schwierig).</p></section>`;
  if (d.fw) out += `<p class="note fw"><b>Fernwanderwege über den Gipfel:</b> ${d.fw.map(esc).join(' · ')}. Sie führen nur hier vorbei und sind deshalb nicht als Aufstieg aufgeführt.</p>`;
  return out;
}
/* ---------- paths around the summits: our own files in data/w, built from OpenStreetMap by scripts/build_ways.py ---------- */
const WAY_KINDS = ['path', 'footway', 'track', 'via_ferrata', 'steps', 'bridleway', 'pedestrian', 'service', 'unclassified', 'residential', 'living_street', 'tertiary', 'secondary', 'primary'];
const SAC = { strolling: 1, hiking: 1, mountain_hiking: 2, demanding_mountain_hiking: 3, alpine_hiking: 4, demanding_alpine_hiking: 5, difficult_alpine_hiking: 6 };
const SAC_NAME = ['', 'hiking', 'mountain_hiking', 'demanding_mountain_hiking', 'alpine_hiking', 'demanding_alpine_hiking', 'difficult_alpine_hiking'];
const trailCache = new Map();
let trailLayer, hiLayer, trailsFor = -1, hiFor = -1;
function decodeLine(s) {                            // encoded polyline, 5 decimals
  const ll = []; let k = 0, la = 0, lo = 0;
  const next = () => { let r = 0, sh = 0, b; do { b = s.charCodeAt(k++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
  while (k < s.length) { la += next(); lo += next(); ll.push([la / 1e5, lo / 1e5]); }
  return ll;
}
const wayTileXY = (la, lo) => { const n = 2 ** 11, s = Math.sin(la * Math.PI / 180); return [Math.floor((lo + 180) / 360 * n), Math.floor((0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n)]; };
function wayTilesNear([la, lo], m) {                // names of the tiles within m metres of a point
  const dy = m / 111200, dx = dy / Math.cos(la * Math.PI / 180), [x0, y0] = wayTileXY(la + dy, lo - dx), [x1, y1] = wayTileXY(la - dy, lo + dx), out = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) out.push(x + '-' + y);
  return out;
}
const wayTiles = new Map();
function wayTile(key) {
  if (!wayTiles.has(key)) {
    const p = fetch(ROOT + 'data/w/' + key + '.json').then(async r => {
      if (r.status === 404) return { ways: [], parks: [], rels: new Map() };      // no summit near this tile
      if (!r.ok) throw new Error(r.status);
      const t = await r.json();
      const ways = t.w.map(([id, k, grade, vf, fl, nm, line]) => ({ id, h: WAY_KINDS[k], grade, vf, fer: !!(fl & 1), marked: !!(fl & 2), name: t.n[nm], ll: decodeLine(line) }));
      return { ways, parks: t.p.map(([nm, la, lo]) => ({ name: t.n[nm], p: [la, lo], kind: 0 })), rels: new Map(Object.entries(t.r).map(([rel, [ix, tiles]]) => [+rel, { ids: ix.map(x => ways[x].id), tiles: tiles.split(' ') }])) };
    });
    wayTiles.set(key, p); p.catch(() => wayTiles.delete(key));
    if (wayTiles.size > 40) wayTiles.delete(wayTiles.keys().next().value);          // keep the memory of phones free
  }
  return wayTiles.get(key);
}
async function loadWays(keys, rels = []) {          // the tiles, plus those the given routes run through -> { ways, parks, members: route -> Set of way ids }
  const have = new Map(), get = async ks => { for (const [k, t] of await Promise.all([...new Set(ks)].filter(k => !have.has(k)).map(async k => [k, await wayTile(k)]))) have.set(k, t); };
  await get(keys);
  const more = []; have.forEach(t => rels.forEach(r => { const x = t.rels.get(r); if (x) more.push(...x.tiles); }));
  await get(more.slice(0, 200).filter((k, i, a) => a.indexOf(k) === i).slice(0, 24));
  const ways = new Map(), members = new Map(), parks = [];
  have.forEach(t => { t.ways.forEach(w => { if (!ways.has(w.id)) ways.set(w.id, w); }); parks.push(...t.parks);
    rels.forEach(r => { const x = t.rels.get(r); if (!x) return; if (!members.has(r)) members.set(r, new Set()); x.ids.forEach(id => members.get(r).add(id)); }); });
  return { ways: [...ways.values()], parks, members };
}
const nearAny = (ll, pts, m) => { const dy = m / 111200; return pts.some(p => { const dx = dy / Math.cos(p[0] * Math.PI / 180); return ll.some(q => Math.abs(q[0] - p[0]) < dy && Math.abs(q[1] - p[1]) < dx && metres(p, q) < m); }); };
function trailMsg(text) { const el = $('tmsg'); el.hidden = !text; el.textContent = text; }
function clearTrails() { trailsFor = -1; if (trailLayer) { trailLayer.clearLayers(); showAllTrails(); } if ($('tlegend')) { trailMsg(''); $('tlegend').hidden = true; } }
async function fetchTrails(i) {                     // -> { ways: [{ id, t: tags, ll }], marked: Set of way ids }
  const top = [D.peaks.la[i], D.peaks.lo[i]], { ways } = await loadWays(wayTilesNear(top, 2000));
  const near = ways.filter(w => WAY_KINDS.indexOf(w.h) < 5 && nearAny(w.ll, [top], 2000));
  return { marked: new Set(near.filter(w => w.marked).map(w => w.id)), ways: near.map(w => ({ id: w.id, t: { highway: w.h, sac_scale: SAC_NAME[w.grade], via_ferrata_scale: w.vf, name: w.name }, ll: w.ll })) };
}
function drawTrails(data) {
  trailLayer.clearLayers();
  const lines = [];
  for (const w of data.ways) {
    const t = w.t, g = Math.max(0, ...(t.sac_scale || '').split(';').map(v => SAC[v.trim()] || 0));
    const cat = t.highway === 'via_ferrata' || t.via_ferrata_scale ? 2 : g >= 4 ? 1 : 0, track = t.highway === 'track' && !g, on = !!data.marked && data.marked.has(w.id);
    const label = [t.name, track ? 'Fahrweg' : '', g ? 'T' + g : '', cat === 2 ? 'Klettersteig' + (t.via_ferrata_scale ? ' ' + t.via_ferrata_scale : '') : '', on ? 'markierte Route' : ''].filter(Boolean).join(' · ') || 'Weg ohne Angaben';
    lines.push({ ll: w.ll, track, label, rank: cat * 10 + g + (on ? 5 : 0),
      style: { color: cssColors[cat === 2 ? '--tk' : cat === 1 ? '--ta' : track ? '--tt' : '--tw'], weight: (track ? 1.8 : 2.6) + (on ? 1.6 : 0), opacity: .95, dashArray: !g && !cat && !track && !on ? '5 5' : null } });
  }
  lines.sort((x, y) => x.rank - y.rank);
  lines.forEach(l => { if (!l.track) L.polyline(l.ll, { color: cssColors['--surface'], weight: l.style.weight + 2.4, opacity: .85, interactive: false }).addTo(trailLayer); });
  lines.forEach(l => L.polyline(l.ll, l.style).bindTooltip(l.label, { sticky: true }).addTo(trailLayer));
  trailMsg(''); const el = $('tlegend'); el.hidden = false;
  el.innerHTML = lines.length ? `<span><i class="ln" style="background:var(--tw)"></i>Wandern</span><span><i class="ln" style="background:var(--ta)"></i>Hochalpin T4–T6</span>` +
    `<span><i class="ln" style="background:var(--tk)"></i>Klettersteig</span><span><i class="ln" style="background:var(--tt)"></i>Fahrweg</span><span>${data.marked ? 'dick = markierte Route' : 'markierte Routen werden geladen …'}</span>` : 'Im Umkreis von 2 km ist kein Weg erfasst.';
}
async function loadTrails(i) {
  if (!HOSTED || !map || trailsFor === i || !$('map').clientWidth) return;      // on phones the map loads once it is opened
  trailsFor = i; trailLayer.clearLayers(); if (hiFor !== i) showAllTrails(); trailMsg('Wege um den Gipfel werden geladen …');
  let data = trailCache.get(i);
  if (!data) {
    try { data = await fetchTrails(i); trailCache.set(i, data); }
    catch (err) {
      const rec = await offGet(D.peaks.id[i]);        // no network: the paths saved with the summit
      if (rec && rec.trails) { data = { ways: rec.trails.ways, marked: rec.trails.marked ? new Set(rec.trails.marked) : new Set() }; trailCache.set(i, data); }
      else { if (trailsFor === i) { trailsFor = -1; trailMsg('Die Wege um den Gipfel konnten gerade nicht geladen werden.'); } return; }
    }
  }
  const current = () => trailsFor === i && selected === i;
  if (!current()) return;
  drawTrails(data);
}
async function showRouteOnMap(rel, btn) {
  const i = selected; if (i < 0 || !map) return;
  const P = D.peaks, la = P.la[i], lo = P.lo[i];
  btn.disabled = true; btn.textContent = 'Lädt …';
  try {
    const t = await loadWays(wayTilesNear([la, lo], 2000), [+rel]), set = t.members.get(+rel) || new Set();
    const ll = t.ways.filter(w => set.has(w.id)).map(w => w.ll);
    if (!ll.length) throw new Error('empty');
    setView('map'); hiLayer.clearLayers(); hiFor = i;
    if (map.hasLayer(trailLayer)) map.removeLayer(trailLayer);      // only this route
    L.polyline(ll, { color: cssColors['--surface'], weight: 9, opacity: .9, interactive: false }).addTo(hiLayer);
    const line = L.polyline(ll, { color: cssColors['--accent'], weight: 4.5, interactive: false }).addTo(hiLayer);
    map.fitBounds(line.getBounds(), { padding: [30, 30], maxZoom: 14 });
    btn.textContent = 'Auf Karte';
  } catch (err) { btn.textContent = 'Gerade nicht verfügbar'; setTimeout(() => { btn.textContent = 'Auf Karte'; }, 2500); }
  btn.disabled = false;
}
/* ---------- ascents from the car park: routed in the browser on the OpenStreetMap path network around the summit ---------- */
const NET_H = ['path', 'footway', 'track', 'via_ferrata', 'steps', 'bridleway', 'pedestrian', 'service', 'unclassified', 'residential', 'living_street', 'tertiary', 'secondary', 'primary'];
const ROADF = { service: 1.3, unclassified: 1.3, residential: 1.3, living_street: 1.2, tertiary: 2.5, secondary: 5, primary: 8, gap: 3 };   // cost factors per metre
function metres(a, b) {
  const k = Math.PI / 180, x = (b[1] - a[1]) * k * Math.cos((a[0] + b[0]) / 2 * k), y = (b[0] - a[0]) * k;
  return Math.hypot(x, y) * 6371000;
}
function buildNet(list) {
  const ids = new Map(), pts = [], adj = [], ways = [];
  const vert = p => { const k = p[0] + ',' + p[1]; let x = ids.get(k); if (x === undefined) { x = pts.length; ids.set(k, x); pts.push(p); adj.push([]); } return x; };
  for (const w of list) {
    const ll = w.ll; if (ll.length < 2) continue;
    const wi = ways.length, way = { id: w.id, h: w.h, grade: w.grade, vf: w.vf, fer: w.fer, name: w.name, len: 0 };
    ways.push(way);
    let a = vert(ll[0]);
    for (let k = 1; k < ll.length; k++) {
      const b = vert(ll[k]), d = metres(ll[k - 1], ll[k]); way.len += d;
      if (a !== b) { adj[a].push(b, wi, d); adj[b].push(a, wi, d); }
      a = b;
    }
  }
  // short gaps in the mapping: join each dead end to the nearest point of another way within 60 m (counted as pathless)
  const gap = ways.length; ways.push({ id: 0, h: 'gap', grade: 0, vf: '', fer: false, name: '', len: 0 });
  const cell = new Map(), key = (la, lo) => Math.floor(la * 2000) + ':' + Math.floor(lo * 1400);
  pts.forEach((p, v) => { const k = key(p[0], p[1]); if (!cell.has(k)) cell.set(k, []); cell.get(k).push(v); });
  for (let v = 0; v < pts.length; v++) {
    if (adj[v].length !== 3) continue;               // exactly one neighbour: a dead end
    const p = pts[v], own = adj[v][1]; let best = -1, bd = 60;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      for (const u of cell.get(Math.floor(p[0] * 2000) + a + ':' + (Math.floor(p[1] * 1400) + b)) || []) {
        if (u === v || u === adj[v][0]) continue;
        const au = adj[u]; let mine = false; for (let j = 1; j < au.length; j += 3) if (au[j] === own) mine = true;
        if (mine) continue;
        const d = metres(p, pts[u]); if (d < bd) { bd = d; best = u; }
      }
    }
    if (best >= 0) { adj[v].push(best, gap, bd); adj[best].push(v, gap, bd); }
  }
  return { pts, adj, ways };
}
function nearestVert(net, p) {
  let best = -1, bd = Infinity;
  for (let v = 0; v < net.pts.length; v++) { const q = net.pts[v]; if (Math.abs(q[0] - p[0]) > .01 || Math.abs(q[1] - p[1]) > .015) continue; const d = metres(p, q); if (d < bd) { bd = d; best = v; } }
  return [best, bd];
}
function dijkstra(net, s, factor) {               // factor(way) -> cost per metre, Infinity = not allowed
  const n = net.pts.length, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1), via = new Int32Array(n).fill(-1);
  const f = net.ways.map(factor), hk = [], hv = [];
  const push = (k, v) => { let i = hk.length; hk.push(k); hv.push(v); while (i > 0) { const p = (i - 1) >> 1; if (hk[p] <= k) break; hk[i] = hk[p]; hv[i] = hv[p]; i = p; } hk[i] = k; hv[i] = v; };
  const pop = () => { const v = hv[0], k = hk.pop(), x = hv.pop(); let i = 0; const m = hk.length; if (m) { while (true) { let c = 2 * i + 1; if (c >= m) break; if (c + 1 < m && hk[c + 1] < hk[c]) c++; if (hk[c] >= k) break; hk[i] = hk[c]; hv[i] = hv[c]; i = c; } hk[i] = k; hv[i] = x; } return v; };
  if (s < 0) return { dist, prev, via };          // nothing near enough to start from
  dist[s] = 0; push(0, s);
  while (hk.length) {
    const k0 = hk[0], u = pop(); if (k0 > dist[u]) continue;
    const a = net.adj[u];
    for (let j = 0; j < a.length; j += 3) {
      const c = f[a[j + 1]]; if (c === Infinity) continue;
      const nd = dist[u] + a[j + 2] * c, v = a[j];
      if (nd < dist[v]) { dist[v] = nd; prev[v] = u; via[v] = a[j + 1]; push(nd, v); }
    }
  }
  return { dist, prev, via };
}
const demTiles = new Map();
function demTile(k) {
  if (!demTiles.has(k)) demTiles.set(k, new Promise((res, rej) => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.drawImage(im, 0, 0); res(g.getImageData(0, 0, 256, 256).data); };
    im.onerror = () => { demTiles.delete(k); rej(new Error('dem')); };
    im.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${k}.png`;
  }));
  return demTiles.get(k);
}
function heights(pts) {                            // terrain height (Mapzen terrain tiles, about 15 m per pixel) at each point
  const n = 2 ** 13;
  return Promise.all(pts.map(async ([la, lo]) => {
    const s = Math.sin(la * Math.PI / 180), x = (lo + 180) / 360 * n, y = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n;
    const tx = Math.floor(x), ty = Math.floor(y), d = await demTile(`13/${tx}/${ty}`);
    const o = (Math.min(255, Math.floor((y - ty) * 256)) * 256 + Math.min(255, Math.floor((x - tx) * 256))) * 4;
    return d[o] * 256 + d[o + 1] + d[o + 2] / 256 - 32768;
  }));
}
async function climb(ll) {                         // -> { up, down, h } with walking time after DIN 33466
  const pts = [ll[0]];
  for (let k = 1; k < ll.length; k++) {
    const a = ll[k - 1], b = ll[k], d = metres(a, b), m = Math.floor(d / 30);
    for (let j = 1; j <= m; j++) pts.push([a[0] + (b[0] - a[0]) * j / (m + 1), a[1] + (b[1] - a[1]) * j / (m + 1)]);
    pts.push(b);
  }
  const z = await heights(pts);
  let up = 0, down = 0, ref = z[0];
  for (const h of z) { if (h - ref > 8) { up += h - ref; ref = h; } else if (ref - h > 8) { down += ref - h; ref = h; } }
  return { up: Math.round(up), down: Math.round(down), start: Math.round(z[0]), trk: pts.map((p, k) => [p[0], p[1], Math.round(z[k])]) };
}
const hm = h => { const m = Math.round(h * 60 / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') + ' min' : ''); };
const dinHours = (km, up, down) => { const th = km / 4, tv = up / 300 + down / 500; return Math.max(th, tv) + Math.min(th, tv) / 2; };
const ascents = new Map();
let ascList = [], trackList = [], selKey = '';
function loadAscents(i, d) {
  if (!$('asclist')) return;
  let p = ascents.get(i);
  if (!p) { p = computeAscents(i, d); ascents.set(i, p); p.catch(() => ascents.delete(i)); }
  p.then(r => { if (selected === i) renderAscents(i, d, r); }, async () => {
    const rec = await offGet(D.peaks.id[i]);          // no network: the ascents saved with the summit
    if (selected !== i) return;
    if (rec && rec.asc) { ascents.set(i, Promise.resolve(rec.asc)); renderAscents(i, d, rec.asc); } else renderAscError(i, d); });
  loadTracks(i);
}
const startName = (s, h) => s.name || (s.kind ? START_KIND[s.kind] : 'Parkplatz') + (h ? ' auf ' + fmt.format(Math.round(h / 10) * 10) + ' m' : ' ohne Namen');
function ascTitle(x) { return x.type === 'normal' || x.type === 'zu' || x.type === 'hut' ? x.name : x.type === 'rel' ? (x.name || 'Markierte Route ohne Namen') : (x.name || 'Klettersteig ohne Namen'); }
const factsHtml = x => `<span class="ascfacts"><span>${n1(x.km)} km</span>${x.up != null ? `<span>↑ ${fmt.format(x.up)} Hm</span>` : ''}${x.down > 30 ? `<span>↓ ${fmt.format(x.down)} Hm</span>` : ''}<span>${x.up != null ? hm(x.h) : ''}</span></span>`;
function renderAscents(i, d, r) {
  const box = $('asclist'); if (!box) return;
  ascList = r.list; if (selKey.startsWith('a:')) selKey = '';
  if (!r.list.length) {
    const nr = d.nr && d.nr[0];
    box.innerHTML = `<p class="note">${r.why === 'noway' ? 'In OpenStreetMap führt kein Weg bis zum Gipfel' + (nr ? ` (der nächste endet etwa ${nr[0]} m entfernt)` : '') + '. Der Gipfel ist weglos oder nur über Gletscher, Fels oder Klettereien erreichbar.'
      : r.why === 'island' ? 'Die Wege am Gipfel sind in OpenStreetMap nicht durchgehend bis ins Tal eingetragen; meist liegt dazwischen ein Gletscher, Fels oder Kletterei.'
      : 'Im Umkreis von etwa 6 km ist kein öffentlicher Parkplatz mit Weg zum Gipfel erfasst.'}${d.cc ? ' Hochtouren und Kletterrouten findest du unten.' : ''}</p>` + restHtml(r.rest);
    box.querySelectorAll('.onmap[data-rel]').forEach(b => { b.onclick = () => showRouteOnMap(b.dataset.rel, b); });
    return;
  }
  const onlyZu = r.list.every(x => x.type === 'zu'), nr = d.nr && d.nr[0];
  const intro = onlyZu ? (r.why === 'noway' ? 'In OpenStreetMap führt kein Weg bis zum Gipfel. ' : r.why === 'nopark' ? 'In der Nähe ist kein Parkplatz mit Weg zum Gipfel erfasst. ' : 'Die Wege am Gipfel sind in OpenStreetMap nicht durchgehend bis ins Tal eingetragen. ') +
    'Der letzte Teil geht über Fels, Gletscher oder Kletterei. Hier ist der Zustieg bis zum letzten eingezeichneten Punkt:' : 'Tippe einen Aufstieg an, um nur ihn auf der Karte und sein Höhenprofil zu sehen.';
  box.innerHTML = `<p class="note">${intro}</p><ul class="asc">` + r.list.map((x, k) => {
    const diff = gradeLabel(x.cat, x.grade, x.vf) || (x.type === 'zu' ? '' : 'Schwierigkeit in OpenStreetMap nicht angegeben');
    const sub = [x.type === 'rel' ? 'markierte Route' : '', x.easiest || x.type === 'normal' ? 'leichtester gefundener Weg' : '', x.via.length ? 'über ' + x.via.join(', ') : ''].filter(Boolean).join(' · ');
    const warn = x.type === 'zu' ? `<small class="zuwarn">⚠️ Danach kein eingezeichneter Weg: noch etwa ${fmt.format(x.gapM)} m Luftlinie${x.gapH ? ` und ${fmt.format(x.gapH)} Hm` : ''} bis zum Gipfel über Fels, Gletscher oder Kletterei. Nur mit Erfahrung, Ausrüstung oder Bergführer.</small>`
      : x.climbs ? '<small class="zuwarn">⚠️ Bekannt sind hier nur Hochtouren und Klettereien. Sieh dir vorher die Routen weiter unten an.</small>'
      : x.endM ? `<small class="zuwarn">⚠️ Der eingezeichnete Weg endet etwa ${x.endM} m vor dem Gipfel. Das letzte Stück ist weglos und kann schwieriger sein.</small>` : '';
    return `<li><button type="button" class="ascpick" data-key="a:${k}" aria-pressed="false"><span class="ascrow"><span class="kb ${x.type === 'zu' ? 'kzu' : 'k' + x.cat}">${x.type === 'zu' ? 'Zustieg' : KINDS[x.cat]}</span><b>${esc(ascTitle(x))}</b></span>` +
      (sub ? `<small>${esc(sub)}</small>` : '') + `<small>ab ${esc(startName(x.res.park, x.start))}${diff ? ' · ' + diff : ''}</small>` + factsHtml(x) + warn + `</button></li>`;
  }).join('') + `</ul>` + restHtml(r.rest) +
    `<p class="note">Berechnet aus den Wegen in OpenStreetMap vom nächstgelegenen Parkplatz bis zum Gipfel. Gehzeit nur für den Aufstieg, ohne Pausen, nach DIN 33466; Höhenmeter aus einem Geländemodell, auf etwa 10 % genau. ` +
    `Ein Vorschlag, keine geprüfte Tour: Wege können gesperrt, verfallen oder schwieriger sein als angegeben. Prüfe die Tour vor dem Aufbruch auf einer Wanderkarte.</p>`;
  box.querySelectorAll('.ascpick').forEach(b => { b.onclick = () => pickItem(b.dataset.key); });
  box.querySelectorAll('.onmap[data-rel]').forEach(b => { b.onclick = () => showRouteOnMap(b.dataset.rel, b); });
}
function restHtml(rest) {                         // marked routes at the summit that could not be followed from a car park
  if (!rest || !rest.length) return '';
  return `<h3 class="h3">Weitere markierte Routen am Gipfel</h3><ul class="rts">${rest.map(([rel, name, cat, grade, vf]) => `<li><a href="https://hiking.waymarkedtrails.org/#route?id=${rel}" target="_blank" rel="noopener">${esc(name || 'Markierte Route ohne Namen')}</a>` +
    `<button type="button" class="onmap" data-rel="${rel}">Auf Karte</button><small>${KINDS[cat]}${gradeLabel(cat, grade, vf) ? ' · ' + gradeLabel(cat, grade, vf) : ''} · Verlauf vom Parkplatz nicht durchgehend erfasst</small></li>`).join('')}</ul>`;
}
const itemOf = key => { const [t, k] = key.split(':'); return (t === 'a' ? ascList : trackList)[+k]; };
function pickItem(key) {
  selKey = selKey === key ? '' : key;
  document.querySelectorAll('#detail .ascpick').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === selKey)));
  const old = $('ascact'); if (old) old.remove();
  const x = selKey && itemOf(selKey);
  if (!x) { showAllTrails(); return; }
  const li = document.querySelector(`#detail .ascpick[data-key="${selKey}"]`).closest('li');
  const act = document.createElement('div'); act.id = 'ascact'; act.className = 'ascact';
  const s = x.trk[0], user = x.type === 'user', mine = user && sbUser && sbUser.id === x.user_id;
  act.innerHTML = profileHtml(x) + `<div class="ascbtns">` +
    `<button type="button" class="onmap" id="ascgpx">GPX herunterladen</button>` +
    `<a class="onmap" href="https://www.google.com/maps/dir/?api=1&destination=${s[0].toFixed(5)},${s[1].toFixed(5)}" target="_blank" rel="noopener">Anfahrt zum Startpunkt</a>` +
    (x.type === 'rel' ? `<a class="onmap" href="https://hiking.waymarkedtrails.org/#route?id=${x.rel}" target="_blank" rel="noopener">Route bei Waymarked Trails</a>` : '') +

    `<button type="button" class="onmap" id="ascall">Alle Wege zeigen</button></div><div id="ascmsg"></div>`;
  li.insertBefore(act, li.querySelector('.ascpick').nextSibling);
  wireProfile(act, x);
  $('ascgpx').onclick = () => downloadGpx(x);
  $('ascall').onclick = () => pickItem(selKey);
  drawAscent(x);
}
function renderAscError(i, d) {
  const box = $('asclist'); if (!box) return;
  box.innerHTML = `<p class="note">Die Wege konnten gerade nicht geladen werden. <button type="button" class="linkbtn" id="ascretry">Noch einmal versuchen</button></p>` +
    ((d.rt || []).length ? `<ul class="rts">${d.rt.map(([rel, name]) => `<li><a href="https://hiking.waymarkedtrails.org/#route?id=${rel}" target="_blank" rel="noopener">${esc(name || 'Markierte Route ohne Namen')}</a><button type="button" class="onmap" data-rel="${rel}">Auf Karte</button></li>`).join('')}</ul>` : '');
  $('ascretry').onclick = () => { box.innerHTML = '<p class="note">Wege zum Gipfel werden berechnet …</p>'; loadAscents(i, d); };
  box.querySelectorAll('.onmap[data-rel]').forEach(b => { b.onclick = () => showRouteOnMap(b.dataset.rel, b); });
}
const ASC_COLOR = () => document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) ? '#5ea8ff' : '#1d5fd6';
function showAllTrails() { if (hiLayer) hiLayer.clearLayers(); hoverDot = null; if (map && trailLayer && !map.hasLayer(trailLayer)) trailLayer.addTo(map); }
let hoverDot = null;
function drawAscent(x) {
  if (!map) return;
  if (MOBILE()) setSheet('half'); else setView('map');   // on phones the profile stays visible under the map
  hiLayer.clearLayers(); hiFor = selected; hoverDot = null;
  if (map.hasLayer(trailLayer)) map.removeLayer(trailLayer);      // only the chosen ascent
  const col = ASC_COLOR();
  L.polyline(x.ll, { color: cssColors['--surface'], weight: 10, opacity: .95, interactive: false }).addTo(hiLayer);
  const line = L.polyline(x.ll, { color: col, weight: 5, interactive: false }).addTo(hiLayer);
  if (x.fer && x.fer.length) L.polyline(x.fer, { color: cssColors['--tk'] || '#e07b00', weight: 5, dashArray: '2 7', lineCap: 'round', interactive: false }).addTo(hiLayer);
  L.circleMarker(x.ll[0], { radius: 8, color: cssColors['--surface'], weight: 3, fillColor: col, fillOpacity: 1, interactive: false })
    .bindTooltip(x.res ? 'Start: ' + startName(x.res.park, x.start) : 'Start').addTo(hiLayer);
  setTimeout(() => {
    map.invalidateSize();
    const leg = $('legendbox') ? $('legendbox').offsetHeight + 16 : 0;
    const cover = MOBILE() ? Math.min(sheetPx($('app').dataset.sheet || 'half'), $('mapwrap').clientHeight - 120) : leg;
    map.fitBounds(line.getBounds(), { paddingTopLeft: [30, 30], paddingBottomRight: [30, 30 + cover], maxZoom: 15, animate: false });
  }, MOBILE() ? 330 : 60);                        // on phones after the sheet has moved, or the resize cancels the zoom
}
/* ---------- height profile, shared by computed ascents and uploaded tracks ---------- */
function profPoints(trk) {                         // -> [[km, height, index in trk]], at most 240 points
  const out = []; let km = 0;
  trk.forEach((p, k) => { if (k) km += metres(trk[k - 1], p) / 1000; if (p[2] != null) out.push([km, p[2], k]); });
  if (out.length <= 240) return out;
  const step = out.length / 240, res = [];
  for (let k = 0; k < 240; k++) res.push(out[Math.floor(k * step)]);
  res.push(out[out.length - 1]); return res;
}
function profileHtml(x) {
  const pp = profPoints(x.trk); if (pp.length < 2) return '';
  const W = 600, H = 150, L0 = 46, R0 = 8, T0 = 10, B0 = 22;
  const km = pp[pp.length - 1][0], lo = Math.min(...pp.map(p => p[1])), hi = Math.max(...pp.map(p => p[1]));
  const step = [50, 100, 200, 250, 500, 1000].find(s => (hi - lo) / s <= 4) || 1000, y0 = Math.floor(lo / step) * step, y1 = Math.max(y0 + step, Math.ceil(hi / step) * step);
  const X = v => L0 + v / km * (W - L0 - R0), Y = v => T0 + (1 - (v - y0) / (y1 - y0)) * (H - T0 - B0);
  const line = pp.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
  const kstep = [0.5, 1, 2, 5, 10].find(s => km / s <= 6) || 10, xt = [];
  for (let v = 0; v <= km + 1e-9; v += kstep) xt.push(v);
  let grid = '';
  for (let v = y0; v <= y1; v += step) grid += `<line x1="${L0}" x2="${W - R0}" y1="${Y(v)}" y2="${Y(v)}" class="pg"/><text x="${L0 - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt.format(v)}</text>`;
  xt.forEach(v => { grid += `<text x="${X(v)}" y="${H - 5}" text-anchor="middle">${n1(v)}${v === 0 ? '' : ''}</text>`; });
  return `<figure class="prof"><figcaption>Höhenprofil · ${n1(km)} km · ${fmt.format(Math.round(lo))}–${fmt.format(Math.round(hi))} m</figcaption>` +
    `<div class="profbox"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Höhenprofil: von ${fmt.format(Math.round(pp[0][1]))} m auf ${fmt.format(Math.round(pp[pp.length - 1][1]))} m über ${n1(km)} km, höchster Punkt ${fmt.format(Math.round(hi))} m">` +
    grid + `<path d="${line}L${X(km)} ${Y(y0)}L${X(0)} ${Y(y0)}Z" class="pa"/><path d="${line}" class="pl"/>` +
    `<line class="px" x1="0" x2="0" y1="${T0}" y2="${H - B0}" visibility="hidden"/><circle class="pd" r="4" visibility="hidden"/></svg><div class="ptip" hidden></div></div>` +
    `<div class="paxis"><span>km</span></div></figure>`;
}
function wireProfile(box, x) {
  const svg = box.querySelector('.prof svg'); if (!svg) return;
  const pp = profPoints(x.trk), W = 600, H = 150, L0 = 46, R0 = 8, T0 = 10, B0 = 22, km = pp[pp.length - 1][0];
  const lo = Math.min(...pp.map(p => p[1])), hi = Math.max(...pp.map(p => p[1]));
  const step = [50, 100, 200, 250, 500, 1000].find(s => (hi - lo) / s <= 4) || 1000, y0 = Math.floor(lo / step) * step, y1 = Math.max(y0 + step, Math.ceil(hi / step) * step);
  const X = v => L0 + v / km * (W - L0 - R0), Y = v => T0 + (1 - (v - y0) / (y1 - y0)) * (H - T0 - B0);
  const cross = svg.querySelector('.px'), dot = svg.querySelector('.pd'), tip = box.querySelector('.ptip');
  const move = ev => {
    const r = svg.getBoundingClientRect(), vx = (ev.clientX - r.left) / r.width * W, v = Math.max(0, Math.min(km, (vx - L0) / (W - L0 - R0) * km));
    let p = pp[0]; for (const q of pp) if (Math.abs(q[0] - v) < Math.abs(p[0] - v)) p = q;
    cross.setAttribute('x1', X(p[0])); cross.setAttribute('x2', X(p[0])); cross.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', X(p[0])); dot.setAttribute('cy', Y(p[1])); dot.setAttribute('visibility', 'visible');
    tip.hidden = false; tip.textContent = `${n1(p[0])} km · ${fmt.format(Math.round(p[1]))} m`;
    tip.style.left = Math.min(r.width - tip.offsetWidth, Math.max(0, X(p[0]) / W * r.width - tip.offsetWidth / 2)) + 'px';
    const t = x.trk[p[2]];
    if (map && t) { if (!hoverDot) hoverDot = L.circleMarker(t, { radius: 6, color: cssColors['--surface'], weight: 2, fillColor: cssColors['--accent'], fillOpacity: 1, interactive: false }).addTo(hiLayer); else hoverDot.setLatLng(t); }
  };
  const leave = () => { cross.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); tip.hidden = true; if (hoverDot) { hiLayer.removeLayer(hoverDot); hoverDot = null; } };
  svg.addEventListener('pointermove', move); svg.addEventListener('pointerdown', move); svg.addEventListener('pointerleave', leave);
}
/* ---------- GPX download ---------- */
const xmlEsc = s => String(s).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
function downloadGpx(x) {
  const name = (x.type === 'user' ? x.name : ascTitle(x)) + ' – ' + D.peaks.n[selected];
  const pts = x.trk.map(p => `<trkpt lat="${p[0].toFixed(6)}" lon="${p[1].toFixed(6)}">${p[2] != null ? `<ele>${Math.round(p[2])}</ele>` : ''}</trkpt>`).join('\n');
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Alpengipfel (alpen-gipfel.de)" xmlns="http://www.topografix.com/GPX/1/1">\n` +
    `<metadata><name>${xmlEsc(name)}</name><copyright author="${x.type === 'user' ? xmlEsc(x.autor || 'Alpengipfel-Nutzer') : 'OpenStreetMap-Mitwirkende'}"><license>${x.type === 'user' ? 'https://alpen-gipfel.de/nutzungsbedingungen.html' : 'https://opendatacommons.org/licenses/odbl/'}</license></copyright></metadata>\n` +
    `<trk><name>${xmlEsc(name)}</name><desc>${xmlEsc(x.type === 'user' ? 'Track von ' + (x.autor || 'einem Nutzer') + ' auf alpen-gipfel.de' : 'Berechneter Aufstieg aus OpenStreetMap-Daten, ungeprüft')}</desc><trkseg>\n${pts}\n</trkseg></trk>\n</gpx>\n`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' }));
  a.download = (norm(name).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'track') + '.gpx';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
/* ---------- community: shared tours (Supabase table beitraege, photos in storage bucket "fotos") ---------- */
let isAdminNow = false, adminFor = '';
async function checkAdmin() {
  const uid = sbUser ? sbUser.id : '';
  if (adminFor === uid) return isAdminNow;
  adminFor = uid; isAdminNow = false;
  if (sb && uid) { try { const r = await sb.rpc('ist_admin'); isAdminNow = r.data === true; } catch (err) { /* no admin */ } }
  return isAdminNow;
}
const POST_COLS0 = 'id,user_id,autor,gipfel,datum,titel,text,art,dauer_min,km,hm_auf,hm_ab,punkte,fotos,likes,created_at';
let social = true, POST_COLS = POST_COLS0 + ',gipfel_weitere,erreicht,kommentare';   // social: supabase/social.sql is installed
async function selectPosts(build) {                 // runs a post query; falls back to the older columns until social.sql is installed
  let r = await build(sb.from('beitraege').select(POST_COLS));
  if (r.error && social && /gipfel_weitere|erreicht|kommentare|column/i.test(r.error.message || '')) { social = false; POST_COLS = POST_COLS0; r = await build(sb.from('beitraege').select(POST_COLS)); }
  return r;
}
const fotoUrl = path => `${SB_URL}/storage/v1/object/public/fotos/${path}`;
let myLikes = new Set(), pendingPost = '';
function postItem(b) {                              // a post as an item that can be drawn on the map like an ascent
  const trk = b.punkte ? b.punkte.map(p => [p[0], p[1], p[2] == null ? null : p[2]]) : null;
  return { type: 'user', id: b.id, user_id: b.user_id, autor: b.autor, name: b.titel, cat: b.art, text: b.text, gipfel: b.gipfel, datum: b.datum, fotos: b.fotos || [], likes: b.likes,
    peaks: [b.gipfel, ...(b.gipfel_weitere || [])].map(Number), reached: (b.erreicht || []).map(Number), comments: b.kommentare || 0,
    km: b.km, up: b.hm_auf, down: b.hm_ab, dauer: b.dauer_min, h: b.dauer_min ? b.dauer_min / 60 : b.km ? dinHours(b.km, b.hm_auf || 0, b.hm_ab || 0) : null,
    trk, ll: trk ? trk.map(p => [p[0], p[1]]) : null, fer: [] };
}
async function loadMyLikes(ids) {
  if (!sb || !sbUser || !ids.length) return;
  const { data } = await sb.from('beitrag_likes').select('beitrag_id').in('beitrag_id', ids);
  (data || []).forEach(r => myLikes.add(r.beitrag_id));
}
const dateDe = s => new Date(s + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
function postBody(x, withPeak) {                    // everything below the title: photos, text, likes, actions
  const i = withPeak ? indexOfId(x.gipfel) : -1;
  const chips = withPeak || x.peaks.length > 1 || x.reached.length ? x.peaks.map(id => { const k = indexOfId(id); if (k < 0) return ''; const ok = x.reached.includes(id);
    return `<button type="button" class="ppeak${ok ? ' ok' : ''}" data-open="${k}" title="${ok ? 'Gipfel erreicht' : 'Gipfel nicht erreicht'}">${ok ? '✓ ' : ''}${esc(D.peaks.n[k])}${D.peaks.e[k] != null ? ` · ${fmt.format(D.peaks.e[k])} m` : ''}</button>`; }).join('') : '';
  return (chips ? `<div class="ppeaks">${chips}</div>` : '') +
    (x.fotos.length ? `<div class="pfotos n${Math.min(x.fotos.length, 4)}">${x.fotos.map((f, k) => `<button type="button" class="pfoto" data-f="${k}"><img src="${fotoUrl(f)}" alt="Foto ${k + 1} von ${esc(x.name)}" loading="lazy"></button>`).join('')}</div>` : '') +
    (x.text ? `<p class="ptext">${esc(x.text)}</p>` : '') +
    `<div class="pbar"><span class="plikes"><button type="button" class="plike" aria-pressed="${myLikes.has(x.id)}" aria-label="Gefällt mir" data-like="${x.id}">♥</button>` +
    `<button type="button" class="plcount" data-lk="${x.id}" aria-label="Wer hat geliked?"${x.likes ? '' : ' hidden'}>${x.likes || ''}</button></span>` +
    (social ? `<button type="button" class="plike pcmt" aria-expanded="false" data-cmt="${x.id}">💬 <span>${x.comments || ''}</span><span class="sr">Kommentare</span></button>` : '') +
    (x.trk && withPeak && i >= 0 ? `<button type="button" class="onmap" data-route="${i}">Route ansehen</button>` : '') +
    `<button type="button" class="onmap pmore" data-rep="${x.id}">Melden</button>` +
    ((sbUser && sbUser.id === x.user_id) || isAdminNow ? `<button type="button" class="onmap pmore" data-del="${x.id}">Löschen</button>` : '') + `</div><div class="pmsg" data-msg="${x.id}"></div><div class="pcmts" data-cbox="${x.id}" hidden></div>`;
}
function postFacts(x) {
  const f = [x.km ? `${n1(x.km)} km` : '', x.up != null ? `↑ ${fmt.format(x.up)} Hm` : '', x.down > 30 ? `↓ ${fmt.format(x.down)} Hm` : '', x.dauer ? hm(x.dauer / 60) + ' Gehzeit' : ''].filter(Boolean);
  return f.length ? `<span class="ascfacts">${f.map(t => `<span>${t}</span>`).join('')}</span>` : '';
}
// profile pictures: every avatar is drawn as a letter with data-av=name; a watcher swaps in the picture once known
const avatars = new Map();                           // lower-case user name -> picture path or ''
const av = (name, cls = '') => `<span class="pav ${cls}" aria-hidden="true" data-av="${esc(name || '')}">${avatars.get((name || '').toLowerCase()) ? `<img src="${fotoUrl(avatars.get((name || '').toLowerCase()))}" alt="">` : esc((name || '?').slice(0, 1).toUpperCase())}</span>`;
let avTimer = 0;
async function fillAvatars() {
  if (!sb || !social) return;
  const els = [...document.querySelectorAll('[data-av]')], want = [...new Set(els.map(e => e.dataset.av.toLowerCase()).filter(n => n && !avatars.has(n)))];
  if (want.length) { want.forEach(n => avatars.set(n, ''));
    const { data } = await sb.rpc('profilbilder', { namen: want.slice(0, 300) }); (data || []).forEach(r => avatars.set(r.username.toLowerCase(), r.bild || '')); }
  document.querySelectorAll('[data-av]').forEach(e => { const p = avatars.get(e.dataset.av.toLowerCase()); if (p && !e.querySelector('img')) e.innerHTML = `<img src="${fotoUrl(p)}" alt="" loading="lazy">`; });
}
new MutationObserver(() => { clearTimeout(avTimer); avTimer = setTimeout(fillAvatars, 60); }).observe(document.documentElement, { childList: true, subtree: true });
function postHead(x) {
  return `<div class="phd">${av(x.autor)}<div>${x.autor ? `<a class="puser" href="${ROOT}#nutzer/${encodeURIComponent(x.autor)}" data-user="${esc(x.autor)}">${esc(x.autor)}</a>` : '<b>Bergfreund</b>'}<small>${dateDe(x.datum)}</small></div><span class="kb k${x.cat}">${KINDS[x.cat]}</span></div>` +
    `<h3 class="ptitle">${esc(x.name)}</h3>` + postFacts(x);
}
function wirePosts(box, items) {
  const byId = Object.fromEntries(items.map(x => [x.id, x]));
  box.querySelectorAll('[data-like]').forEach(b => { b.onclick = async () => {
    if (!sbUser) { b.closest('.post').querySelector('.pmsg').innerHTML = `<p class="note"><button type="button" class="linkbtn">Melde dich an</button>, um Touren zu liken.</p>`; b.closest('.post').querySelector('.pmsg .linkbtn').onclick = () => showProfile(); return; }
    const { data, error } = await sb.rpc('like_umschalten', { beitrag: b.dataset.like }); if (error) return;
    const x = byId[b.dataset.like]; x.likes = data.likes; data.liked ? myLikes.add(x.id) : myLikes.delete(x.id);
    b.setAttribute('aria-pressed', String(data.liked)); const c = b.parentNode.querySelector('.plcount'); c.textContent = data.likes || ''; c.hidden = !data.likes;
    const box = b.closest('.post').querySelector('.pmsg'); if (box.querySelector('.likers')) showLikers(x, box);
  }; });
  box.querySelectorAll('[data-lk]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); const box2 = b.closest('.post').querySelector('.pmsg');
    if (box2.querySelector('.likers')) { box2.innerHTML = ''; return; } showLikers(byId[b.dataset.lk], box2); }; });
  box.querySelectorAll('[data-rep]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); reportPost(byId[b.dataset.rep], b.closest('.post').querySelector('.pmsg')); }; });
  box.querySelectorAll('[data-del]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); deletePost(byId[b.dataset.del]); }; });
  box.querySelectorAll('[data-open]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); explore(true); showDetail(+b.dataset.open); }; });
  box.querySelectorAll('[data-user]').forEach(b => { b.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); showUser(b.dataset.user); }; });
  box.querySelectorAll('[data-cmt]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); const c = b.closest('.post').querySelector('.pcmts'), open = c.hidden;
    c.hidden = !open; b.setAttribute('aria-expanded', String(open)); if (open) loadComments(byId[b.dataset.cmt], c, b); }; });
  box.querySelectorAll('[data-route]').forEach(b => { b.onclick = () => { const id = b.closest('.post').dataset.id; pendingPost = id; detailTab = 'routes'; explore(true); showDetail(+b.dataset.route); }; });
  box.querySelectorAll('.pfoto').forEach(b => { b.onclick = ev => { ev.stopPropagation(); const x = byId[b.closest('.post').dataset.id]; showPhoto(x, +b.dataset.f); }; });
}
function showPhoto(x, k) {
  let dlg = $('photodlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'photodlg'; dlg.className = 'photodlg'; document.body.appendChild(dlg); dlg.onclick = ev => { if (ev.target === dlg || ev.target.tagName === 'IMG') dlg.close(); }; }
  const go = n => { k = (n + x.fotos.length) % x.fotos.length; dlg.querySelector('img').src = fotoUrl(x.fotos[k]); dlg.querySelector('.pcount').textContent = `${k + 1} / ${x.fotos.length}`; };
  dlg.innerHTML = `<img alt="Foto von ${esc(x.name)}"><div class="pnav">${x.fotos.length > 1 ? '<button type="button" data-d="-1" aria-label="Vorheriges Foto">‹</button>' : ''}<span class="pcount"></span>${x.fotos.length > 1 ? '<button type="button" data-d="1" aria-label="Nächstes Foto">›</button>' : ''}<button type="button" data-x aria-label="Schließen">×</button></div>`;
  dlg.querySelectorAll('[data-d]').forEach(b => { b.onclick = () => go(k + +b.dataset.d); }); dlg.querySelector('[data-x]').onclick = () => dlg.close();
  go(k); dlg.showModal();
}
// on a summit page: the tours shared for this summit; those with a GPX track can be drawn like the computed ascents
async function loadTracks(i) {
  const box = $('tracklist'); if (!box) return;
  if (!sb) { $('trackbox').hidden = true; return; }
  const pid = D.peaks.id[i];
  const [{ data, error }] = await Promise.all([selectPosts(q => (social ? q.or(`gipfel.eq.${pid},gipfel_weitere.cs.{${pid}}`) : q.eq('gipfel', pid)).order('datum', { ascending: false }).limit(50)), checkAdmin()]);
  if (selected !== i || !$('tracklist')) return;
  renderUpload(i);
  if (error) { box.innerHTML = '<p class="note">Die Touren konnten gerade nicht geladen werden.</p>'; return; }
  trackList = data.map(postItem); await loadMyLikes(trackList.map(x => x.id));
  if (selKey.startsWith('t:')) selKey = '';
  box.innerHTML = trackList.length ? `<ul class="asc posts">${trackList.map((x, k) => `<li class="post" data-id="${x.id}">` +
    (x.trk ? `<button type="button" class="ascpick" data-key="t:${k}" aria-pressed="false">${postHead(x)}<small class="phint">Antippen: Route auf der Karte, Höhenprofil und GPX</small></button>` : `<div class="ascpick static">${postHead(x)}</div>`) +
    postBody(x, false) + `</li>`).join('')}</ul>`
    : `<p class="note">Noch keine Tour für diesen Gipfel geteilt. Warst du schon oben? Teile deine Tour mit Fotos und Track.</p>`;
  box.querySelectorAll('button.ascpick').forEach(b => { b.onclick = () => pickItem(b.dataset.key); });
  wirePosts(box, trackList);
  if (pendingPost) { const k = trackList.findIndex(x => x.id === pendingPost); pendingPost = ''; if (k >= 0 && trackList[k].trk) { pickItem('t:' + k); box.querySelectorAll('.post')[k].scrollIntoView({ block: 'center' }); } }
}
function renderUpload(i) {
  const up = $('trackup'); if (!up) return;
  up.innerHTML = sbUser ? `<button type="button" class="primary sharetour" id="tshare">Tour teilen</button>`
    : `<p class="note"><button type="button" class="linkbtn" id="tlogin">Melde dich an</button>, um eigene Touren mit Fotos und GPX zu teilen.</p>`;
  if ($('tshare')) $('tshare').onclick = () => openComposer(i);
  if ($('tlogin')) $('tlogin').onclick = () => showProfile();
}
function simplify(pts, tol) {                      // Douglas-Peucker in metres
  const k0 = Math.cos(pts[0][0] * Math.PI / 180), P = pts.map(p => [p[1] * 111320 * k0, p[0] * 110540]);
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let md = 0, mi = -1;
    const [ax, ay] = P[a], [bx, by] = P[b], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    for (let k = a + 1; k < b; k++) {
      const t = l2 ? Math.max(0, Math.min(1, ((P[k][0] - ax) * dx + (P[k][1] - ay) * dy) / l2)) : 0;
      const d = Math.hypot(P[k][0] - ax - t * dx, P[k][1] - ay - t * dy); if (d > md) { md = d; mi = k; }
    }
    if (md > tol) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, k) => keep[k]);
}
function gain(z, hyst) { let up = 0, down = 0, ref = z[0]; for (const h of z) { if (h - ref > hyst) { up += h - ref; ref = h; } else if (ref - h > hyst) { down += ref - h; ref = h; } } return [Math.round(up), Math.round(down)]; }
async function parseGpx(file, tops) {              // tops: [[lat, lon], ...] of the chosen summits -> { punkte, km, up, down, name }; throws Error with a message for the user
  if (file.size > 20e6) throw new Error('Die GPX-Datei ist zu groß (höchstens 20 MB).');
  const doc = new DOMParser().parseFromString(await file.text(), 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('Das ist keine gültige GPX-Datei.');
  let nodes = [...doc.getElementsByTagName('trkpt')]; if (nodes.length < 2) nodes = [...doc.getElementsByTagName('rtept')];
  let pts = nodes.map(n => { const e = n.getElementsByTagName('ele')[0]; const z = e ? parseFloat(e.textContent) : NaN; return [+n.getAttribute('lat'), +n.getAttribute('lon'), Number.isFinite(z) ? z : null]; })
    .filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]) && Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180);
  if (pts.length < 10) throw new Error('In der GPX-Datei ist kein Track mit genügend Punkten.');
  const toTop = p => Math.min(...tops.map(t => metres(p, t)));
  let nearest = Infinity; pts.forEach(p => { nearest = Math.min(nearest, toTop(p)); });
  if (nearest > 150) throw new Error(`Der Track führt nicht auf ${tops.length > 1 ? 'einen der Gipfel' : 'diesen Gipfel'}: Sein nächster Punkt ist ${nearest < 10000 ? fmt.format(Math.round(nearest / 10) * 10) + ' m' : n1(nearest / 1000) + ' km'} entfernt.`);
  // privacy: drop the first and last 200 m where the track starts or ends away from the summit
  const trim = arr => { if (toTop(arr[0]) < 500) return arr; let d = 0, k = 1; while (k < arr.length - 2 && d < 200) { d += metres(arr[k - 1], arr[k]); k++; } return arr.slice(k - 1); };
  pts = trim(pts); pts = trim(pts.reverse()).reverse();
  const hasEle = pts.filter(p => p[2] != null).length >= pts.length * 0.8;
  let tol = 4, simple = simplify(pts, tol); while (simple.length > 2500) { tol *= 1.5; simple = simplify(pts, tol); }
  let up = 0, down = 0;
  if (hasEle) { let last = pts.find(q => q[2] != null)[2]; pts.forEach(p => { if (p[2] == null) p[2] = last; else last = p[2]; }); [up, down] = gain(pts.map(p => p[2]), 5); }
  else { try { const z = await heights(simple.map(p => [p[0], p[1]])); simple = simple.map((p, k) => [p[0], p[1], z[k]]); [up, down] = gain(z, 8); } catch (err) { /* without heights */ } }
  const punkte = simple.map(p => [+p[0].toFixed(6), +p[1].toFixed(6), p[2] == null ? null : Math.round(p[2])]);
  const km = punkte.reduce((s, p, k) => k ? s + metres(punkte[k - 1], p) : 0, 0) / 1000;
  const nameEl = doc.querySelector('trk > name') || doc.querySelector('rte > name') || doc.querySelector('metadata > name');
  return { punkte, km, up, down, name: nameEl ? nameEl.textContent.trim().slice(0, 80) : '' };
}
async function shrinkPhoto(file) {                  // re-encodes the picture: at most 1600 px, JPEG, no location or camera data
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  for (const q of [0.82, 0.72, 0.6]) { const b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b && b.size < 1.45e6) return b; }
  throw new Error('Ein Foto ist zu groß.');
}
const randId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
function peaksOnTrack(punkte) {                     // named summits within 60 m of a track point, in walking order
  let s = 90, n = -90, w = 180, e = -180; punkte.forEach(p => { s = Math.min(s, p[0]); n = Math.max(n, p[0]); w = Math.min(w, p[1]); e = Math.max(e, p[1]); });
  const P = D.peaks, out = [];
  for (let k = 0; k < N; k++) {
    const la = P.la[k], lo = P.lo[k]; if (la < s - .001 || la > n + .001 || lo < w - .0015 || lo > e + .0015) continue;
    let bd = 60, at = -1; punkte.forEach((p, j) => { const d = metres(p, [la, lo]); if (d < bd) { bd = d; at = j; } });
    if (at >= 0) out.push([at, k]);
  }
  return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
async function squarePhoto(file) {                   // a 400 px square from the middle of the picture, as JPEG without metadata
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }), s = Math.min(bmp.width, bmp.height), c = document.createElement('canvas');
  c.width = c.height = 400; c.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, 400, 400);
  return await new Promise(r => c.toBlob(r, 'image/jpeg', .85));
}
async function setAvatar(file) {
  if (!sb || !sbUser) return;
  const name = (sbUser.user_metadata && sbUser.user_metadata.username || '').toLowerCase();
  try {
    toast('Profilbild wird hochgeladen …');
    const blob = await squarePhoto(file), path = `${sbUser.id}/${randId()}.jpg`, old = avatars.get(name);
    const up = await sb.storage.from('fotos').upload(path, blob, { contentType: 'image/jpeg', upsert: false }); if (up.error) throw up.error;
    const { error } = await sb.rpc('profil_bild_setzen', { pfad: path }); if (error) { sb.storage.from('fotos').remove([path]); throw error; }
    if (old) sb.storage.from('fotos').remove([old]);
    avatars.set(name, path); document.querySelectorAll('[data-av]').forEach(e => { if (e.dataset.av.toLowerCase() === name) e.innerHTML = `<img src="${fotoUrl(path)}" alt="">`; });
    toast('Profilbild gespeichert ✓');
  } catch (err) { toast('Das Profilbild konnte nicht gespeichert werden.'); }
}
function toast(text) {
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text; document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 3200); setTimeout(() => t.remove(), 3800);
}
function openComposer(i0) {                          // share a tour: summit, date, title, report, kind, time, photos, GPX
  if (!sb || !sbUser) { showProfile(); return; }
  let dlg = $('postdlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'postdlg'; dlg.className = 'fbdlg postdlg'; document.body.appendChild(dlg); }
  let picked = i0 != null && i0 >= 0 ? [{ i: i0, ok: true }] : [], gpx = null, photos = [];   // the summits of the tour; ok = reached
  const today = new Date().toLocaleDateString('sv-SE');
  dlg.innerHTML = `<form class="upf" id="postf"><div class="fbhead"><h2>Tour teilen</h2><button type="button" class="fbx" id="pfx" aria-label="Schließen">×</button></div>` +
    `<div class="ppick"><span class="lab">Gipfel der Tour</span><ul class="pplist" id="pplist"></ul>` +
    `<label class="sr" for="ppq">Gipfel hinzufügen</label><div class="hsearch"><input id="ppq" autocomplete="off" placeholder="${picked.length ? 'Weiteren Gipfel hinzufügen' : 'Gipfel suchen'}"><div class="hres" id="ppres" hidden></div></div>` +
    `<p class="note small">Haken = Gipfel erreicht. Erreichte Gipfel werden mit dem Datum in dein Gipfelbuch eingetragen.</p></div>` +
    `<div class="prow"><label>Datum<input type="date" id="pdate" max="${today}" value="${today}" required></label><label>Art<select id="part">${KINDS.map((k, c) => `<option value="${c}">${k}</option>`).join('')}</select></label>` +
    `<label>Gehzeit (freiwillig)<input id="pdauer" placeholder="z. B. 4:30" inputmode="numeric" pattern="\\d{1,2}(:[0-5]\\d)?"></label></div>` +
    `<label>Titel<input id="ptitel" required minlength="3" maxlength="80" placeholder="z. B. Über den Stopselzieher bei Traumwetter"></label>` +
    `<label>Bericht (freiwillig)<textarea id="ptext" maxlength="3000" rows="5" placeholder="Wie war der Weg, die Verhältnisse, die Aussicht? Tipps für andere?"></textarea></label>` +
    `<div class="prow"><label class="upbtn"><input type="file" id="pfotos" accept="image/*" multiple hidden>Fotos hinzufügen (bis 4)</label><label class="upbtn"><input type="file" id="pgpx" accept=".gpx,application/gpx+xml" hidden>GPX-Track (freiwillig)</label></div>` +
    `<div class="pthumbs" id="pthumbs"></div><p class="note small" id="pgpxinfo"></p>` +
    `<label class="chk"><input type="checkbox" id="pok" required><span>Ich darf die Fotos und den Track veröffentlichen; erkennbare Personen sind einverstanden. Der Beitrag erscheint mit meinem Benutzernamen öffentlich` +
    (window.AG_LEGAL ? ` (<a href="${ROOT}nutzungsbedingungen.html" target="_blank">Nutzungsbedingungen</a>, <a href="${ROOT}datenschutz.html" target="_blank">Datenschutz</a>)` : '') + `.</span></label>` +
    `<p class="note small">Standort- und Kameradaten werden vor dem Hochladen aus den Fotos entfernt, beim Track Zeitstempel und die ersten und letzten 200 m.</p>` +
    `<div class="ascbtns"><button type="submit" class="primary">Veröffentlichen</button><button type="button" class="onmap" id="pcancel">Abbrechen</button></div><p class="note" id="pmsgc" role="status"></p></form>`;
  const msg = t => { $('pmsgc').textContent = t; };
  $('pfx').onclick = $('pcancel').onclick = () => dlg.close();
  const q = $('ppq'), res = $('ppres');
  const drawPicked = () => {
    $('pplist').innerHTML = picked.map((p, k) => `<li><label class="chk"><input type="checkbox" data-ok="${k}"${p.ok ? ' checked' : ''}><span><b>${esc(D.peaks.n[p.i])}</b>${D.peaks.e[p.i] != null ? ` <small>${fmt.format(D.peaks.e[p.i])} m</small>` : ''}${p.auto ? ' <small class="auto">aus dem Track</small>' : ''}</span></label>` +
      `<button type="button" class="fbx" data-rm="${k}" aria-label="${esc(D.peaks.n[p.i])} entfernen">×</button></li>`).join('');
    $('pplist').querySelectorAll('[data-ok]').forEach(c => { c.onchange = () => { picked[+c.dataset.ok].ok = c.checked; }; });
    $('pplist').querySelectorAll('[data-rm]').forEach(b => { b.onclick = () => { picked.splice(+b.dataset.rm, 1); drawPicked(); }; });
    q.placeholder = picked.length ? 'Weiteren Gipfel hinzufügen' : 'Gipfel suchen'; q.hidden = picked.length >= 10;
  };
  drawPicked();
  q.oninput = () => {
    const s = q.value.trim(), hits = s.length >= 2 ? suggest(s, 6) : [];
    res.hidden = s.length < 2;
    res.innerHTML = hits.map(k => { const pl = placeNames(k); return `<button type="button" data-i="${k}"><b>${esc(D.peaks.n[k])}</b><small>${esc([pl.g, pl.s || pl.c].filter(Boolean).join(' · '))}</small><span>${D.peaks.e[k] == null ? '–' : fmt.format(D.peaks.e[k])}</span></button>`; }).join('') || '<p class="note">Kein Gipfel gefunden.</p>';
    res.querySelectorAll('button').forEach(b => { b.onclick = () => { const k = +b.dataset.i; if (!picked.some(p => p.i === k) && picked.length < 10) picked.push({ i: k, ok: true }); q.value = ''; res.hidden = true; drawPicked(); q.focus(); }; });
  };
  const thumbs = () => { $('pthumbs').innerHTML = photos.map((p, k) => `<span><img src="${p.url}" alt=""><button type="button" data-k="${k}" aria-label="Foto entfernen">×</button></span>`).join('');
    $('pthumbs').querySelectorAll('button').forEach(b => { b.onclick = () => { URL.revokeObjectURL(photos[+b.dataset.k].url); photos.splice(+b.dataset.k, 1); thumbs(); }; }); };
  $('pfotos').onchange = async ev => {
    const files = [...ev.target.files].slice(0, 4 - photos.length); ev.target.value = '';
    for (const f of files) { try { msg('Foto wird vorbereitet …'); const blob = await shrinkPhoto(f); photos.push({ blob, url: URL.createObjectURL(blob) }); } catch (err) { msg('Ein Foto konnte nicht gelesen werden.'); } }
    msg(''); thumbs();
  };
  $('pgpx').onchange = async ev => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
    try {
      msg('Track wird gelesen …');
      gpx = await parseGpx(f, picked.length ? picked.map(p => [D.peaks.la[p.i], D.peaks.lo[p.i]]) : null); msg('');
      const found = peaksOnTrack(gpx.punkte).filter(k => !picked.some(p => p.i === k));   // summits the track passes are added and ticked
      found.slice(0, 10 - picked.length).forEach(k => picked.push({ i: k, ok: true, auto: true })); drawPicked();
      $('pgpxinfo').textContent = `Track: ${n1(gpx.km)} km · ↑ ${fmt.format(gpx.up)} Hm · ↓ ${fmt.format(gpx.down)} Hm` + (found.length ? ` · ${found.length === 1 ? '1 Gipfel' : found.length + ' Gipfel'} auf dem Track erkannt` : '');
      if (!$('ptitel').value && gpx.name) $('ptitel').value = gpx.name; }
    catch (err) { gpx = null; $('pgpxinfo').textContent = ''; msg(err.message); }
  };
  $('postf').onsubmit = async ev => {
    ev.preventDefault();
    if (!picked.length) { msg('Bitte wähle mindestens einen Gipfel aus der Liste.'); return; }
    const titel = $('ptitel').value.trim(); if (titel.length < 3) { msg('Bitte gib einen Titel ein.'); return; }
    const dm = $('pdauer').value.trim().match(/^(\d{1,2})(?::([0-5]\d))?$/), dauer = dm ? (+dm[1]) * 60 + (+(dm[2] || 0)) : null;
    const btn = dlg.querySelector('button[type=submit]'); btn.disabled = true;
    const paths = [];
    try {
      for (const [k, p] of photos.entries()) {
        msg(`Foto ${k + 1} von ${photos.length} wird hochgeladen …`);
        const path = `${sbUser.id}/${randId()}.jpg`;
        const { error } = await sb.storage.from('fotos').upload(path, p.blob, { contentType: 'image/jpeg', upsert: false });
        if (error) throw error; paths.push(path);
      }
      msg('Wird veröffentlicht …');
      const ids = picked.map(p => D.peaks.id[p.i]);
      const row = { gipfel: ids[0], datum: $('pdate').value, titel, text: $('ptext').value.trim(), art: +$('part').value, dauer_min: dauer && dauer >= 10 ? dauer : null, fotos: paths };
      if (gpx) Object.assign(row, { punkte: gpx.punkte, km: Math.round(gpx.km * 100) / 100, hm_auf: gpx.up, hm_ab: gpx.down });
      if (social) Object.assign(row, { gipfel_weitere: ids.slice(1), erreicht: picked.filter(p => p.ok).map(p => D.peaks.id[p.i]) });
      const { error } = await sb.from('beitraege').insert(row);
      if (error) throw error;
      // reached summits go into the Gipfelbuch with the tour date (an earlier date already there is kept)
      let added = 0; const day = $('pdate').value;
      picked.filter(p => p.ok).forEach(p => { const id = D.peaks.id[p.i]; if (book.done[id] == null) added++; addVisit(id, day); });
      if (picked.some(p => p.ok)) { saveBook(); if (selected >= 0) renderBookRow(selected); renderList(); if (peakLayer) peakLayer.redraw(); }
      if (added) setTimeout(() => toast(`${added === 1 ? '1 Gipfel' : added + ' Gipfel'} ins Gipfelbuch eingetragen ✓`), 300);
    } catch (err) {
      if (paths.length) sb.storage.from('fotos').remove(paths);
      msg(/Zu viele/.test(err.message || '') ? 'Du hast heute schon 10 Touren geteilt. Versuch es morgen wieder.' : 'Das hat leider nicht geklappt. Bitte versuch es noch einmal.'); btn.disabled = false; return;
    }
    photos.forEach(p => URL.revokeObjectURL(p.url));
    dlg.close(); count('tour-geteilt'); if (myTours != null) { myTours++; setTimeout(checkNewAwards, 400); }
    const peak = picked[0].i;
    if (pageMode === 'feed') renderFeed(); else if (pageMode === 'user') renderUser(sbUser.user_metadata.username); else if (selected === peak) loadTracks(peak); else { explore(true); detailTab = 'routes'; showDetail(peak); }
  };
  dlg.showModal(); (picked.length ? $('ptitel') : q).focus();
}
const timeDe = s => { const d = new Date(s), m = (Date.now() - d) / 6e4;
  return m < 1 ? 'gerade eben' : m < 60 ? `vor ${Math.round(m)} Min.` : m < 1440 ? `vor ${Math.round(m / 60)} Std.` : d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' }); };
async function showLikers(x, box) {                 // who liked a tour, as links to their profiles
  box.innerHTML = '<p class="note small">Wird geladen …</p>';
  const { data, error } = await sb.rpc('likes_liste', { beitrag: x.id });
  if (error) { box.innerHTML = '<p class="note small">Die Liste ist gleich verfügbar.</p>'; return; }
  box.innerHTML = `<div class="likers"><p class="note small">♥ Gefällt ${data.length === 1 ? '1 Person' : data.length + ' Personen'}</p>` +
    (data.length ? `<ul>${data.map(l => `<li><a class="puser" href="${ROOT}#nutzer/${encodeURIComponent(l.username)}" data-user="${esc(l.username)}">${av(l.username, 'sm')}${esc(l.username)}</a></li>`).join('')}</ul>` : '') + `</div>`;
  box.querySelectorAll('[data-user]').forEach(b => { b.onclick = ev => { ev.preventDefault(); showUser(b.dataset.user); }; });
}
async function loadComments(x, box, btn) {          // comments below a tour: newest last, a form to write one
  box.innerHTML = '<p class="note small">Kommentare werden geladen …</p>';
  const { data, error } = await sb.from('kommentare').select('id,user_id,autor,text,created_at').eq('beitrag_id', x.id).order('created_at').limit(200);
  if (error) { box.innerHTML = '<p class="note small">Die Kommentare konnten gerade nicht geladen werden.</p>'; return; }
  x.comments = data.length; btn.querySelector('span').textContent = data.length || '';
  const mayDel = c => sbUser && (c.user_id === sbUser.id || x.user_id === sbUser.id || isAdminNow);
  box.innerHTML = (data.length ? `<ul class="clist">${data.map(c => `<li>${av(c.autor, 'sm')}<div>` +
      `<p><a class="puser" href="${ROOT}#nutzer/${encodeURIComponent(c.autor)}" data-user="${esc(c.autor)}">${esc(c.autor || 'Bergfreund')}</a> <small>${timeDe(c.created_at)}</small>` +
      (mayDel(c) ? ` <button type="button" class="linkbtn cdel" data-cdel="${c.id}">Löschen</button>` : '') + `</p><p class="ctext">${esc(c.text)}</p></div></li>`).join('')}</ul>`
      : '<p class="note small">Noch keine Kommentare.</p>') +
    (sbUser ? `<form class="cform"><textarea rows="1" maxlength="1000" required placeholder="Kommentar schreiben …" aria-label="Kommentar"></textarea><button type="submit" class="primary">Senden</button></form><p class="note small" role="status"></p>`
      : `<p class="note small"><button type="button" class="linkbtn" data-clogin>Melde dich an</button>, um zu kommentieren.</p>`);
  box.querySelectorAll('[data-user]').forEach(b => { b.onclick = ev => { ev.preventDefault(); showUser(b.dataset.user); }; });
  box.querySelectorAll('[data-cdel]').forEach(b => { b.onclick = async () => { if (!confirm('Kommentar löschen?')) return; await sb.rpc('kommentar_loeschen', { k: +b.dataset.cdel }); loadComments(x, box, btn); }; });
  if (box.querySelector('[data-clogin]')) box.querySelector('[data-clogin]').onclick = () => showProfile();
  const f = box.querySelector('form'); if (!f) return;
  const ta = f.querySelector('textarea'); ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'; };
  f.onsubmit = async ev => {
    ev.preventDefault(); const t = ta.value.trim(); if (!t) return;
    f.querySelector('button').disabled = true;
    const { error: e2 } = await sb.from('kommentare').insert({ beitrag_id: x.id, text: t });
    if (e2) { f.querySelector('button').disabled = false; box.querySelector('[role=status]').textContent = /Zu viele/.test(e2.message || '') ? 'Du hast gerade sehr viele Kommentare geschrieben. Versuch es später wieder.' : 'Der Kommentar konnte nicht gesendet werden.'; return; }
    count('kommentar'); loadComments(x, box, btn);
  };
}
function reportPost(x, box) {
  box.innerHTML = `<form class="upf" data-repf><label>Was stimmt mit diesem Beitrag nicht?<textarea minlength="3" maxlength="500" rows="2" required placeholder="z. B. fremdes Foto, falsche oder gefährliche Angaben"></textarea></label>` +
    `<div class="ascbtns"><button type="submit" class="onmap">Meldung senden</button></div></form>`;
  box.querySelector('form').onsubmit = async ev => {
    ev.preventDefault(); const g = box.querySelector('textarea').value.trim(); if (g.length < 3) return;
    const { error } = await sb.rpc('beitrag_melden', { beitrag: x.id, text_grund: g });
    box.innerHTML = `<p class="note">${error ? 'Die Meldung konnte nicht gesendet werden. Schreib uns gern per E-Mail.' : 'Danke, wir sehen uns den Beitrag an.'}</p>`;
  };
}
async function deletePost(x) {
  if (!confirm(`„${x.name}“ wirklich löschen?`)) return;
  if (x.fotos.length) await sb.storage.from('fotos').remove(x.fotos);
  const { error } = await sb.rpc('beitrag_entfernen', { beitrag: x.id });
  if (error) { alert('Der Beitrag konnte nicht gelöscht werden.'); return; }
  selKey = ''; showAllTrails();
  if (pageMode === 'feed') renderFeed(); else if (selected >= 0) loadTracks(selected);
}
// the feed page: newest tours first, 15 at a time
let feedItems = [], feedMode = 'all', feedFollow = null;
function showFeed(noPush) { if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('feed'); renderFeed(); if (!noPush) pushUrl(ROOT + '#touren'); }
// a user's public page: name, numbers, follow button, their shared tours
function showUser(name, noPush) {
  if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('user'); renderUser(name);
  if (!noPush) pushUrl(ROOT + '#nutzer/' + encodeURIComponent(name));
}
async function renderUser(name) {
  const page = $('page');
  page.innerHTML = `<div class="home profile upage"><p class="note">Profil wird geladen …</p></div>`;
  if (!sb) { page.firstChild.innerHTML = '<p class="note">Profile gibt es nur auf alpen-gipfel.de.</p>'; return; }
  const { data: u, error } = await sb.rpc('nutzer_profil', { name });
  if (pageMode !== 'user') return;
  if (error || !u) { page.firstChild.innerHTML = `<div class="emptybox"><h3>${error ? 'Profile sind gleich verfügbar' : 'Dieses Profil gibt es nicht'}</h3><p>${error ? 'Die Funktion wird gerade eingerichtet.' : 'Vielleicht wurde das Konto gelöscht.'}</p></div><div class="links"><button type="button" id="ufeed">Zu den Touren</button></div>`; $('ufeed').onclick = () => showFeed(); return; }
  document.title = `${u.username} – Alpengipfel`;
  const me = sbUser && sbUser.id === u.user_id;
  let status = u.status !== undefined ? u.status : u.ich_folge ? 'folgt' : null;   // my relation: 'folgt', 'angefragt' or none
  const canSee = u.sichtbar !== false;
  const label = () => status === 'folgt' ? 'Gefolgt ✓' : status === 'angefragt' ? 'Angefragt' : u.privat ? 'Folgen anfragen' : 'Folgen';
  const nums = [['Geteilte Touren', u.touren], ['Gipfel erreicht', u.gipfel], ['Follower', u.follower], ['Folgt', u.folgt]];
  if (u.bild !== undefined) avatars.set(u.username.toLowerCase(), u.bild || '');
  page.firstChild.innerHTML = `<div class="phead">${av(u.username, 'avatar')}<div><h2>${esc(u.username)}${u.privat ? ' <span class="lock" title="Privates Profil">🔒</span>' : ''}</h2><p class="note">dabei seit ${new Date(u.seit).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</p></div>` +
    (me ? `<button type="button" class="onmap" id="umine">Mein Konto</button>` : `<button type="button" class="primary ufollow" id="ufollow" aria-pressed="${!!status}">${label()}</button>`) + `</div>` +
    `<div class="pstats unums">${nums.map(([l, v], k) => `<div><span class="lab">${l}</span><b id="un${k}">${fmt.format(v)}</b></div>`).join('')}</div><p class="note small" id="umsg" role="status"></p>` +
    ((u.abzeichen || []).length ? awardsFold('user', 'Auszeichnungen', u.abzeichen.map(awardInfo).filter(Boolean), awardsHtml(u.abzeichen.map(awardInfo).filter(Boolean), true)) : '') +
    (canSee ? `<section><h3 class="h3">Geteilte Touren</h3><ul class="asc posts" id="ulist"><li class="note">Touren werden geladen …</li></ul><div id="umore"></div></section>`
      : `<div class="emptybox lockbox"><h3>🔒 Dieses Profil ist privat</h3><p id="ulock"></p></div>`);
  const lockText = () => { if ($('ulock')) $('ulock').textContent = status === 'angefragt' ? `Deine Anfrage ist gestellt. Sobald ${u.username} sie annimmt, siehst du die geteilten Touren.` : `Folge ${u.username}, um die geteilten Touren zu sehen. ${u.username} muss deine Anfrage erst annehmen.`; };
  lockText();
  if ($('umine')) $('umine').onclick = () => showProfile();
  if ($('ufollow')) $('ufollow').onclick = async () => {
    if (!sbUser) { $('umsg').innerHTML = '<button type="button" class="linkbtn" id="ulogin">Melde dich an</button>, um anderen zu folgen.'; $('ulogin').onclick = () => showProfile(); return; }
    const b = $('ufollow'); b.disabled = true;
    if (status === 'angefragt' && !confirm('Anfrage zurückziehen?')) { b.disabled = false; return; }
    const { data: r, error: e2 } = await sb.rpc('folgen_umschalten', { ziel: u.user_id }); b.disabled = false;
    if (e2) { $('umsg').textContent = 'Das hat gerade nicht geklappt.'; return; }
    const was = status; status = r.status || (r.folge ? 'folgt' : null); if (status === 'keine') status = null;
    b.setAttribute('aria-pressed', String(!!status)); b.textContent = label(); $('un2').textContent = fmt.format(r.follower); feedFollow = null;
    $('umsg').textContent = status === 'angefragt' ? `Anfrage gesendet. ${u.username} muss sie annehmen.` : ''; lockText();
    if (status) count(status === 'folgt' ? 'folgen' : 'folgen-anfrage');
    if (u.privat && (was === 'folgt' || status === 'folgt')) renderUser(name);   // the tours appear or disappear
  };
  let items = [];
  const more = async () => {
    const { data, error: e3 } = await selectPosts(q => q.eq('user_id', u.user_id).order('datum', { ascending: false }).range(items.length, items.length + 14));
    if (pageMode !== 'user' || !$('ulist')) return;
    if (e3) { $('ulist').innerHTML = '<li class="note">Die Touren konnten gerade nicht geladen werden.</li>'; return; }
    const add = data.map(postItem); await loadMyLikes(add.map(x => x.id)); const first = !items.length; items = items.concat(add);
    if (first) $('ulist').innerHTML = items.length ? '' : `<li class="note">${me ? 'Du hast' : esc(u.username) + ' hat'} noch keine Tour geteilt.</li>`;
    $('ulist').insertAdjacentHTML('beforeend', add.map(x => `<li class="post" data-id="${x.id}"><div class="ascpick static">${postHead(x)}</div>${postBody(x, true)}</li>`).join(''));
    wirePosts($('ulist'), items);
    $('umore').innerHTML = add.length === 15 ? '<button type="button" class="onmap" id="umorebtn">Weitere Touren laden</button>' : '';
    if ($('umorebtn')) $('umorebtn').onclick = more;
  };
  await checkAdmin(); if (canSee) more();
}
async function renderFeed(more) {
  const page = $('page');
  if (!more) {
    feedItems = [];
    page.innerHTML = `<div class="home feed"><section class="feedhead"><div><p class="eyebrow">Community</p><h2>Touren der Community</h2><p class="lede">Gipfel, die andere gerade bestiegen haben – mit Bericht, Fotos und Track.</p></div>` +
      `<button type="button" class="primary sharetour" id="fshare">Tour teilen</button></section>` +
      (sbUser && social ? `<div class="seg3 ftabs" role="tablist">${[['all', 'Alle'], ['follow', 'Gefolgt']].map(([v, t]) => `<button type="button" role="tab" data-fm="${v}" aria-selected="${v === feedMode}">${t}</button>`).join('')}</div>` : '') +
      (social ? `<div class="usearch"><label class="sr" for="uq">Nutzer suchen</label><input id="uq" type="search" autocomplete="off" placeholder="🔍 Nutzer suchen" maxlength="20"><ul class="ures" id="ures" hidden></ul></div>` : '') +
      `<ul class="asc posts" id="feedlist"><li class="note">Touren werden geladen …</li></ul><div id="feedmore"></div></div>`;
    $('fshare').onclick = () => openComposer(-1);
    if ($('uq')) { let tmr = 0, seq = 0; $('uq').oninput = () => { clearTimeout(tmr); tmr = setTimeout(async () => {
      const q = $('uq').value.trim(), res = $('ures'), my = ++seq; if (q.length < 2) { res.hidden = true; return; }
      const { data, error } = await sb.rpc('nutzer_suchen', { q }); if (my !== seq || !$('ures')) return;
      res.hidden = false;
      res.innerHTML = error ? '<li class="note small">Die Suche ist gleich verfügbar.</li>' : data.length ? data.map(u => `<li><a class="puser" href="${ROOT}#nutzer/${encodeURIComponent(u.username)}" data-user="${esc(u.username)}">${av(u.username, 'sm')}<span><b>${esc(u.username)}${u.privat ? ' 🔒' : ''}</b><small>${u.touren == 1 ? '1 geteilte Tour' : fmt.format(u.touren) + ' geteilte Touren'}</small></span></a></li>`).join('') : '<li class="note small">Niemand gefunden.</li>';
      res.querySelectorAll('[data-user]').forEach(b => { b.onclick = ev => { ev.preventDefault(); showUser(b.dataset.user); }; });
    }, 250); }; }
    page.querySelectorAll('[data-fm]').forEach(b => { b.onclick = () => { feedMode = b.dataset.fm; feedFollow = null; renderFeed(); }; });
    if (!sbUser) feedMode = 'all';
  }
  if (!sb) { $('feedlist').innerHTML = '<li class="note">Die Community ist nur auf alpen-gipfel.de verfügbar.</li>'; return; }
  const from = feedItems.length;
  if (feedMode === 'follow' && !feedFollow) { const r = await sb.from('folgen').select('*'); feedFollow = (r.data || []).filter(x => x.bestaetigt !== false).map(x => x.folgt); }
  if (feedMode === 'follow' && !feedFollow.length) { $('feedlist').innerHTML = `<li class="emptybox"><h3>Du folgst noch niemandem</h3><p>Tippe bei einer Tour auf den Namen, um das Profil zu sehen und der Person zu folgen.</p></li>`; $('feedmore').innerHTML = ''; return; }
  const [{ data, error }] = await Promise.all([selectPosts(q => (feedMode === 'follow' ? q.in('user_id', feedFollow) : q).order('created_at', { ascending: false }).range(from, from + 14)), checkAdmin()]);
  if (pageMode !== 'feed') return;
  if (error) { $('feedlist').innerHTML = '<li class="note">Die Touren konnten gerade nicht geladen werden.</li>'; return; }
  const items = data.map(postItem); await loadMyLikes(items.map(x => x.id)); feedItems = feedItems.concat(items);
  const list = $('feedlist');
  if (!more) list.innerHTML = '';
  if (!feedItems.length) list.innerHTML = `<li class="emptybox"><h3>Noch keine Touren geteilt</h3><p>Sei die oder der Erste: Teile deine letzte Gipfeltour mit Fotos und Track.</p></li>`;
  list.insertAdjacentHTML('beforeend', items.map(x => `<li class="post" data-id="${x.id}"><div class="ascpick static">${postHead(x)}</div>${postBody(x, true)}</li>`).join(''));
  wirePosts(list, feedItems);
  $('feedmore').innerHTML = items.length === 15 ? '<button type="button" class="onmap" id="fmore">Weitere Touren laden</button>' : '';
  if ($('fmore')) $('fmore').onclick = () => renderFeed(true);
}
async function loadPostReports(box) {               // reported posts, for admins
  const sec = document.createElement('div'); box.appendChild(sec);
  const { data, error } = await sb.rpc('beitrag_meldungen_liste');
  if (error) { sec.innerHTML = '<h3 class="h3">Gemeldete Touren</h3><p class="note">Noch nicht eingerichtet (supabase/community.sql ausführen).</p>'; return; }
  const draw = rows => {
    sec.innerHTML = `<h3 class="h3">Gemeldete Touren</h3>` + (rows.length ? `<ul class="slist">${rows.map((r, k) => { const i = indexOfId(+r.gipfel);
      return `<li><span><b>${esc(r.titel)}</b> von ${esc(r.autor || '?')} · ${i >= 0 ? esc(D.peaks.n[i]) : r.gipfel}<small class="note">„${esc(r.grund)}“ · ${new Date(r.created_at).toLocaleDateString('de-DE')}</small></span>` +
        `<span class="ascbtns">${i >= 0 ? `<button type="button" class="onmap" data-open="${i}">Ansehen</button>` : ''}<button type="button" class="onmap" data-del="${k}">Beitrag löschen</button><button type="button" class="onmap" data-ok="${k}">Meldung erledigt</button></span></li>`; }).join('')}</ul>`
      : '<p class="note">Keine offenen Meldungen.</p>');
    sec.querySelectorAll('[data-open]').forEach(b => { b.onclick = () => { detailTab = 'routes'; explore(true); showDetail(+b.dataset.open); }; });
    sec.querySelectorAll('[data-del]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.del]; if (!confirm(`„${r.titel}“ löschen?`)) return; if (r.fotos && r.fotos.length) await sb.storage.from('fotos').remove(r.fotos); await sb.rpc('beitrag_entfernen', { beitrag: r.beitrag_id }); draw(rows.filter(x => x.beitrag_id !== r.beitrag_id)); }; });
    sec.querySelectorAll('[data-ok]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.ok]; await sb.rpc('beitrag_meldung_erledigt', { beitrag: r.beitrag_id }); draw(rows.filter(x => x.beitrag_id !== r.beitrag_id)); }; });
  };
  draw(data || []);
}
function ferGroups(net) {                         // connected via_ferrata sections: { ways, verts, len }
  const parent = net.ways.map((_, k) => k), find = k => parent[k] === k ? k : (parent[k] = find(parent[k])), grp = new Map();
  net.adj.forEach(a => { let first = -1; for (let j = 1; j < a.length; j += 3) if (net.ways[a[j]].fer) { if (first < 0) first = a[j]; else parent[find(a[j])] = find(first); } });
  const byName = new Map();                       // secured stretches of one named path form one via ferrata (e.g. Georg Jäger-Steig, many short pieces)
  net.ways.forEach((w, k) => { if (!w.fer || !w.name) return; if (byName.has(w.name)) parent[find(k)] = find(byName.get(w.name)); else byName.set(w.name, k); });
  net.adj.forEach((a, v) => { for (let j = 1; j < a.length; j += 3) { const wi = a[j]; if (!net.ways[wi].fer) continue; const g = find(wi); const e = grp.get(g) || { ways: new Set(), verts: new Set(), len: 0 }; e.ways.add(wi); e.verts.add(v); grp.set(g, e); } });
  for (const g of grp.values()) g.len = [...g.ways].reduce((s, wi) => s + net.ways[wi].len, 0);
  return [...grp.values()];
}
function hutsAlong(ll, top) {                     // named huts on the way (within 80 m), in walking order, not the one at the summit
  if (!GEO || !GEO.huts) return [];
  let s = 90, n = -90, w = 180, e = -180; ll.forEach(p => { s = Math.min(s, p[0]); n = Math.max(n, p[0]); w = Math.min(w, p[1]); e = Math.max(e, p[1]); });
  const found = [];
  for (const h of GEO.huts) {
    const p = [h[1], h[0]]; if (!h[2] || p[0] < s - .001 || p[0] > n + .001 || p[1] < w - .0015 || p[1] > e + .0015 || metres(p, top) < 300) continue;
    let bd = 80, at = -1; ll.forEach((q, k) => { const dd = metres(p, q); if (dd < bd) { bd = dd; at = k; } });
    if (at >= 0) found.push([at, h[2]]);
  }
  return found.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
async function computeAscents(i, d) {
  const P = D.peaks, id = P.id[i], top = [P.la[i], P.lo[i]];
  const near = d.pk && d.pk[0] ? d.pk[0][1] : 5;
  const dist = Math.round(Math.min(11, Math.max(6, near + 2.5)) * 1000);       // scripts/build_ways.py covers the same distance
  const rels = (d.rt || []).map(r => +r[0]), rtOf = new Map((d.rt || []).map(r => [+r[0], r]));
  let area = await loadWays(wayTilesNear(top, dist), rels);
  const members = area.members, onRoute = id => { for (const s of members.values()) if (s.has(id)) return true; return false; };
  const pick = (pts, m) => area.ways.filter(w => nearAny(w.ll, pts, m));
  const chosen = new Map(), add = ws => ws.forEach(w => { if (!chosen.has(w.id)) chosen.set(w.id, w); });
  add(pick([top], dist)); add(area.ways.filter(w => onRoute(w.id)));
  const carParks = new Map(), addParks = ps => ps.forEach(p => carParks.set(p.p.join(), p));
  addParks(area.parks.filter(p => metres(p.p, top) < dist));
  let net = buildNet([...chosen.values()]);
  if (!net.pts.length) return { list: [], why: 'noway' };
  // where do the marked routes and via ferratas begin? Far from the summit, load paths and car parks there too
  const relStart = rel => { let best = null, bd = 0;
    for (let v = 0; v < net.pts.length; v++) { const a = net.adj[v]; for (let j = 1; j < a.length; j += 3) if (members.get(rel).has(net.ways[a[j]].id)) { const dd = metres(net.pts[v], top); if (dd > bd) { bd = dd; best = v; } break; } }
    return best; };
  const ends = [];
  for (const rel of rels) if (members.has(+rel)) { const v = relStart(+rel); if (v != null && metres(net.pts[v], top) > 2500) ends.push(net.pts[v]); }
  for (const g of ferGroups(net)) if (g.len >= 150) { let bv = null, bd = 0; g.verts.forEach(v => { const dd = metres(net.pts[v], top); if (dd > bd) { bd = dd; bv = v; } }); if (bd > 2500) ends.push(net.pts[bv]); }
  if (ends.length) {
    const pts = ends.slice(0, 8);
    area = await loadWays(pts.flatMap(p => wayTilesNear(p, 3500)));
    add(pick(pts, 3500)); addParks(area.parks.filter(p => pts.some(q => metres(p.p, q) < 3500)));
    net = buildNet([...chosen.values()]);
  }
  // no path reaches the summit: only an approach to the last mapped point. Where climbs and high alpine routes are known, the last
  // metres without a path are climbing (e.g. the Große Zinne), so a much smaller gap counts there
  const climbs = (d.cc || []).some(c => c[2] === 1), [sv, sd] = nearestVert(net, top), noSummit = sd > 250 || (sd > 50 && climbs && !(d.ap || []).length && !(d.rt || []).length);
  // starting points: public car parks (centre of the area), else the stored ones, else stops
  let starts = [...carParks.values()];
  if (!starts.length) starts = (d.pk || []).map(s => ({ name: s[0], p: [s[2], s[3]], kind: 0 }));
  if (!starts.length) starts = (d.st || []).map(s => ({ name: s[0], p: [s[2], s[3]], kind: s[4] }));
  const parks = [], usedV = new Set();
  for (const s of starts) { const [v, sn] = nearestVert(net, s.p); if (v >= 0 && sn < 250 && !usedV.has(v)) { usedV.add(v); parks.push({ ...s, v, sn }); } }
  const linked = dijkstra(net, sv, () => 1), island = noSummit || !parks.some(p => linked.dist[p.v] < Infinity);
  const comp = new Int32Array(net.pts.length).fill(-1);  // connected parts of the path network, to know what can be reached from a car park
  for (let s0 = 0, nc = 0; s0 < net.pts.length; s0++) if (comp[s0] < 0) { const st = [s0]; comp[s0] = nc;
    while (st.length) { const a = net.adj[st.pop()]; for (let j = 0; j < a.length; j += 3) if (comp[a[j]] < 0) { comp[a[j]] = nc; st.push(a[j]); } } nc++; }
  // approaches may also start at a stop (cable car, train, bus): many high huts are reached that way (e.g. car-free Zermatt)
  const zStarts = parks.slice();
  for (const s of (d.st || []).map(s => ({ name: s[0], p: [s[2], s[3]], kind: s[4] }))) { const [v, sn] = nearestVert(net, s.p); if (v >= 0 && sn < 250 && !zStarts.some(z => z.v === v)) zStarts.push({ ...s, v, sn }); }
  const parkComps = new Set(zStarts.map(p => comp[p.v]));
  const groups = ferGroups(net), shortFer = new Set();     // a few metres of cable on an ordinary path do not make it a via ferrata
  groups.forEach(g => { if (g.len < 150) g.ways.forEach(wi => shortFer.add(wi)); });
  const base = (w, k) => w.fer ? (shortFer.has(k) ? 2 : Infinity) : (ROADF[w.h] || 1) * (w.grade >= 6 ? 8 : w.grade === 5 ? 4 : w.grade === 4 ? 1.6 : 1);
  const trace = (r, v) => { const verts = [], wl = []; while (v !== -1) { verts.push(v); if (r.via[v] >= 0) wl.push(r.via[v]); v = r.prev[v]; } return { verts, wl }; };
  const bestPark = r => { let best = null; for (const p of parks) { const c = r.dist[p.v] + p.sn * 3; if (c < Infinity && (!best || c < best.c)) best = { p, c }; } return best; };
  const fromBest = factor => {                    // the car park with the cheapest way to the summit
    const r = dijkstra(net, sv, factor), b = bestPark(r); if (!b) return null;
    const t = trace(r, b.p.v); return { park: b.p, cost: b.c, ...t };
  };
  const viaStart = (start, factor, own) => {      // from the car park closest (on foot) to where the route begins, then the route up
    const up = dijkstra(net, sv, factor); if (start == null || up.dist[start] === Infinity) return null;
    const down = dijkstra(net, start, (w, k) => w.fer && !(own && own.has(k)) ? (shortFer.has(k) ? 2 : 4) : base(w, k)), b = bestPark(down); if (!b) return null;
    const a = trace(down, b.p.v), c = trace(up, start);
    return { park: b.p, cost: b.c + up.dist[start], verts: a.verts.concat(c.verts.slice(1)), wl: a.wl.concat(c.wl) };
  };
  const usedOf = (res, test) => { let u = 0; res.wl.forEach((wi, k) => { if (test(wi)) u += metres(net.pts[res.verts[k]], net.pts[res.verts[k + 1]]); }); return u; };
  const out = [], normal = island ? null : fromBest(base);
  if (normal) out.push({ type: 'normal', res: normal });
  for (const rel of island ? [] : rels) {
    const set = members.get(+rel); if (!set) continue;
    const f = (w, k) => set.has(w.id) ? (w.fer ? 1 : base(w, k)) * 0.3 : base(w, k);
    const s = relStart(+rel), res = s != null && metres(net.pts[s], top) > 300 ? viaStart(s, f) : fromBest(f);
    if (!res) continue;
    let relLen = 0; net.ways.forEach(w => { if (set.has(w.id)) relLen += w.len; });
    if (relLen && usedOf(res, wi => set.has(net.ways[wi].id)) / relLen > 0.3) out.push({ type: 'rel', rel: +rel, res, name: ((d.rt.find(x => x[0] === rel) || [])[1]) || '' });
  }
  // via ferratas near the summit: start below the ferrata, climb it, on to the summit
  const free = dijkstra(net, sv, (w, k) => w.fer ? 1 : base(w, k));
  const cand = island ? [] : groups.filter(g => g.len >= 150).map(g => ({ ...g, near: Math.min(...[...g.verts].map(v => free.dist[v])) }))
    .filter(g => g.near < 6000).sort((a, b) => a.near - b.near).slice(0, 4);
  const pathEdge = v => { const a = net.adj[v]; for (let j = 1; j < a.length; j += 3) if (!net.ways[a[j]].fer) return true; return false; };
  for (const g of cand) {
    const f = (w, k) => w.fer ? (g.ways.has(k) ? 0.25 : shortFer.has(k) ? 2 : 3) : base(w, k);
    const up = dijkstra(net, sv, f), vs = [...g.verts].filter(v => up.dist[v] < Infinity);
    if (!vs.length) continue;
    const topD = Math.min(...vs.map(v => up.dist[v]));
    // the places where paths join the ferrata, lowest first: each can be its own way in (e.g. from two sides of a ridge)
    const exits = vs.filter(v => pathEdge(v) && up.dist[v] - topD > 100).sort((a, b) => up.dist[b] - up.dist[a]);
    const names = {}; g.ways.forEach(wi => { const nm = net.ways[wi].name; if (nm) names[nm] = (names[nm] || 0) + net.ways[wi].len; });
    const name = Object.keys(names).sort((a, b) => names[b] - names[a])[0] || '';   // unnamed: titled after the huts on the way, like the normal way
    const tried = [];
    for (const s of exits) {
      if (tried.length === 2 || tried.some(t => metres(net.pts[t], net.pts[s]) < 300)) continue;
      tried.push(s);
      const res = viaStart(s, f, g.ways); if (!res) continue;
      if (usedOf(res, wi => g.ways.has(wi)) < Math.min(150, g.len * 0.3) || (normal && res.cost > normal.cost * 3)) continue;
      out.push({ type: 'fer', res, name });
    }
  }
  // drop near-identical results; a marked route that is the easiest way replaces the plain one
  const same = (a, b) => { const A = new Set(a.verts); let n = 0; b.verts.forEach(v => { if (A.has(v)) n++; }); return n / Math.min(a.verts.length, b.verts.length) > 0.7; };
  const hasFer = r => r.wl.some(wi => net.ways[wi].fer && !shortFer.has(wi));
  const list = [];
  for (const x of out) {
    const k = list.findIndex(y => hasFer(x.res) === hasFer(y.res) && same(x.res, y.res));   // a via ferrata is never the same as a path
    if (k < 0) list.push(x);
    else if (list[k].type === 'normal' && x.type === 'rel') list[k] = { ...x, easiest: true };
  }
  // approaches to the last mapped point: where no path reaches the summit from a car park, and to huts right below the summit
  // that none of the ascents passes (e.g. the Hörnlihütte below the Matterhorn); the rest is climbing, glacier or pathless
  const zf = (w, k) => w.fer ? (shortFer.has(k) ? 2 : 3) : base(w, k);
  const approach = (end, name) => { const r = dijkstra(net, end, zf);
    let b = null; for (const p of zStarts) { const c = r.dist[p.v] + p.sn * 3; if (c < Infinity && (!b || c < b.c)) b = { p, c }; } if (!b) return null;
    return { type: 'zu', res: { park: b.p, cost: b.c, ...trace(r, b.p.v) }, name, end }; };
  const viaHut = (hv, name) => {                    // the way up past a hut: from the nearest car park or stop to the hut, then on to the summit
    const up = dijkstra(net, sv, zf); if (up.dist[hv] === Infinity) return null;
    const a = approach(hv, name); if (!a) return null; const c = trace(up, hv);
    return { type: 'hut', name, res: { park: a.res.park, cost: a.res.cost + up.dist[hv], verts: a.res.verts.concat(c.verts.slice(1)), wl: a.res.wl.concat(c.wl) } }; };
  const hutAt = v => { if (!GEO || !GEO.huts) return null; let best = null, bd = 150; for (const h of GEO.huts) { const dd = metres(net.pts[v], [h[1], h[0]]); if (h[2] && dd < bd) { bd = dd; best = h; } } return best; };
  const zu = [];
  if (island || !list.length) {
    let end = -1, ed = Infinity; for (let v = 0; v < net.pts.length; v++) if (parkComps.has(comp[v])) { const dd = metres(net.pts[v], top); if (dd < ed) { ed = dd; end = v; } }
    if (end >= 0 && ed < 3000) { const h = hutAt(end), a = approach(end, h ? 'Zustieg bis ' + h[2] : 'Zustieg bis zum Wegende');
      if (a && ed < 60) { a.type = 'hut'; a.name = ''; }   // the path reaches the summit after all, only not from a car park: a full ascent
      if (a) zu.push(a); }
  }
  if (GEO && GEO.huts) {
    const onRoute = new Set(list.flatMap(x => hutsAlong([x.res.park.p, ...x.res.verts.map(v => net.pts[v])], top)));
    const huts = GEO.huts.filter(h => h[2] && !onRoute.has(h[2]) && metres([h[1], h[0]], top) < 2500 && metres([h[1], h[0]], top) > 150).sort((a, b) => metres([a[1], a[0]], top) - metres([b[1], b[0]], top));
    for (const h of huts) {
      if (zu.length >= 2) break;
      const [hv, hd] = nearestVert(net, [h[1], h[0]]);
      if (hd > 150 || !parkComps.has(comp[hv]) || zu.some(z => z.end != null && hutAt(z.end) === h)) continue;
      const a = !island && linked.dist[hv] < Infinity ? viaHut(hv, 'Über ' + h[2]) : approach(hv, 'Zustieg bis ' + h[2]);
      if (a && !list.concat(zu).some(y => same(y.res, a.res))) zu.push(a);
    }
  }
  list.push(...zu);
  // describe each: line, length, difficulty, the longest named paths, height gain and time
  for (const x of list) {
    const r = x.res, ll = [x.res.park.p, ...r.verts.map(v => net.pts[v])];
    if (sd > 5 && x.type !== 'zu') ll.push(top);
    if (sd > 50 && x.type !== 'zu') x.endM = Math.round(sd / 10) * 10;
    x.ll = ll; x.km = ll.reduce((s, p, k) => k ? s + metres(ll[k - 1], p) : 0, 0) / 1000;
    let grade = 0, vf = '', fer = false; const names = {};
    x.fer = r.wl.map((wi, k) => net.ways[wi].fer && !shortFer.has(wi) ? [net.pts[r.verts[k]], net.pts[r.verts[k + 1]]] : null).filter(Boolean);
    r.wl.forEach(wi => { const w = net.ways[wi]; if (!ROADF[w.h]) grade = Math.max(grade, w.grade); if (w.fer && !shortFer.has(wi)) { fer = true; if (w.vf > vf) vf = w.vf; } if (w.name && !shortFer.has(wi) && !/^(tertiary|secondary|primary)$/.test(w.h)) names[w.name] = (names[w.name] || 0) + w.len; });
    x.grade = grade; x.vf = vf; x.cat = fer ? 2 : grade >= 4 ? 1 : 0;
    const known = x.type === 'rel' && rtOf.get(x.rel);          // never easier than what is recorded for this route
    if (known) { x.cat = Math.max(x.cat, known[2]); x.grade = Math.max(x.grade, +known[3] || 0); if (String(known[4] || '') > x.vf) x.vf = String(known[4]); }
    if (x.type !== 'zu' && !x.cat && !x.grade && climbs && !(d.cc || []).some(c => c[2] === 0)) { x.cat = 1; x.climbs = true; }   // no difficulty in OSM, and only climbs are known here
    const ways = Object.keys(names).sort((a, b) => names[b] - names[a]).filter(n => n !== x.name), huts = hutsAlong(ll, top);
    if (!x.name) x.name = huts.length ? 'Über ' + huts.slice(0, 2).join(' und ') : ways.length ? 'Über ' + ways.shift() : 'Normalweg';
    x.via = (x.name.startsWith('Über ') ? (huts.length > 2 ? huts.slice(2) : ways) : huts.length ? huts : ways).filter(n => !x.name.includes(n)).slice(0, 2);
    try { Object.assign(x, await climb(ll)); } catch (err) { x.up = null; x.trk = ll.map(p => [p[0], p[1], null]); }
    x.h = dinHours(x.km, x.up || 0, x.down || 0);
    if (x.type === 'zu') { const endH = x.trk[x.trk.length - 1][2]; x.gapM = Math.round(metres(ll[ll.length - 1], top) / 10) * 10; x.gapH = endH != null && P.e[i] != null ? Math.max(0, Math.round((P.e[i] - endH) / 10) * 10) : null; }
  }
  // an approach much longer than the ascents to the summit helps nobody
  const full = list.filter(x => x.type !== 'zu').map(x => x.km), shortest = full.length ? Math.min(...full) : Infinity;
  for (let k = list.length - 1; k >= 0; k--) if (list[k].type === 'zu' && (list[k].km > 1.5 * shortest || list[k].km > 16)) list.splice(k, 1);
  // a T6 ridge is no 'easiest way' when there are other ascents (e.g. Jubiläumsgrat at the Zugspitze)
  const k6 = list.findIndex(x => x.type === 'normal' && x.grade >= 6);
  if (k6 >= 0 && list.some(x => x.type !== 'zu' && x !== list[k6] && x.grade < 6)) list.splice(k6, 1);
  const shown = new Set(list.filter(x => x.type === 'rel').map(x => x.rel));
  return { list, why: noSummit ? 'noway' : !parks.length ? 'nopark' : island ? 'island' : list.length ? '' : 'nopark', rest: (d.rt || []).filter(r => !shown.has(r[0])) };
}
/* ---------- details of a summit are loaded in small files when it is opened ---------- */
const chunkCache = new Map();
let inlineDetails = null, startPts = [];
async function detailOf(i) {
  const size = D.meta.chunk, c = Math.floor(i / size);
  let p = chunkCache.get(c);
  if (!p) {
    p = inlineDetails ? Promise.resolve(inlineDetails[c]) : fetch(ROOT + 'data/d/' + c + '.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    chunkCache.set(c, p); p.catch(() => chunkCache.delete(c));
  }
  const chunk = await p, d = {};
  for (const key in chunk) d[key] = chunk[key][i % size];
  return d;
}
const START_KIND = ['Parkplatz', 'Bushaltestelle', 'Bahnhof', 'Seilbahnstation'];
function startHtml(d) {
  const item = ([name, dist, la, lo, kind]) => `<li>${esc(name || START_KIND[kind] + ' ohne Namen')}` +
    `<a class="onmap" href="https://www.google.com/maps/dir/?api=1&destination=${la},${lo}" target="_blank" rel="noopener">Anfahrt</a>` +
    `<small>${kind ? START_KIND[kind] + ' · ' : ''}${n1(dist)} km Luftlinie zum Gipfel</small></li>`;
  const pk = d.pk || [], st = d.st || [];
  if (!pk.length && !st.length) return `<p class="note">Im Umkreis von 12 km ist kein öffentlicher Parkplatz und keine Haltestelle erfasst.</p>`;
  return `<section class="ways"><h3 class="h3">Ausgangspunkte in der Nähe</h3>` +
    (pk.length ? `<div class="kind"><div class="kh"><span class="kb kp">P</span><small>Nächste öffentliche Parkplätze</small></div><ul class="rts">${pk.map(item).join('')}</ul></div>` : '') +
    (st.length ? `<div class="kind"><div class="kh"><span class="kb kh2">H</span><small>Nächste Haltestellen</small></div><ul class="rts">${st.map(item).join('')}</ul></div>` : '') +
    `<p class="note">Die nächsten Punkte nach Luftlinie, auf der Karte mit P und H markiert. Der Weg von dort zum Gipfel kann deutlich länger sein oder auf der anderen Talseite beginnen; prüfe ihn auf der Karte.</p></section>`;
}
// summit picture from Wikimedia Commons (the Wikidata image of the summit), with author and licence as Commons requires
const bannerCache = new Map();
async function loadBanner(i, file) {
  const fig = $('dhero'); if (!fig || !$('dbimg')) return;
  try {
    let info = bannerCache.get(file);
    if (!info) {
      const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&titles=' + encodeURIComponent('File:' + file);
      let r = await fetch(u); if (!r.ok) { await new Promise(z => setTimeout(z, 1800)); r = await fetch(u); }   // Commons sometimes asks to slow down
      const j = await r.json(), pg = Object.values(j.query.pages)[0], ii = pg.imageinfo[0], m = ii.extmetadata || {};
      const txt = h => { const t = document.createElement('div'); t.innerHTML = h || ''; return t.textContent.replace(/\s+/g, ' ').trim(); };
      info = { src: ii.thumburl || ii.url, page: ii.descriptionurl, artist: txt(m.Artist && m.Artist.value).slice(0, 60), lic: txt(m.LicenseShortName && m.LicenseShortName.value), licUrl: m.LicenseUrl ? m.LicenseUrl.value : '' };
      bannerCache.set(file, info);
    }
    if (selected !== i || !$('dbimg')) return;
    const img = $('dbimg'); img.onload = () => fig.classList.add('img'); img.onerror = () => img.remove(); img.src = info.src;
    $('dbcap').innerHTML = `Foto: <a href="${esc(info.page)}" target="_blank" rel="noopener">${esc(info.artist || 'Wikimedia Commons')}</a>` + (info.lic ? ` · ${info.licUrl ? `<a href="${esc(info.licUrl)}" target="_blank" rel="noopener">${esc(info.lic)}</a>` : esc(info.lic)}` : '');
  } catch (err) { if ($('dbimg')) $('dbimg').remove(); }
}
function showDetail(i, fromMap, noPush) {
  count('gipfel:' + D.peaks.id[i]);
  if (pageMode) setPage(null);
  if (selected !== i) close3d();
  selected = i;
  $('bookpanel').hidden = true;
  if (HOSTED) {
    if (!noPush && location.pathname !== peakUrl(i)) history.pushState({ p: D.peaks.id[i] }, '', peakUrl(i));
    document.title = peakTitle(i);
  }
  const box = $('detail');
  box.innerHTML = `<button class="back" id="back" type="button">← Zur Liste</button><div><h2 tabindex="-1" id="dtitle">${esc(D.peaks.n[i])}</h2></div><p class="note" id="dload" role="status">Angaben werden geladen …</p>`;
  box.hidden = false; $('back').onclick = () => closeDetail();
  if (!fromMap) $('dtitle').focus({ preventScroll: true });
  startPts = []; if (peakLayer) peakLayer.redraw(); renderList();
  detailOf(i).then(d => { if (selected === i) renderDetail(i, fromMap, d); },
    () => { if (selected === i && $('dload')) $('dload').textContent = 'Die Angaben zu diesem Gipfel konnten nicht geladen werden. Prüfe die Verbindung und öffne den Gipfel noch einmal.'; });
}
let detailTab = 'over', curDetail = null;
function setTab(k, user) {
  detailTab = k;
  if (k === 'routes' && HOSTED && curDetail && curDetail.i === selected) loadAscents(selected, curDetail.d);
  document.querySelectorAll('#detail .dtabs button').forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll('#detail .dpanel').forEach(p => { p.hidden = p.id !== 'dp-' + k; });
  if (user) { const el = $('detail'), t = el.querySelector('.dtabs'), top = t.offsetTop - parseFloat(getComputedStyle(el).paddingTop); if (el.scrollTop > top) el.scrollTop = top; }
}
function renderDetail(i, fromMap, d) {
  curDetail = { i, d }; selKey = '';
  const P = D.peaks, e = P.e[i], la = P.la[i], lo = P.lo[i];
  const pl = placeNames(i);
  startPts = [...(d.pk || []), ...(d.st || [])];
  const countries = arr(P.c[i]).map(x => D.countries[x].n).join(', ') || '–';
  const sub = arr(d.sg).map(x => D.subgroups[x]).join(', ');
  if (!rankByEle) {
    const order = [...Array(N).keys()].filter(k => P.e[k] != null).sort((a, b) => P.e[b] - P.e[a]);
    rankByEle = new Int32Array(N).fill(0); order.forEach((k, r) => rankByEle[k] = r + 1);
  }
  const wp = d.wp;
  let wpLink = '';
  if (wp) { const k = wp.indexOf(':'); wpLink = `<a href="https://${esc(wp.slice(0, k))}.wikipedia.org/wiki/${encodeURIComponent(wp.slice(k + 1).replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia</a>`; }
  const el = $('detail'), nR = (d.rt || []).length + (d.ap || []).length + (d.cc || []).length, nS = (d.pk || []).length + (d.st || []).length;
  const tabs = [['over', 'Übersicht', ''], ['routes', 'Routen', HOSTED ? '' : nR || ''], ['wx', 'Wetter', ''], ['go', 'Anfahrt', nS || '']];
  el.innerHTML =
    `<div class="dhero" id="dhero">${d.im && HOSTED ? `<img class="dhimg" id="dbimg" alt="" aria-hidden="true"><span class="dhcap" id="dbcap"></span>` : ''}` +
    `<div class="dtop"><button class="back" id="back" type="button">← Zur Liste</button>${HOSTED ? `<button type="button" class="sharebtn" id="share2" aria-label="${esc(P.n[i])} teilen">${SHARE_ICON}<span>Teilen</span></button>` : ''}</div>` +
    `<div><h2>${esc(P.n[i])}</h2>${P.an[i] ? `<div class="alt">auch: ${esc(P.an[i])}</div>` : ''}</div>` +
    `<div class="summit"><span class="big">${e == null ? '–' : fmt.format(e)}</span><span class="unit">m Höhe</span>` +
    (e != null ? `<span class="rank">Rang ${fmt.format(rankByEle[i])}<br>von ${fmt.format(N)} Gipfeln</span>` : `<span class="rank">Höhe in OpenStreetMap<br>nicht eingetragen</span>`) + `</div></div>` +
    `<button type="button" class="wxnow" id="wxnow"><span class="lab">Heute am Gipfel</span><span id="wxnowt">Wetter wird geladen …</span></button>` +
    `<div class="dtabs" role="tablist" aria-label="Angaben zum Gipfel">${tabs.map(([k, t, n]) => `<button type="button" role="tab" id="dt-${k}" aria-controls="dp-${k}" data-k="${k}">${t}${n ? `<span>${n}</span>` : ''}</button>`).join('')}</div>` +
    `<section class="dpanel" role="tabpanel" id="dp-over" aria-labelledby="dt-over">` +
    `<div class="bookrow" id="bookrow"></div>` +
    `<dl class="facts">` +
    (me ? `<dt>Entfernung</dt><dd>${km(distKm[i])} Luftlinie von deinem Standort</dd>` : '') +
    `<dt>Koordinaten</dt><dd>${la.toFixed(5)}° N, ${lo.toFixed(5)}° O<small>${dms(la, 'N', 'S')}, ${dms(lo, 'O', 'W')}</small></dd>` +
    `<dt>Land</dt><dd>${esc(countries)}</dd>` +
    `<dt>Bundesland / Region</dt><dd>${esc(pl.s || '–')}</dd>` +
    `<dt>Gebirgsgruppe</dt><dd>${esc(pl.g || 'Ohne Zuordnung')}${sub ? `<small>Untergruppe: ${esc(sub)}</small>` : ''}</dd>` +
    (d.p ? `<dt>Schartenhöhe</dt><dd>${fmt.format(d.p)} m</dd>` : '') +
    `<dt>Wege und Routen</dt><dd>${nR ? `${nR} erfasst · <button type="button" class="linkbtn" data-goto="routes">ansehen</button>` : 'keine erfasst'}</dd>` +
    `</dl>` +
    `<div class="offrow" id="offrow"></div><div class="links"><button type="button" id="zoomto">Auf Karte zeigen</button>${HOSTED ? '<button type="button" id="show3d">3D-Ansicht</button><button type="button" id="planit">Tour planen</button><button type="button" id="share">Teilen</button>' : ''}` +
    `<a href="https://www.openstreetmap.org/node/${P.id[i]}" target="_blank" rel="noopener">OpenStreetMap</a>${wpLink}` +
    `<a href="https://www.opentopomap.org/#marker=15/${la}/${lo}" target="_blank" rel="noopener">Topokarte</a></div>` +
    (SEO_TEXT && SEO_TEXT.id === P.id[i] ? `<section class="about">${SEO_TEXT.html}</section>` : '') + `</section>` +
    `<section class="dpanel" role="tabpanel" id="dp-routes" aria-labelledby="dt-routes">${routesHtml(i, d)}</section>` +
    `<section class="dpanel" role="tabpanel" id="dp-wx" aria-labelledby="dt-wx"><section class="wx" id="wx"><h3>Wetter am Gipfel, nächste 7 Tage</h3><div id="wxbody" class="note">Vorhersage wird geladen …</div></section></section>` +
    `<section class="dpanel" role="tabpanel" id="dp-go" aria-labelledby="dt-go">${startHtml(d)}</section>`;
  setTab(detailTab, false);
  el.querySelectorAll('.dtabs button').forEach(btn => { btn.onclick = () => setTab(btn.dataset.k, true); });
  el.querySelector('.dtabs').onkeydown = ev => {
    const keys = tabs.map(t => t[0]), k = keys.indexOf(detailTab);
    const to = ev.key === 'ArrowRight' ? keys[(k + 1) % keys.length] : ev.key === 'ArrowLeft' ? keys[(k + keys.length - 1) % keys.length] : ev.key === 'Home' ? keys[0] : ev.key === 'End' ? keys[keys.length - 1] : null;
    if (to) { ev.preventDefault(); setTab(to, true); $('dt-' + to).focus(); }
  };
  el.querySelectorAll('.about a[href*="gipfel/"]').forEach(a => { a.onclick = ev => { const m = a.getAttribute('href').match(/-(\d+)\.html$/), k = m ? indexOfId(+m[1]) : -1; if (k >= 0) { ev.preventDefault(); showDetail(k); } }; });
  el.querySelectorAll('[data-goto]').forEach(btn => { btn.onclick = () => setTab(btn.dataset.goto, true); });
  $('wxnow').onclick = () => setTab('wx', true);
  el.hidden = false; el.scrollTop = 0;
  loadWeather(i);
  $('back').onclick = () => closeDetail();
  renderBookRow(i);
  if (d.im && $('dbimg')) loadBanner(i, d.im);
  if (HOSTED) renderOfflineRow(i);
  if ($('show3d')) $('show3d').onclick = () => open3d(i);
  if ($('planit')) $('planit').onclick = () => newPlan(i);
  ['share', 'share2'].forEach(id => { if ($(id)) $(id).onclick = () => sharePeak(i); });
  $('zoomto').onclick = () => { close3d(); setView('map'); centerOn(la, lo, Math.max(map.getZoom(), 13)); };
  if (MOBILE()) setSheet(fromMap ? 'half' : 'full');
  if (map && (!fromMap || MOBILE())) centerOn(la, lo, fromMap ? map.getZoom() : Math.max(map.getZoom(), HOSTED ? 13 : 12));
  el.querySelectorAll('.onmap[data-rel]').forEach(b => { b.onclick = () => showRouteOnMap(b.dataset.rel, b); });
  if (trailsFor !== i) clearTrails();
  loadTrails(i);
  if (peakLayer) peakLayer.redraw();
  renderList();
}
/* ---------- weather (MET Norway, forecast computed for the summit elevation) ---------- */
const WMO = { 0: 'Klar', 1: 'Überwiegend klar', 2: 'Teils bewölkt', 3: 'Bedeckt', 45: 'Nebel', 48: 'Reifnebel', 51: 'Leichter Niesel', 53: 'Niesel', 55: 'Starker Niesel',
  56: 'Gefrierender Niesel', 57: 'Gefrierender Niesel', 61: 'Leichter Regen', 63: 'Regen', 65: 'Starker Regen', 66: 'Gefrierender Regen', 67: 'Gefrierender Regen',
  71: 'Leichter Schneefall', 73: 'Schneefall', 75: 'Starker Schneefall', 77: 'Schneegriesel', 80: 'Leichte Regenschauer', 81: 'Regenschauer', 82: 'Starke Regenschauer',
  85: 'Schneeschauer', 86: 'Starke Schneeschauer', 95: 'Gewitter', 96: 'Gewitter mit Hagel', 99: 'Gewitter mit Hagel' };
const WIND_DIR = ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'];
const wxCache = new Map();
const dayFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
const n1 = v => v == null ? '–' : (Math.round(v * 10) / 10).toLocaleString('de-DE');
const n0 = v => v == null ? '–' : fmt.format(Math.round(v));
const hundred = v => fmt.format(Math.round(v / 100) * 100);
// MET Norway (api.met.no, free, also commercially, CC BY 4.0) -> the same daily/hourly layout the weather view uses.
// MET has no gusts, probability, snowfall, sunshine or freezing level: snow is rain below +0.5 °C, the freezing level comes
// from the summit temperature (6.5 °C per 1000 m), sunrise and sunset are computed, the rest stays empty.
const MET_SYM = { clearsky: 0, fair: 1, partlycloudy: 2, cloudy: 3, fog: 45, lightrain: 61, rain: 63, heavyrain: 65, lightrainshowers: 80, rainshowers: 81, heavyrainshowers: 82,
  lightsleet: 66, sleet: 67, heavysleet: 67, lightsleetshowers: 85, sleetshowers: 85, heavysleetshowers: 86, lightsnow: 71, snow: 73, heavysnow: 75, lightsnowshowers: 85, snowshowers: 85, heavysnowshowers: 86 };
const metCode = s => { if (!s) return null; s = s.replace(/_(day|night|polartwilight)$/, ''); if (/thunder/.test(s)) return /snow|sleet/.test(s) ? 96 : 95; return MET_SYM[s] ?? null; };
const berlin = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const localIso = t => berlin.format(t).replace(' ', 'T');            // 'YYYY-MM-DDTHH:MM' in German time
function sunTimes(day, la, lo) {                    // sunrise and sunset in German time ('HH:MM'), NOAA approximation
  const d0 = new Date(day + 'T12:00:00Z'), n = Math.round((d0 - Date.UTC(d0.getUTCFullYear(), 0, 1)) / 864e5) + 1, R = Math.PI / 180;
  const g = 2 * Math.PI / 365 * (n - 1), eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * R) / (Math.cos(la * R) * Math.cos(dec)) - Math.tan(la * R) * Math.tan(dec)) / R;
  if (!Number.isFinite(ha)) return [null, null];
  const at = mins => { const t = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth(), d0.getUTCDate()) + mins * 6e4); return localIso(t).slice(11); };
  return [at(720 - 4 * (lo + ha) - eq), at(720 - 4 * (lo - ha) - eq)];
}
async function metWeather(la, lo, e) {
  const url = `https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${la.toFixed(4)}&lon=${lo.toFixed(4)}${e != null ? '&altitude=' + Math.round(e) : ''}`;
  const r = await fetch(url); if (!r.ok) throw new Error(r.status);
  const ts = (await r.json()).properties.timeseries.map(x => ({ t: new Date(x.time), d: x.data }));
  // an hourly grid in German time, from midnight today, 7 days; each hour takes the latest forecast step at or before it
  const start = localIso(new Date()).slice(0, 10), hour = [], H = { time: [], temperature_2m: [], apparent_temperature: [], weather_code: [], precipitation: [], snowfall: [], cloud_cover: [], visibility: [], wind_speed_10m: [], wind_gusts_10m: [], wind_dir: [], freezing_level_height: [] };
  const first = ts[0].t, lastT = ts[ts.length - 1].t;
  let k = 0;
  for (let x = 0; x < 7 * 24; x++) {
    const iso = localIso(new Date(new Date(start + 'T00:00:00').getTime() + x * 36e5));   // the browser's clock is close enough to German time for the grid
    const t = new Date(new Date(start + 'T00:00:00').getTime() + x * 36e5);
    while (k + 1 < ts.length && ts[k + 1].t <= t) k++;
    const s = ts[k], ok = t >= new Date(first.getTime() - 36e5 + 1) && t <= new Date(lastT.getTime() + 6 * 36e5);
    const det = s.d.instant.details, n1h = s.d.next_1_hours, n6h = s.d.next_6_hours, T = det.air_temperature, v = det.wind_speed != null ? det.wind_speed * 3.6 : null;
    const pr = n1h ? n1h.details.precipitation_amount : n6h ? n6h.details.precipitation_amount / 6 : null;
    H.time.push(iso);
    H.temperature_2m.push(ok ? T : null);
    H.apparent_temperature.push(ok && T != null && v != null ? (T <= 10 && v > 4.8 ? 13.12 + 0.6215 * T - 11.37 * Math.pow(v, 0.16) + 0.3965 * T * Math.pow(v, 0.16) : T) : null);
    H.weather_code.push(ok ? metCode((n1h || n6h || s.d.next_12_hours || {}).summary && (n1h || n6h || s.d.next_12_hours).summary.symbol_code) : null);
    H.precipitation.push(ok ? pr : null); H.snowfall.push(ok && pr != null && T != null && T <= 0.5 ? pr : 0);
    H.cloud_cover.push(ok ? det.cloud_area_fraction : null); H.visibility.push(null);
    H.wind_speed_10m.push(ok ? v : null); H.wind_gusts_10m.push(ok && det.wind_speed_of_gust != null ? det.wind_speed_of_gust * 3.6 : null); H.wind_dir.push(ok ? det.wind_from_direction : null);
    H.freezing_level_height.push(ok && T != null && e != null ? Math.max(0, e + T / 0.0065) : null);
  }
  const Dy = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], apparent_temperature_min: [], precipitation_sum: [], precipitation_probability_max: [], snowfall_sum: [],
    wind_speed_10m_max: [], wind_gusts_10m_max: [], wind_direction_10m_dominant: [], sunshine_duration: [], sunrise: [], sunset: [] };
  for (let d = 0; d < 7; d++) {
    const xs = [...Array(24).keys()].map(h => d * 24 + h).filter(x => H.temperature_2m[x] != null), day = H.time[d * 24].slice(0, 10);
    if (!xs.length) break;
    const vals = a => xs.map(x => a[x]).filter(v => v != null), mx = a => vals(a).length ? Math.max(...vals(a)) : null, mn = a => vals(a).length ? Math.min(...vals(a)) : null, sum = a => vals(a).reduce((p, q) => p + q, 0);
    const daytime = xs.filter(x => x % 24 >= 7 && x % 24 <= 19), codes = (daytime.length ? daytime : xs).map(x => H.weather_code[x]).filter(c => c != null);
    const wi = xs.reduce((b, x) => (H.wind_speed_10m[x] ?? -1) > (H.wind_speed_10m[b] ?? -1) ? x : b, xs[0]), [rise, set] = sunTimes(day, la, lo);
    Dy.time.push(day); Dy.weather_code.push(codes.length ? Math.max(...codes) : null);
    Dy.temperature_2m_max.push(mx(H.temperature_2m)); Dy.temperature_2m_min.push(mn(H.temperature_2m)); Dy.apparent_temperature_min.push(mn(H.apparent_temperature));
    Dy.precipitation_sum.push(Math.round(sum(H.precipitation) * 10) / 10); Dy.precipitation_probability_max.push(null); Dy.snowfall_sum.push(Math.round(sum(H.snowfall) * 10) / 10);
    Dy.wind_speed_10m_max.push(mx(H.wind_speed_10m)); Dy.wind_gusts_10m_max.push(mx(H.wind_gusts_10m)); Dy.wind_direction_10m_dominant.push(H.wind_dir[wi]);
    Dy.sunshine_duration.push(null); Dy.sunrise.push(rise ? day + 'T' + rise : null); Dy.sunset.push(set ? day + 'T' + set : null);
  }
  return { daily: Dy, hourly: H };
}
async function loadWeather(i) {
  const P = D.peaks, la = P.la[i], lo = P.lo[i], e = P.e[i];
  const windy = `<a href="https://www.windy.com/${la}/${lo}?${la},${lo},11" target="_blank" rel="noopener">Wetter für diesen Punkt bei Windy öffnen</a>`;
  let data = wxCache.get(i);
  if (!data) {
    try {
      data = await metWeather(la, lo, e); wxCache.set(i, data);
    } catch (err) {
      const rec = await offGet(P.id[i]);              // no network: the forecast saved with the summit
      if (rec && rec.weather) { data = rec.weather; data.saved = rec.at; wxCache.set(i, data); }
    }
    if (!data) {
      if (selected === i && $('wxnowt')) $('wxnowt').textContent = 'Wetter gerade nicht verfügbar';
      if (selected === i && $('wxbody')) $('wxbody').innerHTML = (HOSTED ? 'Der Wetterdienst ist gerade nicht erreichbar. Öffne den Gipfel in ein paar Minuten noch einmal. ' : 'Die Vorhersage konnte nicht geladen werden. Innerhalb von claude.ai darf die Seite keine Wetterdaten abrufen; auf der eigenen Webadresse erscheint sie hier. ') + windy;
      return;
    }
  }
  if (selected !== i || !$('wxbody')) return;
  const d = data.daily, h = data.hourly;
  if ($('wxnowt')) {
    const warn = [];
    if (h.weather_code.slice(0, 24).some(c => c >= 95)) warn.push('Gewitter');
    if ((d.wind_gusts_10m_max[0] ?? d.wind_speed_10m_max[0] * 1.5) >= 75) warn.push('Sturm');
    if (d.snowfall_sum[0] >= 10) warn.push('viel Neuschnee');
    $('wxnowt').innerHTML = `<b>${WMO[d.weather_code[0]] || '–'}</b> · ${n0(d.temperature_2m_min[0])} / ${n0(d.temperature_2m_max[0])} °C · ${d.wind_gusts_10m_max[0] != null ? 'Böen ' + n0(d.wind_gusts_10m_max[0]) : 'Wind bis ' + n0(d.wind_speed_10m_max[0])} km/h` +
      warn.map(w => `<em class="warn">${w}</em>`).join('') + `<span class="more">7 Tage ›</span>`;
  }
  const days = d.time.map((t, k) => {
    const hs = []; for (let x = k * 24; x < k * 24 + 24 && x < h.time.length; x++) hs.push(x);
    const fl = hs.map(x => h.freezing_level_height[x]).filter(v => v != null);
    const snow = d.snowfall_sum[k], rain = d.precipitation_sum[k], prob = d.precipitation_probability_max[k], gust = d.wind_gusts_10m_max[k];
    const precip = !rain ? 'trocken' : `${n1(rain)} mm${prob != null ? ' · ' + prob + ' %' : ''}`;
    const warn = [];
    if (hs.some(x => h.weather_code[x] >= 95)) warn.push('Gewitter');
    if ((gust ?? d.wind_speed_10m_max[k] * 1.5) >= 75) warn.push('Sturm');
    if (snow >= 10) warn.push('viel Neuschnee');
    if (d.apparent_temperature_min[k] <= -20) warn.push('strenge Kälte');
    const facts = [
      fl.length ? `Nullgradgrenze etwa ${hundred(Math.min(...fl))}–${hundred(Math.max(...fl))} m` : '',
      d.sunshine_duration[k] != null ? `Sonne ${n1(d.sunshine_duration[k] / 3600)} h` : '',
      d.sunrise[k] ? `Sonnenaufgang ${d.sunrise[k].slice(11)}, Untergang ${d.sunset[k].slice(11)}` : '',
      `gefühlt bis ${n0(d.apparent_temperature_min[k])} °C`,
      `Wind bis ${n0(d.wind_speed_10m_max[k])} km/h aus ${WIND_DIR[Math.round(d.wind_direction_10m_dominant[k] / 45) % 8]}`
    ].filter(Boolean);
    const rows = hs.filter(x => x % 3 === 2 && h.temperature_2m[x] != null).map(x => `<tr><td>${h.time[x].slice(11)}</td><td>${WMO[h.weather_code[x]] || '–'}</td>` +
      `<td>${n0(h.temperature_2m[x])}°<small>gef. ${n0(h.apparent_temperature[x])}°</small></td>` +
      `<td>${n0(h.wind_speed_10m[x])}<small>${h.wind_gusts_10m[x] != null ? 'Böen ' + n0(h.wind_gusts_10m[x]) : ''}</small></td>` +
      `<td>${h.precipitation[x] ? n1(h.precipitation[x]) + ' mm' : '–'}<small>${h.snowfall[x] ? n1(h.snowfall[x]) + ' cm Schnee' : ''}</small></td>` +
      `<td>${n0(h.cloud_cover[x])} %<small>${h.visibility[x] != null ? 'Sicht ' + (h.visibility[x] >= 10000 ? '>10' : n1(h.visibility[x] / 1000)) + ' km' : ''}</small></td></tr>`).join('');
    return `<details class="wxd"${k === 0 ? ' open' : ''}><summary><span class="day">${k === 0 ? 'Heute' : dayFmt.format(new Date(t + 'T12:00'))}</span>` +
      `<span class="wxm">${WMO[d.weather_code[k]] || '–'}${warn.map(w => `<em class="warn">${w}</em>`).join('')}<small>${precip}${snow ? ' · ' + n1(snow) + ' cm Neuschnee' : ''}</small></span>` +
      `<span class="temp">${n0(d.temperature_2m_min[k])} / ${n0(d.temperature_2m_max[k])} °C<small>${gust != null ? 'Böen ' + n0(gust) : 'Wind ' + n0(d.wind_speed_10m_max[k])} km/h</small></span></summary>` +
      `<p class="wxf">${facts.join(' · ')}</p>` +
      `<div class="wxscroll"><table class="wxh"><thead><tr><th>Zeit</th><th>Wetter</th><th>Temp.</th><th>Wind km/h</th><th>Nieder&shy;schlag</th><th>Wolken</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
  }).join('');
  const body = $('wxbody'); body.className = '';
  const savedNote = data.saved ? `<p class="offok">📴 Offline: gespeicherte Vorhersage vom ${new Date(data.saved).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })} Uhr</p>` : '';
  body.innerHTML = savedNote + days + `<p class="note" style="margin-top:8px">Tippe auf einen Tag für den Verlauf in 3-Stunden-Schritten. Temperatur als Tagestief / Tageshoch${e != null ? `, berechnet für ${fmt.format(e)} m` : ''}. Neuschnee und Nullgradgrenze sind aus Temperatur und Niederschlag geschätzt. Modellvorhersage: <a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a> (CC BY 4.0), kein Ersatz für den Bergwetterbericht.</p>`;
}
/* ---------- 3D view of a summit's surroundings (MapLibre GL with terrain, loaded only when opened) ---------- */
let gl3d = null, glLib = null;
function loadMaplibre() {
  if (!glLib) glLib = new Promise((ok, fail) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = ROOT + 'assets/maplibre-gl.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = ROOT + 'assets/maplibre-gl.js'; s.onload = ok; s.onerror = () => { glLib = null; fail(new Error('load')); }; document.head.appendChild(s);
  });
  return glLib;
}
const BASE_STYLE = 'https://tiles.openfreemap.org/styles/liberty';   // free, also for commercial use; data © OpenStreetMap
const isDark = () => document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
let baseJson = null;
function darkColor(c) {                              // the colour a light map colour gets in the dark theme: lightness turned round, calmer
  const k = darkColor.ctx || (darkColor.ctx = document.createElement('canvas').getContext('2d'));
  k.fillStyle = '#010203'; k.fillStyle = c; const v = k.fillStyle; if (v === '#010203') return c;
  let r, g, b, a = 1; if (v[0] === '#') [r, g, b] = [1, 3, 5].map(p => parseInt(v.slice(p, p + 2), 16)); else [r, g, b, a] = v.match(/[\d.]+/g).map(Number);
  r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  const h = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return `hsla(${Math.round(h * 60)},${Math.round(Math.min(sat, 1) * 38)}%,${Math.round((.1 + (1 - l) * .72) * 100)}%,${a})`;
}
const darkPaint = v => typeof v === 'string' ? (/^(#|rgb|hsl)/.test(v) ? darkColor(v) : v) : Array.isArray(v) ? v.map(darkPaint) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, darkPaint(x)])) : v;
async function mapStyle(flat) {                      // the OpenFreeMap style with German names; on the flat map also with our borders and in the dark theme
  if (!baseJson) baseJson = fetch(BASE_STYLE).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(err => { baseJson = null; throw err; });
  const st = JSON.parse(JSON.stringify(await baseJson)), dark = flat && isDark();
  st.layers.forEach(l => { const t = l.layout && l.layout['text-field']; if (t && JSON.stringify(t).includes('name')) l.layout['text-field'] = ['coalesce', ['get', 'name:de'], ['get', 'name:latin'], ['get', 'name']]; });
  if (!flat) return st;
  const own = D.countries.map(c => c.c);
  st.layers = st.layers.filter(l => l.id !== 'label_state' && l.id !== 'boundary_disputed');
  st.layers.filter(l => l.id.startsWith('label_country')).forEach(l => { l.filter = ['all', l.filter, ['!', ['in', ['coalesce', ['get', 'iso_a2'], ''], ['literal', own]]]]; });    // these carry our own names
  const line = cssColors['--map-border'], region = cssColors['--map-region'], halo = dark ? '#0d1211' : '#ffffff';
  if (dark) st.layers.forEach(l => { if (l.paint) l.paint = darkPaint(l.paint); if (l.type === 'raster') l.paint = { ...l.paint, 'raster-brightness-max': .3, 'raster-saturation': -.5 }; });
  // zoomed in, the exact borders of the map replace our simplified ones (see bordersFor)
  const out = [];
  for (const l of st.layers) {
    if (l.id !== 'boundary_3' && l.id !== 'boundary_2') { out.push(l); continue; }
    const land = l.id === 'boundary_2', f = land ? l.filter : ['all', l.filter, ['==', ['get', 'admin_level'], 4]], base = { ...l, minzoom: BORDER_ZOOM - 1, filter: f };
    out.push({ ...base, id: l.id + '_halo', layout: { 'line-join': 'round' }, paint: { 'line-color': halo, 'line-width': land ? 7 : 6, 'line-opacity': .75 } },
      { ...base, layout: { 'line-join': 'round' }, paint: land ? { 'line-color': line, 'line-width': 3 } : { 'line-color': region, 'line-width': 2.4, 'line-dasharray': [3.6, 2.2] } });
  }
  st.layers = out;
  return st;
}
const BORDER_ZOOM = 10;                              // from this zoom of the flat map on, the borders come from the background map
const DEM_TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
let glueLib = null;
function loadGlue() {                                // the bridge that lets MapLibre draw the background of the Leaflet map
  if (!glueLib) glueLib = new Promise((ok, fail) => { const s = document.createElement('script'); s.src = ROOT + 'assets/leaflet-maplibre-gl.js'; s.onload = ok; s.onerror = () => { glueLib = null; fail(new Error('load')); }; document.head.appendChild(s); });
  return glueLib;
}
function addHillshade(m, strength, dark) {                 // relief shading from the terrain tiles, below the labels
  if (!m.getSource('dem')) m.addSource('dem', { type: 'raster-dem', tiles: [DEM_TILES], tileSize: 256, maxzoom: 14, encoding: 'terrarium', attribution: 'Höhendaten: Mapzen Terrain Tiles' });
  const first = m.getStyle().layers.find(l => l.type === 'symbol');
  m.addLayer({ id: 'hills', type: 'hillshade', source: 'dem', paint: { 'hillshade-exaggeration': strength, 'hillshade-shadow-color': dark ? '#000000' : '#3d3328', 'hillshade-highlight-color': dark ? '#56625e' : '#ffffff' } }, first && first.id);
}
function close3d() { if (gl3d) { gl3d.remove(); gl3d = null; } if ($('view3d')) $('view3d').hidden = true; }
async function open3d(i) {
  count('3d');
  const P = D.peaks, la = P.la[i], lo = P.lo[i], wrap = $('view3d'), msg = $('v3msg');
  setView('map'); wrap.hidden = false; msg.hidden = false; msg.textContent = '3D-Ansicht wird geladen …';
  const fail = () => { msg.hidden = false; msg.textContent = 'Die 3D-Ansicht lässt sich auf diesem Gerät oder gerade nicht laden. Die flache Karte funktioniert weiter.'; };
  let style3d; try { [, style3d] = await Promise.all([loadMaplibre(), mapStyle(false)]); } catch (err) { return fail(); }
  if (gl3d) { gl3d.remove(); gl3d = null; }
  try {
    gl3d = new maplibregl.Map({
      container: 'v3map', center: [lo, la], zoom: 12.6, pitch: 62, bearing: -20, maxPitch: 80, maxZoom: 16, minZoom: 9,
      style: style3d
    });
  } catch (err) { return fail(); }
  const m = gl3d;
  m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  m.on('error', ev => { if (!m.loaded()) fail(); });
  m.on('load', async () => {
    if (gl3d !== m) return;
    msg.hidden = true;
    try {                                             // terrain, shading and sky on top of the OpenFreeMap style
      addHillshade(m, 0.45); m.setTerrain({ source: 'dem', exaggeration: 1.2 });
      m.setSky({ 'sky-color': '#9cc3e6', 'horizon-color': '#e6eef2', 'fog-color': '#e6eef2', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.3 });
    } catch (err) { /* flat, but usable */ }
    // neighbouring summits as dots, the open one as a labelled pin
    const near = [];
    for (let k = 0; k < N; k++) if (k !== i && Math.abs(P.la[k] - la) < 0.09 && Math.abs(P.lo[k] - lo) < 0.13) near.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [P.lo[k], P.la[k]] }, properties: { c: colorOf(P.e[k]), n: P.n[k] + (P.e[k] != null ? ', ' + fmt.format(P.e[k]) + ' m' : '') } });
    m.addSource('peaks', { type: 'geojson', data: { type: 'FeatureCollection', features: near } });
    m.addLayer({ id: 'peaks', type: 'circle', source: 'peaks', paint: { 'circle-radius': 4.5, 'circle-color': ['get', 'c'], 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.2 } });
    const tip = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 8 });
    m.on('mousemove', 'peaks', ev => { m.getCanvas().style.cursor = 'pointer'; tip.setLngLat(ev.features[0].geometry.coordinates).setText(ev.features[0].properties.n).addTo(m); });
    m.on('mouseleave', 'peaks', () => { m.getCanvas().style.cursor = ''; tip.remove(); });
    m.on('click', 'peaks', ev => { tip.setLngLat(ev.features[0].geometry.coordinates).setText(ev.features[0].properties.n).addTo(m); });
    const pin = document.createElement('div'); pin.className = 'v3pin'; pin.textContent = P.n[i] + (P.e[i] != null ? ' · ' + fmt.format(P.e[i]) + ' m' : '');
    new maplibregl.Marker({ element: pin, anchor: 'bottom', offset: [0, -6] }).setLngLat([lo, la]).addTo(m);
    // the paths around the summit, coloured like on the flat map
    let data = trailCache.get(i);
    if (!data) { try { data = await fetchTrails(i); trailCache.set(i, data); } catch (err) { data = null; } }
    if (!data || gl3d !== m) return;
    const feats = data.ways.map(w => {
      const t = w.t, g = Math.max(0, ...(t.sac_scale || '').split(';').map(v => SAC[v.trim()] || 0));
      const cat = t.highway === 'via_ferrata' || t.via_ferrata_scale ? 2 : g >= 4 ? 1 : 0, track = t.highway === 'track' && !g;
      return { type: 'Feature', geometry: { type: 'LineString', coordinates: w.ll.map(p => [p[1], p[0]]) }, properties: { c: cssColors[cat === 2 ? '--tk' : cat === 1 ? '--ta' : track ? '--tt' : '--tw'], w: track ? 1.6 : 3 } };
    });
    m.addSource('trails', { type: 'geojson', data: { type: 'FeatureCollection', features: feats } });
    m.addLayer({ id: 'trails-case', type: 'line', source: 'trails', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ['+', ['get', 'w'], 2.2], 'line-opacity': 0.8 } }, 'peaks');
    m.addLayer({ id: 'trails', type: 'line', source: 'trails', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': ['get', 'w'] } }, 'peaks');
  });
}
function closeDetail(noPush) {
  $('detail').hidden = true; selected = -1; startPts = []; clearTrails(); close3d();
  if (HOSTED) { if (!noPush && location.pathname !== ROOT) history.pushState({}, '', ROOT + '#karte'); document.title = 'Alpengipfel'; }
  renderList(); if (peakLayer) peakLayer.redraw();
}
function indexOfId(id) {
  if (!idIndex) { idIndex = new Map(); D.peaks.id.forEach((v, k) => idIndex.set(v, k)); }
  return idIndex.has(id) ? idIndex.get(id) : -1;
}
function route() {                                  // show what the current address names
  const m = location.pathname.match(/-(\d+)\.html$/), i = m ? indexOfId(+m[1]) : -1;
  if (i >= 0) { setPage(null); return showDetail(i, false, true); }
  if (selected >= 0) closeDetail(true);
  const um = location.hash.match(/^#nutzer\/(.+)$/);
  const pm = location.hash.match(/^#plan\/([0-9a-f-]{36})$/);
  if (pm) showPlan(pm[1], true); else if (location.hash === '#planen') showPlans(true); else
  if (um) showUser(decodeURIComponent(um[1]), true); else if (location.hash === '#profil') showProfile(true); else if (location.hash === '#touren') showFeed(true); else if (location.hash === '#gipfelbuch') showBook(true); else if (location.hash === '#karte') { $('bookpanel').hidden = true; setPage(null); } else showHome(true);
}

/* ---------- start page and profile: full-width pages above the list and the map ---------- */
let pageMode = null;                                 // null = list and map, 'home', 'profile'
function markNav() {
  const cur = pageMode === 'home' ? 'navstart' : pageMode === 'profile' ? 'openprofile' : pageMode === 'feed' || pageMode === 'user' ? 'navfeed' : pageMode === 'plan' ? 'navplan' : !$('bookpanel').hidden ? 'openbook' : 'navexp';
  ['navstart', 'navexp', 'navfeed', 'navplan', 'openbook', 'openprofile'].forEach(id => $(id).setAttribute('aria-current', String(id === cur)));
}
/* ---------- phone layout: the list is a sheet over the map (peek, half, full) ---------- */
const MOBILE = () => matchMedia('(max-width: 760px)').matches;
function sheetPx(st) { const a = $('mapwrap').clientHeight; return st === 'peek' ? Math.min(132, a) : st === 'half' ? Math.round(a * .52) : a; }
function setSheet(st) {
  const app = $('app'); app.dataset.sheet = st; $('side').style.height = '';
  app.style.setProperty('--cover', MOBILE() ? sheetPx(st) + 'px' : '0px');
  setTimeout(renderList, 320);
}
function centerOn(la, lo, z) {                       // centre a point in the part of the map the sheet leaves free
  map.setView([la, lo], z, { animate: false });
  const c = MOBILE() ? Math.min(sheetPx($('app').dataset.sheet || 'half'), $('mapwrap').clientHeight - 80) : 0;
  if (c > 0) map.panBy([0, c / 2], { animate: false });
}
function initSheet() {
  const grab = $('grab'), side = $('side'), app = $('app'); let y0 = 0, h0 = 0, t0 = 0, moved = false, drag = false;
  grab.addEventListener('pointerdown', ev => { if (!MOBILE()) return; drag = true; moved = false; y0 = ev.clientY; t0 = Date.now(); h0 = side.offsetHeight; side.classList.add('dragging'); grab.setPointerCapture(ev.pointerId); });
  grab.addEventListener('pointermove', ev => {
    if (!drag) return; const dy = ev.clientY - y0; if (Math.abs(dy) > 5) moved = true;
    const h = Math.max(96, Math.min($('mapwrap').clientHeight, h0 - dy)); side.style.height = h + 'px'; app.style.setProperty('--cover', h + 'px');
  });
  const end = ev => {
    if (!drag) return; drag = false; side.classList.remove('dragging');
    const h = side.offsetHeight, v = (ev.clientY - y0) / Math.max(1, Date.now() - t0), cur = app.dataset.sheet; let st;
    if (!moved) st = cur === 'peek' ? 'half' : cur === 'half' ? 'full' : 'half';          // a tap steps up, from full back to half
    else if (v > .5) st = h > sheetPx('half') ? 'half' : 'peek';                          // quick swipe down
    else if (v < -.5) st = h < sheetPx('half') ? 'half' : 'full';                         // quick swipe up
    else st = ['peek', 'half', 'full'].reduce((x, y) => Math.abs(sheetPx(y) - h) < Math.abs(sheetPx(x) - h) ? y : x);
    setSheet(st);
  };
  grab.addEventListener('pointerup', end); grab.addEventListener('pointercancel', end);
  addEventListener('resize', () => setSheet(app.dataset.sheet || 'half'));
  setSheet(app.dataset.sheet || 'half');
}
function setPage(mode) {
  if (mode !== 'plan' && typeof planChan !== 'undefined' && planChan) { sb.removeChannel(planChan); planChan = null; }
  pageMode = mode; $('page').hidden = !mode; $('app').dataset.page = mode || '';
  markNav();
  if (mode) { $('page').scrollTop = 0; document.title = mode === 'profile' ? 'Profil – Alpengipfel' : mode === 'user' ? 'Bergfreund – Alpengipfel' : mode === 'plan' ? 'Tour planen – Alpengipfel' : mode === 'feed' ? 'Touren der Community – Alpengipfel' : 'Alpengipfel'; }
  else { if (selected < 0) document.title = 'Alpengipfel'; if (map) setTimeout(() => { map.invalidateSize(); if (startBackground) startBackground(); }, 0); }
}
const pushUrl = url => { if (HOSTED && location.pathname + location.hash !== url) history.pushState({}, '', url); };
let explored = false;
function explore(noPush) { setPage(null);
  if (MOBILE() && !explored && map && selected < 0 && idx.length === N) setTimeout(() => map.fitBounds(ALPS_BOUNDS, { paddingTopLeft: [10, 10], paddingBottomRight: [10, 10 + Math.min(sheetPx('half'), $('mapwrap').clientHeight - 120)] }), 0);
  explored = true; if (MOBILE() && selected < 0 && $('bookpanel').hidden && $('app').dataset.sheet === 'full') setSheet('half'); if (!noPush && selected < 0) pushUrl(ROOT + '#karte'); }
function showHome(noPush) { if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('home'); renderHome(); if (!noPush) pushUrl(ROOT); }
function showProfile(noPush) { if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('profile'); renderProfile(); if (!noPush) pushUrl(ROOT + '#profil'); }
function refreshAccount() { if (pageMode === 'profile') renderProfile(); }
function bookStats() {
  const P = D.peaks, done = []; for (let i = 0; i < N; i++) if (book.done[P.id[i]] != null) done.push(i);
  const withEle = done.filter(i => P.e[i] != null), top = withEle.length ? withEle.reduce((a, b) => P.e[a] >= P.e[b] ? a : b) : -1;
  const countries = new Set(), groups = new Set(); done.forEach(i => { arr(P.c[i]).forEach(c => countries.add(c)); arr(P.g[i]).forEach(g => groups.add(g)); });
  return { done, top, sum: withEle.reduce((s, i) => s + P.e[i], 0), countries: countries.size, groups: groups.size, wish: Object.keys(book.wish).filter(id => indexOfId(+id) >= 0).length };
}
function preset(f) {                                 // set the filters for a shortcut and open list and map
  ['q', 'hmin', 'hmax'].forEach(k => $(k).value = ''); $('country').value = ''; fillStates(); $('state').value = ''; $('group').value = ''; $('kind').value = ''; $('book').value = ''; $('radius').value = '';
  if (f.hmin != null) $('hmin').value = f.hmin; if (f.hmax != null) $('hmax').value = f.hmax;
  if (f.kind != null) $('kind').value = f.kind; if (f.country != null) { $('country').value = f.country; fillStates(); } if (f.book) $('book').value = f.book;
  $('sort').value = 'hd'; explore(); apply(); setTimeout(fitToFilter, 60);
}
let heroCache = null;
function drawHero() {                                // the Alps seen from the north: every summit as a cone, in five bands from far (south) to near (north)
  const cv = $('herocv'); if (!cv) return;
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), Wc = Math.round(r.width), Hc = Math.round(r.height);
  if (!Wc || !Hc) return;
  cv.width = Wc * dpr; cv.height = Hc * dpr;
  const c = cv.getContext('2d'); c.scale(dpr, dpr);
  const P = D.peaks, dark = isDark(), band = Math.min(Hc * .62, Math.max(130, Wc * .2)), base = Hc, LON0 = 5.3, LON1 = 16.5;
  if (!heroCache) {                                 // peaks above 700 m, split by latitude into five depth bands
    const list = []; for (let i = 0; i < N; i++) if (P.e[i] >= 700) list.push(i);
    const lats = list.map(i => P.la[i]).sort((a, b) => a - b), cut = [1, 2, 3, 4].map(q => lats[Math.floor(lats.length * q / 5)]);
    heroCache = [[], [], [], [], []]; list.forEach(i => { let b = 0; while (b < 4 && P.la[i] > cut[b]) b++; heroCache[b].push(i); });   // 0 = far south
  }
  const X = lon => (LON1 - lon) / (LON1 - LON0) * Wc;           // seen from the north: east on the left
  const Hpx = e => (e - 300) / (4810 - 300) * band;
  // sky: stars at night, a low sun by day
  if (dark) { let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; c.fillStyle = 'rgba(230,236,245,.75)'; for (let k = 0; k < 70; k++) { const x = rnd() * Wc, y = rnd() * (Hc - band) * .9, z = rnd() * 1.3 + .3; c.fillRect(x, y, z, z); } }
  else { const g = c.createRadialGradient(Wc * .78, Hc - band * .7, 0, Wc * .78, Hc - band * .7, band * 1.4); g.addColorStop(0, 'rgba(255,214,150,.55)'); g.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = g; c.fillRect(0, 0, Wc, Hc); }
  const far = dark ? [52, 70, 90] : [184, 200, 214], near = dark ? [16, 24, 33] : [52, 72, 88];
  const env = [];
  heroCache.forEach((ids, b) => {
    const ys = new Float32Array(Wc + 1).fill(0);
    for (const i of ids) {
      const h = Hpx(P.e[i]), x0 = X(P.lo[i]), w = h * 1.45;
      const a = Math.max(0, Math.floor(x0 - w)), z = Math.min(Wc, Math.ceil(x0 + w));
      for (let x = a; x <= z; x++) { const t = 1 - Math.abs(x - x0) / w; if (t > 0) { const v = h * Math.pow(t, 1.5); if (v > ys[x]) ys[x] = v; } }
    }
    env.push(ys);
    const f = b / 4, col = far.map((v, k) => Math.round(v + (near[k] - v) * f));
    c.beginPath(); c.moveTo(0, base);
    for (let x = 0; x <= Wc; x++) c.lineTo(x, base - ys[x] * (1 - b * .04));
    c.lineTo(Wc, base); c.closePath();
    c.fillStyle = `rgb(${col})`; c.fill();
    if (b < 3) {                                   // snow caps above about 2800 m, following the ridge
      const k = 1 - b * .04, sh = Hpx(2800); let on = false;
      c.beginPath();
      for (let x = 0; x <= Wc; x++) {
        if (ys[x] > sh) { const top = base - ys[x] * k; if (!on) { c.moveTo(x, top); on = true; } else c.lineTo(x, top); }
        else if (on) { for (let z = x - 1; z >= 0 && ys[z] > sh; z--) c.lineTo(z, base - Math.max(sh, ys[z] - (ys[z] - sh) * .55 - 6) * k); c.closePath(); on = false; }
      }
      if (on) { for (let z = Wc; z >= 0 && ys[z] > sh; z--) c.lineTo(z, base - Math.max(sh, ys[z] - (ys[z] - sh) * .55 - 6) * k); c.closePath(); }
      c.fillStyle = dark ? 'rgba(205,218,232,.4)' : 'rgba(255,255,255,.9)'; c.fill();
    }
  });
  // a few names on the skyline
  c.font = `600 ${Wc < 500 ? 10.5 : 12}px ${getComputedStyle(document.body).fontFamily}`; c.textAlign = 'center';
  const names = Wc < 500 ? ['Mont Blanc / Monte Bianco', 'Großglockner'] : ['Mont Blanc / Monte Bianco', 'Matterhorn', 'Piz Bernina', 'Ortler', 'Großglockner', 'Zugspitze'];
  names.forEach(n => {
    const i = P.n.indexOf(n); if (i < 0) return;
    const b = heroCache.findIndex(l => l.includes(i)), x = X(P.lo[i]), y = base - Hpx(P.e[i]) * (1 - b * .04);
    c.fillStyle = dark ? 'rgba(230,236,245,.8)' : 'rgba(29,38,35,.75)'; c.fillRect(x - .5, y - 12, 1, 7);
    c.strokeStyle = dark ? 'rgba(13,24,35,.85)' : 'rgba(238,242,242,.9)'; c.lineWidth = 3.5; c.lineJoin = 'round';
    c.strokeText(n.split(' / ')[0], Math.max(30, Math.min(Wc - 30, x)), y - 16);
    c.fillText(n.split(' / ')[0], Math.max(30, Math.min(Wc - 30, x)), y - 16);
  });
}
const ICON = {
  route: '<path d="M6 19c3 0 3-5 6-5s3-4 6-4"/><circle cx="6" cy="19" r="2"/><path d="M18 4v6m0-6 4 2-4 2"/>',
  wx: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z"/>',
  book: '<path d="M5 4.5h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z"/><path d="M5 17.5a2 2 0 0 1 2-2h11"/><path d="m9 9.5 2 2 3.5-3.5"/>',
  cube: '<path d="M3 17 9 7l3.5 5.5L15 9l6 8z"/><path d="M3 17h18"/>',
  msg: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'
};
const svgIcon = k => `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico">${ICON[k]}</svg>`;
const potdDay = () => Math.floor((Date.now() + 36e5) / 864e5);   // days since 1970, the day starting at midnight CET
// the series starts with famous summits (episode 1 on 13 November 2026), then every well-known summit with a way to the top in turn
const POTD_FIRST = 20770, POTD_START = [364134323, 26863041, 259486622, 26863664, 71530342, 26864958, 27384190, 26864510, 26862760, 31664302, 26863179, 26865139, 26862546,
  281399025, 256041740, 21634385, 26865134, 26864284, 26863390, 1435708318, 26863056, 3186071317, 2622553312, 276270971, 2949081313, 26864935, 296311438, 21634651];
function peakOfDay(day = potdDay()) {               // the same summit for everybody on one day: a well-known one (bit 32) with a way to the top, 1500 m or higher
  const k = day - POTD_FIRST; if (k >= 0 && k < POTD_START.length) { const i = indexOfId(POTD_START[k]); if (i >= 0) return i; }
  const P = D.peaks, cand = []; for (let i = 0; i < N; i++) if (P.e[i] >= 1500 && (P.k[i] & 32) && (P.k[i] & 7)) cand.push(i);
  return cand.length ? cand[(day * 7919) % cand.length] : 0;
}
const HERO = "<section class=\"hero\"><div class=\"herobg\"><canvas id=\"herocv\" aria-hidden=\"true\"><\/canvas><\/div><div class=\"herotxt\">\n      <p class=\"eyebrow\">__COUNT__ · von Nizza bis Wien<\/p>\n      <h2>__TITLE__<\/h2>\n      <p class=\"lede\">Höhe, Aufstieg vom Parkplatz, Bergwetter und dein Gipfelbuch – für jeden Gipfel der Alpen.<\/p>\n      <div class=\"hsearch\"><input id=\"hq\" type=\"search\" placeholder=\"Gipfel suchen, z. B. Watzmann\" autocomplete=\"off\" aria-label=\"Gipfel suchen\"><div class=\"hres\" id=\"hres\" hidden><\/div><\/div>\n      <div class=\"hact\"><button type=\"button\" class=\"primary\" id=\"hmap\">Karte und Liste öffnen<\/button><button type=\"button\" id=\"hnear\">Gipfel in meiner Nähe<\/button><\/div><\/div><\/section>";                         // src/hero.html, also written into index.html so that it shows before any script runs
const heroHtml = (count, name) => HERO.replace('__COUNT__', () => count).replace('__TITLE__', () => name ? `Servus ${esc(name)}, wohin geht es als Nächstes?` : 'Finde deinen nächsten Gipfel in den Alpen');
let early = null;                                    // what was done on the start page while the summit data was still loading
function renderEarlyHome() {
  setPage('home'); if (!$('hq')) $('page').innerHTML = `<div class="home">${heroHtml('Alle benannten Gipfel', '')}</div>`; early = { go: '' };
  const wait = go => { early.go = go; $('hres').hidden = false; $('hres').innerHTML = '<p class="note" role="status">Gipfeldaten werden geladen …</p>'; };
  $('hq').oninput = () => { if ($('hq').value.trim()) wait(''); else $('hres').hidden = true; };
  $('hmap').onclick = () => wait('hmap'); $('hnear').onclick = () => wait('hnear');
  if ($('hq').value.trim()) wait('');
}
const hutCount = () => GEO && GEO.huts ? fmt.format(GEO.huts.length) : '…';
function renderHome() {
  const P = D.peaks, cnt = fn => { let n = 0; for (let i = 0; i < N; i++) if (fn(i)) n++; return n; };
  const tiles = [
    ['Gipfel über 4000 m', cnt(i => P.e[i] >= 4000), 'Mit Nebengipfeln; offizielle Viertausender: 82', { hmin: 4000 }, '--h5'],
    ['Dreitausender', cnt(i => P.e[i] >= 3000 && P.e[i] < 4000), 'Hochgebirge zwischen 3000 und 4000 m', { hmin: 3000, hmax: 3999 }, '--h3'],
    ['Wandergipfel', cnt(i => P.k[i] & 1), 'Mit Wanderweg bis T3 zum Gipfel', { kind: '0' }, '--tw'],
    ['Klettersteige', cnt(i => P.k[i] & 4), 'Gipfel mit gesichertem Steig', { kind: '2' }, '--tk'],
    ['Hochalpine Routen', cnt(i => P.k[i] & 2), 'Alpinwege, Hochtouren, Klettereien', { kind: '1' }, '--ta'],
    ['Skitouren', cnt(i => P.k[i] & 8), 'Gipfel mit erfasster Skiroute', { kind: '3' }, '--ski']];
  const lands = D.countries.map((c, i) => [i, c.n, c.count]).filter(x => x[2]).sort((a, b) => b[2] - a[2]);
  const st = bookStats(), name = sbUser ? (sbUser.user_metadata && sbUser.user_metadata.username) || '' : '';
  const pd = peakOfDay(), pl = placeNames(pd), kinds = [0, 1, 2, 3].filter(k => P.k[pd] & (1 << k));
  const feats = [['route', 'Aufstiege vom Parkplatz', 'Mit Höhenprofil, Gehzeit und GPX-Download', 'exp'], ['wx', 'Bergwetter', '7 Tage Vorhersage für die Gipfelhöhe', 'exp'],
    ['book', 'Gipfelbuch', 'Bestiegene Gipfel und Wunschliste, auf allen Geräten', 'book'], ['cube', '3D-Ansicht', 'Jeden Gipfel im Gelände drehen und ansehen', 'exp']];
  $('page').innerHTML = `<div class="home">
    ${heroHtml(fmt.format(N) + ' benannte Gipfel', name)}
    <section class="kpis" aria-label="Alpengipfel in Zahlen"><div><b>${fmt.format(N)}</b><span>Gipfel</span></div><div><b>${fmt.format(tiles[0][1])}</b><span>Gipfel über 4000 m</span></div>
      <div><b id="khuts">${hutCount()}</b><span>Hütten</span></div><div><b>${lands.length}</b><span>Länder</span></div></section>
    <section class="potd"><div class="potdtxt"><p class="eyebrow">Gipfel des Tages</p><h3>${esc(P.n[pd])}</h3>
      <p class="potdmeta">${P.e[pd] != null ? `<b>${fmt.format(P.e[pd])} m</b>` : ''}${esc([pl.g, pl.s || pl.c].filter(Boolean).join(' · '))}</p>
      <div class="potdk">${kinds.map(k => `<span class="kb k${k}">${KINDS[k]}</span>`).join('')}</div></div>
      <button type="button" class="primary" id="hpotd">Gipfel ansehen</button></section>
    <section><h3 class="h3">Schnell entdecken</h3><div class="tiles">${tiles.map((t, k) => `<button type="button" class="tile" data-k="${k}" style="--c:var(${t[4]})"><span class="tn">${fmt.format(t[1])}</span><b>${t[0]}</b><small>${t[2]}</small></button>`).join('')}</div></section>
    <section><h3 class="h3">Was du hier findest</h3><div class="feats">${feats.map(f => `<button type="button" class="feat" data-go="${f[3]}">${svgIcon(f[0])}<b>${f[1]}</b><small>${f[2]}</small></button>`).join('')}</div></section>
    <section><h3 class="h3">Nach Land</h3><div class="lands">${lands.map(l => `<button type="button" data-c="${l[0]}">${esc(l[1])} <span>${fmt.format(l[2])}</span></button>`).join('')}</div></section>
    <section class="two"><div><h3 class="h3">Die höchsten Gipfel</h3><ol class="toplist">${[0, 1, 2, 3, 4].map(i => `<li><button type="button" data-i="${i}"><i>${i + 1}</i><b>${esc(P.n[i])}</b><span>${fmt.format(P.e[i])} m</span></button></li>`).join('')}</ol></div>
      <div class="hcard"><h3 class="h3">Dein Gipfelbuch</h3>${st.done.length || st.wish ? `<p class="hbig">${fmt.format(st.done.length)}<span> bestiegen · ${fmt.format(st.wish)} auf der Wunschliste</span></p>
        <p class="note">${st.done.length ? `Höchster bisher: ${esc(P.n[st.top] || '–')}${st.top >= 0 ? ', ' + fmt.format(P.e[st.top]) + ' m' : ''}.` : 'Noch kein Gipfel als bestiegen eingetragen.'}</p>`
        : `<p class="hempty">Noch kein Gipfel eingetragen</p><p class="note">Öffne einen Gipfel und trage ihn als bestiegen ein, zum Beispiel die Zugspitze. Dein Fortschritt erscheint dann hier.</p>`}
        <div class="links"><button type="button" id="hbook">Gipfelbuch öffnen</button>${sb ? `<button type="button" id="hprof">${sbUser ? 'Profil' : 'Anmelden'}</button>` : ''}</div></div></section>
    <section class="fbcard">${svgIcon('msg')}<div><h3>Fehlt etwas oder stimmt etwas nicht?</h3><p>Schreib mir deine Idee, einen Fehler oder eine falsche Route. Jede Nachricht wird gelesen.</p></div><button type="button" class="primary" id="hfb">Feedback geben</button></section>
    <footer class="hfoot">${window.AG_SUPPORT ? `<a class="support" href="${esc(window.AG_SUPPORT)}" target="_blank" rel="noopener">Unterstützen</a>` : ''}<button type="button" class="linkbtn" id="hfb2">Feedback</button>${HOSTED ? `<a href="${ROOT}gebirge/">Gebirgsgruppen</a><a href="${ROOT}land/">Länder</a><a href="${ROOT}listen/viertausender.html">Viertausender</a>` : ''}${window.AG_LEGAL ? `<a href="${ROOT}impressum.html">Impressum</a><a href="${ROOT}datenschutz.html">Datenschutz</a><a href="${ROOT}nutzungsbedingungen.html">Nutzungsbedingungen</a>` : ''}<span>Daten: © OpenStreetMap-Mitwirkende, Camptocamp, MET Norway · Stand ${D.meta.date}</span></footer></div>`;
  drawHero();
  $('hmap').onclick = () => explore();
  $('hnear').onclick = () => { explore(); locate(); };
  $('hbook').onclick = showBook; if ($('hprof')) $('hprof').onclick = () => showProfile();
  $('hfb').onclick = $('hfb2').onclick = () => openFeedback();
  $('page').querySelectorAll('.tile').forEach(b => { b.onclick = () => preset(tiles[+b.dataset.k][3]); });
  $('page').querySelectorAll('.lands button').forEach(b => { b.onclick = () => preset({ country: b.dataset.c }); });
  $('page').querySelectorAll('.feat').forEach(b => { b.onclick = () => b.dataset.go === 'book' ? showBook() : explore(); });
  const open = i => { explore(true); showDetail(i, false); };
  $('hpotd').onclick = () => open(pd);
  $('page').querySelectorAll('.toplist button').forEach(b => { b.onclick = () => open(+b.dataset.i); });
  const hq = $('hq'), hres = $('hres');
  hq.oninput = () => {
    const q = hq.value.trim(), hits = q.length >= 2 ? suggest(q, 7) : [];
    hres.hidden = q.length < 2;
    hres.innerHTML = hits.length ? (searchPeaks(q).similar ? '<p class="note">Meintest du …</p>' : '') + hits.map(i => { const pl = placeNames(i); return `<button type="button" data-i="${i}"><b>${esc(P.n[i])}</b><small>${esc([aliasText(i), pl.g, pl.s || pl.c].filter(Boolean).join(' · '))}</small><span>${P.e[i] == null ? '–' : fmt.format(P.e[i]) + ' m'}</span></button>`; }).join('')
      : '<p class="note">Kein Gipfel mit diesem Namen gefunden.</p>';
    hres.querySelectorAll('button').forEach(b => { b.onclick = () => open(+b.dataset.i); });
  };
  hq.onkeydown = ev => { if (ev.key === 'Enter') { const first = hres.querySelector('button'); if (first) first.click(); else if (hq.value.trim()) { preset({}); $('q').value = hq.value.trim(); apply(); } } };
}
const THEME_KEY = 'alpengipfel.theme';
function setTheme(t) {
  if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  try { if (t) localStorage.setItem(THEME_KEY, t); else localStorage.removeItem(THEME_KEY); } catch (err) { /* applies to this visit only */ }
}
function renderProfile() {
  const P = D.peaks, st = bookStats(), page = $('page');
  const empty = !st.done.length && !st.wish;
  const stats = empty ? `<div class="emptybox"><h3>Noch keine Gipfel eingetragen</h3><p>Öffne einen Gipfel und trage ihn als bestiegen ein oder setze ihn auf die Wunschliste. Hier erscheinen dann deine Zahlen.</p></div>` : `<div class="pstats">${[['Bestiegen', fmt.format(st.done.length)], ['Wunschliste', fmt.format(st.wish)], ['Höchster Gipfel', st.top >= 0 ? `${esc(P.n[st.top])}<small>${fmt.format(P.e[st.top])} m</small>` : '–'],
    ['Gipfelhöhe gesamt', fmt.format(st.sum) + ' m'], ['Länder', st.countries], ['Gebirgsgruppen', st.groups]].map(s => `<div><span class="lab">${s[0]}</span><b>${s[1]}</b></div>`).join('')}</div>`;
  const actions = empty ? `<div class="links"><button type="button" id="pexp">Gipfel entdecken</button><button type="button" id="pbook">Gipfelbuch öffnen</button></div>`
    : `<div class="links"><button type="button" id="pbook">Gipfelbuch öffnen</button><button type="button" id="pdone">Bestiegene auf der Karte</button><button type="button" id="pwish">Wunschliste zeigen</button></div>`;
  const cur = document.documentElement.dataset.theme || '';
  const theme = HOSTED ? `<section><h3 class="h3">Darstellung</h3><div class="seg3" role="radiogroup" aria-label="Farbschema">${[['', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([v, t]) => `<button type="button" role="radio" data-t="${v}" aria-checked="${v === cur}">${t}</button>`).join('')}</div><p class="note">„Automatisch“ folgt der Einstellung deines Geräts.</p></section>` : '';
  let headHtml;
  if (sbUser) {
    const name = (sbUser.user_metadata && sbUser.user_metadata.username) || sbUser.email || '', since = sbUser.created_at ? new Date(sbUser.created_at).toLocaleDateString('de-DE') : '';
    const uname = (sbUser.user_metadata && sbUser.user_metadata.username) || '';
    headHtml = `<div class="phead">${uname && social ? `<button type="button" class="avbtn" id="avbtn" title="Profilbild ändern">${av(uname, 'avatar')}<span class="avedit" aria-hidden="true">📷</span><span class="sr">Profilbild ändern</span></button><input type="file" id="avfile" accept="image/*" hidden>` : av(name, 'avatar')}<div><h2>${esc(name)}</h2><p class="note">${esc(sbUser.email || '')}${since ? ' · dabei seit ' + since : ''}</p></div>` +
      (uname ? `<button type="button" class="onmap" id="mypublic">Öffentliches Profil</button>` : '') + `</div>`;
  } else headHtml = `<div class="phead"><div class="avatar" aria-hidden="true">?</div><div><h2>Profil</h2><p class="note">${sb ? 'Du bist nicht angemeldet. Dein Gipfelbuch liegt nur in diesem Browser.' : 'Konten gibt es nur auf alpen-gipfel.de. Hier liegt dein Gipfelbuch in diesem Browser.'}</p></div></div>`;
  const myAw = empty ? [] : computeAwards().got.map(awardInfo).filter(Boolean);
  page.innerHTML = `<div class="home profile">${headHtml}<section><h3 class="h3">Deine Gipfel</h3>${stats}${actions}</section>` +
    (myAw.length ? awardsFold('profile', 'Deine Auszeichnungen', myAw, awardsHtml(myAw, true) + `<div class="links"><button type="button" id="pawall">Alle im Gipfelbuch ansehen</button></div>`) : '') + `${HOSTED && 'caches' in window ? `<section id="poffline"><h3 class="h3">Offline gespeichert</h3>${offlineListHtml()}</section>` : ''}${sbUser && social ? '<section id="psocial"></section>' : ''}<section class="pacct">${accountHtml()}</section>${sbUser ? '<section id="pstatsadmin"></section>' : ''}${theme}</div>`;
  $('pbook').onclick = showBook; if ($('pawall')) $('pawall').onclick = showBook; if ($('poffline')) wireOfflineList($('poffline'));
  if ($('mypublic')) $('mypublic').onclick = () => showUser(sbUser.user_metadata.username);
  if ($('avbtn')) { $('avbtn').onclick = () => $('avfile').click(); $('avfile').onchange = ev => { const f = ev.target.files[0]; ev.target.value = ''; if (f) setAvatar(f); }; }
  if ($('pdone')) { $('pdone').onclick = () => preset({ book: 'done' }); $('pwish').onclick = () => preset({ book: 'wish' }); }
  if ($('pexp')) $('pexp').onclick = () => showHome();
  page.querySelectorAll('.seg3 button').forEach(b => { b.onclick = () => { setTheme(b.dataset.t); page.querySelectorAll('.seg3 button').forEach(x => x.setAttribute('aria-checked', String(x === b))); }; });
  wireAccount();
  loadStats();
  if ($('psocial')) loadSocialSettings($('psocial'));
}
async function loadSocialSettings(box) {             // own profile: public or private, open follower requests
  const uname = sbUser.user_metadata && sbUser.user_metadata.username; if (!uname) return;
  const { data: u } = await sb.rpc('nutzer_profil', { name: uname });
  if (!u || u.privat === undefined || !$('psocial')) { box.remove(); return; }
  const draw = (priv, reqs) => {
    box.innerHTML = `<h3 class="h3">Sichtbarkeit</h3><div class="seg3" role="radiogroup" aria-label="Profil">${[[false, 'Öffentlich'], [true, 'Privat 🔒']].map(([v, t]) => `<button type="button" role="radio" data-priv="${v}" aria-checked="${v === priv}">${t}</button>`).join('')}</div>` +
      `<p class="note">${priv ? 'Deine geteilten Touren sehen nur Follower, die du angenommen hast. Name und Zahlen auf deinem Profil bleiben sichtbar.' : 'Alle können dein Profil und deine geteilten Touren sehen und dir direkt folgen.'}</p>` +
      (reqs.length ? `<h3 class="h3">Follower-Anfragen <span class="badge">${reqs.length}</span></h3><ul class="slist">${reqs.map((r, k) => `<li><span><a class="puser" href="${ROOT}#nutzer/${encodeURIComponent(r.username)}" data-user="${esc(r.username)}">${esc(r.username)}</a><small class="note"> · ${timeDe(r.created_at)}</small></span>` +
        `<span class="ascbtns"><button type="button" class="primary sharetour" data-acc="${k}">Annehmen</button><button type="button" class="onmap" data-rej="${k}">Ablehnen</button></span></li>`).join('')}</ul>` : priv ? '<p class="note small">Keine offenen Follower-Anfragen.</p>' : '');
    box.querySelectorAll('[data-priv]').forEach(b => { b.onclick = async () => { const p = b.dataset.priv === 'true'; if (p === priv) return;
      const { error } = await sb.rpc('profil_privat_setzen', { p }); if (error) return; draw(p, p ? reqs : []); }; });
    box.querySelectorAll('[data-user]').forEach(b => { b.onclick = ev => { ev.preventDefault(); showUser(b.dataset.user); }; });
    const answer = async (k, yes) => { const r = reqs[k]; await sb.rpc('anfrage_beantworten', { von: r.user_id, annehmen: yes }); draw(priv, reqs.filter(x => x !== r)); };
    box.querySelectorAll('[data-acc]').forEach(b => { b.onclick = () => answer(+b.dataset.acc, true); });
    box.querySelectorAll('[data-rej]').forEach(b => { b.onclick = () => answer(+b.dataset.rej, false); });
  };
  const { data: reqs } = u.anfragen ? await sb.rpc('anfragen_liste') : { data: [] };
  draw(!!u.privat, reqs || []);
}

/* ---------- Gipfelbuch (kept in this browser) ---------- */
const BOOK_KEY = 'alpengipfel.gipfelbuch.v1';
let book = { done: {}, wish: {} };
try { const raw = JSON.parse(localStorage.getItem(BOOK_KEY) || 'null'); if (raw && raw.done && raw.wish) book = raw; } catch (err) { /* storage unavailable: the book lasts for this visit only */ }
function storeBook() { try { localStorage.setItem(BOOK_KEY, JSON.stringify(book)); } catch (err) { /* see above */ } }
function saveBook() { storeBook(); if (sbUser) { clearTimeout(pushTimer); pushTimer = setTimeout(pushBook, 800); } if (D) setTimeout(checkNewAwards, 0); }
// several ascents of one summit: book.visits[id] = all dates (only kept when there is more than one); book.done[id] = the latest date ('' = no date)
const visitsOf = id => { const v = book.visits && book.visits[id]; return v && v.length ? v : book.done[id] != null ? [book.done[id]] : []; };
function setVisits(id, list) {
  list = list.filter(x => x != null).sort(); if (!book.visits) book.visits = {};
  if (!list.length) { delete book.done[id]; delete book.visits[id]; return; }
  book.done[id] = list.filter(Boolean).pop() || ''; delete book.wish[id];
  if (list.length > 1) book.visits[id] = list; else delete book.visits[id];
}
const addVisit = (id, day) => setVisits(id, visitsOf(id).includes(day) ? visitsOf(id) : [...visitsOf(id), day]);

/* ---------- account: the Gipfelbuch of a signed-in user is kept in Supabase and follows them to every device ---------- */
const SB_URL = 'https://jhkzxneztgpezidgfhah.supabase.co', SB_KEY = 'sb_publishable_ITvFoKOEjH8mBzWuxhWOlQ_haTXZXmW';   // publishable key, safe in page code
const SYNC_KEY = 'alpengipfel.konto';               // remembers which account this browser's book was already merged into
let sb = null, sbUser = null, pushTimer = 0, syncMsg = '';
/* ---------- visitor counter: page loads per day, where visitors come from, opened summits.
   No cookies, nothing stored in the browser, no identifiers; Supabase only keeps daily totals. ---------- */
const counted = new Set();
let countGate = Promise.resolve(), noCount = false;     // admins (see public.admins) are not counted
function count(seite) {
  if (location.hostname !== 'alpen-gipfel.de' || counted.has(seite)) return;
  counted.add(seite);
  countGate.then(() => { if (!noCount) fetch(SB_URL + '/rest/v1/rpc/aufruf_zaehlen', { method: 'POST', keepalive: true, headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ seite }) }).catch(() => { /* counting is optional */ }); });
}
function countVisit() {
  if (sb) countGate = (async () => {                   // signed in as an admin? then this browser is not counted
    try { const { data } = await sb.auth.getSession(); if (data && data.session) { const adm = await sb.rpc('ist_admin'); noCount = adm.data === true; } } catch (err) { /* count normally */ }
  })();
  count('seitenaufruf');
  count('einstieg:' + (/-\d+\.html$/.test(location.pathname) ? 'gipfelseite' : location.hash === '#profil' ? 'profil' : location.hash === '#karte' ? 'karte' : 'start'));
  let ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (err) { /* no referrer */ }
  const src = !ref ? 'direkt' : /tiktok/.test(ref) ? 'tiktok' : /google\./.test(ref) ? 'google' : /instagram|facebook|fb\.com/.test(ref) ? 'instagram' : /bing|duckduckgo|ecosia|yahoo/.test(ref) ? 'suche' : ref.endsWith('alpen-gipfel.de') ? 'intern' : 'andere';
  if (src !== 'intern') count('von:' + src);
}
/* ---------- sharing: the phone's own share menu, otherwise a small window with the preview image ---------- */
const SHARE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v7.5h14V12"/></svg>';
async function sharePeak(i) {
  const P = D.peaks, url = location.origin + peakUrl(i);
  const title = `${P.n[i]}${P.e[i] != null ? ' (' + fmt.format(P.e[i]) + ' m)' : ''}`;
  const text = `${title} – Aufstieg vom Parkplatz, Bergwetter und Karte auf Alpengipfel`;
  count('teilen');
  if (navigator.share && (MOBILE() || matchMedia('(pointer: coarse)').matches)) {
    try { await navigator.share({ title, text, url }); return; } catch (err) { if (err && err.name === 'AbortError') return; }
  }
  let dlg = $('sharedlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'sharedlg'; dlg.className = 'fbdlg sharedlg'; document.body.appendChild(dlg); dlg.onclick = ev => { if (ev.target === dlg) dlg.close(); }; }
  const enc = encodeURIComponent, img = `${ROOT}og/${P.id[i]}.jpg`;
  const targets = [['WhatsApp', `https://wa.me/?text=${enc(text + ' ' + url)}`], ['Telegram', `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`], ['X', `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}`],
    ['E-Mail', `mailto:?subject=${enc(title)}&body=${enc(text + '\n\n' + url)}`]];
  dlg.innerHTML = `<div class="fbhead"><h2>${esc(P.n[i])} teilen</h2><button type="button" class="fbx" id="shx" aria-label="Schließen">×</button></div>` +
    `<img class="shareimg" src="${img}" alt="Vorschaubild: ${esc(title)}" width="1200" height="630" onerror="this.onerror=null;this.src='${ROOT}og/alpengipfel.jpg'">` +
    `<p class="note">So sieht die Vorschau aus, wenn du den Link teilst.</p>` +
    `<div class="sharegrid">${targets.map(([n, href]) => `<a class="onmap" href="${href}" target="_blank" rel="noopener">${n}</a>`).join('')}<button type="button" class="onmap" id="shcopy">Link kopieren</button></div>` +
    `<input class="shareurl" id="shurl" readonly value="${esc(url)}" aria-label="Link">`;
  $('shx').onclick = () => dlg.close();
  $('shcopy').onclick = () => navigator.clipboard.writeText(url).then(() => { $('shcopy').textContent = 'Kopiert ✓'; }, () => { $('shurl').select(); });
  $('shurl').onclick = () => $('shurl').select();
  dlg.showModal();
}
/* ---------- feedback: visitors write, only admins read (Supabase table feedback) ---------- */
const FB_ART = [['idee', 'Idee oder Wunsch'], ['fehler', 'Fehler auf der Seite'], ['daten', 'Gipfel oder Route stimmt nicht'], ['sonstiges', 'Sonstiges']];
function openFeedback() {
  let dlg = $('fbdlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'fbdlg'; dlg.className = 'fbdlg'; dlg.setAttribute('aria-labelledby', 'fbtitle'); document.body.appendChild(dlg); }
  const here = selected >= 0 ? D.peaks.n[selected] : '';
  dlg.innerHTML = `<form id="fbform" class="upf"><div class="fbhead"><h2 id="fbtitle">Feedback</h2><button type="button" class="fbx" id="fbx" aria-label="Schließen">×</button></div>` +
    `<p class="note">Was gefällt dir, was fehlt, was stimmt nicht? Deine Nachricht liest nur der Betreiber von Alpengipfel.${here ? ` Sie bezieht sich auf <b>${esc(here)}</b>, falls du nichts anderes schreibst.` : ''}</p>` +
    `<fieldset class="fbart"><legend>Worum geht es?</legend>${FB_ART.map(([v, t], k) => `<label><input type="radio" name="fbart" value="${v}"${k === (here ? 2 : 0) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>` +
    `<label>Nachricht<textarea id="fbtext" required minlength="5" maxlength="2000" rows="5" placeholder="Schreib einfach drauf los …"></textarea></label>` +
    `<label>E-Mail, falls du eine Antwort möchtest (freiwillig)<input id="fbmail" type="email" maxlength="200" autocomplete="email"></label>` +
    `<p class="note small">Gespeichert werden deine Nachricht, die freiwillige E-Mail-Adresse und die Seite, auf der du gerade bist${sbUser ? ', dazu dein Benutzername' : ''}.` +
    (window.AG_LEGAL ? ` Mehr in der <a href="${ROOT}datenschutz.html" target="_blank">Datenschutzerklärung</a>.` : '') + `</p>` +
    `<div class="ascbtns"><button type="submit" class="primary">Senden</button><button type="button" class="onmap" id="fbcancel">Abbrechen</button></div><p id="fbmsg" class="note" role="status"></p></form>`;
  const close = () => dlg.close();
  $('fbx').onclick = $('fbcancel').onclick = close;
  dlg.onclick = ev => { if (ev.target === dlg) close(); };
  $('fbform').onsubmit = async ev => {
    ev.preventDefault();
    const text = $('fbtext').value.trim(), art = (dlg.querySelector('input[name=fbart]:checked') || {}).value || 'sonstiges', mail = $('fbmail').value.trim();
    if (text.length < 5) { $('fbmsg').textContent = 'Bitte schreib mindestens ein paar Worte.'; return; }
    if (!sb) { location.href = 'mailto:kontakt@alpen-gipfel.de?subject=' + encodeURIComponent('Feedback Alpengipfel') + '&body=' + encodeURIComponent(text); return; }
    $('fbmsg').textContent = 'Wird gesendet …'; dlg.querySelector('button[type=submit]').disabled = true;
    const { data, error } = await sb.rpc('feedback_senden', { art, nachricht: text, kontakt: mail, seite: (location.pathname + location.hash).slice(0, 200) });
    if (error || data === false) { $('fbmsg').textContent = 'Das hat leider nicht geklappt. Versuch es später noch einmal oder schreib an kontakt@alpen-gipfel.de.'; dlg.querySelector('button[type=submit]').disabled = false; return; }
    dlg.querySelector('form').innerHTML = `<div class="fbhead"><h2>Danke!</h2><button type="button" class="fbx" id="fbx2" aria-label="Schließen">×</button></div><p>Deine Nachricht ist angekommen.${mail ? ' Falls nötig, melde ich mich per E-Mail.' : ''}</p>`;
    $('fbx2').onclick = close; setTimeout(() => { if (dlg.open) close(); }, 2500);
  };
  dlg.showModal(); $('fbtext').focus();
}
async function loadFeedback(box) {                 // all feedback, for admins
  const sec = document.createElement('div'); box.appendChild(sec);
  const { data, error } = await sb.rpc('feedback_liste');
  if (error) { sec.innerHTML = '<h3 class="h3">Feedback</h3><p class="note">Noch nicht eingerichtet (supabase/feedback.sql ausführen).</p>'; return; }
  const ART = Object.fromEntries(FB_ART);
  const draw = rows => {
    const open = rows.filter(r => !r.erledigt).length;
    sec.innerHTML = `<h3 class="h3">Feedback · ${open} offen</h3>` + (rows.length ? `<ul class="fblist">${rows.map((r, k) => `<li class="${r.erledigt ? 'done' : ''}"><div class="fbmeta"><span class="fbtag">${esc(ART[r.art] || r.art)}</span>` +
      `<span>${new Date(r.created_at).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })}</span>${r.autor ? `<span>von ${esc(r.autor)}</span>` : ''}${r.seite ? `<a href="${esc(r.seite)}" target="_blank">${esc(decodeURIComponent(r.seite.replace(/^\/gipfel\//, '').replace(/-\d+\.html$/, '')) || 'Startseite')}</a>` : ''}</div>` +
      `<p>${esc(r.nachricht)}</p>${r.kontakt ? `<p class="note">Antwort an: <a href="mailto:${esc(r.kontakt)}">${esc(r.kontakt)}</a></p>` : ''}` +
      `<div class="ascbtns"><button type="button" class="onmap" data-done="${k}">${r.erledigt ? 'Wieder öffnen' : 'Erledigt'}</button><button type="button" class="onmap" data-del="${k}">Löschen</button></div></li>`).join('')}</ul>`
      : '<p class="note">Noch kein Feedback.</p>');
    sec.querySelectorAll('[data-done]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.done]; await sb.rpc('feedback_erledigt', { eintrag: r.id, wert: !r.erledigt }); r.erledigt = !r.erledigt; draw(rows); }; });
    sec.querySelectorAll('[data-del]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.del]; if (!confirm('Dieses Feedback löschen?')) return; await sb.rpc('feedback_loeschen', { eintrag: r.id }); draw(rows.filter(x => x !== r)); }; });
  };
  draw(data || []);
}
async function loadReports(box) {                // reported user tracks, for admins
  const sec = document.createElement('div'); box.appendChild(sec);
  const { data, error } = await sb.rpc('track_meldungen_liste');
  if (error) { sec.innerHTML = '<h3 class="h3">Gemeldete Tracks</h3><p class="note">Noch nicht eingerichtet (supabase/tracks.sql ausführen).</p>'; return; }
  const draw = rows => {
    sec.innerHTML = `<h3 class="h3">Gemeldete Tracks</h3>` + (rows.length ? `<ul class="slist">${rows.map((r, k) => { const i = indexOfId(+r.gipfel);
      return `<li><span><b>${esc(r.name)}</b> von ${esc(r.autor || '?')} · ${i >= 0 ? esc(D.peaks.n[i]) : r.gipfel}<small class="note">„${esc(r.grund)}“ · ${new Date(r.created_at).toLocaleDateString('de-DE')}</small></span>` +
        `<span class="ascbtns">${i >= 0 ? `<button type="button" class="onmap" data-open="${i}">Ansehen</button>` : ''}<button type="button" class="onmap" data-del="${k}">Track löschen</button><button type="button" class="onmap" data-ok="${k}">Meldung erledigt</button></span></li>`; }).join('')}</ul>`
      : '<p class="note">Keine offenen Meldungen.</p>');
    sec.querySelectorAll('[data-open]').forEach(b => { b.onclick = () => { detailTab = 'routes'; showDetail(+b.dataset.open); }; });
    sec.querySelectorAll('[data-del]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.del]; if (!confirm(`Track „${r.name}“ löschen?`)) return; await sb.rpc('track_entfernen', { track: r.track_id }); draw(rows.filter(x => x.track_id !== r.track_id)); }; });
    sec.querySelectorAll('[data-ok]').forEach(b => { b.onclick = async () => { const r = rows[+b.dataset.ok]; await sb.rpc('meldung_erledigt', { track: r.track_id }); draw(rows.filter(x => x.track_id !== r.track_id)); }; });
  };
  draw(data || []);
}
async function loadStats() {                            // only for accounts listed as admins
  const box = $('pstatsadmin'); if (!box || !sb || !sbUser) return;
  const adm = await sb.rpc('ist_admin'); if (adm.error || !adm.data) { box.remove(); return; }
  noCount = true;
  const { data, error } = await sb.rpc('aufrufe_statistik', { tage: 30 });
  if (error) { box.innerHTML = '<h3 class="h3">Besucher</h3><p class="note">Die Statistik konnte nicht geladen werden.</p>'; return; }
  const days = {}, src = {}, peaks = {}; let total = 0;
  for (const r of data) {
    if (r.seite === 'seitenaufruf') { days[r.tag] = (days[r.tag] || 0) + r.anzahl; total += r.anzahl; }
    else if (r.seite.startsWith('von:')) src[r.seite.slice(4)] = (src[r.seite.slice(4)] || 0) + r.anzahl;
    else if (r.seite.startsWith('gipfel:')) peaks[r.seite.slice(7)] = (peaks[r.seite.slice(7)] || 0) + r.anzahl;
  }
  const list = []; for (let k = 29; k >= 0; k--) { const d = new Date(Date.now() - k * 864e5); const key = d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' }); list.push([key, days[key] || 0]); }
  const max = Math.max(1, ...list.map(x => x[1])), today = list[list.length - 1][1], week = list.slice(-7).reduce((s, x) => s + x[1], 0);
  const SRC = { tiktok: 'TikTok', google: 'Google', instagram: 'Instagram/Facebook', suche: 'andere Suchmaschinen', direkt: 'direkt oder App', andere: 'andere Seiten' };
  const top = Object.entries(peaks).sort((a, b) => b[1] - a[1]).slice(0, 8);
  box.innerHTML = `<h3 class="h3">Besucher · nur für dich sichtbar</h3>` +
    `<div class="pstats"><div><span class="lab">Heute</span><b>${fmt.format(today)}</b></div><div><span class="lab">Letzte 7 Tage</span><b>${fmt.format(week)}</b></div><div><span class="lab">Letzte 30 Tage</span><b>${fmt.format(total)}</b></div></div>` +
    `<div class="sbars" role="img" aria-label="Seitenaufrufe der letzten 30 Tage">${list.map(([d, n]) => `<i style="height:${Math.max(2, n / max * 100)}%" title="${d.split('-').reverse().join('.')}: ${n}"></i>`).join('')}</div>` +
    `<p class="note">Seitenaufrufe pro Tag, letzte 30 Tage (höchster Tag: ${fmt.format(max)}).</p>` +
    `<div class="two"><div><h3 class="h3">Herkunft</h3><ul class="slist">${Object.entries(src).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<li><span>${SRC[k] || k}</span><b>${fmt.format(n)}</b></li>`).join('') || '<li class="note">noch keine Daten</li>'}</ul></div>` +
    `<div><h3 class="h3">Meistgeöffnete Gipfel</h3><ul class="slist">${top.map(([id, n]) => { const i = indexOfId(+id); return `<li><span>${i >= 0 ? esc(D.peaks.n[i]) : id}</span><b>${fmt.format(n)}</b></li>`; }).join('') || '<li class="note">noch keine Daten</li>'}</ul></div></div>` +
    `<p class="note">Gezählt wird jeder Seitenaufruf, ohne Cookies und ohne Wiedererkennung. Mehrere Aufrufe derselben Person zählen deshalb mehrfach. Deine eigenen Aufrufe zählen nicht, solange du mit diesem Konto angemeldet bist. Die Herkunft fehlt oft, wenn jemand den Link in der TikTok-App öffnet; dann steht er unter „direkt“.</p>`;
  loadFeedback(box); loadPostReports(box);
}
function initAccount() {
  if (!HOSTED || !window.supabase) return;
  sb = window.supabase.createClient(SB_URL, SB_KEY);
  sb.auth.onAuthStateChange((event, session) => {
    const user = session ? session.user : null, changed = (user && user.id) !== (sbUser && sbUser.id);
    sbUser = user;
    if (event === 'PASSWORD_RECOVERY') { acctMode = 'newpass'; acctMsg = ''; setTimeout(() => showProfile(), 0); }
    if (user && changed) setTimeout(pullBook, 0);
    if (changed) { refreshAccount(); if (!$('bookpanel').hidden) showBook(); if (pageMode === 'home') renderHome(); myTours = null; updateBell(); }
  });
}
/* ---------- Planen: a tour with date and summit, a group, everyone's packing list, group gear and a checklist ---------- */
const CATS = ['Kleidung', 'Essen & Trinken', 'Ausrüstung', 'Sicherheit & Gesundheit', 'Sonstiges'];
// packing list templates: category -> items, the base list plus extras for each kind of tour (0 Wandern, 1 Hochalpin, 2 Klettersteig, 3 Skitour)
const PACK = {
  base: { 'Kleidung': ['Feste Bergschuhe', 'Funktionsshirt + Wechselshirt', 'Wanderhose', 'Warme Schicht (Fleece oder Daune)', 'Regenjacke', 'Mütze', 'Handschuhe', 'Wandersocken (+ Ersatzpaar)', 'Sonnenhut oder Kappe'],
    'Essen & Trinken': ['Trinkflasche / Trinkblase (mind. 1,5 l)', 'Brotzeit / Proviant', 'Riegel, Nüsse oder Trockenobst', 'Elektrolyte für heiße Tage'],
    'Ausrüstung': ['Rucksack'],
    'Sicherheit & Gesundheit': ['Sonnenbrille', 'Sonnencreme und Lippenschutz', 'Persönliche Medikamente', 'Blasenpflaster'],
    'Sonstiges': ['Handy geladen + Powerbank', 'Ausweis, Geld / Hüttengeld', 'Alpenvereinsausweis', 'Taschentücher', 'Müllbeutel'] },
  0: { 'Ausrüstung': ['Wanderstöcke'] },
  1: { 'Kleidung': ['Regenhose', 'Gamaschen', 'Dicke Handschuhe'], 'Essen & Trinken': ['Thermoskanne mit Tee'], 'Ausrüstung': ['Helm', 'Klettergurt', 'Steigeisen', 'Pickel', 'Wanderstöcke'], 'Sicherheit & Gesundheit': ['Stirnlampe', 'Gletscherbrille'] },
  2: { 'Kleidung': ['Klettersteighandschuhe'], 'Ausrüstung': ['Helm', 'Klettergurt', 'Klettersteigset'], 'Sicherheit & Gesundheit': ['Stirnlampe'] },
  3: { 'Kleidung': ['Skitourenhose', 'Daunenjacke für den Gipfel', 'Zweites Paar Handschuhe'], 'Essen & Trinken': ['Thermoskanne mit Tee'], 'Ausrüstung': ['Tourenski mit Fellen', 'Skitourenschuhe', 'Harscheisen', 'Skistöcke', 'Helm', 'Skibrille'], 'Sicherheit & Gesundheit': ['LVS-Gerät', 'Schaufel', 'Sonde', 'Stirnlampe'] } };
const GROUPGEAR = { base: { 'Sicherheit & Gesundheit': ['Erste-Hilfe-Set', 'Rettungsdecke / Biwaksack'], 'Ausrüstung': ['Route offline auf dem Handy oder Karte'], 'Essen & Trinken': ['Gemeinsame Gipfelbrotzeit'] },
  0: {}, 1: { 'Ausrüstung': ['Seil', 'Bandschlingen und Karabiner'] }, 2: {}, 3: { 'Ausrüstung': ['Reparaturset für Ski und Felle'] } };
const CHECKS = { base: ['Wetterbericht geprüft', 'Route und Gehzeit besprochen', 'Umkehrzeit festgelegt', 'Hütte / Einkehr geklärt (Öffnungszeiten, Reservierung)', 'Anfahrt, Parkplatz oder Öffis geklärt', 'Jemandem Bescheid gesagt, wohin es geht', 'Notrufnummern gespeichert (112, Bergrettung)', 'Alle haben ihre Packliste abgehakt'],
  0: [], 1: ['Verhältnisse am Gletscher geklärt'], 2: ['Klettersteig offen und Schwierigkeit passt für alle'], 3: ['Lawinenlagebericht geprüft', 'LVS-Check vor dem Start'] };
const tplCat = (T, art) => { const out = []; for (const c of CATS) { const seen = new Set(); [...((T.base || {})[c] || []), ...((T[art] || {})[c] || [])].forEach(t => { if (!seen.has(t)) { seen.add(t); out.push([c, t]); } }); } return out; };
const tpl = (T, art) => [...T.base, ...(T[art] || [])].filter((x, k, a) => a.indexOf(x) === k);
let planState = null, planTimer = 0;
const wday = s => s ? new Date(s + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Datum noch offen';
function needLogin(page, what) {
  page.innerHTML = `<div class="home plans"><section class="feedhead"><div><p class="eyebrow">Planen</p><h2>Touren planen</h2><p class="lede">${what}</p></div></section>` +
    `<div class="emptybox"><h3>Melde dich an</h3><p>Pläne, Gruppen und Packlisten gibt es mit einem kostenlosen Konto.</p><div class="links"><button type="button" class="primary sharetour" id="plogin">Anmelden oder Konto anlegen</button></div></div></div>`;
  $('plogin').onclick = () => showProfile();
}
let planChan = null;
function planLive(st) {                              // new chat messages arrive at once (Supabase Realtime); the 20-second refresh is the fallback
  if (planChan) { sb.removeChannel(planChan); planChan = null; }
  if (!sb || !st || !st.chatOk || planState !== st) return;
  planChan = sb.channel('plan-' + st.id).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'plan_nachrichten', filter: 'plan_id=eq.' + st.id }, ev => {
    const m = ev.new; if (planState !== st || st.msgs.some(x => x.id === m.id)) return; st.msgs.push(m); renderChat(); }).subscribe();
}
function renderChat(scroll = true) {
  const st = planState, box = $('plchatlist'); if (!st || !box) return;
  const me = sbUser.id, name = uid => (st.group.find(x => x.user_id === uid) || {}).username || 'Ehemaliges Mitglied';
  let last = '';
  box.innerHTML = st.msgs.length ? st.msgs.map(m => { const day = new Date(m.created_at).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }), head = day !== last ? `<li class="chday">${day}</li>` : ''; last = day;
    const mine = m.user_id === me, t = new Date(m.created_at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    return head + `<li class="chmsg${mine ? ' me' : ''}">${mine ? '' : av(name(m.user_id), 'sm')}<div class="chbub">${mine ? '' : `<b>${esc(name(m.user_id))}</b>`}<p>${esc(m.text)}</p><small>${t}${mine ? ` · <button type="button" class="linkbtn chdel" data-mdel="${m.id}">löschen</button>` : ''}</small></div></li>`; }).join('')
    : '<li class="note chempty">Noch keine Nachrichten. Sprecht hier Treffpunkt, Fahrgemeinschaft oder Plan B ab.</li>';
  box.querySelectorAll('[data-mdel]').forEach(b => { b.onclick = async () => { if (!confirm('Nachricht löschen?')) return; await sb.from('plan_nachrichten').delete().eq('id', +b.dataset.mdel); st.msgs = st.msgs.filter(x => x.id !== +b.dataset.mdel); renderChat(false); }; });
  if (scroll) box.scrollTop = box.scrollHeight;
  if ($('plchatn')) $('plchatn').textContent = st.msgs.length ? `${st.msgs.length} ${st.msgs.length === 1 ? 'Nachricht' : 'Nachrichten'}` : '';
}
function showPlans(noPush) { if (planChan) { sb.removeChannel(planChan); planChan = null; } if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('plan'); clearInterval(planTimer); renderPlans(); if (!noPush) pushUrl(ROOT + '#planen'); }
async function renderPlans() {
  const page = $('page');
  if (!sb || !sbUser) return needLogin(page, 'Plane deine nächste Tour mit Freunden: Gipfel und Datum, wer dabei ist, wer was mitbringt und ob alles gecheckt ist.');
  page.innerHTML = `<div class="home plans"><section class="feedhead"><div><p class="eyebrow">Planen</p><h2>Deine Touren</h2><p class="lede">Gipfel und Datum, die Gruppe, Packlisten für jeden und eine Checkliste, damit nichts vergessen wird.</p></div>` +
    `<button type="button" class="primary sharetour" id="newplan">＋ Neue Tour planen</button></section><div id="plist"><p class="note">Wird geladen …</p></div></div>`;
  $('newplan').onclick = () => newPlan(-1);
  let { data, error } = await sb.rpc('meine_plaene');
  if (pageMode !== 'plan' || !$('plist')) return;
  if (!error) idb.set('plans', data).catch(() => {});
  else { const snap = await idb.get('plans').catch(() => null); if (snap) { data = snap; error = null; $('plist').insertAdjacentHTML('beforebegin', '<p class="offok">📴 Offline: deine zuletzt geladenen Pläne</p>'); } }
  if (error) { $('plist').innerHTML = '<p class="note">Das Planen wird gerade eingerichtet. Schau gleich noch einmal vorbei.</p>'; return; }
  const today0 = today(), inv = data.filter(p => p.mein_status === 'eingeladen'), rest = data.filter(p => p.mein_status !== 'eingeladen');
  const soon = rest.filter(p => !p.datum || p.datum >= today0), past = rest.filter(p => p.datum && p.datum < today0).reverse();
  const card = p => { const i = p.gipfel ? indexOfId(+p.gipfel) : -1;
    return `<li><button type="button" class="plcard" data-plan="${p.id}"><span class="pldate">${p.datum ? `<b>${new Date(p.datum + 'T12:00:00').getDate()}</b><small>${new Date(p.datum + 'T12:00:00').toLocaleDateString('de-DE', { month: 'short' })}</small>` : '<b>?</b><small>offen</small>'}</span>` +
      `<span class="pltext"><b>${esc(p.titel)}</b><small>${[i >= 0 ? `${D.peaks.n[i]}${D.peaks.e[i] != null ? ' · ' + fmt.format(D.peaks.e[i]) + ' m' : ''}` : '', KINDS[p.art], `${p.personen} ${p.personen == 1 ? 'Person' : 'Personen'}`].filter(Boolean).map(esc).join(' · ')}</small>` +
      `${p.mein_status !== 'besitzer' ? `<small>von ${esc(p.owner_name)}</small>` : ''}</span><span class="chev" aria-hidden="true">›</span></button>` +
      (p.mein_status === 'eingeladen' ? `<div class="plinv"><button type="button" class="primary sharetour" data-yes="${p.id}">Zusagen</button><button type="button" class="onmap" data-no="${p.id}">Absagen</button></div>` : '') + `</li>`; };
  $('plist').innerHTML = (inv.length ? `<h3 class="h3">Einladungen <span class="badge">${inv.length}</span></h3><ul class="plans">${inv.map(card).join('')}</ul>` : '') +
    (soon.length ? `<h3 class="h3">Geplant</h3><ul class="plans">${soon.map(card).join('')}</ul>` : '') +
    (past.length ? `<h3 class="h3">Vergangen</h3><ul class="plans past">${past.map(card).join('')}</ul>` : '') +
    (!data.length ? `<div class="emptybox"><h3>Noch keine Tour geplant</h3><p>Leg los: Gipfel und Datum wählen, Freunde per Benutzername einladen, und jeder sieht die Packliste der ganzen Gruppe. Den Gipfel kannst du auch auf seiner Seite über „Tour planen“ wählen.</p></div>` : '');
  $('plist').querySelectorAll('[data-plan]').forEach(b => { b.onclick = () => showPlan(b.dataset.plan); });
  $('plist').querySelectorAll('[data-yes],[data-no]').forEach(b => { b.onclick = async () => { const yes = !!b.dataset.yes, id = b.dataset.yes || b.dataset.no;
    await planAnswer(id, yes); if (yes) showPlan(id); else renderPlans(); }; });
}
async function planAnswer(id, yes) {
  const { error } = await sb.rpc('plan_antworten', { p: id, zusage: yes }); if (error) { toast('Das hat nicht geklappt.'); return false; }
  if (yes) {                                            // your own packing list starts from the template of the tour kind
    const { data: pl } = await sb.from('plaene').select('art').eq('id', id).single();
    const { data: mine } = await sb.from('plan_eintraege').select('id').eq('plan_id', id).eq('art', 'persoenlich').eq('user_id', sbUser.id).limit(1);
    if (pl && !(mine || []).length) await sb.from('plan_eintraege').insert(tplCat(PACK, pl.art).map(([c, t], k) => ({ plan_id: id, art: 'persoenlich', user_id: sbUser.id, kategorie: c, text: t, pos: k })));
    toast('Du bist dabei 🎒');
  }
  return true;
}
function newPlan(i0, edit) {                            // create (or edit) a plan: title, summit, date, kind, meeting point, note
  if (!sb || !sbUser) { setPage('plan'); return needLogin($('page'), 'Plane deine nächste Tour mit Freunden.'); }
  let dlg = $('plandlg'); if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'plandlg'; dlg.className = 'fbdlg postdlg'; document.body.appendChild(dlg); }
  let peak = edit ? (edit.gipfel ? indexOfId(+edit.gipfel) : -1) : i0 != null && i0 >= 0 ? i0 : -1;
  const e = edit || {}, title = e.titel || (peak >= 0 ? D.peaks.n[peak] : '');
  dlg.innerHTML = `<form class="upf" id="planf"><div class="fbhead"><h2>${edit ? 'Plan bearbeiten' : 'Neue Tour planen'}</h2><button type="button" class="fbx" id="plx" aria-label="Schließen">×</button></div>` +
    `<label>Name der Tour<input id="pltitel" required minlength="3" maxlength="80" value="${esc(title)}" placeholder="z. B. Zugspitze über das Höllental"></label>` +
    `<label>Gipfel (freiwillig)<div class="hsearch"><input id="plq" autocomplete="off" placeholder="Gipfel suchen" value="${peak >= 0 ? esc(D.peaks.n[peak]) : ''}"><div class="hres" id="plres" hidden></div></div></label>` +
    `<div class="prow"><label>Datum<input type="date" id="pldate" value="${esc(e.datum || '')}" min="${edit ? '' : today()}"></label><label>Art<select id="plart">${KINDS.map((k, c) => `<option value="${c}"${c === (e.art || 0) ? ' selected' : ''}>${k}</option>`).join('')}</select></label></div>` +
    `<label>Treffpunkt und Uhrzeit (freiwillig)<input id="pltreff" maxlength="200" value="${esc(e.treffpunkt || '')}" placeholder="z. B. 6:30 Uhr Parkplatz Hammersbach"></label>` +
    `<label>Notiz für die Gruppe (freiwillig)<textarea id="plnotiz" maxlength="2000" rows="3" placeholder="Plan B bei schlechtem Wetter, Fahrgemeinschaft …">${esc(e.notiz || '')}</textarea></label>` +
    (edit ? '' : `<p class="note small">Packliste, Gruppenausrüstung und Checkliste werden passend zur Art vorbefüllt. Du kannst alles ändern.</p>`) +
    `<div class="ascbtns"><button type="submit" class="primary">${edit ? 'Speichern' : 'Plan anlegen'}</button><button type="button" class="onmap" id="plcancel">Abbrechen</button></div><p class="note" id="plmsg" role="status"></p></form>`;
  $('plx').onclick = $('plcancel').onclick = () => dlg.close();
  const q = $('plq'), res = $('plres');
  q.oninput = () => { peak = -1; const t = q.value.trim(), hits = t.length >= 2 ? suggest(t, 6) : [];
    res.hidden = t.length < 2;
    res.innerHTML = hits.map(k => { const pl = placeNames(k); return `<button type="button" data-i="${k}"><b>${esc(D.peaks.n[k])}</b><small>${esc([pl.g, pl.s || pl.c].filter(Boolean).join(' · '))}</small><span>${D.peaks.e[k] == null ? '–' : fmt.format(D.peaks.e[k])}</span></button>`; }).join('') || '<p class="note">Kein Gipfel gefunden.</p>';
    res.querySelectorAll('button').forEach(b => { b.onclick = () => { peak = +b.dataset.i; q.value = D.peaks.n[peak]; res.hidden = true; if (!$('pltitel').value.trim()) $('pltitel').value = D.peaks.n[peak]; }; }); };
  $('planf').onsubmit = async ev => {
    ev.preventDefault(); const btn = dlg.querySelector('button[type=submit]'); btn.disabled = true;
    const row = { titel: $('pltitel').value.trim(), gipfel: peak >= 0 ? D.peaks.id[peak] : null, datum: $('pldate').value || null, art: +$('plart').value, treffpunkt: $('pltreff').value.trim(), notiz: $('plnotiz').value.trim() };
    if (row.titel.length < 3) { $('plmsg').textContent = 'Bitte gib der Tour einen Namen.'; btn.disabled = false; return; }
    if (edit) { const { error } = await sb.from('plaene').update(row).eq('id', edit.id); btn.disabled = false; if (error) { $('plmsg').textContent = 'Das hat nicht geklappt.'; return; } dlg.close(); showPlan(edit.id, true); return; }
    const { data, error } = await sb.from('plaene').insert(row).select('id').single();
    if (error) { console.warn('Plan anlegen:', error); $('plmsg').textContent = /does not exist|relation/.test(error.message || '') ? 'Das Planen wird gerade eingerichtet. Versuch es gleich noch einmal.' : 'Der Plan konnte nicht angelegt werden. Bitte versuch es noch einmal.'; btn.disabled = false; return; }
    const items = [...tplCat(PACK, row.art).map(([c, t], k) => ({ plan_id: data.id, art: 'persoenlich', user_id: sbUser.id, kategorie: c, text: t, pos: k })),
      ...tplCat(GROUPGEAR, row.art).map(([c, t], k) => ({ plan_id: data.id, art: 'gruppe', kategorie: c, text: t, pos: k })), ...tpl(CHECKS, row.art).map((t, k) => ({ plan_id: data.id, art: 'check', text: t, pos: k }))];
    await sb.from('plan_eintraege').insert(items);
    dlg.close(); count('plan-angelegt'); showPlan(data.id);
  };
  dlg.showModal(); (edit ? $('pltitel') : peak >= 0 ? $('pldate') : q).focus();
}
function showPlan(id, noPush) {
  if (selected >= 0) closeDetail(true); $('bookpanel').hidden = true; setPage('plan'); clearInterval(planTimer);
  if (!noPush) pushUrl(ROOT + '#plan/' + id);
  planState = { id, tab: sbUser ? sbUser.id : '', draft: '' }; loadPlan(true).then(() => planLive(planState));
  planTimer = setInterval(() => { if (!document.hidden && pageMode === 'plan' && planState && planState.id === id && !document.activeElement.closest('#page input, #page select, #page textarea')) loadPlan(false); }, 20000);
}
async function loadPlan(first) {
  const page = $('page'), st = planState; if (!st) return;
  if (!sb || !sbUser) return needLogin(page, 'Dieser Plan ist nur für die Gruppe sichtbar.');
  if (first) page.innerHTML = '<div class="home plans"><p class="note">Plan wird geladen …</p></div>';
  const [p, g, it, ms] = await Promise.all([sb.from('plaene').select('*').eq('id', st.id).maybeSingle(), sb.rpc('plan_gruppe', { p: st.id }), sb.from('plan_eintraege').select('*').eq('plan_id', st.id).order('pos').order('id'),
    sb.from('plan_nachrichten').select('id,user_id,text,created_at').eq('plan_id', st.id).order('created_at', { ascending: false }).limit(200)]);
  st.chatOk = !ms.error; st.msgs = (ms.data || []).reverse();
  if (planState !== st || pageMode !== 'plan') return;
  if (p.error || !p.data) {                           // no network: the copy saved when the plan was last opened
    const snap = await idb.get('plan:' + st.id).catch(() => null);
    if (snap && planState === st) { st.plan = snap.plan; st.group = snap.group; st.items = snap.items; st.msgs = snap.msgs || []; st.chatOk = true; st.offline = snap.at; renderPlan(first); return; }
  }
  if (p.error || !p.data) { page.innerHTML = `<div class="home plans"><div class="emptybox"><h3>Plan nicht gefunden</h3><p>Vielleicht wurde er gelöscht, oder du gehörst nicht (mehr) zur Gruppe.</p><div class="links"><button type="button" id="pback">Zu deinen Touren</button></div></div></div>`; $('pback').onclick = () => showPlans(); return; }
  st.plan = p.data; st.group = (g.data || []).filter(x => x.status !== 'abgesagt'); st.items = it.data || []; st.offline = null;
  idb.set('plan:' + st.id, { plan: st.plan, group: st.group, items: st.items, msgs: st.msgs, at: new Date().toISOString() }).catch(() => {});   // kept for use without a network
  st.group.forEach(x => { if (x.bild !== undefined) avatars.set(x.username.toLowerCase(), x.bild || ''); });
  if (!st.group.some(x => x.user_id === st.tab)) st.tab = sbUser.id;
  renderPlan(first);
}
function renderPlan(first) {
  const st = planState, pl = st.plan, page = $('page'), me = sbUser.id, owner = pl.owner === me && !st.offline, i = pl.gipfel ? indexOfId(+pl.gipfel) : -1;
  const myRow = st.group.find(x => x.user_id === me), isInv = myRow && myRow.status === 'eingeladen' && !st.offline, invited = isInv || !!st.offline;   // offline: read only
  const name = uid => (st.group.find(x => x.user_id === uid) || {}).username || '?';
  const items = a => st.items.filter(x => x.art === a), pers = uid => st.items.filter(x => x.art === 'persoenlich' && x.user_id === uid);
  const prog = list => list.length ? `<span class="plprog"><i style="width:${Math.round(list.filter(x => x.erledigt).length / list.length * 100)}%"></i></span><small>${list.filter(x => x.erledigt).length} von ${list.length}</small>` : '';
  const row = (x, canEdit, extra = '') => `<li class="${x.erledigt ? 'done' : ''}"><label class="plchk"><input type="checkbox" data-tick="${x.id}"${x.erledigt ? ' checked' : ''}${canEdit ? '' : ' disabled'}><span>${esc(x.text)}</span></label>` +
    `${x.erledigt && x.erledigt_von && x.art !== 'persoenlich' ? `<small class="who">✓ ${esc(name(x.erledigt_von))}</small>` : ''}${extra}${canEdit ? `<button type="button" class="plrm" data-rm="${x.id}" aria-label="${esc(x.text)} entfernen">×</button>` : ''}</li>`;
  const addForm = (art, ph, cats) => `<form class="pladd" data-add="${art}">${cats ? `<select class="plcat" aria-label="Kategorie">${CATS.map(c => `<option${c === (st.lastCat || 'Sonstiges') ? ' selected' : ''}>${c}</option>`).join('')}</select>` : ''}<input maxlength="120" placeholder="${ph}" aria-label="${ph}"><button type="submit" class="onmap">＋</button></form>`;
  const grouped = (list, fn) => { const by = c => list.filter(x => (CATS.includes(x.kategorie) ? x.kategorie : 'Sonstiges') === c);
    return CATS.map(c => { const l = by(c); if (!l.length) return ''; const d = l.filter(x => x.erledigt).length;
      return `<li class="plcathead"><b>${c}</b><small>${d} / ${l.length}</small></li>` + l.map(fn).join(''); }).join(''); };
  const past = pl.datum && pl.datum < today();
  const tab = st.tab, tabList = pers(tab), mine = tab === me;
  const gear = items('gruppe'), checks = items('check');
  const body = `<div class="home plans plan">` +
    `<div class="dtop"><button class="back" id="plback" type="button">← Deine Touren</button>${owner ? `<span class="ascbtns"><button type="button" class="onmap" id="pledit">Bearbeiten</button><button type="button" class="onmap pmore" id="pldel">Löschen</button></span>` : st.offline ? '' : `<button type="button" class="onmap pmore" id="plleave">Plan verlassen</button>`}</div>` +
    `<section class="plhead"><p class="eyebrow">${esc(KINDS[pl.art])}</p><h2>${esc(pl.titel)}</h2><p class="pldt">📅 ${esc(wday(pl.datum))}</p>` +
    (i >= 0 ? `<button type="button" class="ppeak" id="plpeak">🏔️ ${esc(D.peaks.n[i])}${D.peaks.e[i] != null ? ` · ${fmt.format(D.peaks.e[i])} m` : ''}</button>` : '') +
    (pl.treffpunkt ? `<p>📍 ${esc(pl.treffpunkt)}</p>` : '') + (pl.notiz ? `<p class="plnote">${esc(pl.notiz)}</p>` : '') + `</section>` +
    (st.offline ? `<p class="offok">📴 Offline: Stand vom ${new Date(st.offline).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })} Uhr. Abhaken und Schreiben geht wieder mit Internet.</p>` : '') +
    (isInv ? `<div class="plinvite"><b>${esc(name(pl.owner))} hat dich eingeladen.</b><span class="ascbtns"><button type="button" class="primary sharetour" id="plyes">Zusagen</button><button type="button" class="onmap" id="plno">Absagen</button></span></div>` : '') +
    (i >= 0 ? `<section class="plwx" id="plwx"><h3 class="h3">Wetter am Gipfel</h3><p class="note">Wird geladen …</p></section>` : '') +
    `<section><h3 class="h3">Gruppe <span class="badge">${st.group.length}</span></h3><ul class="plgroup">${st.group.map(x => { const l = pers(x.user_id), d = l.filter(y => y.erledigt).length;
      return `<li>${av(x.username, 'sm')}<span><b>${esc(x.username)}</b>${x.besitzer ? ' <small class="tag">plant</small>' : ''}<small>${x.status === 'eingeladen' ? '⏳ eingeladen' : l.length ? `🎒 ${d} von ${l.length} gepackt` : '✓ dabei'}</small></span>` +
        (owner && !x.besitzer ? `<button type="button" class="plrm" data-kick="${x.user_id}" aria-label="${esc(x.username)} entfernen">×</button>` : '') + `</li>`; }).join('')}</ul>` +
    (owner ? `<form class="pladd plinvf" id="plinvf"><div class="hsearch"><input id="plinvq" autocomplete="off" maxlength="20" placeholder="Freund per Benutzername einladen" aria-label="Benutzername"><div class="hres" id="plinvres" hidden></div></div><button type="submit" class="primary sharetour">Einladen</button></form><p class="note small" id="plinvmsg" role="status"></p>` : '') + `</section>` +
    (st.chatOk ? `<section class="plchat" id="plchat"><div class="plsec"><h3 class="h3">Gruppenchat</h3><small id="plchatn"></small></div><ul class="chlist" id="plchatlist"></ul>` +
      (invited ? '<p class="note small">Sag zu, um mitzuschreiben.</p>' : `<form class="chform" id="plchatf"><textarea id="plchatin" rows="1" maxlength="1000" placeholder="Nachricht an die Gruppe …" aria-label="Nachricht an die Gruppe">${esc(st.draft || '')}</textarea><button type="submit" class="primary" aria-label="Senden">➤</button></form>`) + `</section>` : '') +
    `<section><div class="plsec"><h3 class="h3">Checkliste</h3>${prog(checks)}</div><ul class="plitems">${checks.map(x => row(x, !invited)).join('')}</ul>${invited ? '' : addForm('check', 'Punkt hinzufügen, z. B. Bahn-Tickets gekauft')}</section>` +
    `<section><div class="plsec"><h3 class="h3">Für die ganze Gruppe</h3>${prog(gear)}</div><ul class="plitems">${grouped(gear, x => row(x, !invited,
      `<select class="plwho" data-who="${x.id}"${invited ? ' disabled' : ''} aria-label="Wer bringt es mit?"><option value="">Wer bringt's mit?</option>${st.group.filter(y => y.status !== 'eingeladen').map(y => `<option value="${y.user_id}"${y.user_id === x.user_id ? ' selected' : ''}>${esc(y.username)}</option>`).join('')}</select>`))}</ul>${invited ? '' : addForm('gruppe', 'Gemeinsamer Gegenstand, z. B. Seil', true)}</section>` +
    `<section><div class="plsec"><h3 class="h3">Packlisten</h3></div><div class="seg3 pltabs" role="tablist">${st.group.filter(x => x.status !== 'eingeladen').map(x => `<button type="button" role="tab" data-tab="${x.user_id}" aria-selected="${x.user_id === tab}">${x.user_id === me ? 'Ich' : esc(x.username)}</button>`).join('')}</div>` +
    `<div class="plsec sub">${prog(tabList)}</div><ul class="plitems">${grouped(tabList, x => row(x, mine)) || `<li class="note">${mine ? 'Noch nichts auf deiner Liste.' : 'Noch keine Packliste.'}</li>`}</ul>${mine && !invited ? addForm('persoenlich', 'Eigenen Gegenstand hinzufügen', true) : ''}</section>` +
    (past && i >= 0 ? `<section class="plafter"><h3 class="h3">Wie war's?</h3><p class="note">Teile die Tour mit Fotos und Track. Erreichte Gipfel kommen ins Gipfelbuch.</p><div class="links"><button type="button" class="primary sharetour" id="plshare">Tour teilen</button></div></section>` : '') + `</div>`;
  const y = page.scrollTop; page.innerHTML = body; if (!first) page.scrollTop = y;
  document.title = `${pl.titel} – Alpengipfel`;
  $('plback').onclick = () => showPlans();
  if ($('plpeak')) $('plpeak').onclick = () => { explore(true); showDetail(i); };
  if ($('pledit')) $('pledit').onclick = () => newPlan(-1, pl);
  if ($('pldel')) $('pldel').onclick = async () => { if (!confirm(`Plan „${pl.titel}“ für alle löschen?`)) return; await sb.from('plaene').delete().eq('id', pl.id); showPlans(); };
  if ($('plleave')) $('plleave').onclick = async () => { if (!confirm('Plan verlassen? Deine Packliste wird gelöscht.')) return; await sb.rpc('plan_entfernen', { p: pl.id, wer: me }); showPlans(); };
  if ($('plyes')) { $('plyes').onclick = async () => { if (await planAnswer(pl.id, true)) loadPlan(false); }; $('plno').onclick = async () => { await planAnswer(pl.id, false); showPlans(); }; }
  if ($('plshare')) $('plshare').onclick = () => openComposer(i);
  const upd = async (id, patch) => { const x = st.items.find(z => z.id === id); Object.assign(x, patch); const { error } = await sb.from('plan_eintraege').update(patch).eq('id', id); if (error) toast('Das hat nicht geklappt.'); loadPlan(false); };
  page.querySelectorAll('[data-tick]').forEach(c => { c.onchange = () => upd(+c.dataset.tick, { erledigt: c.checked }); });
  page.querySelectorAll('[data-who]').forEach(c => { c.onchange = () => upd(+c.dataset.who, { user_id: c.value || null }); });
  page.querySelectorAll('[data-rm]').forEach(b => { b.onclick = async () => { await sb.from('plan_eintraege').delete().eq('id', +b.dataset.rm); loadPlan(false); }; });
  page.querySelectorAll('[data-kick]').forEach(b => { b.onclick = async () => { if (!confirm(`${name(b.dataset.kick)} aus der Gruppe entfernen?`)) return; await sb.rpc('plan_entfernen', { p: pl.id, wer: b.dataset.kick }); loadPlan(false); }; });
  page.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { st.tab = b.dataset.tab; renderPlan(false); }; });
  page.querySelectorAll('form[data-add]').forEach(f => { f.onsubmit = async ev => { ev.preventDefault(); const t = f.querySelector('input').value.trim(); if (!t) return; const art = f.dataset.add;
    const row2 = { plan_id: pl.id, art, text: t.slice(0, 120), pos: st.items.filter(x => x.art === art).length + 100 }; if (art === 'persoenlich') row2.user_id = me;
    if (f.querySelector('.plcat')) { row2.kategorie = f.querySelector('.plcat').value; st.lastCat = row2.kategorie; }
    const { error } = await sb.from('plan_eintraege').insert(row2); if (error) toast('Das hat nicht geklappt.'); f.querySelector('input').value = ''; await loadPlan(false); }; });
  if ($('plinvf')) {
    const q = $('plinvq'), res = $('plinvres'); let tmr = 0;
    q.oninput = () => { clearTimeout(tmr); tmr = setTimeout(async () => { const t = q.value.trim(); if (t.length < 2) { res.hidden = true; return; }
      const { data } = await sb.rpc('nutzer_suchen', { q: t }); const list = (data || []).filter(u => !st.group.some(x => x.username.toLowerCase() === u.username.toLowerCase())).slice(0, 6);
      res.hidden = !list.length; res.innerHTML = list.map(u => `<button type="button" data-n="${esc(u.username)}">${av(u.username, 'sm')}<b>${esc(u.username)}</b></button>`).join('');
      res.querySelectorAll('button').forEach(b => { b.onclick = () => { q.value = b.dataset.n; res.hidden = true; $('plinvf').requestSubmit(); }; }); }, 250); };
    $('plinvf').onsubmit = async ev => { ev.preventDefault(); const n = q.value.trim(); if (!n) return;
      const { data, error } = await sb.rpc('plan_einladen', { p: pl.id, name: n });
      $('plinvmsg').textContent = error ? 'Das hat nicht geklappt.' : data === 'unbekannt' ? `Niemand heißt „${n}“.` : data === 'selbst' ? 'Du bist schon dabei 😉' : data === 'voll' ? 'Die Gruppe ist voll (höchstens 20).' : `${n} ist eingeladen und bekommt eine Benachrichtigung.`;
      if (!error && data === 'ok') { q.value = ''; loadPlan(false); } };
  }
  if (i >= 0 && $('plwx')) planWeather(i, pl.datum);
  renderChat();
  if ($('plchatf')) {
    const ta = $('plchatin'), grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; };
    ta.oninput = () => { st.draft = ta.value; grow(); }; grow();
    ta.onkeydown = ev => { if (ev.key === 'Enter' && !ev.shiftKey && !MOBILE()) { ev.preventDefault(); $('plchatf').requestSubmit(); } };
    $('plchatf').onsubmit = async ev => {
      ev.preventDefault(); const t = ta.value.trim(); if (!t) return;
      const btn = $('plchatf').querySelector('button'); btn.disabled = true;
      const { data, error } = await sb.from('plan_nachrichten').insert({ plan_id: pl.id, text: t }).select('id,user_id,text,created_at').single();
      btn.disabled = false;
      if (error) { toast(/Zu viele/.test(error.message || '') ? 'Gerade sehr viele Nachrichten. Warte kurz.' : 'Die Nachricht konnte nicht gesendet werden.'); return; }
      ta.value = ''; st.draft = ''; grow(); if (!st.msgs.some(x => x.id === data.id)) st.msgs.push(data); renderChat(); ta.focus();
    };
  }
}
async function planWeather(i, datum) {                // the forecast for the tour day at the summit (MET Norway, up to about 8 days ahead)
  const box = $('plwx'), P = D.peaks; if (!box) return;
  const days = datum ? Math.round((new Date(datum + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5) : null;
  if (days == null || days < 0 || days > 6) { box.innerHTML = `<h3 class="h3">Wetter am Gipfel</h3><p class="note">${days == null ? 'Sobald ein Datum feststeht, siehst du hier die Vorhersage für den Tourentag.' : days < 0 ? 'Die Tour liegt in der Vergangenheit.' : 'Die Vorhersage für den Tourentag gibt es ab einer Woche vorher.'}</p>`; return; }
  try {
    let w = wxCache.get(i); if (!w) { w = await metWeather(P.la[i], P.lo[i], P.e[i]); wxCache.set(i, w); }
    const d = w.daily, k = d.time.indexOf(datum); if (!$('plwx')) return; if (k < 0) throw new Error('day');
    const wind = d.wind_gusts_10m_max[k] ?? d.wind_speed_10m_max[k];
    const warn = [(d.wind_gusts_10m_max[k] ?? d.wind_speed_10m_max[k] * 1.5) >= 60 ? 'Sturm' : '', d.precipitation_sum[k] >= 5 ? 'Niederschlag' : '', d.snowfall_sum[k] >= 2 ? 'Neuschnee' : '', d.weather_code[k] >= 95 ? 'Gewitter' : ''].filter(Boolean);
    box.innerHTML = `<h3 class="h3">Wetter am Gipfel · ${esc(wday(datum))}</h3><div class="plwxrow"><b>${WMO[d.weather_code[k]] || '–'}</b><span>${n0(d.temperature_2m_min[k])} / ${n0(d.temperature_2m_max[k])} °C</span>` +
      `<span>${d.wind_gusts_10m_max[k] != null ? 'Böen' : 'Wind bis'} ${n0(wind)} km/h</span><span>${d.precipitation_sum[k] ? n1(d.precipitation_sum[k]) + ' mm' : 'trocken'}</span></div>` +
      (warn.length ? `<p class="plwarn">⚠️ ${warn.join(' · ')}</p>` : '') + `<p class="note small">Modellvorhersage von MET Norway für ${P.e[i] != null ? fmt.format(P.e[i]) + ' m' : 'den Gipfel'}${days > 3 ? ', so weit voraus noch unsicher' : ''}. Bitte zusätzlich den Bergwetterbericht lesen.</p>`;
  } catch (err) { if ($('plwx')) $('plwx').innerHTML = '<h3 class="h3">Wetter am Gipfel</h3><p class="note">Die Vorhersage ist gerade nicht erreichbar.</p>'; }
}
/* ---------- offline: a summit saved with its map, terrain, ascents, paths, weather and details, for the mountain without a network ---------- */
const OFF_CACHE = 'ag-offline-v1', OFF_INDEX = 'alpengipfel.offline.v1';
const idb = (() => {                                 // a tiny IndexedDB store for the larger saved data
  let p = null;
  const open = () => p || (p = new Promise((ok, no) => { const r = indexedDB.open('alpengipfel', 1); r.onupgradeneeded = () => r.result.createObjectStore('offline'); r.onsuccess = () => ok(r.result); r.onerror = () => { p = null; no(r.error); }; }));
  const run = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('offline', mode), r = fn(t.objectStore('offline')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };
  return { get: k => run('readonly', s => s.get(k)), set: (k, v) => run('readwrite', s => s.put(v, k)), del: k => run('readwrite', s => s.delete(k)) };
})();
const offIndex = () => { try { return JSON.parse(localStorage.getItem(OFF_INDEX) || '{}'); } catch (err) { return {}; } };   // peak id -> { n, at, mb }
const offSetIndex = x => { try { localStorage.setItem(OFF_INDEX, JSON.stringify(x)); } catch (err) { /* list not kept */ } };
const offGet = id => idb.get('peak:' + id).catch(() => null);
const tileXY = (la, lo, z) => { const n = 2 ** z, r = la * Math.PI / 180; return [Math.floor((lo + 180) / 360 * n), Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n)]; };
function tilesIn(tpl, b, z0, z1) {                  // all tile URLs of a template covering the box [south, west, north, east]
  const out = [];
  for (let z = z0; z <= z1; z++) { const [x0, y0] = tileXY(b[2], b[1], z), [x1, y1] = tileXY(b[0], b[3], z);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) out.push(tpl.replace('{z}', z).replace('{x}', x).replace('{y}', y)); }
  return out;
}
const slimAscent = x => ({ type: x.type, name: x.name, rel: x.rel, easiest: x.easiest, via: x.via || [], km: x.km, up: x.up, down: x.down, h: x.h, grade: x.grade, vf: x.vf, cat: x.cat,
  ll: x.ll, trk: x.trk, fer: x.fer, start: x.start, gapM: x.gapM, gapH: x.gapH, res: { park: { name: x.res.park.name, p: x.res.park.p, kind: x.res.park.kind } } });
async function offlineSave(i, status) {               // status(text): progress for the button area
  const P = D.peaks, id = P.id[i], la = P.la[i], lo = P.lo[i];
  status('Gipfeldaten und Aufstiege werden vorbereitet …');
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const d = await detailOf(i);
  let asc = null; try { let p = ascents.get(i); if (!p) { p = computeAscents(i, d); ascents.set(i, p); } asc = await p; } catch (err) { asc = null; }
  let trails = trailCache.get(i); if (!trails) { try { trails = await fetchTrails(i); trailCache.set(i, trails); } catch (err) { trails = null; } }
  let weather = wxCache.get(i); if (!weather) { try { weather = await metWeather(la, lo, P.e[i]); wxCache.set(i, weather); } catch (err) { weather = null; } }
  // the area: about 7 km around the summit, widened to the start of every ascent
  let b = [la - 0.065, lo - 0.09, la + 0.065, lo + 0.09];
  for (const x of (asc && asc.list) || []) for (const p of x.ll) b = [Math.min(b[0], p[0] - 0.01), Math.min(b[1], p[1] - 0.014), Math.max(b[2], p[0] + 0.01), Math.max(b[3], p[1] + 0.014)];
  const inner = [la - 0.03, lo - 0.042, la + 0.03, lo + 0.042];
  const style = await (await fetch(BASE_STYLE)).json(), src = style.sources.openmaptiles.url, tj = await (await fetch(src)).json();
  const urls = [BASE_STYLE, src, style.sprite + '.json', style.sprite + '.png', style.sprite + '@2x.json', style.sprite + '@2x.png',
    ...['Noto Sans Regular', 'Noto Sans Bold', 'Noto Sans Italic'].flatMap(f => ['0-255', '256-511', '8192-8447'].map(r => style.glyphs.replace('{fontstack}', encodeURIComponent(f)).replace('{range}', r))),
    ...tilesIn(style.sources.ne2_shaded.tiles[0], b, 5, 6), ...tilesIn(tj.tiles[0], b, 6, 14),
    ...tilesIn(DEM_TILES, b, 8, 13), ...tilesIn(DEM_TILES, inner, 14, 14),
    location.origin + peakUrl(i), location.origin + ROOT + 'data/d/' + Math.floor(i / D.meta.chunk) + '.json'];
  const cache = await caches.open(OFF_CACHE);
  let done = 0, bytes = 0, failed = 0, k = 0;
  const worker = async () => { while (k < urls.length) { const u = urls[k++];
    try { const have = await cache.match(u); if (have) { bytes += +(have.headers.get('content-length') || 0); } else { const r = await fetch(u); if (!r.ok) throw new Error(r.status); const blob = await r.clone().blob(); bytes += blob.size; await cache.put(u, r); } }
    catch (err) { failed++; }
    done++; if (done % 8 === 0 || done === urls.length) status(`Karte wird gespeichert … ${Math.round(done / urls.length * 100)} %`); } };
  await Promise.all([...Array(6)].map(worker));
  const rec = { id, n: P.n[i], at: new Date().toISOString(), d, asc: asc ? { list: asc.list.map(slimAscent), why: asc.why, rest: asc.rest } : null,
    trails: trails ? { ways: trails.ways, marked: trails.marked ? [...trails.marked] : null } : null, weather, urls };
  await idb.set('peak:' + id, rec);
  const ix = offIndex(); ix[id] = { n: P.n[i], at: rec.at, mb: Math.round(bytes / 1e5) / 10 }; offSetIndex(ix);
  return { failed, total: urls.length, mb: ix[id].mb };
}
async function offlineDelete(id) {
  const rec = await offGet(id), ix = offIndex(); delete ix[id]; offSetIndex(ix);
  if (rec && rec.urls) {                              // keep what another saved summit still needs
    const keep = new Set(); for (const other of Object.keys(ix)) { const r = await offGet(other); (r && r.urls || []).forEach(u => keep.add(u)); }
    const cache = await caches.open(OFF_CACHE); await Promise.all(rec.urls.filter(u => !keep.has(u)).map(u => cache.delete(u)));
  }
  await idb.del('peak:' + id).catch(() => {});
}
const iosNoApp = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !(navigator.standalone || matchMedia('(display-mode: standalone)').matches);
function renderOfflineRow(i) {                       // on the summit page: save, saved, update, delete
  const el = $('offrow'); if (!el) return;
  if (!('caches' in window) || !window.indexedDB) { el.innerHTML = ''; return; }
  const id = D.peaks.id[i], info = offIndex()[id];
  el.innerHTML = info ? `<p class="offok">✓ <b>Offline verfügbar</b> · gespeichert ${new Date(info.at).toLocaleDateString('de-DE')} · ${String(info.mb).replace('.', ',')} MB` +
      ` <button type="button" class="linkbtn" id="offupd">aktualisieren</button> · <button type="button" class="linkbtn" id="offdel">löschen</button></p>`
    : `<button type="button" class="offbtn" id="offsave">⬇ Offline speichern</button><small class="note">Karte, Aufstiege, Wege und Wetter fürs Handy ohne Empfang</small>`;
  const save = async () => {
    const st = t => { if ($('offrow') && selected === i) $('offrow').innerHTML = `<p class="offok">${esc(t)}</p>`; };
    if (!navigator.onLine) { st('Zum Speichern brauchst du eine Internetverbindung.'); return; }
    try { const r = await offlineSave(i, st); count('offline-gespeichert');
      if (selected !== i) return; renderOfflineRow(i);
      const note = (r.failed ? ` ${r.failed} von ${r.total} Teilen fehlen, die Karte kann an manchen Stellen lückenhaft sein.` : '') + (iosNoApp() ? ' Tipp fürs iPhone: Alpengipfel über „Teilen“ → „Zum Home-Bildschirm“ installieren, sonst kann Safari gespeicherte Touren nach einigen Tagen ohne Nutzung löschen.' : '');
      if (note) $('offrow').insertAdjacentHTML('beforeend', `<p class="note small">${esc(note.trim())}</p>`);
      toast(`${D.peaks.n[i]} ist offline gespeichert ✓`);
    } catch (err) { st('Das Speichern hat nicht geklappt. Prüfe die Verbindung und versuch es noch einmal.'); }
  };
  if ($('offsave')) $('offsave').onclick = save;
  if ($('offupd')) $('offupd').onclick = save;
  if ($('offdel')) $('offdel').onclick = async () => { await offlineDelete(id); renderOfflineRow(i); toast('Offline-Daten gelöscht'); };
}
function offlineListHtml() {                          // for the profile page
  const ix = offIndex(), ids = Object.keys(ix).sort((a, b) => ix[b].at.localeCompare(ix[a].at));
  if (!ids.length) return `<p class="note">Noch keine Tour offline gespeichert. Öffne einen Gipfel und tippe auf „Offline speichern“: Karte, Aufstiege, Wege und Wetter sind dann auch ohne Empfang da.</p>`;
  const total = ids.reduce((s, k) => s + (ix[k].mb || 0), 0);
  return `<ul class="slist offlist">${ids.map(k => { const i = indexOfId(+k); return `<li><span><button type="button" class="linkbtn" data-offopen="${i}">${esc(ix[k].n)}</button><small class="note"> · ${new Date(ix[k].at).toLocaleDateString('de-DE')} · ${String(ix[k].mb).replace('.', ',')} MB</small></span>` +
    `<button type="button" class="onmap" data-offdel="${k}">Löschen</button></li>`; }).join('')}</ul><p class="note small">Zusammen etwa ${String(Math.round(total * 10) / 10).replace('.', ',')} MB auf diesem Gerät.${iosNoApp() ? ' Auf dem iPhone bleibt alles zuverlässig gespeichert, wenn Alpengipfel über „Teilen“ → „Zum Home-Bildschirm“ installiert ist.' : ''}</p>`;
}
function wireOfflineList(box) {
  box.querySelectorAll('[data-offopen]').forEach(b => { b.onclick = () => { const i = +b.dataset.offopen; if (i >= 0) { explore(true); showDetail(i); } }; });
  box.querySelectorAll('[data-offdel]').forEach(b => { b.onclick = async () => { await offlineDelete(b.dataset.offdel); box.innerHTML = `<h3 class="h3">Offline gespeichert</h3>${offlineListHtml()}`; wireOfflineList(box); }; });
}
// my position on the map, following it (works without a network: the phone's GPS)
let followId = null, followLayer = null, followFirst = true;
function toggleFollow(btn) {
  if (followId != null) { navigator.geolocation.clearWatch(followId); followId = null; if (followLayer) followLayer.clearLayers(); btn.setAttribute('aria-pressed', 'false'); return; }
  if (!navigator.geolocation) { toast('Dein Gerät gibt keinen Standort heraus.'); return; }
  if (!followLayer) followLayer = L.layerGroup().addTo(map);
  btn.setAttribute('aria-pressed', 'true'); followFirst = true;
  followId = navigator.geolocation.watchPosition(pos => {
    const ll = [pos.coords.latitude, pos.coords.longitude]; followLayer.clearLayers();
    L.circle(ll, { radius: pos.coords.accuracy, color: '#1a73e8', weight: 1, fillOpacity: .12, interactive: false }).addTo(followLayer);
    L.circleMarker(ll, { radius: 7, color: '#ffffff', weight: 3, fillColor: '#1a73e8', fillOpacity: 1, interactive: false }).addTo(followLayer);
    if (followFirst) { followFirst = false; map.setView(ll, Math.max(map.getZoom(), 14)); }
  }, () => { toast('Der Standort ist nicht verfügbar. Erlaube den Zugriff in den Einstellungen.'); btn.setAttribute('aria-pressed', 'false'); followId = null; }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
}
addEventListener('offline', () => toast('Offline · gespeicherte Touren funktionieren weiter'));
/* ---------- notifications: likes, comments, followers, requests ---------- */
async function updateBell() {
  const b = $('openbell'); if (!b) return;
  if (!sb || !sbUser) { b.hidden = true; return; }
  const { data, error } = await sb.rpc('benachrichtigungen_neu');
  if (error) { b.hidden = true; return; }                  // not set up yet
  b.hidden = false; const c = $('bellcnt'); c.hidden = !data; c.textContent = data > 99 ? '99+' : String(data || '');
  b.setAttribute('aria-label', data ? `Benachrichtigungen, ${data} neu` : 'Benachrichtigungen');
}
async function openBell() {
  let dlg = $('belldlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'belldlg'; dlg.className = 'fbdlg belldlg'; document.body.appendChild(dlg); dlg.onclick = ev => { if (ev.target === dlg) dlg.close(); }; }
  dlg.innerHTML = `<div class="fbhead"><h2>Benachrichtigungen</h2><button type="button" class="fbx" aria-label="Schließen">×</button></div><ul class="bnlist" id="bnlist"><li class="note">Wird geladen …</li></ul>`;
  dlg.querySelector('.fbx').onclick = () => dlg.close();
  dlg.showModal();
  const { data, error } = await sb.rpc('benachrichtigungen_liste');
  const list = $('bnlist'); if (!list) return;
  if (error) { list.innerHTML = '<li class="note">Die Benachrichtigungen konnten gerade nicht geladen werden.</li>'; return; }
  const what = n => {
    const t = n.text ? `„${esc(n.text.length > 70 ? n.text.slice(0, 70) + '…' : n.text)}“` : '';
    return n.art === 'like' ? `gefällt deine Tour ${t}` : n.art === 'kommentar' ? `hat deine Tour kommentiert: ${t}` : n.art === 'folgt' ? 'folgt dir jetzt'
      : n.art === 'anfrage' ? 'möchte dir folgen' : n.art === 'plan' ? `lädt dich zur Tour ${t} ein` : n.art === 'zusage' ? `ist bei ${t} dabei` : n.art === 'nachricht' ? `schreibt in ${t}` : 'hat deine Anfrage angenommen. Du siehst jetzt die Touren.';
  };
  const icon = { like: '♥', kommentar: '💬', folgt: '👤', anfrage: '🔒', angenommen: '✓', plan: '🎒', zusage: '🎒', nachricht: '💬' };
  list.innerHTML = data.length ? data.map((n, k) => `<li class="${n.gelesen ? '' : 'new'}"><button type="button" class="bnitem" data-k="${k}">${av(n.username || '?', 'sm')}<span class="bntext"><b>${esc(n.username || 'Jemand')}</b> ${what(n)}<small>${icon[n.art] || ''} ${timeDe(n.created_at)}</small></span></button></li>`).join('')
    : '<li class="emptybox"><h3>Noch nichts Neues</h3><p>Hier siehst du, wenn jemand deine Touren liked oder kommentiert oder dir folgt.</p></li>';
  list.querySelectorAll('.bnitem').forEach(b => { b.onclick = () => { const n = data[+b.dataset.k]; dlg.close();
    if ((n.art === 'plan' || n.art === 'zusage' || n.art === 'nachricht') && n.plan_id) { showPlan(n.plan_id); if (n.art === 'nachricht') setTimeout(() => { const c = $('plchat'); if (c) c.scrollIntoView({ block: 'start' }); }, 1200); }
    else if (n.art === 'anfrage') { showProfile(); setTimeout(() => { const el = $('psocial'); if (el) el.scrollIntoView({ block: 'start' }); }, 600); }
    else if ((n.art === 'like' || n.art === 'kommentar') && n.gipfel) { const i = indexOfId(+n.gipfel); if (i >= 0) { pendingPost = n.beitrag_id; detailTab = 'routes'; explore(true); showDetail(i); } }
    else if (n.username) showUser(n.username); }; });
  if (data.some(n => !n.gelesen)) { await sb.rpc('benachrichtigungen_gelesen'); updateBell(); }
}
function setSync(text) { syncMsg = text; if ($('syncmsg')) $('syncmsg').textContent = text; }
async function pullBook() {
  const user = sbUser; if (!user) return;
  setSync('Gipfelbuch wird geladen …');
  const { data, error } = await sb.from('gipfelbuch').select('data').eq('user_id', user.id).maybeSingle();
  if (error) return setSync('Das Gipfelbuch konnte nicht vom Konto geladen werden. Deine Einträge bleiben in diesem Browser.');
  const remote = data && data.data && data.data.done && data.data.wish ? data.data : null;
  let merged = false; try { merged = localStorage.getItem(SYNC_KEY) === user.id; } catch (err) { /* treat as first sign-in */ }
  if (merged) { if (remote) book = remote; }        // this browser was synced before: the account is the truth
  else {                                            // first sign-in here: bring this browser's entries into the account
    const vis = Object.assign({}, remote && remote.visits || {});
    for (const [id, v] of Object.entries(book.visits || {})) vis[id] = [...new Set([...(vis[id] || []), ...v])].sort();
    book = { done: Object.assign({}, remote ? remote.done : {}, book.done), wish: Object.assign({}, remote ? remote.wish : {}, book.wish), visits: vis };
    try { localStorage.setItem(SYNC_KEY, user.id); } catch (err) { /* merges again next time, which is harmless */ }
    await pushBook();
  }
  storeBook(); setSync('Gespeichert im Konto.');
  awardsKnown = null; awardsSent = ''; checkNewAwards();             // the book from the account is the new baseline (no announcement)
  loadMyTours().then(() => { awardsKnown = null; checkNewAwards(); if (!$('bookpanel').hidden) showBook(); });
  apply(); if (selected >= 0) renderBookRow(selected); if (!$('bookpanel').hidden) showBook(); refreshAccount(); if (pageMode === 'home') renderHome();
}
async function pushBook() {
  if (!sbUser) return;
  const { error } = await sb.from('gipfelbuch').upsert({ user_id: sbUser.id, data: book, updated_at: new Date().toISOString() });
  setSync(error ? 'Die Änderung konnte nicht im Konto gespeichert werden. Sie bleibt in diesem Browser.' : 'Gespeichert im Konto.');
}
// Account forms: sign in (e-mail + password), register (user name, e-mail, password), confirm by e-mailed code, reset password by code.
let acctMode = 'login', acctMail = '', acctMsg = '';
const privacyHint = () => window.AG_LEGAL ? ` Mit dem Anlegen akzeptierst du die <a href="${ROOT}nutzungsbedingungen.html">Nutzungsbedingungen</a>. Was gespeichert wird, steht in der <a href="${ROOT}datenschutz.html">Datenschutzerklärung</a>.` : '';
function accountHtml() {
  if (!sb) return '';
  const head = `<h3 class="h3">Konto</h3>`, msg = `<p class="note" id="acctmsg" role="status">${esc(acctMsg)}</p>`;
  const mail = `<label>E-Mail-Adresse<input type="email" id="amail" autocomplete="email" required value="${esc(acctMail)}"></label>`;
  const sw = (mode, text) => `<button type="button" class="linkbtn" data-mode="${mode}">${text}</button>`;
  if (sbUser && acctMode === 'newpass') return `<form class="acct" id="acctform">${head}<p>Lege ein neues Passwort für dein Konto fest.</p>` +
    `<label>Neues Passwort (mindestens 8 Zeichen)<input type="password" id="apass" autocomplete="new-password" required minlength="8"></label>` +
    `<div class="links"><button type="submit" id="asubmit">Passwort speichern</button></div>${msg}</form>`;
  if (sbUser && acctMode === 'delete') return `<div class="acct">${head}<p><b>Konto wirklich löschen?</b> Dein Konto, dein Benutzername und dein gespeichertes Gipfelbuch werden sofort und endgültig gelöscht. Das lässt sich nicht rückgängig machen.</p>` +
    `<div class="links"><button type="button" id="delyes" class="danger">Endgültig löschen</button><button type="button" id="delno">Abbrechen</button></div>${msg}</div>`;
  if (sbUser) return `<div class="acct">${head}<p>Angemeldet als <b>${esc((sbUser.user_metadata && sbUser.user_metadata.username) || sbUser.email || '')}</b><small class="note"> · ${esc(sbUser.email || '')}</small></p>` +
    `<p class="note" id="syncmsg">${esc(syncMsg)}</p><div class="links"><button type="button" id="logout">Abmelden</button><button type="button" id="chpass">Passwort ändern</button><button type="button" id="delask">Konto löschen</button></div></div>`;
  if (acctMode === 'register') return `<form class="acct" id="acctform">${head}<p class="note">Lege ein Konto an, damit dein Gipfelbuch gespeichert bleibt und auf jedem Gerät dasselbe ist.${privacyHint()}</p>` +
    `<label>Benutzername<input type="text" id="aname" autocomplete="username" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_.\-]{3,20}" title="3 bis 20 Zeichen: Buchstaben ohne Umlaute, Ziffern, Punkt, Binde- und Unterstrich"></label>${mail}` +
    `<label>Passwort (mindestens 8 Zeichen)<input type="password" id="apass" autocomplete="new-password" required minlength="8"></label>` +
    `<div class="links"><button type="submit" id="asubmit">Konto anlegen</button></div>${msg}<p class="note">Schon ein Konto? ${sw('login', 'Anmelden')}</p></form>`;
  const spam = `<div class="mailhint"><b>📬 Keine E-Mail da?</b><ul><li>Sieh im <b>Spam- oder Werbung-Ordner</b> nach. Absender ist Supabase Auth.</li><li>Der Versand kann ein paar Minuten dauern.</li><li>Stimmt die Adresse? <b>${esc(acctMail)}</b></li></ul></div>`;
  if (acctMode === 'verify') return `<div class="acct">${head}<p class="bigstep"><b>Fast geschafft!</b> Wir haben dir eine E-Mail an <b>${esc(acctMail)}</b> geschickt. Klicke auf den <b>Bestätigungslink</b> darin, dann bist du angemeldet.</p>${spam}` +
    `<div class="links"><button type="button" id="aresend">E-Mail erneut senden</button><button type="button" data-mode="login" class="linkbtn">Ich habe bestätigt: Anmelden</button></div>${msg}</div>`;
  if (acctMode === 'forgot') return `<form class="acct" id="acctform">${head}<p class="note">Gib deine E-Mail-Adresse ein. Du bekommst eine E-Mail, mit der du ein neues Passwort festlegst.</p>${mail}` +
    `<div class="links"><button type="submit" id="asubmit">Link senden</button></div>${msg}<p class="note">${sw('login', 'Zurück zur Anmeldung')}</p></form>`;
  if (acctMode === 'reset') return `<div class="acct">${head}<p class="bigstep">Wir haben dir eine E-Mail an <b>${esc(acctMail)}</b> geschickt. Klicke auf den <b>Link</b> darin: Du landest wieder hier und kannst sofort ein neues Passwort festlegen.</p>${spam}` +
    `<div class="links"><button type="button" id="aresetagain">E-Mail erneut senden</button></div>${msg}<p class="note">${sw('login', 'Zurück zur Anmeldung')}</p></div>`;
  return `<form class="acct" id="acctform">${head}<p class="note">Melde dich an, damit dein Gipfelbuch gespeichert bleibt und auf jedem Gerät dasselbe ist.</p>${mail}` +
    `<label>Passwort<input type="password" id="apass" autocomplete="current-password" required></label>` +
    `<div class="links"><button type="submit" id="asubmit">Anmelden</button></div>${msg}<p class="note">Noch kein Konto? ${sw('register', 'Konto anlegen')} · ${sw('forgot', 'Passwort vergessen')}</p></form>`;
}
function wireAccount() {
  const go = (mode, text) => { acctMode = mode; acctMsg = text || ''; refreshAccount(); };
  const say = text => { acctMsg = text; if ($('acctmsg')) $('acctmsg').textContent = text; };
  const tooMany = err => err && err.status === 429 ? 'Zu viele Versuche: Der E-Mail-Versand ist gerade gesperrt. Warte bis zu einer Stunde und versuch es dann noch einmal.' : '';
  if ($('logout')) $('logout').onclick = async () => {
    clearTimeout(pushTimer); await pushBook(); await sb.auth.signOut();
    book = { done: {}, wish: {} }; storeBook(); try { localStorage.removeItem(SYNC_KEY); } catch (err) { /* nothing to forget */ }
    syncMsg = ''; acctMode = 'login'; acctMsg = ''; apply(); refreshAccount();
  };
  if ($('delask')) $('delask').onclick = () => go('delete');
  if ($('chpass')) $('chpass').onclick = () => go('newpass');
  if ($('delno')) $('delno').onclick = () => go('login');
  if ($('delyes')) $('delyes').onclick = async () => {
    $('delyes').disabled = true; clearTimeout(pushTimer);
    const { error } = await sb.rpc('konto_loeschen');
    if (error) { $('delyes').disabled = false; return say('Das Konto konnte nicht gelöscht werden. Versuch es noch einmal oder schreib an die Adresse im Impressum.'); }
    await sb.auth.signOut({ scope: 'local' });
    book = { done: {}, wish: {} }; storeBook(); try { localStorage.removeItem(SYNC_KEY); } catch (err) { /* nothing to forget */ }
    syncMsg = ''; acctMode = 'login'; acctMsg = 'Dein Konto und dein Gipfelbuch wurden gelöscht.'; apply(); refreshAccount();
  };
  document.querySelectorAll('#page .acct .linkbtn').forEach(btn => { btn.onclick = () => { if ($('amail')) acctMail = $('amail').value.trim(); go(btn.dataset.mode); }; });
  if ($('aresend')) $('aresend').onclick = async () => {
    const { error } = await sb.auth.resend({ type: 'signup', email: acctMail, options: { emailRedirectTo: location.origin + ROOT } });
    say(error ? tooMany(error) || 'Die E-Mail konnte nicht gesendet werden. Versuch es später noch einmal.' : 'Eine neue E-Mail ist unterwegs.');
  };
  if ($('aresetagain')) $('aresetagain').onclick = async () => {
    const { error } = await sb.auth.resetPasswordForEmail(acctMail, { redirectTo: location.origin + ROOT });
    say(error ? tooMany(error) || 'Die E-Mail konnte nicht gesendet werden. Versuch es später noch einmal.' : 'Eine neue E-Mail ist unterwegs.');
  };
  if (!$('acctform')) return;
  $('acctform').onsubmit = async ev => {
    ev.preventDefault();
    const val = id => $(id) ? $(id).value.trim() : '';
    if ($('amail')) acctMail = val('amail');
    const btn = $('asubmit'); btn.disabled = true; say('Einen Moment …');
    try {
      if (acctMode === 'newpass') {
        const { error } = await sb.auth.updateUser({ password: $('apass').value });
        if (error) return say('Das Passwort wurde nicht gespeichert. Es muss mindestens 8 Zeichen haben.');
        return go('login');
      }
      if (acctMode === 'register') {
        const name = val('aname');
        const free = await sb.rpc('username_frei', { name });
        if (free.error) return say('Die Anmeldung ist noch nicht fertig eingerichtet. Versuch es später noch einmal.');
        if (!free.data) return say('Dieser Benutzername ist schon vergeben. Wähle einen anderen.');
        const { data, error } = await sb.auth.signUp({ email: acctMail, password: $('apass').value, options: { data: { username: name }, emailRedirectTo: location.origin + ROOT } });
        if (error) return say(tooMany(error) || (/password/i.test(error.message) ? 'Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen.' : 'Das Konto konnte nicht angelegt werden. Prüfe Benutzername und E-Mail-Adresse.'));
        // Supabase answers a sign-up for an address that already has an account with a user without identities, and sends no e-mail
        if (data && data.user && data.user.identities && !data.user.identities.length) return go('login', 'Für diese E-Mail-Adresse gibt es schon ein Konto. Melde dich an oder wähle „Passwort vergessen“.');
        if (data && data.session) { acctMode = 'login'; acctMsg = ''; return; }
        return go('verify');
      }
      if (acctMode === 'verify') {
        const { error } = await sb.auth.verifyOtp({ email: acctMail, token: val('acode'), type: 'email' });
        if (error) return say(tooMany(error) || 'Der Code stimmt nicht oder ist abgelaufen. Fordere einen neuen an.');
        acctMode = 'login'; acctMsg = ''; return;        // signed in: the panel redraws through onAuthStateChange
      }
      if (acctMode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(acctMail, { redirectTo: location.origin + ROOT });
        if (error) return say(tooMany(error) || 'Der Code konnte nicht gesendet werden. Prüfe die Adresse.');
        return go('reset');
      }
      if (acctMode === 'reset') {
        const pass = $('apass').value, v = await sb.auth.verifyOtp({ email: acctMail, token: val('acode'), type: 'recovery' });
        if (v.error) return say(tooMany(v.error) || 'Der Code stimmt nicht oder ist abgelaufen.');
        const u = await sb.auth.updateUser({ password: pass });
        acctMode = 'login'; acctMsg = '';
        if (u.error) say('Du bist angemeldet, aber das neue Passwort wurde nicht gespeichert. Es muss mindestens 8 Zeichen haben.');
        return;
      }
      const { error } = await sb.auth.signInWithPassword({ email: acctMail, password: $('apass').value });
      if (error && /not confirmed/i.test(error.message)) { await sb.auth.resend({ type: 'signup', email: acctMail, options: { emailRedirectTo: location.origin + ROOT } }); return go('verify', 'Deine E-Mail-Adresse ist noch nicht bestätigt. Wir haben dir den Bestätigungslink noch einmal geschickt.'); }
      if (error) return say(tooMany(error) || 'E-Mail-Adresse oder Passwort stimmen nicht.');
      acctMsg = '';
    } finally { if ($('asubmit')) $('asubmit').disabled = false; }
  };
}
const today = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
function renderBookRow(i) {
  const id = D.peaks.id[i], done = book.done[id] != null, wish = !!book.wish[id], el = $('bookrow');
  if (!el) return;
  const v = visitsOf(id), dd = d => d ? d.split('-').reverse().join('.') : 'ohne Datum';
  el.innerHTML = `<button type="button" id="bdone" aria-pressed="${done}">${done ? '✓ Bestiegen' : 'Als bestiegen eintragen'}</button>` +
    (done ? (v.length > 1 ? `<span class="bcount" title="So oft warst du oben">${v.length}× oben</span>` : `<label class="bdate">am <input type="date" id="bdate" value="${esc(v[0] || '')}" max="${today()}"></label>`) +
      `<button type="button" id="bagain">＋ Nochmal oben gewesen</button>`
      : `<button type="button" id="bwish" aria-pressed="${wish}">${wish ? '☆ Auf der Wunschliste' : 'Auf die Wunschliste'}</button>`) +
    (done && v.length > 1 ? `<ul class="bvisits">${v.slice().reverse().map(d => `<li>${dd(d)}<button type="button" data-rmv="${esc(d)}" aria-label="Besteigung am ${dd(d)} entfernen">×</button></li>`).join('')}</ul>` : '') +
    `<form class="bagainf" id="bagainf" hidden><label>Wann warst du oben? <input type="date" id="bagaind" value="${today()}" max="${today()}" required></label><button type="submit" class="primary">Eintragen</button><button type="button" id="bagainx">Abbrechen</button></form>`;
  $('bdone').onclick = () => { if (done) { if (v.length > 1 && !confirm(`Alle ${v.length} Besteigungen von ${D.peaks.n[i]} aus dem Gipfelbuch löschen?`)) return; setVisits(id, []); } else addVisit(id, today()); bookChanged(i); };
  if ($('bwish')) $('bwish').onclick = () => { if (wish) delete book.wish[id]; else book.wish[id] = 1; bookChanged(i); };
  if ($('bdate')) $('bdate').onchange = ev => { setVisits(id, [ev.target.value]); saveBook(); };
  if ($('bagain')) $('bagain').onclick = () => { $('bagainf').hidden = false; $('bagain').hidden = true; $('bagaind').focus(); };
  if ($('bagainx')) $('bagainx').onclick = () => { $('bagainf').hidden = true; $('bagain').hidden = false; };
  $('bagainf').onsubmit = ev => { ev.preventDefault(); const d = $('bagaind').value; if (!d) return;
    if (visitsOf(id).includes(d)) { alert('An diesem Tag ist schon eine Besteigung eingetragen.'); return; } addVisit(id, d); bookChanged(i); };
  el.querySelectorAll('[data-rmv]').forEach(b => { b.onclick = () => { const k = v.indexOf(b.dataset.rmv); if (k < 0) return; setVisits(id, v.filter((_, j) => j !== k)); bookChanged(i); }; });
}
function bookChanged(i) { saveBook(); renderBookRow(i); if ($('book').value) apply(); else { renderList(); if (peakLayer) peakLayer.redraw(); } }
/* ---------- awards: earned from the Gipfelbuch (and shared tours), shown in the Gipfelbuch and on the profile ---------- */
const FLAG = { AT: '🇦🇹', DE: '🇩🇪', CH: '🇨🇭', IT: '🇮🇹', FR: '🇫🇷', SI: '🇸🇮', LI: '🇱🇮', MC: '🇲🇨', HU: '🇭🇺' };
const TIERS = { n: [1, 5, 10, 25, 50, 100, 250, 500, 1000], h2: [1, 10, 50, 100], h3: [1, 10, 25, 50], h4: [1, 5, 10, 25], sum: [8849, 25000, 50000, 100000, 250000, 500000],
  l: [2, 3, 5], r: [3, 5, 10, 20], g: [5, 10, 25, 50], v: [3, 5, 10], t: [1, 5, 10, 25, 50] };
const awSlug = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36);
let topOf = null, myTours = null, awardsSent = '', awardsKnown = null;
function countryTops() {                             // highest summit of each country in the data
  if (topOf) return topOf; topOf = {};
  const P = D.peaks; for (let i = 0; i < N; i++) for (const c of arr(P.c[i])) if (P.e[i] != null && (topOf[c] == null || P.e[i] > P.e[topOf[c]])) topOf[c] = i;
  return topOf;
}
function awardInfo(id) {                             // id -> { icon, name, desc }; also for awards stored on someone's profile
  const [k, v] = id.split(':'), n = +v, f = x => fmt.format(x);
  const country = code => (D.countries.find(c => c.c === code) || {}).n;
  switch (k) {
    case 'n': return { icon: '🏔️', name: n === 1 ? 'Erster Gipfel' : `${f(n)} Gipfel`, desc: n === 1 ? 'Der erste Eintrag im Gipfelbuch' : `${f(n)} verschiedene Gipfel bestiegen` };
    case 'h2': return { icon: '⛰️', name: n === 1 ? 'Erster Zweitausender' : `${f(n)} Zweitausender`, desc: 'Gipfel ab 2.000 m' };
    case 'h3': return { icon: '🗻', name: n === 1 ? 'Erster Dreitausender' : `${f(n)} Dreitausender`, desc: 'Gipfel ab 3.000 m' };
    case 'h4': return { icon: '❄️', name: n === 1 ? 'Erster Viertausender' : `${f(n)} Viertausender`, desc: 'Gipfel ab 4.000 m' };
    case 'sum': return { icon: '📈', name: n === 8849 ? 'Mount Everest' : `${f(n)} Höhenmeter`, desc: n === 8849 ? 'Gipfelhöhen zusammen höher als der Everest' : `Gipfelhöhen zusammen über ${f(n)} m` };
    case 'l': return { icon: '🌍', name: `${n} Länder`, desc: `Gipfel in ${n} Alpenländern` };
    case 'r': return { icon: '📍', name: `${n} Regionen`, desc: `Gipfel in ${n} Bundesländern, Kantonen oder Regionen` };
    case 'g': return { icon: '🗺️', name: `${n} Gebirgsgruppen`, desc: `Gipfel in ${n} verschiedenen Gebirgsgruppen` };
    case 'v': return { icon: '🔁', name: n === 3 ? 'Stammgast' : n === 5 ? 'Hausberg' : 'Wie daheim', desc: `${n}× auf demselben Gipfel` };
    case 't': return { icon: '📸', name: n === 1 ? 'Erste Tour geteilt' : `${f(n)} Touren geteilt`, desc: 'Touren mit der Community geteilt' };
    case 'c': return country(v) ? { icon: FLAG[v] || '🏳️', name: country(v), desc: `Gipfel in ${country(v)}` } : null;
    case 'top': { const ci = D.countries.findIndex(c => c.c === v), i = ci >= 0 ? countryTops()[ci] : -1;
      return ci >= 0 ? { icon: '👑', name: `Dach von ${D.countries[ci].n}`, desc: i >= 0 ? `${D.peaks.n[i]}, ${f(D.peaks.e[i])} m` : '' } : null; }
    case 's': { const st = D.states.find(x => awSlug(x.n) === v); return st ? { icon: '📍', name: st.n, desc: `Gipfel in ${st.n}` } : null; }
  }
  return null;
}
function computeAwards() {                           // -> { got: [ids], next: [{ id, have, need }] }
  const P = D.peaks, done = [];
  for (let i = 0; i < N; i++) if (book.done[P.id[i]] != null) done.push(i);
  const cs = new Set(), ss = new Set(), gs = new Set(); let sum = 0, h2 = 0, h3 = 0, h4 = 0, maxV = 0;
  for (const i of done) { arr(P.c[i]).forEach(c => cs.add(c)); arr(P.s[i]).forEach(x => ss.add(x)); arr(P.g[i]).forEach(x => gs.add(x));
    const e = P.e[i]; if (e != null) { sum += e; if (e >= 2000) h2++; if (e >= 3000) h3++; if (e >= 4000) h4++; } maxV = Math.max(maxV, visitsOf(P.id[i]).length); }
  const val = { n: done.length, h2, h3, h4, sum, l: cs.size, r: ss.size, g: gs.size, v: maxV, t: myTours || 0 };
  const got = [], next = [];
  for (const [k, tiers] of Object.entries(TIERS)) {
    if (k === 't' && myTours == null) continue;
    for (const t of tiers) if (val[k] >= t) got.push(`${k}:${t}`);
    const nx = tiers.find(t => val[k] < t); if (nx != null) next.push({ id: `${k}:${nx}`, have: val[k], need: nx });
  }
  const tops = countryTops();
  for (const c of cs) { got.push('c:' + D.countries[c].c); if (book.done[P.id[tops[c]]] != null) got.push('top:' + D.countries[c].c); }
  for (const x of ss) got.push('s:' + awSlug(D.states[x].n));
  return { got, next };
}
function awardsHtml(list, compact) {                  // list of { icon, name, desc, have?, need? }
  return `<ul class="awards${compact ? ' compact' : ''}">` + list.map(a => `<li class="aw${a.need ? ' lock' : ''}" title="${esc(a.desc)}"><span class="awi" aria-hidden="true">${a.icon}</span><span class="awt"><b>${esc(a.name)}</b>` +
    (compact ? '' : `<small>${esc(a.desc)}</small>`) + (a.need ? `<span class="awbar"><i style="width:${Math.min(100, a.have / a.need * 100)}%"></i></span><small>${fmt.format(a.have)} von ${fmt.format(a.need)}</small>` : '') + `</span></li>`).join('') + '</ul>';
}
// awards fold away; the summary shows the count and the first icons, the open state is remembered per place
const awOpen = k => { try { return localStorage.getItem('alpengipfel.awards.' + k) === '1'; } catch (err) { return false; } };
const awardsFold = (key, title, list, body) => `<details class="awsec awdet" data-awk="${key}"${awOpen(key) ? ' open' : ''}><summary><span class="awsum"><span class="h3">${title}</span><span class="badge">${list.length}</span>` +
  `<span class="awprev" aria-hidden="true">${list.slice(0, 7).map(a => `<i>${a.icon}</i>`).join('')}${list.length > 7 ? '<i class="more">…</i>' : ''}</span></span><span class="chev" aria-hidden="true"></span></summary><div class="awbody">${body}</div></details>`;
document.addEventListener('toggle', ev => { const d = ev.target; if (d.dataset && d.dataset.awk) try { localStorage.setItem('alpengipfel.awards.' + d.dataset.awk, d.open ? '1' : '0'); } catch (err) { /* not remembered */ } }, true);
function checkNewAwards() {                          // after a change in the Gipfelbuch: announce new awards, store them on the profile
  const { got } = computeAwards(), now = new Set(got);
  if (awardsKnown) { const fresh = got.filter(x => !awardsKnown.has(x)).map(awardInfo).filter(Boolean); if (fresh.length) toast(`🏅 Neue Auszeichnung: ${fresh.map(a => a.name).slice(0, 2).join(', ')}${fresh.length > 2 ? ' …' : ''}`); }
  awardsKnown = now;
  const key = got.slice().sort().join(',');
  if (sb && sbUser && social && key !== awardsSent) { awardsSent = key; sb.rpc('abzeichen_setzen', { liste: got.slice(0, 300) }).then(() => {}, () => {}); }
}
async function loadMyTours() {
  if (!sb || !sbUser || myTours != null) return;
  const { count } = await sb.from('beitraege').select('id', { count: 'exact', head: true }).eq('user_id', sbUser.id);
  if (count != null) { myTours = count; }
}
let bookSort = 'date';
const peakTitle = i => `${D.peaks.n[i]}${D.peaks.e[i] != null ? ' (' + fmt.format(D.peaks.e[i]) + ' m)' : ''} – Alpengipfel`;
function closeBook() {
  $('bookpanel').hidden = true; markNav();
  document.title = selected >= 0 ? peakTitle(selected) : 'Alpengipfel';
}
function showBook(noPush) {
  const fresh = $('bookpanel').hidden;
  if (pageMode) explore(true);
  if (fresh && noPush !== true && !(selected >= 0)) pushUrl(ROOT + '#gipfelbuch');
  document.title = 'Gipfelbuch – Alpengipfel';
  const P = D.peaks, doneIdx = [], el = $('bookpanel');
  for (let i = 0; i < N; i++) if (book.done[P.id[i]] != null) doneIdx.push(i);
  const wishN = Object.keys(book.wish).filter(id => indexOfId(+id) >= 0).length;
  const withEle = doneIdx.filter(i => P.e[i] != null), top = withEle.length ? withEle.reduce((a, b) => P.e[a] >= P.e[b] ? a : b) : -1;
  const total = BANDS.map(() => 0), got = BANDS.map(() => 0);
  for (let i = 0; i < N; i++) { const b = bandOf(P.e[i]); if (b >= 0) total[b]++; }
  doneIdx.forEach(i => { const b = bandOf(P.e[i]); if (b >= 0) got[b]++; });
  const countries = new Set(); doneIdx.forEach(i => arr(P.c[i]).forEach(c => countries.add(c)));
  const groups = new Set(); doneIdx.forEach(i => arr(P.g[i]).forEach(g => groups.add(g)));
  const dateDe = s => s ? s.split('-').reverse().join('.') : 'ohne Datum';
  const ascents = doneIdx.reduce((sum, i) => sum + visitsOf(P.id[i]).length, 0);
  const empty = !doneIdx.length && !wishN;
  el.innerHTML = `<button class="back" id="bookback" type="button">← Zurück</button><div><h2>Gipfelbuch</h2></div>` +
    (empty ? `<div class="emptybox"><h3>Dein Gipfelbuch ist noch leer</h3><p>Öffne einen Gipfel und tippe auf „Als bestiegen eintragen“. Gipfel, die du noch vorhast, setzt du auf die Wunschliste.</p>` +
      `<p>Hier siehst du dann deine Statistik: deinen höchsten Gipfel, die Höhenmeter und wie viele Dreitausender du schon hast.</p><div class="links"><button type="button" id="bex1">Zugspitze öffnen</button><button type="button" id="bex2">Gipfel entdecken</button></div></div>` : '') +
    (empty ? '' :     `<div class="summit"><span class="big">${fmt.format(doneIdx.length)}</span><span class="unit">Gipfel bestiegen${ascents > doneIdx.length ? `<small>${fmt.format(ascents)} Besteigungen</small>` : ''}</span>` +
    `<span class="rank">${wishN} auf der<br>Wunschliste</span></div>` +
    (doneIdx.length ? `<dl class="facts"><dt>Höchster</dt><dd>${top >= 0 ? esc(P.n[top]) + ', ' + fmt.format(P.e[top]) + ' m' : '–'}</dd>` +
      `<dt>Höhenmeter</dt><dd>${fmt.format(withEle.reduce((s, i) => s + P.e[i], 0))} m Gipfelhöhe zusammengezählt</dd>` +
      `<dt>Gebiete</dt><dd>${countries.size} ${countries.size === 1 ? 'Land' : 'Länder'}, ${groups.size} ${groups.size === 1 ? 'Gebirgsgruppe' : 'Gebirgsgruppen'}</dd></dl>`
      : `<p class="note">Noch kein Eintrag. Öffne einen Gipfel und wähle „Als bestiegen eintragen“ oder „Auf die Wunschliste“.</p>`) +
    `<div class="prog">${BANDS.map((b, k) => `<div><span>${b[3]} m</span><span class="bar"><i style="width:${total[k] ? Math.max(got[k] ? 2 : 0, got[k] / total[k] * 100) : 0}%;background:var(${b[2]})"></i></span><span>${fmt.format(got[k])} von ${fmt.format(total[k])}</span></div>`).join('')}</div>` +
    (doneIdx.length ? (() => { const a = computeAwards(), got = a.got.map(awardInfo).filter(Boolean), nx = a.next.slice().sort((x, y) => y.have / y.need - x.have / x.need).slice(0, 4).map(x => ({ ...awardInfo(x.id), have: x.have, need: x.need }));
      return awardsFold('book', 'Auszeichnungen', got, awardsHtml(got, false) + (nx.length ? `<h3 class="h3">Als Nächstes</h3>${awardsHtml(nx, false)}` : '')); })() : '') +
    (doneIdx.length ? `<section class="bklist"><div class="bkhead"><h3 class="h3">Deine Gipfel</h3><div class="seg3 bksort" role="tablist" aria-label="Sortierung">${[['date', 'Zuletzt'], ['ele', 'Höchste'], ['count', 'Am häufigsten']].map(([v, t]) => `<button type="button" role="tab" data-bs="${v}" aria-selected="${v === bookSort}">${t}</button>`).join('')}</div></div><ul class="bkcards" id="bkcards"></ul><div id="bkmore"></div></section>` : '')) +
    `<div class="links">${empty ? '' : '<button type="button" id="bshowdone">Bestiegene in der Liste zeigen</button><button type="button" id="bshowwish">Wunschliste zeigen</button>'}` +
    (HOSTED ? `<button type="button" id="bexport">Sichern (Datei)</button><button type="button" id="bimport">Wiederherstellen</button><input type="file" id="bfile" accept="application/json,.json" hidden>` : '') + `</div>` +
    `<div class="acct"><h3 class="h3">Konto</h3><p class="note">${sbUser ? 'Angemeldet als ' + esc((sbUser.user_metadata && sbUser.user_metadata.username) || sbUser.email || '') + '.' : 'Mit einem Konto bleibt dein Gipfelbuch gespeichert und ist auf jedem Gerät dasselbe.'}</p><div class="links"><button type="button" id="toprofile">${sbUser ? 'Zum Profil' : 'Anmelden oder Konto anlegen'}</button></div></div>` +
    `<p class="note" id="bookmsg">${sbUser ? 'Dein Gipfelbuch liegt in deinem Konto und zusätzlich in diesem Browser.' : 'Ohne Anmeldung wird das Gipfelbuch nur in diesem Browser auf diesem Gerät gespeichert.'}${HOSTED ? ' Mit „Sichern“ kannst du es als Datei ablegen und auf einem anderen Gerät wiederherstellen.' : ''}</p>`;
  el.hidden = false; el.scrollTop = 0; setView('list'); markNav();
  $('bookback').onclick = () => { closeBook(); if (selected < 0) pushUrl(ROOT + '#karte'); };
  if ($('bex1')) { $('bex1').onclick = () => { const k = indexOfId(27384190); if (k >= 0) { el.hidden = true; markNav(); showDetail(k, false); } }; $('bex2').onclick = () => showHome(); }
  $('toprofile').onclick = () => showProfile();
  const show = v => { el.hidden = true; markNav(); if (selected >= 0) closeDetail(); $('book').value = v; apply(); fitToFilter(); };
  if ($('bshowdone')) { $('bshowdone').onclick = () => show('done'); $('bshowwish').onclick = () => show('wish'); }
  let shown = 40;
  const drawCards = () => {
    const box = $('bkcards'); if (!box) return;
    const last = i => { const v = visitsOf(P.id[i]); return v[v.length - 1] || ''; };
    const order = doneIdx.slice().sort(bookSort === 'ele' ? (a, b) => (P.e[b] ?? -1) - (P.e[a] ?? -1)
      : bookSort === 'count' ? (a, b) => visitsOf(P.id[b]).length - visitsOf(P.id[a]).length || last(b).localeCompare(last(a))
      : (a, b) => last(b).localeCompare(last(a)) || (P.e[b] ?? -1) - (P.e[a] ?? -1));
    box.innerHTML = order.slice(0, shown).map(i => {
      const v = visitsOf(P.id[i]), pl = placeNames(i), n = v.length;
      return `<li><a class="bkcard" href="${HOSTED ? peakUrl(i) : '#'}" data-i="${i}" style="--c:${colorOf(P.e[i])}">` +
        `<span class="bkele"><b>${P.e[i] != null ? fmt.format(P.e[i]) : '–'}</b><small>m</small></span>` +
        `<span class="bkname"><b>${esc(P.n[i])}</b><small>${esc([pl.g, pl.c].filter(Boolean).join(' · '))}</small></span>` +
        `<span class="bkmeta">${n > 1 ? `<span class="bkn" title="${n} Besteigungen">${n}×</span>` : ''}<small>${n > 1 ? 'zuletzt ' : ''}${dateDe(v[n - 1])}</small></span></a></li>`;
    }).join('');
    box.querySelectorAll('a[data-i]').forEach(a => { a.onclick = ev => { ev.preventDefault(); showDetail(+a.dataset.i, false); }; });
    $('bkmore').innerHTML = order.length > shown ? `<button type="button" class="onmap" id="bkmorebtn">Alle ${fmt.format(order.length)} Gipfel zeigen</button>` : '';
    if ($('bkmorebtn')) $('bkmorebtn').onclick = () => { shown = order.length; drawCards(); };
  };
  el.querySelectorAll('[data-bs]').forEach(b => { b.onclick = () => { bookSort = b.dataset.bs; el.querySelectorAll('[data-bs]').forEach(x => x.setAttribute('aria-selected', String(x === b))); drawCards(); }; });
  drawCards();
  el.querySelectorAll('a[data-i]').forEach(a => { a.onclick = ev => { ev.preventDefault(); showDetail(+a.dataset.i, false); }; });
  if (HOSTED) {
    $('bexport').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(book, null, 1)], { type: 'application/json' })); a.download = `gipfelbuch-${today()}.json`; a.click();
    };
    $('bimport').onclick = () => $('bfile').click();
    $('bfile').onchange = async ev => {
      try {
        const inc = JSON.parse(await ev.target.files[0].text());
        if (!inc || typeof inc.done !== 'object' || typeof inc.wish !== 'object') throw new Error('format');
        Object.assign(book.done, inc.done); Object.assign(book.wish, inc.wish);
        for (const [id, v] of Object.entries(inc.visits || {})) if (Array.isArray(v)) setVisits(id, [...new Set([...visitsOf(id), ...v.map(String)])]);
        saveBook(); apply(); showBook();
      } catch (err) { $('bookmsg').textContent = 'Diese Datei ist keine Gipfelbuch-Sicherung. Wähle eine Datei, die du hier mit „Sichern“ erzeugt hast.'; }
    };
  }
}

/* ---------- in meiner Nähe ---------- */
const km = v => v < 10 ? n1(v) + ' km' : fmt.format(Math.round(v)) + ' km';
function locate() {
  const msg = $('nearmsg');
  const fail = () => { msg.hidden = false; msg.textContent = 'Der Standort konnte nicht ermittelt werden. Erlaube den Zugriff auf deinen Standort im Browser und in den Einstellungen des Geräts.'; if ($('sort').value === 'near') { $('sort').value = 'hd'; apply(); } };
  if (!navigator.geolocation) return fail();
  msg.hidden = false; msg.textContent = 'Standort wird ermittelt …';
  navigator.geolocation.getCurrentPosition(pos => {
    me = { la: pos.coords.latitude, lo: pos.coords.longitude };
    const P = D.peaks, R = Math.PI / 180, c0 = Math.cos(me.la * R);
    distKm = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const dla = (P.la[i] - me.la) * R, dlo = (P.lo[i] - me.lo) * R;
      const a = Math.sin(dla / 2) ** 2 + c0 * Math.cos(P.la[i] * R) * Math.sin(dlo / 2) ** 2;
      distKm[i] = 12742 * Math.asin(Math.sqrt(a));
    }
    msg.hidden = true; $('near').textContent = 'Aktualisieren';
    $('radius').hidden = false; if (!$('radius').value) $('radius').value = '25';
    $('sort').value = 'near'; apply(); fitToFilter();
  }, fail, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
}

/* ---------- map ---------- */
function setView(v) {
  $('app').dataset.view = v;
  if (MOBILE()) setSheet(v === 'map' ? 'peek' : 'full');
  $('tab-list').setAttribute('aria-pressed', String(v === 'list'));
  $('tab-map').setAttribute('aria-pressed', String(v === 'map'));
  if (v === 'map' && map) setTimeout(() => {
    map.invalidateSize(); if (startBackground) startBackground();
    if (selected >= 0) loadTrails(selected);
    if (!mapShown) { mapShown = true; if (selected >= 0) return; if (idx.length && idx.length < N) fitToFilter(); else map.fitBounds(ALPS_BOUNDS); }
  }, 0);
}
let startBackground = null;
function initMap() {
  if (!window.L) { $('map').innerHTML = '<div class="empty">Die Kartenbibliothek konnte nicht geladen werden. Liste und Filter funktionieren trotzdem.</div>'; return; }
  $('map').setAttribute('role', 'application'); $('map').setAttribute('aria-label', 'Karte der Gipfel, Hütten und Wege. Alle Gipfel sind auch über die Liste erreichbar.');
  map = L.map('map', { preferCanvas: true, zoomSnap: 0.5, minZoom: 5, maxZoom: 17, maxBounds: [[35, -4], [52, 26]] }).fitBounds(ALPS_BOUNDS);
  mapShown = $('map').clientWidth > 0;
  const Locate = L.Control.extend({ options: { position: 'topleft' }, onAdd() {      // follow my position (the phone's GPS works without a network)
    const b = L.DomUtil.create('button', 'locbtn'); b.type = 'button'; b.title = 'Mein Standort'; b.setAttribute('aria-label', 'Meinen Standort auf der Karte zeigen'); b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><circle cx="12" cy="12" r="7"/></svg>';
    L.DomEvent.disableClickPropagation(b); b.onclick = () => toggleFollow(b); return b; } });
  new Locate().addTo(map);
  map.attributionControl.setPrefix(false).addAttribution('Daten © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>-Mitwirkende (ODbL)');
  let hasTiles = false;
  const bw = () => { const z = map.getZoom(); return z >= 10 ? 1 : z <= 7 ? .45 : .45 + (z - 7) * .55 / 3; };   // thinner borders when zoomed out
  const baseStyle = () => ({
    alps: { stroke: false, fillColor: cssColors['--map-alps'], fillOpacity: 1, interactive: false },
    lakes: { stroke: false, fillColor: cssColors['--map-water'], fillOpacity: 1, interactive: false },
    groups: { color: cssColors['--map-group'], weight: 1, opacity: hasTiles ? .6 : .5, fill: false, interactive: false },
    rhalo: { color: isDark() ? '#0d1211' : '#ffffff', weight: 6 * bw(), opacity: .7, fill: false, interactive: false },
    rborders: { color: cssColors['--map-region'], opacity: 1, weight: 2.6 * bw(), dashArray: bw() < .75 ? '6 4' : '9 5', fill: false, interactive: false },
    halo: { color: isDark() ? '#0d1211' : '#ffffff', weight: 7 * bw(), opacity: .8, fill: false, interactive: false },
    borders: { color: cssColors['--map-border'], weight: 3 * bw(), opacity: 1, fill: false, interactive: false }
  });
  const layers = {};
  const st = baseStyle();
  const toLL = ring => ring.map(p => [p[1], p[0]]);
  if (GEO) {
    layers.alps = L.polygon(GEO.alps.map(poly => poly.map(toLL)), st.alps).addTo(map);
    layers.lakes = L.polygon(GEO.lakes.map(poly => poly.map(toLL)), st.lakes).addTo(map);
    layers.groups = L.polygon(GEO.groups.flatMap(g => g.p.map(poly => poly.map(toLL))), st.groups).addTo(map);
    // borders lie in their own pane above the summit dots, so they are never hidden by them
    map.createPane('grenzen').style.zIndex = 410; map.getPane('grenzen').style.pointerEvents = 'none';
    const gr = L.canvas({ pane: 'grenzen' });
    if (GEO.rborders) {
      layers.rhalo = L.polyline(GEO.rborders.map(toLL), { ...st.rhalo, renderer: gr }).addTo(map);
      layers.rborders = L.polyline(GEO.rborders.map(toLL), { ...st.rborders, renderer: gr }).addTo(map);
    }
    layers.halo = L.polyline(GEO.borders.map(toLL), { ...st.halo, renderer: gr }).addTo(map);
    layers.borders = L.polyline(GEO.borders.map(toLL), { ...st.borders, renderer: gr }).addTo(map);
    map.on('zoomend', () => { const s2 = baseStyle(); for (const k of ['rhalo', 'rborders', 'halo', 'borders']) if (layers[k]) layers[k].setStyle(s2[k]); });
  }
  // Background map: free vector tiles from OpenFreeMap (OpenStreetMap data) with hill shading, drawn by MapLibre inside Leaflet.
  // An optional extra: without WebGL or without the tiles the own simple base map (Alps, lakes, borders) stays.
  let bgWanted = false, glm = null, glmDark = false;
  const bordersFor = () => { const on = hasTiles && map.getZoom() >= BORDER_ZOOM; map.getPane('grenzen') && (map.getPane('grenzen').style.display = on ? 'none' : ''); };
  map.on('zoomend', bordersFor);
  const shade = () => { try { addHillshade(glm, glmDark ? .45 : .35, glmDark); } catch (err) { /* without shading */ } };
  startBackground = async () => {                    // about 1 MB: only once the map is really on the screen
    if (bgWanted || pageMode || !$('map').clientWidth) return; bgWanted = true;
    let style; try { [style] = await Promise.all([mapStyle(true), loadMaplibre()]); await loadGlue(); } catch (err) { bgWanted = false; return; }
    glmDark = isDark();
    let gl; try { gl = L.maplibreGL({ style, interactive: false, attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> · © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a>' }).addTo(map); } catch (err) { return; }
    glm = gl.getMaplibreMap(); if (!glm) return;
    glm.on('load', () => {
      shade();
      if (layers.alps) { map.removeLayer(layers.alps); map.removeLayer(layers.lakes); }
      hasTiles = true; bordersFor(); if (layers.groups) layers.groups.setStyle(baseStyle().groups); peakLayer.redraw();
    });
  };
  const themeMap = async () => { if (!glm || glmDark === isDark()) return; glmDark = isDark(); try { glm.setStyle(await mapStyle(true), { diff: false }); glm.once('style.load', shade); } catch (err) { /* keeps the old colours */ } };

  const PeakLayer = L.Layer.extend({
    onAdd(m) {
      this._c = L.DomUtil.create('canvas', 'leaflet-layer');
      this._c.style.pointerEvents = 'none';
      m.getPanes().overlayPane.appendChild(this._c);
      if (!m.getPane('namen')) { m.createPane('namen').style.zIndex = 415; m.getPane('namen').style.pointerEvents = 'none'; }
      this._l = L.DomUtil.create('canvas', 'leaflet-layer'); this._l.style.pointerEvents = 'none';   // names and huts above the borders
      m.getPane('namen').appendChild(this._l);
      m.on('moveend zoomend resize', this.redraw, this);
      m.on('zoomstart', () => { this._c.style.visibility = 'hidden'; this._l.style.visibility = 'hidden'; });
      this.redraw();
    },
    redraw() {
      const m = this._map; if (!m) return;
      const size = m.getSize(), dpr = window.devicePixelRatio || 1, c = this._c;
      const tl = m.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(c, tl);
      c.width = size.x * dpr; c.height = size.y * dpr; c.style.width = size.x + 'px'; c.style.height = size.y + 'px'; c.style.visibility = '';
      let ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
      const lc = this._l; L.DomUtil.setPosition(lc, tl);
      lc.width = size.x * dpr; lc.height = size.y * dpr; lc.style.width = size.x + 'px'; lc.style.height = size.y + 'px'; lc.style.visibility = '';
      const P = D.peaks, z = m.getZoom(), b = m.getBounds().pad(0.05);
      const s = b.getSouth(), n = b.getNorth(), w = b.getWest(), e = b.getEast();
      const vis = [];
      for (const i of idx) { const la = P.la[i], lo = P.lo[i]; if (la >= s && la <= n && lo >= w && lo <= e) vis.push(i); }
      this._vis = vis; this._pts = new Float32Array(vis.length * 2);
      const r = vis.length > 20000 ? 1.1 : vis.length > 6000 ? 1.6 : vis.length > 1500 ? 2.4 : vis.length > 300 ? 3.4 : 4.6;
      this._r = r;
      // draw low peaks first so high ones stay on top
      const order = vis.map((_, k) => k).sort((a, b2) => (P.e[vis[a]] ?? -1) - (P.e[vis[b2]] ?? -1));
      const outline = r >= 3.4;
      ctx.lineWidth = 1; ctx.strokeStyle = cssColors['--surface'];
      for (const k of order) {
        const i = vis[k], p = m.latLngToContainerPoint([P.la[i], P.lo[i]]);
        this._pts[k * 2] = p.x; this._pts[k * 2 + 1] = p.y;
        ctx.fillStyle = colorOf(P.e[i]);
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
        if (outline) ctx.stroke();
      }
      // group names while zoomed out, peak names once few enough are in view (drawn above the borders)
      ctx = lc.getContext('2d'); ctx.scale(dpr, dpr);
      ctx.textAlign = 'center';
      const placed = [];
      const area = (list, minZ, maxZ, font, color, upper, minA) => {   // country and region names
        if (!GEO || !list || z < minZ || z >= maxZ) return;
        ctx.font = font;
        for (const g of list) {
          if (g.a < minA) continue;
          const p = m.latLngToContainerPoint([g.c[1], g.c[0]]), t = upper ? g.n.toUpperCase() : g.n;
          if (p.x < -80 || p.y < -20 || p.x > size.x + 80 || p.y > size.y + 20) continue;
          const tw = ctx.measureText(t).width / 2 + 6;
          if (placed.some(q => Math.abs(q[0] - p.x) < q[2] + tw && Math.abs(q[1] - p.y) < 18)) continue;
          placed.push([p.x, p.y, tw]);
          label(ctx, t, p.x, p.y, color, hasTiles && !isDark() ? '#ffffff' : null);
        }
      };
      if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
      area(GEO && GEO.countries, 5, 8, '700 17px "Barlow Condensed", "Arial Narrow", sans-serif', cssColors['--map-border'], true, z < 7 ? 0.05 : 0);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      area(GEO && GEO.regions, 7.5, 11.5, `italic 600 ${z < 9 ? 12.5 : 14}px "Barlow", system-ui, sans-serif`, cssColors['--map-region'], false, z < 8.5 ? 0.15 : 0);
      if (GEO && z < 10.5 && z >= 6.5) {
        ctx.font = `600 ${z < 8 ? 11 : 13}px "Barlow Condensed", "Arial Narrow", sans-serif`;
        for (const g of GEO.groups) {
          if (z < 8 && g.a < 0.12) continue;
          const p = m.latLngToContainerPoint([g.c[1], g.c[0]]);
          if (p.x < -50 || p.y < -20 || p.x > size.x + 50 || p.y > size.y + 20) continue;
          const tw = ctx.measureText(g.n).width / 2 + 4;
          if (placed.some(q => Math.abs(q[0] - p.x) < q[2] + tw && Math.abs(q[1] - p.y) < 14)) continue;
          placed.push([p.x, p.y, tw]);
          label(ctx, g.n.toUpperCase(), p.x, p.y, cssColors['--map-label']);
        }
      }
      if (z >= 9.5 || vis.length <= 60) {
        ctx.font = '600 12.5px "Barlow", system-ui, sans-serif';
        const top = order.slice(-45).reverse(), placed = [];
        for (const k of top) {
          const i = vis[k], x = this._pts[k * 2], y = this._pts[k * 2 + 1];
          if (i === selected) continue;
          const t = P.n[i] + (P.e[i] != null ? ' ' + P.e[i] : ''), tw = ctx.measureText(t).width / 2 + 4;
          if (placed.some(q => Math.abs(q[0] - x) < q[2] + tw && Math.abs(q[1] - y) < 15)) continue;
          placed.push([x, y, tw]);
          label(ctx, t, x, y - r - 5, cssColors['--ink']);
        }
      }
      if (r >= 1.6) {                                // summits in the Gipfelbuch get a ring
        ctx.lineWidth = 1.8; ctx.strokeStyle = cssColors['--ink'];
        for (let k = 0; k < vis.length; k++) if (book.done[P.id[vis[k]]] != null) { ctx.beginPath(); ctx.arc(this._pts[k * 2], this._pts[k * 2 + 1], r + 2.5, 0, 6.2832); ctx.stroke(); }
      }
      this._huts = [];
      if (GEO && GEO.huts && showHuts && z >= 9.5) {  // huts: small squares, names once zoomed in
        ctx.fillStyle = cssColors['--hut']; ctx.strokeStyle = cssColors['--surface']; ctx.lineWidth = 1.5;
        const hs = z >= 12 ? 4.5 : 3.2, named = [];
        GEO.huts.forEach((h, k) => {
          if (h[1] < s || h[1] > n || h[0] < w || h[0] > e) return;
          const p = m.latLngToContainerPoint([h[1], h[0]]);
          ctx.beginPath(); ctx.rect(p.x - hs, p.y - hs, hs * 2, hs * 2); ctx.fill(); ctx.stroke();
          this._huts.push([p.x, p.y, k]); if (z >= 14 && named.length < 24) named.push([p.x, p.y, h[2]]);
        });
        ctx.font = '500 11.5px "Barlow", system-ui, sans-serif';
        named.forEach(([x, y, t]) => label(ctx, t, x, y + hs + 12, cssColors['--hut']));
      }
      if (selected >= 0 && startPts.length && z >= 9) {   // car parks and stops of the open summit
        ctx.font = '700 10.5px "Barlow", system-ui, sans-serif'; ctx.lineWidth = 1.5; ctx.strokeStyle = cssColors['--surface'];
        for (const [name, dist, la, lo, kind] of startPts) {
          const p = m.latLngToContainerPoint([la, lo]);
          ctx.fillStyle = cssColors[kind ? '--stop' : '--park'];
          ctx.beginPath(); ctx.rect(p.x - 7, p.y - 7, 14, 14); ctx.fill(); ctx.stroke();
          ctx.fillStyle = cssColors['--surface']; ctx.fillText(kind ? 'H' : 'P', p.x, p.y + 3.8);
          if (z >= 13.5 && name) { ctx.font = '500 11.5px "Barlow", system-ui, sans-serif'; label(ctx, name, p.x, p.y + 20, cssColors[kind ? '--stop' : '--park']); ctx.font = '700 10.5px "Barlow", system-ui, sans-serif'; ctx.lineWidth = 1.5; ctx.strokeStyle = cssColors['--surface']; }
        }
      }
      if (me) {
        const p = m.latLngToContainerPoint([me.la, me.lo]);
        ctx.fillStyle = cssColors['--accent']; ctx.strokeStyle = cssColors['--surface']; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.font = '600 12px "Barlow", system-ui, sans-serif'; label(ctx, 'Dein Standort', p.x, p.y - 11, cssColors['--accent']);
      }
      if (selected >= 0) {
        const p = m.latLngToContainerPoint([P.la[selected], P.lo[selected]]);
        ctx.lineWidth = 2.5; ctx.strokeStyle = cssColors['--accent'];
        ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(r + 5, 8), 0, 6.2832); ctx.stroke();
        ctx.font = '600 13px "Barlow", system-ui, sans-serif';
        label(ctx, P.n[selected], p.x, p.y - Math.max(r + 5, 8) - 5, cssColors['--accent']);
      }
    },
    nearestHut(pt, maxd) {
      let best = -1, bd = maxd * maxd;
      for (const [x, y, k] of this._huts || []) { const d = (x - pt.x) ** 2 + (y - pt.y) ** 2; if (d < bd) { bd = d; best = k; } }
      return best;
    },
    nearest(pt, maxd) {
      let best = -1, bd = maxd * maxd; const pts = this._pts;
      for (let k = 0; k < this._vis.length; k++) { const dx = pts[k * 2] - pt.x, dy = pts[k * 2 + 1] - pt.y, d = dx * dx + dy * dy; if (d < bd || (d === bd && best >= 0 && (D.peaks.e[this._vis[k]] ?? 0) > (D.peaks.e[best] ?? 0))) { bd = d; best = this._vis[k]; } }
      return best;
    }
  });
  function label(ctx, t, x, y, color, halo) {
    ctx.lineWidth = 3; ctx.strokeStyle = halo || cssColors['--surface']; ctx.lineJoin = 'round';
    ctx.strokeText(t, x, y); ctx.fillStyle = color; ctx.fillText(t, x, y);
  }
  trailLayer = L.layerGroup().addTo(map); hiLayer = L.layerGroup().addTo(map);
  map.createPane('hi').style.zIndex = 420; const hiRenderer = L.canvas({ pane: 'hi' });   // highlighted route above all paths
  hiLayer.addLayer = (orig => function (l) { if (l.options) { l.options.renderer = hiRenderer; l.options.pane = 'hi'; } return orig.call(this, l); })(hiLayer.addLayer);
  peakLayer = new PeakLayer().addTo(map);
  const tip = $('tip');
  map.on('click', ev => {
    const i = peakLayer.nearest(ev.containerPoint, 14);
    if (i >= 0) return showDetail(i, true);
    const k = peakLayer.nearestHut(ev.containerPoint, 12);
    if (k < 0) return;
    const h = GEO.huts[k], osm = { n: 'node', w: 'way', r: 'relation' }[h[5][0]] + '/' + h[5].slice(1);
    L.popup().setLatLng([h[1], h[0]]).setContent(`<b>${esc(h[2])}</b><br>${h[3] ? fmt.format(h[3]) + ' m · ' : ''}${h[4] ? 'Biwak oder Selbstversorgerhütte' : 'Berghütte'}<br>` +
      `<a href="https://www.openstreetmap.org/${osm}" target="_blank" rel="noopener">OpenStreetMap</a>${h[6] ? ` · <a href="${esc(h[6])}" target="_blank" rel="noopener">Website</a>` : ''}`).openOn(map);
  });
  map.on('mousemove', ev => {
    const i = peakLayer.nearest(ev.containerPoint, 9);
    $('map').style.cursor = i >= 0 ? 'pointer' : '';
    const k = i < 0 ? peakLayer.nearestHut(ev.containerPoint, 9) : -1;
    if (k >= 0) $('map').style.cursor = 'pointer';
    if (i < 0 && k < 0) { tip.hidden = true; return; }
    tip.textContent = i >= 0 ? D.peaks.n[i] + (D.peaks.e[i] != null ? ` · ${fmt.format(D.peaks.e[i])} m` : '') : GEO.huts[k][2] + (GEO.huts[k][3] ? ` · ${fmt.format(GEO.huts[k][3])} m` : '') + ' (Hütte)';
    tip.style.left = ev.containerPoint.x + 'px'; tip.style.top = ev.containerPoint.y + 'px'; tip.hidden = false;
  });
  map.on('mouseout movestart', () => { tip.hidden = true; });
  const restyle = () => { if (pageMode === 'home') drawHero(); readColors(); const s2 = baseStyle(); for (const k in layers) if (map.hasLayer(layers[k])) layers[k].setStyle(s2[k]); peakLayer.redraw(); renderList(); themeMap(); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', restyle);
  new MutationObserver(restyle).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

/* ---------- boot ---------- */
async function boot() {
  readColors();
  let geoLater = null;
  try {
    const inP = $('data-peaks'), inG = $('data-geo');   // the single-file build carries the data inline
    if (inP) { D = JSON.parse(inP.textContent); GEO = inG ? JSON.parse(inG.textContent) : null; inlineDetails = JSON.parse($('data-details').textContent); }
    else {
      if (HOSTED && location.pathname === ROOT && !location.hash) renderEarlyHome();
      const geo = () => fetch(ROOT + 'data/geo.json').then(r => r.ok ? r.json() : null).catch(() => null);
      if (!early) geoLater = geo();
      D = await fetch(ROOT + 'data/peaks.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      if (early) geoLater = geo(); else GEO = await geoLater;              // the start page shows first, borders and huts follow
    }
  } catch (err) {
    const el = early ? $('hres') : $('loading'); el.hidden = false;
    el.textContent = 'Die Gipfeldaten konnten nicht geladen werden. Lade die Seite neu; wenn du die App lokal öffnest, starte sie über einen Webserver (siehe README).';
    return;
  }
  if (early && $('hq')) early.text = $('hq').value.trim();
  const P = D.peaks; N = P.n.length;
  buildSearch();
  $('sub').textContent = `${fmt.format(N)} benannte Gipfel aus OpenStreetMap, Stand ${D.meta.date}`;
  buildFilters();
  if (!early) initMap();
  let t;
  const debounced = () => { clearTimeout(t); t = setTimeout(apply, 140); };
  $('q').addEventListener('input', debounced);
  $('hmin').addEventListener('input', debounced);
  $('hmax').addEventListener('input', debounced);
  $('country').addEventListener('change', () => { fillStates(); apply(); fitToFilter(); });
  $('state').addEventListener('change', () => { apply(); fitToFilter(); });
  $('group').addEventListener('change', () => { apply(); fitToFilter(); });
  $('kind').addEventListener('change', () => { apply(); fitToFilter(); });
  $('sort').addEventListener('change', () => { sortChosen = $('sort').value === 'hd'; if ($('sort').value === 'near' && !me) locate(); else apply(); });
  $('book').addEventListener('change', () => { apply(); fitToFilter(); });
  checkNewAwards();                                   // baseline of the awards already earned in this browser
  $('radius').addEventListener('change', () => { apply(); fitToFilter(); });
  $('near').addEventListener('click', locate);
  $('openbook').addEventListener('click', showBook);
  if ($('openfb')) $('openfb').addEventListener('click', () => openFeedback());
  if ($('openbell')) $('openbell').addEventListener('click', () => openBell());
  setInterval(() => { if (!document.hidden) updateBell(); }, 90000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateBell(); });
  $('navhome').addEventListener('click', () => showHome()); $('navstart').addEventListener('click', () => showHome());
  const closeFilters = () => { $('filters').classList.remove('open'); $('ftoggle').setAttribute('aria-expanded', 'false'); };
  $('fdone').onclick = () => { closeFilters(); $('list').scrollTop = 0; };
  $('q').addEventListener('focus', closeFilters);              // typing a name: the list needs the room, not the filters
  $('ftoggle').onclick = () => { const f = $('filters'), open = !f.classList.contains('open'); f.classList.toggle('open', open); $('ftoggle').setAttribute('aria-expanded', String(open)); if (open && MOBILE()) setSheet('full'); };
  let legOpen = !MOBILE(); try { const v = localStorage.getItem('alpengipfel.legende'); if (v) legOpen = v === '1'; } catch (err) { /* default */ }
  const setLeg = open => { legOpen = open; $('legendbox').dataset.open = String(open); $('legtoggle').setAttribute('aria-expanded', String(open)); };
  setLeg(legOpen); $('legtoggle').onclick = () => { setLeg(!legOpen); try { localStorage.setItem('alpengipfel.legende', legOpen ? '1' : '0'); } catch (err) { /* not remembered */ } };
  initSheet(); $('navexp').addEventListener('click', () => { if (!$('bookpanel').hidden) closeBook(); explore(); }); $('openprofile').addEventListener('click', () => showProfile()); $('navfeed').addEventListener('click', () => showFeed()); $('navplan').addEventListener('click', () => showPlans());
  $('v3close').addEventListener('click', close3d);
  $('huts').checked = showHuts;
  $('huts').addEventListener('change', () => { showHuts = $('huts').checked; try { localStorage.setItem('alpengipfel.huts', showHuts ? '1' : '0'); } catch (err) { /* not remembered */ } if (map) map.closePopup(); if (peakLayer) peakLayer.redraw(); });
  $('reset').addEventListener('click', () => {
    ['q', 'hmin', 'hmax'].forEach(k => $(k).value = ''); $('country').value = ''; fillStates(); $('state').value = ''; $('group').value = ''; $('kind').value = ''; $('book').value = ''; $('radius').value = '';
    apply(); if (map) map.fitBounds([[43.4, 5.0], [48.4, 16.6]]);
  });
  let raf = 0;
  $('list').addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; renderList(); }); });
  $('list').addEventListener('click', ev => { const b = ev.target.closest('.row'); if (b) showDetail(+b.dataset.i, false); });
  addEventListener('resize', () => { renderList(); if (pageMode === 'home') drawHero(); });
  $('tab-list').onclick = () => setView('list');
  $('tab-map').onclick = () => setView('map');
  apply();
  $('loading').hidden = true;
  initAccount();
  if (HOSTED) countVisit();
  if (HOSTED) { addEventListener('popstate', route); route(); } else showHome(true);
  const asked = HOSTED && location.pathname === ROOT && (new URLSearchParams(location.search).get('q') || '').trim().slice(0, 80);
  if (asked) { history.replaceState({}, '', ROOT + '#karte'); explore(true); $('q').value = asked; apply(); }      // from the search field of the 404 page
  const typed = early && !asked && early.text; if (typed) { $('hq').value = typed; $('hq').focus(); $('hq').oninput(); } else if (early && early.go) $(early.go).click();
  const late = early; early = null;
  if (late) geoLater.then(g => { GEO = g; if ($('khuts')) $('khuts').textContent = hutCount(); initMap(); if (!map) return;
    if (selected >= 0) showDetail(selected, false, true); else if (!pageMode && idx.length < N) fitToFilter(); if (startBackground) startBackground(); });
  else if (startBackground) startBackground();
  if (HOSTED && 'serviceWorker' in navigator) navigator.serviceWorker.register(ROOT + 'sw.js').catch(() => { /* the app works without it */ });
  if (window.AG_LEGAL) { $('foot').hidden = false; $('foot').innerHTML = `${window.AG_SUPPORT ? `<a class="support" href="${esc(window.AG_SUPPORT)}" target="_blank" rel="noopener">Unterstützen</a>` : ''}<button type="button" class="linkbtn" id="footfb">Feedback</button><a href="${ROOT}impressum.html">Impressum</a><a href="${ROOT}datenschutz.html">Datenschutz</a><a href="${ROOT}nutzungsbedingungen.html">Nutzungsbedingungen</a><span>Daten: © OpenStreetMap-Mitwirkende, Camptocamp, MET Norway</span>`; $('footfb').onclick = () => openFeedback(); }
}
boot();
})();
