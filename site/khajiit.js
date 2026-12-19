// Le Khajiit du joueur : homme ou femme, pelage, yeux, coiffure, cape et couvre-chef et accessoires.

const COULEURS = { grenat: ['#8c2f31', '#4f181d'], turquoise: ['#2f747a', '#173f45'], safran: ['#b9822f', '#6b4619'], nuit: ['#414a82', '#20254a'], ecailles: ['#55665c', '#2a3530'], ombre: ['#33343c', '#15161b'], royale: ['#6b3a78', '#371b41'], bure: ['#4b3b33', '#291f1a'] };

/** c clair, b base, f foncé, v ventre et museau, m marques, n nez, h crinière et cheveux ; niveau : à partir de quel niveau. */
const PELAGES = {
  roux: { nom: 'Tigré roux', c: '#dca066', b: '#b97842', f: '#7a4726', v: '#f0dfbf', m: '#43240f', n: '#7c3b34', h: '#5a2f17', motif: 'tigre' },
  sable: { nom: 'Sable des dunes', c: '#e8c48c', b: '#c99c62', f: '#8f683b', v: '#f7ead0', m: '#7a5328', n: '#8a4a40', h: '#8a5a2c', motif: 'uni' },
  ocelot: { nom: 'Ocelot', c: '#e6bd80', b: '#c4924f', f: '#835a2c', v: '#f7ead0', m: '#3a2211', n: '#93504a', h: '#4a2c16', motif: 'taches' },
  ombre: { nom: 'Panthère', c: '#6b6e71', b: '#484a4d', f: '#27282b', v: '#8f786b', m: '#17161a', n: '#8d6c61', h: '#2c2c2f', motif: 'uni' },
  neige: { nom: 'Léopard des neiges', c: '#eef0ee', b: '#c9ced0', f: '#8b959b', v: '#ffffff', m: '#454d54', n: '#a0686a', h: '#7d878e', motif: 'taches' },
  brume: { nom: 'Tigré gris', c: '#aeb3b4', b: '#82898c', f: '#50575b', v: '#e6e7e2', m: '#2a2f32', n: '#85504e', h: '#3c4347', motif: 'tigre' },
  masque: { nom: 'Masque de lune', c: '#f3e6cd', b: '#dcc7a2', f: '#a58b66', v: '#e9d6b4', m: '#3f2a22', n: '#2e1d19', h: '#4b3329', motif: 'masque' },
  tricolore: { nom: 'Trois couleurs', c: '#faf4e6', b: '#e6dcc6', f: '#ab9c82', v: '#ffffff', m: '#2d2422', n: '#c07c76', h: '#33292a', motif: 'tricolore' },
  blanc: { nom: 'Tigre blanc', c: '#ffffff', b: '#dfe0da', f: '#a3a59f', v: '#ffffff', m: '#26282b', n: '#b9807c', h: '#b9bab4', motif: 'tigre' },
  cuivre: { nom: 'Cuivre sombre', c: '#a5593c', b: '#7c3b26', f: '#491f15', v: '#d09a78', m: '#2a100b', n: '#4c211c', h: '#2f130d', motif: 'fines' },
  spectral: { nom: 'Spectre bleu', c: '#a7d7ea', b: '#5c9dbd', f: '#28546f', v: '#dff4fb', m: '#163c55', n: '#28546f', h: '#356c8b', motif: 'fines', niveau: 5 },
  lune: { nom: 'Sang de Masser', c: '#cf6a55', b: '#9a3731', f: '#4d1720', v: '#f0c3a8', m: '#2b0b14', n: '#3d1219', h: '#f0d9a4', motif: 'tigre', niveau: 10 }
};
/** Nom, centre de l'iris, bord de l'iris ; vairons : une couleur par œil. */
const YEUX = { ambre: ['Ambre', '#ffd66b', '#b8701a'], emeraude: ['Émeraude', '#a5e36d', '#2f7a3a'], glace: ['Glace', '#c9f1ff', '#3b86b5'], cuivre: ['Cuivre', '#ffa45c', '#9c3d17'], violette: ['Violette', '#e0b4ff', '#6e3fa5'], vairons: ['Vairons', '#ffd66b', '#b8701a', '#c9f1ff', '#3b86b5'] };
const COUPES = { arriere: 'En arrière', courte: 'Poil court', criniere: 'Crinière', longue: 'Cheveux longs', tresses: 'Tresses', chignon: 'Chignon', crete: 'Crête' };
const GENRES = { homme: 'Homme', femme: 'Femme' };
/** Emplacements d'accessoires ; chacun peut rester vide. Les objets sont dans ACCESSOIRES, plus bas. */
const EMPLACEMENTS = { oreilles: 'Oreilles', visage: 'Visage', marques: 'Marques', cou: 'Cou' };

// ───────── Pinceaux ─────────
// Tout est tracé comme à la plume : une ligne est une forme qui s'amincit aux bouts.
// Repère : 400 × 500, axe du visage à x = 200. Un point [o, y] est écarté de l'axe de o.

const ENCRE = '#130e10';
const hasard = (i, k = 0) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const arr = x => Math.round(x * 10) / 10;
/** Courbe souple qui passe par tous les points. */
function lisse(pts, n = 6) {
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c;
    for (let k = 0; k < n; k++) {
      const t = k / n, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      o.push([f(0), f(1)]);
    }
  }
  return [...o, pts[pts.length - 1]];
}
const ligne = pts => 'M' + pts.map(p => arr(p[0]) + ' ' + arr(p[1])).join('L');
const PROFILS = { plume: t => Math.sin(Math.PI * t) ** .6, pointe: t => Math.min(1, t * 9 + .35) * (1 - t) ** .7, meche: t => Math.sin(Math.PI * Math.min(1, t * .93 + .07) ** .7) ** .75, plein: () => 1 };
/** Coup de pinceau de largeur w, décalé de d sur le côté. */
function trait(pts, w, profil = 'plume', d = 0) {
  const s = lisse(pts), n = s.length - 1, g = [], r = [];
  s.forEach((p, i) => {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, e = PROFILS[profil](i / n), m = w / 2 * e, q = d * e;
    g.push([p[0] + x * (q + m), p[1] + y * (q + m)]); r.push([p[0] + x * (q - m), p[1] + y * (q - m)]);
  });
  return ligne([...g, ...r.reverse()]) + 'z';
}
/** Mèche pointue et recourbée. */
function pointe(x, y, a, l, w, c) {
  const dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx, bx = x - dx * 7, by = y - dy * 7, P = (u, v) => `${arr(bx + dx * u + px * v)} ${arr(by + dy * u + py * v)}`;
  return `M${P(0, w / 2)}Q${P(l * .6, w * .5 + c * .1)} ${P(l + 7, c)}Q${P(l * .5, -w * .42 + c * .1)} ${P(0, -w / 2)}z`;
}
/** Rangée de mèches le long d'une courbe, vers l'extérieur et un peu vers le bas. Rend l'encre et la couleur. */
function fourrure(pts, s, { n, l, w, bas = .6, graine = 1, encre = 3 }) {
  const c = lisse(pts, 10), m = c.length - 1, e = [], f = [];
  for (let i = 0; i < n; i++) {
    const k = Math.min(m - 1, Math.max(1, Math.round((i + .5) / n * m))), a = c[k - 1], b = c[k + 1], t = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (b[1] - a[1]) / t * s, ny = -(b[0] - a[0]) / t * s, r = Math.atan2(ny + bas, nx) + (hasard(i, graine) - .5) * .45, L = l * (.7 + hasard(i, graine + 3) * .6), W = w * (.8 + hasard(i, graine + 5) * .4), q = L * (.1 + .3 * hasard(i, graine + 7)) * (hasard(i, graine + 9) < .75 ? -s : s);
    e.push(pointe(c[k][0], c[k][1], r, L + encre * 1.3, W + encre, q)); f.push(pointe(c[k][0], c[k][1], r, L, W, q));
  }
  return [e.join(''), f.join('')];
}
const forme = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
const op = x => `opacity="${x}"`;
/** Ruban encré : contour, couleur, puis un reflet et un sillon dans le sens du poil. */
const ruban = (pts, w, col, clair, profil = 'meche') => forme(trait(pts, w + 4.5, profil), ENCRE) + forme(trait(pts, w, profil), col) + (w > 9 ? forme(trait(pts, w * .16, 'plume', w * .2), clair, op(.5)) + forme(trait(pts, 1.8, 'plume', -w * .16), ENCRE, op(.65)) : '');
const encrer = (d, fill, w = 4) => `<path d="${d}" fill="${fill}" stroke="${ENCRE}" stroke-width="${w}" stroke-linejoin="round"/>`;

