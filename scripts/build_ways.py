"""Build the path network around the summits from OpenStreetMap extracts: docs/data/w/<x>-<y>.json (one file per z11 map tile).

  python3 scripts/build_ways.py extract <file.osm.pbf> <out.pkl>     one region (run several side by side)
  python3 scripts/build_ways.py tiles <out1.pkl> <out2.pkl> …        merge the regions and write the tiles

The app computes the ascents from these files in the browser, so no outside service is needed for them.

Tile: { n: [names], w: [[way id, kind, grade, via ferrata scale, flags, name index, encoded line], …],
        p: [[name index, lat, lon], …], r: { route relation id: [[way index, …], "x-y x-y …" tiles the route touches] } }
  kind: index into KINDS · grade: SAC scale 0–6 · flags: 1 via ferrata, 2 part of a signposted hiking route · names[0] is ''
  line: Google encoded polyline with 5 decimals; junctions keep their exact place, so equal points are the same junction
"""
import collections, json, math, os, pickle, re, shutil, sys
import numpy as np

KINDS = ['path', 'footway', 'track', 'via_ferrata', 'steps', 'bridleway', 'pedestrian', 'service', 'unclassified', 'residential', 'living_street', 'tertiary', 'secondary', 'primary']
PATHS = KINDS[:6]            # only these keep their names
SAC = {'strolling': 1, 'hiking': 1, 'mountain_hiking': 2, 'demanding_mountain_hiking': 3, 'alpine_hiking': 4, 'demanding_alpine_hiking': 5, 'difficult_alpine_hiking': 6}
Z, CELL = 11, 13             # tile zoom; zoom of the finer grid that says which paths are near enough to a summit
OUT = 'docs/data/w'
ACCESS = {'', 'yes', 'public', 'permissive', 'customers'}