const gardes = {};
/** Les tracés ne dépendent pas des couleurs : calculés une fois par genre. */
const garde = (clef, f) => gardes[clef] ??= f();

// ───────── Morphologie ─────────
/** Le visage de la femme est le même dessin, affiné vers le bas. */
const finesse = y => y < 170 ? .95 : y > 330 ? .76 : .95 - (y - 170) / 160 * .19;
function morphologie(femme) {
  const p = s => ([o, y]) => [200 + s * o * (femme ? finesse(y) : 1), femme && y > 262 ? y - (y - 262) * .13 : y];
  return { s: (s, pts) => pts.map(p(s)), deux: f => f(-1) + f(1) };
}

function coiffure(coupe, femme, p, M, couvre) {
  const h = p.h, cl = p.b, R = (s, pts, w, profil) => ruban(M.s(s, pts), w, h, cl, profil);
  const calotte = couvre ? '' : forme(ligne(lisse(M.s(1, [[-88, 176], [-84, 142], [-56, 114], [0, 103], [56, 114], [84, 142], [88, 176], [62, 148], [30, 138], [0, 150], [-30, 138], [-62, 148], [-88, 176]]))) + 'z', h);
  const haut = M.deux(s => R(s, [[0, 150], [12, 120], [40, 105], [72, 122], [90, 150]], 25) + R(s, [[4, 152], [24, 127], [54, 121], [80, 150], [92, 190], [108, 232]], 23) + R(s, [[7, 153], [30, 136], [56, 136], [75, 164], [84, 194], [98, 222]], 15) + R(s, [[2, 151], [20, 133], [46, 130]], 8))
    + [[-20, 101, -2.3], [12, 99, -.9], [-46, 106, -2.6]].map(([x, y, a], i) => forme(pointe(200 + x, y, a, 15, 9, i === 1 ? 6 : -6), h, `stroke="${ENCRE}" stroke-width="2"`)).join('');
  if (coupe === 'arriere') return [M.deux(s => R(s, [[72, 134], [100, 176], [104, 214], [120, 244]], 24) + R(s, [[80, 150], [98, 206], [100, 246], [114, 270]], 18)), calotte + (couvre ? '' : haut)];
  if (coupe === 'criniere') {
    const bord = k => [[12, 108], [66, 104], [108, 150], [124 * k, 220], [118 * k, 290], [92 * k, 346], [48 * k, 384]], [a, b] = garde('criniere' + femme, () => [1, .84].map((k, i) => [-1, 1].map(s => fourrure(M.s(s, bord(k)), s, { n: 17 - i * 2, l: 46 - i * 10, w: 34, graine: 11 + i * 20 + s, encre: 4 })))), fond = k => forme(ligne([...lisse(M.s(-1, bord(k))), ...lisse(M.s(1, bord(k))).reverse()]) + 'z', k === 1 ? p.f : h);
    const couche = (x, col) => forme(x[0][0] + x[1][0], ENCRE) + forme(x[0][1] + x[1][1], col);
    return [couche(a, h) + fond(1) + couche(b, p.f) + fond(.84) + forme(garde('crins' + femme, () => Array.from({ length: 46 }, (_, i) => { const t = -.2 + i / 45 * 3.5, s = i % 2 ? 1 : -1, r = 92 + 26 * hasard(i, 4), o = Math.sin(t) * r * 1.02, y = 232 - Math.cos(t) * r * 1.2; return trait(M.s(s, [[o, y], [o * 1.14, y + 10], [o * 1.22, y + 26]]), 3.5); }).join('')), cl, op(.35)), calotte + (couvre ? '' : haut)];
  }
  if (coupe === 'longue') return [M.deux(s => R(s, [[60, 130], [112, 170], [126, 250], [116, 330], [130, 410]], 44) + R(s, [[70, 130], [104, 180], [110, 270], [98, 350], [106, 424]], 36) + R(s, [[70, 140], [94, 200], [96, 280], [84, 345], [92, 396]], 24)), calotte + (couvre ? '' : haut + R(-1, [[2, 148], [26, 136], [50, 160], [70, 206], [66, 250], [78, 288]], 13))];
  if (coupe === 'tresses') {
    const tresse = s => Array.from({ length: femme ? 11 : 8 }, (_, i) => { const y = 232 + i * 15, x = 101 + Math.sin(i * .5) * 4, c = i % 2 ? 1 : -1, w = 17 - i * .5; return R(s, [[x - c * 9, y - 3], [x + c * 3, y + 5], [x + c * 7, y + 18]], w, 'plume') + (i % 4 === 3 ? encrer(ligne(M.s(s, [[x - 8, y + 13], [x + 8, y + 13], [x + 8, y + 20], [x - 8, y + 20]])) + 'z', '#d9ab52', 2.5) : ''); }).join('') + R(s, [[99, femme ? 396 : 350], [101, femme ? 408 : 362], [96, femme ? 426 : 380]], 11);
    return [M.deux(s => R(s, [[56, 124], [94, 160], [104, 200], [100, 238]], 30)), M.deux(tresse) + calotte + (couvre ? '' : M.deux(s => [0, 1, 2, 3].map(i => R(s, [[1 + i * 5, 147 - i * 2], [26 + i * 8, 121 + i * 8], [64 + i * 5, 128 + i * 11], [90, 176 + i * 6]], 17)).join('')))];
  }
  if (coupe === 'chignon') return [M.deux(s => R(s, [[84, 150], [94, 196], [90, 240], [100, 270]], 10)), calotte + (couvre ? '' : R(-1, [[-14, 98], [-32, 78], [-16, 54], [14, 50], [32, 68], [24, 92], [0, 98]], 30) + R(1, [[-20, 86], [0, 66], [22, 80]], 20) + R(-1, [[-18, 88], [2, 60], [20, 70]], 14) + M.deux(s => [0, 1, 2, 3].map(i => R(s, [[12 + i * 21, 152 - (i < 2 ? 8 : 2) + i * i * 3], [10 + i * 17, 126 + i * 4], [5 + i * 5, 99]], 19, 'plume')).join('')) + encrer('M180 93Q200 86 220 93L221 102Q200 96 179 102z', '#d9ab52', 3))];
  if (coupe === 'crete') return ['', couvre ? '' : calotteRase(p, M) + [4, -4, 3, -3, 2, -2, 1, -1, 0].map(i => ruban([[200 + i * 5, 158 - Math.abs(i) * 3], [200 + i * 8, 112], [200 + i * 13 + 4, 74 + Math.abs(i) * 7]], 21, h, cl, 'meche')).join('')];
  const [e, f] = garde('courte' + femme, () => [-1, 1].map(s => fourrure(M.s(s, [[2, 116], [40, 118], [72, 138]]), s, { n: 5, l: 15, w: 20, bas: -.5, graine: 4 + s })).reduce((a, b) => [a[0] + b[0], a[1] + b[1]]));
  return ['', couvre ? '' : forme(e, ENCRE) + forme(f, p.b) + [0, -1, 1].map(i => ruban([[200 + i * 9, 158 - Math.abs(i) * 4], [200 + i * 13, 130], [200 + i * 20 + 5, 100 + Math.abs(i) * 8]], 17, h, cl)).join('')];
}
const calotteRase = (p, M) => M.deux(s => [0, 1, 2].map(i => forme(trait(M.s(s, [[30 + i * 15, 136 + i * 6], [40 + i * 16, 124 + i * 7], [56 + i * 13, 122 + i * 12]]), 3), p.f, op(.8))).join(''));