def tile(la, lo, z=Z):
    n = 2 ** z; s = math.sin(math.radians(la))
    return int((lo + 180) / 360 * n), int((0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n)


def wanted():
    """The z13 cells within reach of a summit: as far as the app looks for a car park (computeAscents in src/app.js), and the summits' node ids."""
    D = json.load(open('docs/data/peaks.json')); P, n = D['peaks'], D['meta']['chunk']; C = set(); pk = []
    for k in range(math.ceil(len(P['id']) / n)): pk += json.load(open(f'docs/data/d/{k}.json'))['pk']
    for la, lo, k in zip(P['la'], P['lo'], pk):
        r = min(11, max(6, (k[0][1] if k else 5) + 2.5))
        dy, dx = r / 111.2, r / 111.2 / math.cos(math.radians(la))
        x0, y0 = tile(la + dy, lo - dx, CELL); x1, y1 = tile(la - dy, lo + dx, CELL)
        C.update((x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1))
    return C, set(P['id'])


def extract(src, out):
    import osmium
    C, _ = wanted()
    k = re.compile(r'^[0-6][+-]?$'); kind = {h: i for i, h in enumerate(KINDS)}
    rels = {}
    for r in osmium.FileProcessor(src, osmium.osm.RELATION).with_filter(osmium.filter.TagFilter(('route', 'hiking'), ('route', 'foot'))):
        if r.tags.get('type') == 'route': rels[r.id] = [m.ref for m in r.members if m.type == 'w']
    ways, parks = [], []
    fp = osmium.FileProcessor(src, osmium.osm.NODE | osmium.osm.WAY).with_locations('flex_mem').with_filter(osmium.filter.KeyFilter('highway', 'amenity'))
    for o in fp:
        t = o.tags
        if t.get('amenity') == 'parking' and t.get('access', '') in ACCESS:
            if o.is_node(): pts = [(o.location.lat, o.location.lon)]
            else: pts = [(n.location.lat, n.location.lon) for n in o.nodes if n.location.valid()]
            if pts:
                la, lo = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
                if tile(la, lo, CELL) in C: parks.append((('n' if o.is_node() else 'w') + str(o.id), t.get('name', ''), la, lo))
        h = t.get('highway')
        if o.is_node() or h not in kind or t.get('foot') in ('no', 'private') or t.get('area') == 'yes': continue
        if h == 'service' and t.get('service') in ('driveway', 'parking_aisle', 'drive-through'): continue
        refs, la, lo = [], [], []
        for n in o.nodes:
            if n.location.valid(): refs.append(n.ref); la.append(n.location.lat); lo.append(n.location.lon)
        if len(refs) < 2 or not any(tile(a, b, CELL) in C for a, b in zip(la[::4] + la[-1:], lo[::4] + lo[-1:])): continue
        vf = t.get('via_ferrata_scale', '')
        fer = h == 'via_ferrata' or bool(k.match(vf))
        ways.append((o.id, kind[h], max([SAC.get(s.strip(), 0) for s in t.get('sac_scale', '').split(';')]), vf if fer and k.match(vf) else '', fer, t.get('name', ''),
                     np.array(refs, dtype=np.int64), np.round(np.array([la, lo]).T, 5)))
    pickle.dump((ways, parks, rels), open(out, 'wb'), protocol=5)
    print(os.path.basename(src), len(ways), 'ways', len(parks), 'car parks', len(rels), 'routes', flush=True)


def simplify(ll, keep, tol=2.5, gap=60):
    """Douglas-Peucker between the points that must stay, and no stretch longer than `gap` metres without a point where the map has one."""
    n = len(ll)
    if n <= 2: return list(range(n))
    c = math.cos(math.radians(ll[0][0])); xy = [(p[1] * 111320 * c, p[0] * 111320) for p in ll]
    ok = [False] * n; fixed = [i for i in range(n) if keep[i] or i in (0, n - 1)]
    for i in fixed: ok[i] = True
    st = list(zip(fixed, fixed[1:]))
    while st:
        a, b = st.pop()
        if b - a < 2: continue
        (ax, ay), (bx, by) = xy[a], xy[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy); far, at = -1, a
        for i in range(a + 1, b):
            px, py = xy[i][0] - ax, xy[i][1] - ay
            if L < 1e-6: d = math.hypot(px, py)
            else:
                u = max(0, min(1, (px * dx + py * dy) / (L * L))); d = math.hypot(px - u * dx, py - u * dy)
            if d > far: far, at = d, i
        if far > tol: ok[at] = True; st += [(a, at), (at, b)]
        elif L > gap:
            at = min(range(a + 1, b), key=lambda i: abs(math.hypot(xy[i][0] - ax, xy[i][1] - ay) - L / 2)); ok[at] = True; st += [(a, at), (at, b)]
    return [i for i in range(n) if ok[i]]


def enc(ll):
    out, pa, po = [], 0, 0
    for la, lo in ll:
        a, o = round(la * 1e5), round(lo * 1e5)
        for v in (a - pa, o - po):
            v = ~(v << 1) if v < 0 else v << 1
            while v >= 0x20: out.append(chr((0x20 | (v & 0x1f)) + 63)); v >>= 5
            out.append(chr(v + 63))
        pa, po = a, o
    return ''.join(out)


def tiles(files):
    C, peak_ids = wanted(); T = {(x >> CELL - Z, y >> CELL - Z) for x, y in C}
    ways, parks, rels = {}, {}, {}
    for f in files:
        w, p, r = pickle.load(open(f, 'rb'))
        for x in w:
            if x[0] not in ways or len(ways[x[0]][6]) < len(x[6]): ways[x[0]] = x     # regions overlap at the borders: keep the complete one
        for x in p: parks[x[0]] = x
        for k, v in r.items():
            if k not in rels or len(rels[k]) < len(v): rels[k] = v
    print(len(ways), 'ways', len(parks), 'car parks', len(rels), 'routes', flush=True)
    refs, cnt = np.unique(np.concatenate([x[6] for x in ways.values()]), return_counts=True)
    shared = refs[cnt > 1]; shared = np.union1d(shared, np.array(sorted(peak_ids), dtype=np.int64)); del refs, cnt
    marked = {w for v in rels.values() for w in v}
    used = set()                                     # the routes the app offers at a summit
    for f in os.listdir('docs/data/d'):
        for rt in json.load(open('docs/data/d/' + f))['rt']: used.update(r[0] for r in (rt or []))
    by, way_tiles = collections.defaultdict(list), {}
    for x in ways.values():
        pos = np.searchsorted(shared, x[6]); pos[pos == len(shared)] = 0
        ll = x[7].tolist(); idx = simplify(ll, shared[pos] == x[6])
        ts = set()
        for p, q in zip(ll, ll[1:]):
            ts.add(tile(*p)); ts.add(tile(*q)); ts.add(tile((p[0] + q[0]) / 2, (p[1] + q[1]) / 2))
        ts &= T
        if not ts: continue
        way_tiles[x[0]] = ts
        row = (x[0], x[1], x[2], x[3], (1 if x[4] else 0) | (2 if x[0] in marked else 0), x[5] if KINDS[x[1]] in PATHS else '', enc([ll[i] for i in idx]))
        for t in ts: by[t].append(row)
    rt_tiles = {r: sorted({t for w in rels.get(r, []) for t in way_tiles.get(w, ())}) for r in used}
    rel_of = collections.defaultdict(list)
    for r in used:
        for w in rels.get(r, []): rel_of[w].append(r)
    pk = collections.defaultdict(list)
    for _, name, la, lo in parks.values(): pk[tile(la, lo)].append((name, round(la, 5), round(lo, 5)))
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT); total = 0; big = []
    for t in sorted(by):
        names = {'': 0}; nm = lambda s: names.setdefault(s, len(names))
        rows = sorted(by[t]); r = collections.defaultdict(list)
        w = [[a, b, c, d, e, nm(f), g] for a, b, c, d, e, f, g in rows]
        for i, x in enumerate(rows):
            for k in rel_of.get(x[0], ()): r[k].append(i)
        d = {'w': w, 'p': [[nm(a), b, c] for a, b, c in sorted(pk.get(t, []))], 'r': {str(k): [v, ' '.join(f'{x}-{y}' for x, y in rt_tiles[k])] for k, v in sorted(r.items())}}
        d['n'] = list(names)
        s = json.dumps(d, ensure_ascii=False, separators=(',', ':')); total += len(s.encode()); big.append(len(s.encode()))
        open(f'{OUT}/{t[0]}-{t[1]}.json', 'w').write(s)
    print(len(by), 'tiles', round(total / 1e6, 1), 'MB, largest', max(big), 'median', sorted(big)[len(big) // 2], '· routes without ways', sum(not v for v in rt_tiles.values()), 'of', len(used))


if __name__ == '__main__':
    extract(*sys.argv[2:4]) if sys.argv[1] == 'extract' else tiles(sys.argv[2:])