function motifs(p, M) {
  const m = p.m, L = (pts, w = 7, pr = 'plume') => M.deux(s => trait(M.s(s, pts), w, pr));
  const rayures = k => forme(L([[0, 112], [1, 140], [0, 164]], 5 * k) + L([[14, 114], [13, 142], [7, 166]], 9 * k) + L([[32, 118], [30, 142], [19, 170]], 9 * k) + L([[52, 124], [50, 146], [38, 172]], 8 * k) + L([[92, 182], [78, 186], [66, 194]], 7 * k) + L([[96, 214], [78, 216], [62, 226]], 9 * k) + L([[96, 238], [76, 242], [58, 252]], 9 * k) + L([[88, 262], [70, 266], [56, 276]], 8 * k) + L([[68, 298], [54, 298], [44, 304]], 6 * k) + L([[26, 190], [18, 204], [20, 222]], 5 * k), m, op(.82));
  const rosette = ([o, y, r], i) => M.deux(s => { const [[x, z]] = M.s(s, [[o, y]]), a = hasard(i, s + 2) * 6; return [0, 2.1, 4.2].map(k => { const q = t => [x + Math.cos(a + k + t) * r, z + Math.sin(a + k + t) * r * .85]; return trait([q(0), q(.75), q(1.5)], r * .75); }).join(''); });
  return {
    uni: () => forme(L([[10, 116], [10, 140], [6, 160]], 6) + L([[26, 118], [24, 138], [17, 158]], 5), m, op(.3)),
    tigre: () => rayures(1), fines: () => rayures(.5),
    taches: () => forme(L([[9, 114], [10, 136], [6, 160]], 6) + [[28, 128, 7], [46, 134, 7], [34, 148, 6.5], [56, 152, 7], [20, 166, 5], [44, 166, 5.5], [68, 170, 6], [84, 206, 6], [70, 228, 7], [86, 232, 6.5], [60, 244, 5.5], [76, 252, 7], [58, 264, 5], [66, 276, 6], [52, 290, 4.5], [64, 298, 5]].map(rosette).join(''), m, op(.8)),
    masque: () => forme(ligne(lisse([...M.s(-1, [[0, 158], [34, 176], [70, 200], [66, 250], [52, 300], [0, 330]]), ...M.s(1, [[52, 300], [66, 250], [70, 200], [34, 176], [0, 158]])])) + 'z', m, op(.72)) + forme(L([[66, 190], [78, 226], [64, 280]], 22), m, op(.35)),
    tricolore: () => forme(trait(M.s(1, [[10, 116], [52, 140], [66, 200], [84, 250]]), 74), '#c8793a') + forme(trait(M.s(-1, [[20, 110], [50, 136], [60, 180]]), 62), m) + forme(trait(M.s(-1, [[92, 226], [78, 262], [60, 300]]), 34), '#c8793a') + forme(trait(M.s(1, [[94, 250], [70, 290]]), 24), m)
  }[p.motif]();
}

// ───────── Couvre-chefs ─────────
const OR = '#d9ab52', ORC = '#f6dd98', ORF = '#8d6428';
const bande = (pts, w, col, clair) => forme(trait(pts, w + 5, 'plein'), ENCRE) + forme(trait(pts, w, 'plein'), col) + forme(trait(pts, w * .18, 'plume', -w * .24), clair, op(.7));
const gemme = (x, y, r, a, b) => encrer(`M${x} ${y - r * 1.3}L${x + r} ${y}L${x} ${y + r * 1.3}L${x - r} ${y}z`, a, 3) + forme(`M${x} ${y - r * 1.1}L${x - r * .8} ${y}L${x} ${y}z`, b, op(.8));
const plume = (pts, w, a, b) => ruban(pts, w, a, b, 'plume') + forme(trait(pts, 2, 'plume'), ENCRE, op(.7));
const COIFFES = {
  bandeau: () => ruban([[288, 172], [306, 200], [300, 236], [314, 262]], 15, '#8e2f2c', '#d9695c') + ruban([[286, 170], [318, 184], [326, 214]], 13, '#8e2f2c', '#d9695c') + bande([[111, 178], [150, 157], [200, 150], [250, 157], [289, 176]], 17, '#8e2f2c', '#d9695c') + [0, 1, 2, 3, 4].map(i => gemme(150 + i * 25, 157 - Math.sin(i / 4 * Math.PI) * 6, 4.5, OR, ORC)).join(''),
  fleurs: () => bande([[114, 168], [150, 146], [200, 137], [250, 146], [286, 168]], 5, '#4d6b35', '#93b15c') + Array.from({ length: 9 }, (_, i) => { const t = i / 8, x = 114 + t * 172, y = 168 - Math.sin(t * Math.PI) * 31, r = i % 2 ? 10 : 15, [a, b] = i % 2 ? ['#e9dcc0', '#c99a45'] : i % 4 ? ['#b04a6b', '#f0c86a'] : ['#7660a8', '#f0c86a']; return (i % 2 ? encrer(pointe(x, y, 2 + i, 18, 10, 5), '#5d7d3e', 2) : '') + [0, 1, 2, 3, 4].map(k => { const q = k * 1.257 + i; return encrer(pointe(x + Math.cos(q) * 4, y + Math.sin(q) * 4, q, r, r * 1.05, 0), a, 2); }).join('') + `<circle cx="${arr(x)}" cy="${arr(y)}" r="${r * .36}" fill="${b}" stroke="${ENCRE}" stroke-width="1.500"/>`; }).join(''),
  turban: () => encrer('M108 178C100 112 140 74 204 72S298 112 292 178Q200 128 108 178z', '#2f747a') + [[[106, 170], [150, 128], [214, 104], [276, 106]], [[110, 148], [160, 104], [220, 84], [262, 88]], [[294, 170], [256, 126], [196, 106], [130, 112]], [[106, 178], [150, 148], [212, 134], [290, 150]], [[294, 180], [250, 150], [190, 136], [108, 158]]].map((l, i) => ruban(l, 30 - (i === 1 ? 8 : 0), i % 2 ? '#2f747a' : '#3b878c', '#8fc9c8', 'plume')).join('') + plume([[204, 128], [196, 88], [212, 50], [240, 26]], 22, '#e6e4da', '#ffffff') + gemme(202, 136, 12, '#b3313a', '#f08a86') + encrer('M186 152Q202 162 218 152L214 160Q202 168 190 160z', OR, 2.5),
  sorcier: () => forme(trait([[200, 190], [206, 120], [232, 66], [286, 40], [318, 62]], 176, 'pointe'), ENCRE) + forme(trait([[200, 188], [206, 120], [232, 68], [285, 45], [312, 60]], 166, 'pointe'), '#414a82') + [[[128, 150], [160, 120], [186, 112]], [[270, 130], [240, 108], [222, 106]], [[192, 92], [222, 84], [246, 88]], [[262, 48], [270, 60], [268, 72]], [[150, 112], [176, 96], [200, 94]]].map(l => forme(trait(l, 5), ENCRE, op(.7))).join('') + forme(trait([[140, 150], [164, 100], [206, 62]], 9), '#7c87c4', op(.6)) + ruban([[58, 190], [110, 166], [200, 154], [290, 162], [346, 180]], 44, '#414a82', '#7c87c4', 'plume') + bande([[118, 156], [160, 144], [204, 140], [246, 142], [280, 150]], 13, OR, ORC) + encrer('M190 130h26v22h-26z', ORC, 3) + encrer('M197 136h12v10h-12z', '#20254a', 2),
  capuche: (c1, c2) => {
    const s = [-1, 1], creux = [[0, 130], [58, 142], [90, 196], [96, 262], [82, 326], [52, 366]], bord = [[0, 78], [66, 88], [122, 152], [138, 246], [126, 330], [92, 392]], m = (k, l) => l.map(([o, y]) => [200 + k * o, y]);
    return s.map(k => forme(ligne([...lisse(m(k, bord)), ...lisse(m(k, creux)).reverse()]) + 'z', c1) + forme(trait(m(k, [[70, 130], [108, 200], [112, 280], [88, 350]]), 26), c2, op(.6)) + forme(trait(m(k, bord), 7), ENCRE) + forme(trait(m(k, creux), 6), ENCRE) + [[[14, 88], [64, 112], [100, 170], [112, 230]], [[44, 92], [96, 138], [122, 214]], [[128, 270], [108, 320], [78, 362]], [[104, 250], [104, 300], [84, 346]]].map(l => forme(trait(m(k, l), 3.5), ENCRE, op(.75))).join('') + forme(trait(m(k, [[6, 124], [62, 135], [97, 192], [103, 258], [90, 322]]), 4), '#fff', op(.18))).join('') + forme('M196 80Q203 100 199 130Q206 104 202 80z', ENCRE);
  },
  casque: () => [-1, 1].map(s => { const m = l => l.map(([o, y]) => [200 + s * o, y]); return forme(trait(m([[78, 148], [134, 144], [166, 104], [164, 44]]), 48, 'pointe'), ENCRE) + forme(trait(m([[80, 148], [134, 143], [165, 104], [163, 52]]), 41, 'pointe'), '#d8ccb0') + forme(trait(m([[84, 160], [138, 156], [172, 112]]), 13), '#94866a', op(.8)) + [[104, 10], [122, 12], [140, 14], [154, 12]].map(([o, r], i) => forme(trait(m([[o, 128 - i * 6], [o + 5, 144 - i * 7], [o + 6, 162 - i * 13]]), 3), ENCRE, op(.6))).join(''); }).join('') + encrer('M108 180C102 108 144 84 200 82S298 108 292 180Q246 156 200 156T108 180z', '#818b90', 5) + forme(trait([[268, 106], [284, 140], [280, 172]], 40), '#3f484d', op(.5)) + forme(trait([[134, 120], [156, 100], [184, 93]], 9), '#dfe6e8', op(.8)) + [[[128, 150], [140, 138]], [[242, 118], [262, 134]], [[234, 132], [244, 140]]].map(l => forme(trait(l, 2.5), '#dfe6e8', op(.7))).join('') + encrer('M187 82H213L216 226 200 250 184 226z', '#a4aeb2', 4.5) + forme('M202 86H210L213 224 202 242z', '#5c676c', op(.7)) + [112, 148, 184].map(y => forme(trait([[194, y], [200, y - 9], [206, y], [200, y + 9], [194, y]], 3, 'plein'), ENCRE, op(.7))).join('') + bande([[107, 184], [150, 164], [184, 159]], 15, '#a4aeb2', '#eef2f3') + bande([[216, 159], [250, 164], [293, 184]], 15, '#a4aeb2', '#eef2f3') + [[122, 177], [146, 166], [170, 161], [230, 161], [254, 166], [278, 177]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#4b5459" stroke="${ENCRE}" stroke-width="1.500"/>`).join(''),
  couronne: () => encrer('M110 176L96 104 136 132 152 84 180 122 200 62 220 122 248 84 264 132 304 104 290 176Q200 130 110 176z', OR, 5) + forme('M200 68L220 124 248 88 264 134 300 110 288 170Q246 150 200 150z', ORF, op(.5)) + bande([[110, 176], [152, 156], [200, 150], [248, 156], [290, 176]], 13, ORF, ORC) + [[96, 104], [152, 84], [200, 60], [248, 84], [304, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${ORC}" stroke="${ENCRE}" stroke-width="3"/>`).join('') + gemme(200, 116, 11, '#b3313a', '#f08a86') + gemme(152, 130, 7, '#3b878c', '#a5dedd') + gemme(248, 130, 7, '#3b878c', '#a5dedd') + [[[122, 150], [128, 138]], [[176, 140], [182, 128]], [[226, 138], [220, 128]]].map(l => forme(trait(l, 3), ENCRE, op(.5))).join('')
};
/** Ceux qui cachent le dessus des cheveux. */
const COUVRANTS = ['turban', 'sorcier', 'capuche', 'casque'];

// ───────── Accessoires ─────────
// Chacun reçoit { M, p, femme, c1, c2 } et se dessine dans le repère de la tête, ou du corps pour le cou.
const boucle = (x, y, r, w = 4) => `<circle cx="${arr(x)}" cy="${arr(y)}" r="${r}" fill="none" stroke="${ENCRE}" stroke-width="${w + 3.5}"/><circle cx="${arr(x)}" cy="${arr(y)}" r="${r}" fill="none" stroke="${OR}" stroke-width="${w}"/><path d="M${arr(x - r)} ${arr(y - 1)}A${r} ${r} 0 0 1 ${arr(x)} ${arr(y - r)}" fill="none" stroke="${ORC}" stroke-width="${w * .45}"/>`;
const perles = (pts, n, r, f) => { const l = lisse(pts, 12); return Array.from({ length: n }, (_, i) => { const [x, y] = l[Math.round(i / (n - 1) * (l.length - 1))]; return f(x, y, i, r); }).join(''); };
const perle = col => (x, y, i, r) => `<circle cx="${arr(x)}" cy="${arr(y)}" r="${r}" fill="${col[i % col.length]}" stroke="${ENCRE}" stroke-width="2"/><circle cx="${arr(x - r * .3)}" cy="${arr(y - r * .35)}" r="${arr(r * .28)}" fill="#fff" opacity=".6"/>`;
const COLLIER = [[112, 374], [150, 412], [200, 430], [250, 412], [286, 368]];
const ACCESSOIRES = {
  anneaux: ({ M }) => M.s(-1, [[117, 92], [115, 112], [111, 131]]).map(([x, y], i) => boucle(x, y, 8 - i)).join(''),
  pendants: ({ M }) => M.deux(s => { const [[x, y]] = M.s(s, [[111, 142]]); return boucle(x, y, 6, 3) + forme(`M${arr(x - 1.500)} ${y + 8}h3v10h-3z`, OR) + encrer(`M${arr(x)} ${y + 16}q13 20 0 30q-13-10 0-30z`, '#3b9aa0', 3) + forme(`M${arr(x - 2)} ${y + 24}q-5 10-1 15q-1-8 1-15z`, '#d5f4f3'); }),
  plumes: ({ M, p }) => { const [[x, y]] = M.s(1, [[110, 140]]); return plume([[x, y], [x + 18, y + 34], [x + 16, y + 78]], 17, '#8e2f2c', '#d9695c') + plume([[x - 2, y], [x + 4, y + 38], [x - 6, y + 88]], 18, '#e6e0d0', '#ffffff') + encrer(`M${arr(x - 7)} ${y - 5}h14v10h-14z`, OR, 2.5) + perle(['#3b9aa0'])(x, y + 11, 0, 5); },
  chainette: ({ M }) => { const [[x, y], [a, b], [u, v]] = M.s(-1, [[110, 140], [20, 266], [66, 262]]), d = `M${arr(x)} ${y}Q${arr(u)} ${v + 18} ${arr(a)} ${b}`; return `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="5"/><path d="${d}" fill="none" stroke="${ORC}" stroke-width="2.600" stroke-dasharray="5 2.200"/>` + boucle(x, y, 7, 3.5) + boucle(a, b + 1, 6, 2.6); },
  septum: ({ M }) => { const y = M.s(1, [[0, 274]])[0][1]; return `<path d="M191 ${arr(y)}a9.500 10 0 1 0 18 0" fill="none" stroke="${ENCRE}" stroke-width="7" stroke-linecap="round"/><path d="M191 ${arr(y)}a9.500 10 0 1 0 18 0" fill="none" stroke="${OR}" stroke-width="3.600" stroke-linecap="round"/><circle cx="200" cy="${arr(y + 16)}" r="3.200" fill="${ORC}"/>`; },
  cacheoeil: ({ M }) => { const P = M.s(1, [[20, 196], [46, 184], [74, 194], [72, 220], [50, 238], [26, 224]]); return bande(M.s(1, [[-80, 148], [-20, 172], [30, 198]]), 6, '#3a2a20', '#8a6a4a') + bande(M.s(1, [[70, 204], [90, 214]]), 6, '#3a2a20', '#8a6a4a') + encrer(ligne(lisse([...P, P[0]])) + 'z', '#2b1f19', 5) + forme(trait(M.s(1, [[28, 198], [46, 190], [66, 197]]), 4), '#8a6a4a', op(.8)) + `<path d="${ligne(lisse([...M.s(1, [[25, 200], [46, 190], [69, 198], [67, 218], [49, 231], [30, 220], [25, 200]])]))}" fill="none" stroke="#a58560" stroke-width="1.500" stroke-dasharray="4 3"/>` + gemme(...M.s(1, [[48, 210]])[0].map(arr), 6, OR, ORC); },
  lunettes: ({ M }) => M.deux(s => { const [[x, y], [a, b], [u, v]] = M.s(s, [[46, 210], [72, 206], [92, 196]]); return bande([[a, b], [u, v]], 4, ORF, ORC) + `<circle cx="${arr(x)}" cy="${y}" r="27" fill="#9fd3d6" fill-opacity=".16" stroke="${ENCRE}" stroke-width="8"/><circle cx="${arr(x)}" cy="${y}" r="27" fill="none" stroke="${OR}" stroke-width="4"/>` + forme(`M${arr(x - 18)} ${y + 4}L${arr(x - 2)} ${y - 20}L${arr(x + 5)} ${y - 19}L${arr(x - 14)} ${y + 12}z`, '#fff', op(.22)); }) + bande([[M.s(-1, [[19, 206]])[0][0], 206], [200, 199], [M.s(1, [[19, 206]])[0][0], 206]], 4, OR, ORC),
  foulard: ({ M }) => { const b = [...M.s(-1, [[94, 222], [50, 240], [0, 234]]), ...M.s(1, [[50, 240], [94, 222], [92, 278], [58, 330]]), ...M.s(-1, [[4, 378], [58, 330], [92, 278], [94, 222]])]; return encrer(ligne(lisse(b)) + 'z', '#7a2d2a', 5) + M.deux(s => [[[90, 232], [56, 262], [12, 268]], [[90, 256], [56, 292], [14, 300]], [[74, 300], [44, 322], [12, 330]]].map(l => forme(trait(M.s(s, l), 4), ENCRE, op(.65))).join('') + forme(trait(M.s(s, [[88, 230], [50, 249], [6, 243]]), 4), '#d9695c', op(.6))) + forme(trait(M.s(1, [[84, 250], [66, 300], [20, 360]]), 34), ENCRE, op(.22)) + [[-40, 284], [38, 280], [-14, 318], [18, 350], [-64, 262], [64, 258]].map(([o, y]) => gemme(...M.s(1, [[o, y]])[0].map(arr), 4, OR, ORC)).join(''); },
  cicatrices: ({ M, p }) => { const l = [[[-62, 166], [-52, 196], [-50, 238], [-40, 262], 7], [[-26, 216], [2, 226], [34, 222], 5.5], [[-20, 240], [4, 236], [22, 246], 4], [[70, 236], [56, 262], [50, 284], 5.5], [[80, 244], [68, 268], 4], [[14, 286], [20, 302], [16, 318], 5], [[26, 160], [36, 176], [34, 190], 5]]; return l.map(x => { const w = x[x.length - 1], q = M.s(1, x.slice(0, -1)); return forme(trait(q, w + 2.5, 'plume', 1.2), p.f, op(.9)) + forme(trait(q, w), '#e3bfae', op(.92)) + forme(trait(q, w * .3, 'plume', -w * .15), '#fff', op(.6)); }).join(''); },
  peinture: ({ M }) => forme(M.deux(s => [0, 1, 2].map(i => trait(M.s(s, [[86 - i * 5, 226 + i * 17], [66 - i * 3, 236 + i * 17], [44 - i * 2, 238 + i * 17]]), 10)).join('')) + trait([[200, 152], [201, 190], [200, 240]], 13) + M.deux(s => trait(M.s(s, [[12, 158], [13, 180], [10, 198]]), 6)), '#b23a2f', op(.88)) + forme(M.deux(s => [0, 1, 2].map(i => trait(M.s(s, [[80 - i * 5, 227 + i * 17], [62 - i * 3, 234 + i * 17]]), 2)).join('')), '#f09a80', op(.7)),
  tatouage: ({ M }) => forme('M208 154a14 14 0 1 0 0 24 11.500 11.500 0 1 1 0-24z', '#a9ecef') + forme(M.deux(s => trait(M.s(s, [[20, 170], [42, 168], [62, 178]]), 4) + trait(M.s(s, [[78, 198], [80, 222], [66, 244], [58, 240]]), 4) + [[46, 236], [50, 247], [52, 258]].map(([o, y], i) => { const [[x, z]] = M.s(s, [[o, y]]); return `M${arr(x)} ${z - 4 + i}l3 ${4 - i}-3 ${4 - i}-3-${4 - i}z`; }).join('')), '#a9ecef', op(.9)),
  agrafe: () => encrer('M200 396L222 424 200 452 178 424z', OR, 4) + `<circle cx="200" cy="424" r="13" fill="#2a1c15" stroke="${ENCRE}" stroke-width="2"/>` + forme('M206 413a11.500 11.500 0 1 0 0 22 13 13 0 0 1 0-22z', '#f6e7b8') + forme('M200 400L184 422 188 422 200 407z', ORC, op(.8)),
  crocs: () => bande(COLLIER, 4, '#5d4330', '#a58560') + perles([[128, 392], [160, 417], [200, 430], [240, 417], [272, 390]], 7, 5, (x, y, i) => { const g = 34 - Math.abs(i - 3) * 5, a = Math.PI / 2 + (3 - i) * .12; return encrer(pointe(x, y + 9, a, g, 15, (3 - i) * 2 + 3), '#e9dfc8', 3) + forme(pointe(x + 2, y + 10, a, g * .7, 4, 2), '#a39377', op(.8)) + perle([OR])(x, y, 0, 4.5); }),
  perles: () => perles(COLLIER, 17, 8, perle(['#3b9aa0', '#d9ab52', '#8e2f2c'])) + perles([[118, 390], [150, 430], [200, 450], [250, 430], [282, 384]], 15, 5.5, perle(['#e9dfc8', '#7660a8'])),
  amulette: () => { const c = 'M112 374Q146 430 200 442Q254 430 286 368'; return `<g transform="translate(0 -14)"><path d="${c}" fill="none" stroke="${ENCRE}" stroke-width="7"/><path d="${c}" fill="none" stroke="${OR}" stroke-width="4" stroke-dasharray="7 2"/>` + encrer('M200 424C226 426 232 450 222 468L200 492 178 468C168 450 174 426 200 424z', OR, 4) + forme('M200 428C222 432 226 450 218 466L200 486z', ORF, op(.5)) + encrer('M200 436L214 452 200 476 186 452z', '#a52f5a', 3) + forme('M200 439L189 452 200 455z', '#f5a3bd') + '</g>'; }
};

// ───────── Portrait ─────────
const CAPE = 'M2 482C6 436 26 408 70 388 92 378 104 366 108 346 130 392 170 404 204 402 244 398 280 376 292 340 298 362 310 376 332 386 374 406 394 436 398 482z';
let numero = 0;
/** humeur : calme, joie, triste. a : genre, pelage, yeux, coupe, cape, coiffe et EMPLACEMENTS ; valeurs inconnues ignorées. */
function guide(humeur = 'calme', a = {}) {
  const clef = (t, k, d) => Object.hasOwn(t, k) ? k : d;
  const femme = clef(GENRES, a.genre, 'homme') === 'femme', p = PELAGES[clef(PELAGES, a.pelage, 'roux')], oeil = YEUX[clef(YEUX, a.yeux, 'ambre')], coupe = clef(COUPES, a.coupe, 'arriere');
  const cape = clef(COULEURS, a.cape, 'grenat'), coiffe = clef(COIFFES, a.coiffe, ''), [c1, c2] = COULEURS[cape], M = morphologie(femme), u = 'k' + ++numero, joie = humeur === 'joie', triste = humeur === 'triste';
  const K = (nom, f) => garde(nom + femme, f), L = (pts, w, pr, d) => M.deux(s => trait(M.s(s, pts), w, pr, d)), I = (nom, f, o) => forme(K(nom, f), ENCRE, o);
  const porte = e => { const f = Object.hasOwn(ACCESSOIRES, a[e]) && ACCESSOIRES[a[e]]; return f ? f({ M, p, femme, c1, c2 }) : ''; };
  const [cheveux, devant] = coiffure(coupe, femme, p, M, COUVRANTS.includes(coiffe));
  const derriere = coiffe === 'capuche' ? '' : cheveux;

  // Oreilles de lynx, longues, avec un pinceau au bout.
  const oreille = s => {
    const q = pts => M.s(s, pts), bord = [[30, 142], [58, 106], [86, 74], [112, 36], [119, 78], [112, 124], [98, 172]], d = K('or' + s, () => ligne(lisse(q(bord))) + 'z');
    const pinceau = k => K('op' + s + k, () => [[[100, 88], [116, 40], [124, 8], [132, -15]], [[104, 80], [121, 42], [134, 16], [148, 4]], [[104, 80], [112, 34], [114, 8], [118, -8]]].map((l, i) => trait(q(l), 13 - i * 2.5 + k, 'pointe')).join('')), corps = forme(pinceau(4), ENCRE) + forme(pinceau(0), p.motif === 'uni' ? p.h : p.m)
      + forme(d, p.b) + forme(K('om' + s, () => trait(q([[114, 30], [108, 62], [112, 118]]), 22, 'pointe') + trait(q([[110, 38], [84, 80], [54, 112]]), 12, 'pointe')), p.m, op(.75))
      + forme(K('oc' + s, () => ligne(lisse(q([[52, 138], [76, 106], [102, 66], [106, 104], [94, 152], [52, 138]]))) + 'z'), '#3a1f20', op(.85)) + forme(K('ob' + s, () => trait(q([[74, 138], [90, 110], [101, 80]]), 18)), p.n, op(.55))
      + [[[58, 140], [74, 116], [92, 102]], [[64, 148], [84, 126], [100, 116]], [[52, 136], [62, 108], [80, 88]], [[74, 152], [90, 140], [103, 136]]].map((l, i) => forme(trait(q(l), 9, 'pointe'), ENCRE, op(.5)) + forme(trait(q(l), 6.5, 'pointe'), i % 2 ? p.c : p.v)).join('')
      + I('oe' + s, () => trait(q([[30, 142], [58, 106], [86, 74], [112, 36], [124, 8]]), 5) + trait(q([[116, 24], [119, 78], [112, 124], [98, 176]]), 5.5) + trait(q([[118, 96], [124, 104], [122, 118]]), 4, 'pointe') + trait(q([[114, 120], [120, 130], [116, 142]]), 4, 'pointe'));
    const [[x, y]] = q([[70, 150]]);
    return triste ? `<g transform="rotate(${s * 20} ${arr(x)} ${y})">${corps}</g>` : corps;
  };

  // Collerette de poils, des tempes à la gorge.
  const joue = [[84, 166], [94, 202], [97, 240], [90, 278], [72, 314], [44, 338], [10, 350]], [co1, co2] = K('col', () => [[1.02, 34, 13, 24], [.9, 26, 11, 20]].map(([k, l, n, w], i) => [-1, 1].map(s => fourrure(M.s(s, joue.map(([o, y]) => [o * k, y])), s, { n, l: femme ? l * .8 : l, w, bas: .9, graine: 31 + i * 9 + s * 2, encre: 3.5 })).reduce((x, y) => [x[0] + y[0], x[1] + y[1]])));
  const plis = K('pc', () => M.deux(s => Array.from({ length: 30 }, (_, i) => { const t = hasard(i, 41 + s), y = 196 + t * 140, o = (y < 290 ? 84 : 84 - (y - 290) * .9) * (.82 + hasard(i, 43 + s) * .24), l = 13 + hasard(i, 45) * 15; return trait(M.s(s, [[o, y], [o + l * .5 * (1 - t), y + l * .6], [o + l * .5 * (1 - t) - 2, y + l * 1.15]]), 2.2 + hasard(i, 47) * 2, 'pointe'); }).join('')));
  const fond = k => K('fo' + k, () => ligne([...lisse(M.s(-1, joue.map(([o, y]) => [o * k, y]))), ...lisse(M.s(1, joue.map(([o, y]) => [o * k, y]))).reverse()]) + 'z');
  const collerette = coupe === 'criniere' && coiffe !== 'capuche' ? forme(co2[0], ENCRE) + forme(co2[1], p.v) + forme(fond(.9), p.v) : forme(co1[0], ENCRE) + forme(co1[1], p.b) + forme(fond(1.02), p.b) + forme(co2[0], ENCRE, op(.55)) + forme(co2[1], p.v) + forme(fond(.9), p.v);

  // Cou, cape et col drapé.
  const cou = K('cou', () => ligne([[130, 300], [124, 360], [130, 430], [270, 430], [276, 360], [270, 300]]) + 'z'), gorge = K('go', () => ligne(lisse([[146, 310], [152, 360], [168, 420], [200, 440], [232, 420], [248, 360], [254, 310]])) + 'z'), crins = K('gc', () => Array.from({ length: 34 }, (_, i) => { const x = (hasard(i, 21) * 2 - 1) * 62, y = 330 + hasard(i, 22) * 70, c = x * .12; return trait([[200 + x, y], [200 + x * .95 + c * .2, y + 11], [200 + x * .86, y + 22 + 8 * hasard(i, 23)]], 2.6 + hasard(i, 24) * 2.4, 'pointe'); }).join(''));
  const corps = `${forme('M112 352Q124 312 200 306T288 346L270 420H130z', c2)}${forme('M112 352Q124 312 200 306T288 346', 'none', `stroke="${ENCRE}" stroke-width="5"`)}
    ${forme(cou, p.b)}${forme(gorge, p.v)}${forme(crins, ENCRE, op(.55))}${forme(trait([[126, 350], [160, 356], [200, 362], [240, 356], [274, 346]], 64), p.f, op(.6))}${forme(trait([[262, 320], [268, 370], [250, 420]], 40), ENCRE, op(.3))}
    <g ${femme ? 'transform="translate(28 0) scale(.86 1)"' : ''}>${encrer(CAPE, c1, 5)}<g clip-path="url(#${u}c)">
    ${cape === 'ecailles' ? `<g fill="none" stroke="${ENCRE}" stroke-width="2.200" opacity=".5">${[0, 1, 2, 3].map(r => `<path d="M${14 - r * 4 + (r % 2) * 11} ${424 + r * 15}${'q11 18 22 0'.repeat(r < 1 ? 16 : 17)}"/>`).join('')}</g>` : ''}
    ${forme(K('po', () => trait([[300, 400], [350, 420], [372, 480]], 60) + trait([[120, 440], [200, 462], [290, 430]], 26) + trait([[40, 424], [34, 452], [30, 482]], 16)), c2, op(.75))}
    ${forme(K('pl', () => trait([[60, 404], [36, 430], [26, 470]], 7) + trait([[120, 462], [96, 474], [80, 490]], 6)), '#fff', op(.12))}</g>
    ${encrer('M106 342C92 356 88 376 94 392 120 426 170 446 212 446 262 440 298 414 308 378 306 360 300 346 294 336 284 372 246 396 204 400 160 400 122 380 106 342z', c1, 5)}
    ${forme(K('cp', () => trait([[300, 360], [280, 400], [232, 428], [180, 432]], 26) + trait([[112, 360], [140, 396], [190, 412]], 10)), c2, op(.8))}${forme(K('cr', () => trait([[100, 366], [124, 402], [170, 426]], 7) + trait([[150, 400], [196, 408], [240, 400]], 5)), '#fff', op(.17))}
    ${forme(K('ce', () => [[[98, 372], [132, 406], [178, 420], [226, 414]], [[112, 366], [150, 398], [192, 408]], [[302, 354], [276, 394], [232, 418], [196, 424]], [[296, 372], [262, 412], [214, 434]], [[104, 396], [140, 424], [176, 436]], [[70, 396], [40, 430], [30, 480]], [[92, 408], [72, 440], [68, 480]], [[128, 436], [110, 458], [106, 482]], [[318, 388], [350, 420], [362, 478]], [[300, 404], [322, 438], [330, 480]], [[268, 430], [276, 456], [272, 482]], [[160, 450], [200, 466], [250, 448]], [[178, 462], [186, 474], [184, 484]]].map((l, i) => trait(l, 3.6 + (i % 3))).join('')), ENCRE, op(.85))}
    ${cape === 'royale' ? `<path d="M106 346C124 382 160 402 204 402 246 398 284 374 294 340" fill="none" stroke="${ENCRE}" stroke-width="10"/><path d="M106 346C124 382 160 402 204 402 246 398 284 374 294 340" fill="none" stroke="${OR}" stroke-width="6"/><path d="M97 394C122 426 170 444 212 444 262 438 296 412 307 380" fill="none" stroke="${OR}" stroke-width="4" stroke-dasharray="9 4"/>` : ''}${porte('cou')}</g>`;

  // Visage.
  const tete = [[0, 112], [46, 118], [78, 146], [88, 190], [85, 226], [77, 258], [62, 290], [42, 314], [20, 329], [0, 333]], contour = K('te', () => ligne([...lisse(M.s(-1, tete)), ...lisse(M.s(1, tete)).reverse()]) + 'z');
  const sombre = p.motif === 'masque', clair = sombre ? p.m : p.v;
  const poils = k => K('ps' + k, () => Array.from({ length: 120 }, (_, i) => { const o = (hasard(i, k) * 2 - 1) * 84, y = 122 + hasard(i, k + 2) * 190, ang = y < 190 ? Math.atan2(-1, o / 60) : Math.atan2(.35 + (y - 220) / 130, Math.sign(o) * 1), l = 6 + hasard(i, k + 4) * 8; if (Math.abs(o) < 16 && y > 200) return ''; const [[x]] = M.s(Math.sign(o) || 1, [[Math.abs(o), y]]); return `M${arr(x)} ${arr(y)}l${arr(Math.cos(ang) * l)} ${arr(Math.sin(ang) * l)}`; }).join(''));
  const peau = `${forme(contour, p.b)}<g clip-path="url(#${u}t)">
    ${forme(K('v1', () => L([[94, 210], [80, 250], [62, 284], [40, 318]], 40)), p.v, op(.75))}${forme(K('v2', () => L([[66, 182], [46, 188], [28, 200]], 16)), p.v, op(.4))}
    ${forme(K('l1', () => trait([[196, 124], [194, 190], [196, 250]], 30) + L([[20, 178], [44, 170], [70, 178]], 14)), p.c, op(.5))}
    ${motifs(p, M)}
    ${forme(K('o1', () => L([[14, 196], [21, 222], [26, 252]], 11)), p.f, op(.55))}${forme(K('o2', () => L([[12, 208], [42, 198], [80, 198]], 26)), p.f, op(.6))}${forme(K('o3', () => L([[84, 238], [58, 264], [50, 300]], 15)), p.f, op(.35))}
    <path d="${poils(1)}" stroke="${p.c}" stroke-width="1.500" stroke-linecap="round" opacity=".55"/><path d="${poils(9)}" stroke="${p.f}" stroke-width="1.600" stroke-linecap="round" opacity=".6"/>
    ${forme(K('o4', () => trait(M.s(1, [[70, 120], [88, 190], [72, 270], [36, 326]]), 62)), ENCRE, op(.2))}${devant ? forme(K('o5', () => trait(M.s(1, [[-84, 172], [-50, 148], [0, 158], [50, 148], [84, 172]]), 20)), ENCRE, op(.28)) : ''}</g>`;

  const museau = `${forme(K('mu', () => ligne(lisse([...M.s(-1, [[0, 258], [24, 258], [46, 270], [55, 286], [46, 302], [24, 309], [0, 302]]), ...M.s(1, [[24, 309], [46, 302], [55, 286], [46, 270], [24, 258], [0, 258]])])) + 'z'), clair, op(sombre ? .9 : .96))}
    ${forme(K('mo', () => L([[50, 284], [38, 299], [16, 303]], 10)), p.f, op(.4))}`;
  const menton = `${I('m0', () => [-2, -1, 0, 1, 2].map(i => pointe(200 + i * 10, (femme ? 312 : 322) - Math.abs(i) * 2, Math.PI / 2 - i * .22, (femme ? 9 : 17) - Math.abs(i) * 2, 15, i * 2 + 2)).join(''), op(.85))}${forme(K('m1', () => ligne(lisse([...M.s(-1, [[0, 298], [26, 302], [30, 318], [14, 331]]), ...M.s(1, [[0, 334], [14, 331], [30, 318], [26, 302], [0, 298]])])) + 'z' + [-2, -1, 0, 1, 2].map(i => pointe(200 + i * 10, (femme ? 310 : 319) - Math.abs(i) * 2, Math.PI / 2 - i * .22, (femme ? 8 : 15) - Math.abs(i) * 2, 13, i * 2 + 2)).join('')), clair)}${forme(K('m2', () => trait(M.s(1, [[-24, 310], [0, 316], [26, 308]]), 11)), p.f, op(.45))}`;
  const nez = `${forme(K('ne', () => ligne(lisse([...M.s(-1, [[0, 246], [16, 246], [25, 252], [21, 263], [8, 273]]), ...M.s(1, [[0, 278], [8, 273], [21, 263], [25, 252], [16, 246], [0, 246]])])) + 'z'), p.n, `stroke="${ENCRE}" stroke-width="3"`)}${I('na', () => L([[23, 254], [17, 264], [8, 265]], 6) + trait([[200, 262], [200, 278], [200, femme ? 287 : 290]], 3.5))}${forme(K('nb', () => trait(M.s(1, [[-15, 251], [-2, 249], [12, 251]]), 4)), '#fff', op(.35))}
    ${forme(K('nc', () => [-2, -1, 0, 1, 2].map(i => trait([[200 + i * 6, 245], [200 + i * 8, 236 - hasard(i + 3) * 4]], 2.6, 'pointe')).join('')), p.c, op(.8))}`;
  const croc = (o, y, h) => M.deux(s => { const [[x, z]] = M.s(s, [[o, y]]); return encrer(`M${arr(x - 4.500)} ${arr(z - 1)}Q${arr(x - 1)} ${arr(z + h * .6)} ${arr(x + s)} ${arr(z + h)}Q${arr(x + 4)} ${arr(z + h * .4)} ${arr(x + 4.500)} ${arr(z - 1)}z`, '#f4ead2', 2); });
  const bouche = joie
    ? `${encrer(K('bj', () => ligne(lisse([...M.s(-1, [[52, 282], [32, 298], [12, 298], [0, 290]]), ...M.s(1, [[12, 298], [32, 298], [52, 282], [36, 316], [0, 327]]), ...M.s(-1, [[36, 316], [52, 282]])])) + 'z'), '#3c1216', 4)}${forme(K('la', () => trait(M.s(1, [[-24, 316], [0, 312], [24, 316]]), 14)), '#c4636a')}${croc(29, 298, 14)}${I('bk', () => L([[50, 284], [57, 277], [58, 270]], 4))}`
    : triste ? I('bt', () => L([[0, 290], [20, 291], [38, 300], [48, 312]], 5) + L([[14, 306], [0, 308]], 3))
      : `${I('bc', () => L([[0, 290], [18, 299], [38, 297], [56, 286]], 6.5) + L([[54, 287], [60, 292], [59, 300]], 4, 'pointe'))}${croc(31, 298, femme ? 8 : 11)}${I('bl', () => trait(M.s(1, [[-16, 309], [0, 312], [16, 309]]), 3.5), op(.7))}`;

  const unOeil = s => {
    const [i1, i2] = s > 0 && oeil[3] ? [oeil[3], oeil[4]] : [oeil[1], oeil[2]], h = femme ? 5 : 0, q = pts => M.s(s, pts), [[x, y]] = q([[46, femme ? 209 : 210]]);
    if (joie) return I('ej' + s, () => trait(q([[20, 218], [36, 204], [54, 202], [74, 212]]), 7.5) + trait(q([[30, 226], [48, 224], [64, 222]]), 3) + (femme ? trait(q([[70, 210], [80, 204], [86, 194]]), 5, 'pointe') : ''));
    const d = K('eo' + s, () => ligne(lisse(q([[19, 219], [32, 206 - h], [50, 200 - h], [72, 200 - h], [62, 215], [42, 221], [19, 219]]))) + 'z');
    return `${forme(d, ENCRE, `stroke="${ENCRE}" stroke-width="6" stroke-linejoin="round"`)}<g clip-path="url(#${u}${s > 0 ? 'd' : 'g'})"><path d="${d}" fill="${i2}"/><circle cx="${arr(x)}" cy="${y}" r="11.500" fill="${i1}"/><circle cx="${arr(x)}" cy="${y}" r="13" fill="none" stroke="${ENCRE}" stroke-width="1.600" opacity=".55"/><path d="M${arr(x - 8)} ${y + 3}l4-2M${arr(x + 8)} ${y + 3}l-4-2M${arr(x - 5)} ${y + 8}l3-4M${arr(x + 5)} ${y + 8}l-3-4" stroke="${i2}" stroke-width="1.500"/><ellipse cx="${arr(x)}" cy="${y - 1}" rx="${femme ? 4 : 3.4}" ry="7.500" fill="#0b0708"/>${forme(trait(q([[16, 208 - h], [46, 202 - h], [76, 200 - h]]), 10), ENCRE, op(.5))}<circle cx="${arr(x - 5)}" cy="${y + 1}" r="2.800" fill="#fff"/><circle cx="${arr(x + 5)}" cy="${y + 5}" r="1.500" fill="#fff" opacity=".8"/>${triste ? forme(trait(q([[14, 206], [46, 198], [80, 208]]), 18), p.b) : ''}</g>
      ${I('ep' + s, () => trait(q([[12, 224], [24, 211 - h], [44, 201 - h], [62, 198 - h], [80, 196 - h]]), femme ? 8 : 8.5) + trait(q([[22, 221], [42, 224], [64, 216]]), 3) + trait(q([[34, 196 - h], [52, 190 - h], [72, 191 - h]]), 2.6) + trait(q([[16, 222], [18, 232], [22, 240]]), 3.5, 'pointe') + (femme ? trait(q([[64, 195], [80, 190], [94, 176]]), 6.5, 'pointe') + trait(q([[58, 194], [74, 185], [84, 170]]), 5, 'pointe') : ''))}${forme(K('es' + s, () => trait(q([[30, 230], [48, 231], [66, 224]]), 3.5)), p.v, op(.55))}`;
  };
  const sourcils = forme(triste ? L([[14, 180], [38, 184], [72, 200]], 8) : joie ? L([[18, 190], [42, 176], [74, 184]], femme ? 6 : 8) : femme ? L([[18, 196], [42, 176], [78, 172]], 6) : L([[12, 202], [34, 188], [78, 184]], 11), p.m, op(.8));
  const traits = I('tr', () => L([[13, 192], [18, 214], [24, 238]], 3.2) + L([[26, 254], [38, 264], [52, 270]], 3.4) + L([[7, 176], [9, 188], [6, 198]], 3) + L([[62, 292], [50, 309], [34, 321]], 3) + L([[78, 226], [70, 238], [66, 250]], 2.6) + L([[84, 210], [76, 216], [74, 224]], 2.6) + trait([[194, 222], [200, 219], [207, 222]], 2.4));
  const moustaches = forme(K('mt', () => M.deux(s => [[[36, 278], [74, 268], [122, 274]], [[39, 284], [80, 282], [128, 296]], [[36, 291], [74, 298], [112, 320]]].map(l => trait(M.s(s, l), 3, 'pointe')).join(''))), '#fffaf0', op(.85)) + forme(K('pt', () => M.deux(s => [[28, 276], [36, 279], [27, 284], [36, 288], [29, 292]].map(o => { const [[x, y]] = M.s(s, [o]); return `M${arr(x)} ${arr(y - 1.6)}l1.600 1.600-1.600 1.600-1.600-1.600z`; }).join(''))), ENCRE, op(.7));
  const decoupe = s => `<clipPath id="${u}${s > 0 ? 'd' : 'g'}"><path d="${K('eo' + s, () => '')}"/></clipPath>`;
  const yeux = M.deux(unOeil); // avant decoupe, qui reprend leur contour
  const penche = femme ? 2.5 : -2.5;
  return `<svg class="guide ${humeur}" viewBox="0 -18 400 500" role="img" aria-label="Khajiit, ${femme ? 'femme' : 'homme'}, ${p.nom.toLowerCase()}, ${joie ? 'l\'air ravi' : triste ? 'l\'air désolé' : 'l\'air attentif'}">
<defs><clipPath id="${u}c"><path d="${CAPE}"/></clipPath><clipPath id="${u}t"><path d="${contour}"/></clipPath>${joie ? '' : decoupe(-1) + decoupe(1)}</defs>
${corps}<g transform="rotate(${penche} 200 340)">${M.deux(oreille)}${derriere}${collerette}${forme(plis, ENCRE, op(.6))}${peau}${menton}${museau}${bouche}${traits}${nez}${sourcils}${yeux}${porte('marques')}${moustaches}${porte('visage')}${devant}${coiffe ? COIFFES[coiffe](c1, c2) : ''}${porte('oreilles')}</g></svg>`;
}
