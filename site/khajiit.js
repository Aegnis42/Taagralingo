// Le Khajiit du joueur : homme ou femme, pelage, yeux, coiffure, cape et couvre-chef.

const COULEURS = { grenat: ['#8c2f31', '#4f181d'], turquoise: ['#2f747a', '#173f45'], safran: ['#b9822f', '#6b4619'], nuit: ['#414a82', '#20254a'], ecailles: ['#55665c', '#2a3530'], ombre: ['#33343c', '#15161b'], royale: ['#6b3a78', '#371b41'] };

/** c clair, b base, f foncé, v ventre et museau, m marques, n nez, h crinière et cheveux ; niveau : à partir de quel niveau. */
const PELAGES = {
  roux: { nom: 'Tigré roux', c: '#dca066', b: '#b97842', f: '#7a4726', v: '#f0dfbf', m: '#43240f', n: '#7c3b34', h: '#5a2f17', motif: 'tigre' },
  sable: { nom: 'Sable des dunes', c: '#e8c48c', b: '#c99c62', f: '#8f683b', v: '#f7ead0', m: '#7a5328', n: '#8a4a40', h: '#8a5a2c', motif: 'uni' },
  ocelot: { nom: 'Ocelot', c: '#e6bd80', b: '#c4924f', f: '#835a2c', v: '#f7ead0', m: '#3a2211', n: '#93504a', h: '#4a2c16', motif: 'taches' },
  ombre: { nom: 'Panthère', c: '#4c4a55', b: '#2d2c35', f: '#17161c', v: '#54525d', m: '#111015', n: '#1c1a20', h: '#121116', motif: 'taches' },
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
const COUPES = { courte: 'Poil court', criniere: 'Crinière', tresses: 'Tresses', longue: 'Cheveux longs', crete: 'Crête' };
const GENRES = { homme: 'Homme', femme: 'Femme' };

const hasard = (i, k = 0) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const arr = x => Math.round(x * 10) / 10;

// Contours de la moitié gauche ; la droite en est le miroir.
const TRAITS = {
  homme: {
    tete: 'M121 36C102 35 88 41 79 52 70 63 64 76 62 92 58 101 52 110 43 120l12 1-10 14 13-1-7 16 15-4v16l14-4C90 174 104 185 121 188z',
    museau: 'M121 115C110 116 103 122 99 130 89 137 86 150 92 161 99 172 111 177 121 178z',
    oeil: 'M71 101Q86 90 99 101 105 107 110 115 96 119 86 115 76 111 71 101z', paupiere: 'M69 100Q86 87 100 99 106 105 111 115',
    oreille: 'M58 100C48 76 40 46 43 16 60 22 82 38 94 52z', conque: 'M62 84C54 64 50 46 51 31 64 40 76 50 83 60z',
    cou: 'M90 160V206Q104 224 121 226V160z', cape: 'M121 184H90Q26 208 20 292H121z'
  },
  femme: {
    tete: 'M121 41C107 40 95 45 87 55 78 66 73 79 71 95 68 103 64 110 58 117l10 1-7 12h11l-3 13 12-2 3 12C92 168 106 178 121 181z',
    museau: 'M121 120C112 121 106 126 102 133 95 139 93 149 97 157 103 166 112 170 121 171z',
    oeil: 'M73 98Q87 85 100 99 106 106 110 115 96 121 85 116 76 111 73 98z', paupiere: 'M66 93Q73 96 74 97 88 83 101 97 107 104 111 115',
    oreille: 'M66 100C56 74 50 44 54 14 70 22 88 40 98 56z', conque: 'M70 84C63 64 60 46 61 30 72 40 82 52 88 62z',
    cou: 'M98 160V204Q108 222 121 226V160z', cape: 'M121 188H98Q46 208 38 292H121z'
  }
};

/** Poils : petits traits qui s'écartent du nez. Calculés une fois par genre. */
const poils = {};
function poilsDe(genre) {
  return poils[genre] ??= [0, 1].map(c => Array.from({ length: 95 }, (_, i) => {
    const a = (95 + 172 * hasard(i, c + 1)) * Math.PI / 180, d = 34 + 62 * hasard(i, c + 5), x = 120 + Math.cos(a) * d, y = 126 - Math.sin(a) * d * 1.05, l = 6 + 5 * hasard(i, c + 9), v = a + (hasard(i, c + 13) - .5) * .5;
    return `M${arr(x)} ${arr(y)}l${arr(Math.cos(v) * l)} ${arr(-Math.sin(v) * l)}`;
  }).join(''));
}
/** Bord de fourrure en pointes, de gauche à droite. */
const franges = (x1, x2, y, h, n, graine) => Array.from({ length: n }, (_, i) => { const p = (x2 - x1) / n; return `l${arr(p * .55)} ${arr(h * (.7 + hasard(i, graine) * .6))} ${arr(p * .45)} ${arr(-h * (.7 + hasard(i, graine) * .6))}`; }).join('');

function motifs(p, cote) {
  const m = p.m, rosette = ([x, y, r], i) => `<path d="M${x - r} ${y}q${arr(r * .2)}-${r} ${r}-${r}t${r} ${arr(r * .9)}-${arr(r * .8)} ${arr(r * .95)}-${arr(r * 1.2)}-${arr(r * .85)}z" fill="${m}" opacity=".88"/>${r > 4 ? `<circle cx="${x - .3}" cy="${y + .2}" r="${arr(r * .42)}" fill="${p.b}"/>` : ''}`;
  return {
    uni: `<path d="M121 40l-3 2 3 26zM107 43q0 10 5 20-8-7-9-18z" fill="${m}" opacity=".35"/>`,
    tigre: `<path d="M121 38h-5l5 38zM109 38q-3 15 5 33-11-12-11-30zM97 43q-1 13 9 26-15-8-16-21zM85 52q1 10 11 20-15-5-17-13zM67 80q8 3 12 11-10-2-14-5zM44 120q17-3 31 4-15 5-31 5zM47 136q15-6 28-4-9 9-24 12zM56 151q12-8 24-9-6 11-20 17zM121 80l-5 8 5 12z" fill="${m}"/>`,
    fines: `<path d="M118 40l3 34M110 40q0 18 6 32M102 42q0 16 8 30M94 46q1 13 11 26M86 52q2 11 12 20M66 84l13 8M63 92l12 6M46 121l28 4M48 129l27 1M51 138l24-4M56 148l21-9M66 155l16-12" fill="none" stroke="${m}" stroke-width="2.600" stroke-linecap="round" opacity=".85"/>`,
    taches: `<path d="M117 40q-2 16 3 30M107 42q-1 12 4 24" fill="none" stroke="${m}" stroke-width="3" stroke-linecap="round"/>${[[98, 52, 4.5], [90, 62, 5], [103, 68, 4], [79, 72, 5], [92, 78, 4], [72, 86, 4], [58, 118, 5], [70, 122, 4.5], [56, 134, 5], [71, 135, 5], [63, 146, 4.5], [78, 146, 4], [74, 157, 4], [86, 164, 3.5], [66, 107, 3.5]].map(rosette).join('')}`,
    masque: `<ellipse cx="121" cy="128" rx="50" ry="56" fill="url(#MASQUE)"/><path d="M121 60q-12 4-14 30 4 16 14 20z" fill="${m}" opacity=".4"/>`,
    tricolore: cote ? `<path d="M121 36C100 34 80 48 66 84 78 112 100 118 110 98 114 80 112 62 121 54z" fill="#c8793a"/><path d="M44 122l30 6-2 30-22-8z" fill="${m}"/>` : `<path d="M121 36C100 34 80 46 70 74 84 92 104 84 110 66 114 56 116 52 121 50z" fill="${m}"/><path d="M50 108l26 10 2 26-24 2z" fill="#c8793a"/>`
  }[p.motif];
}

/** Cheveux : ce qui passe derrière la tête, puis ce qui tombe devant. */
function coiffure(coupe, femme, p, coiffe) {
  const meche = (d, l = 1.4, o = .5) => `<path d="${d}" fill="none" stroke="${p.b}" stroke-width="${l}" stroke-linecap="round" opacity="${o}"/>`;
  if (coupe === 'criniere') {
    const tour = (rx, ry, n, g) => Array.from({ length: n * 2 }, (_, i) => { const a = i / n * Math.PI, k = (i % 2 ? .8 : 1) + (hasard(i, g) - .5) * .1; return `${i ? 'L' : 'M'}${arr(120 + Math.cos(a) * rx * k)} ${arr(118 + Math.sin(a) * ry * k)}`; }).join('') + 'z';
    const e = femme ? .86 : 1;
    return [`<path d="${tour(98 * e, 100 * e, 25, 2)}" fill="${p.h}"/><path d="${tour(84 * e, 88 * e, 23, 7)}" fill="${p.f}" opacity=".75"/>${meche(Array.from({ length: 44 }, (_, i) => { const a = i / 22 * Math.PI, r = (70 + 10 * hasard(i, 3)) * e; return `M${arr(120 + Math.cos(a) * r)} ${arr(118 + Math.sin(a) * r)}l${arr(Math.cos(a) * 17)} ${arr(Math.sin(a) * 17)}`; }).join(''), 1.6, .6)}`,
      coiffe ? '' : `<path d="M92 50l4-18 8 9 6-17 10 14 10-14 6 17 8-9 4 18q-28-14-56 0z" fill="${p.h}"/>`];
  }
  if (coupe === 'longue') return [double(`<path d="M121 34C84 30 60 56 54 100 46 146 40 190 ${femme ? '50 246l10-12 4 18 12-14 8 12' : '56 214l10-10 6 14 10-12 6 8'}L96 150 121 120z" fill="${p.h}"/>${meche('M66 84C58 120 54 160 60 220M76 76C66 120 64 170 72 224M62 100C52 140 48 170 52 204', 1.8)}`),
    coiffe ? '' : `<path d="M120 33C100 32 84 42 74 62 70 74 68 88 66 104 74 88 84 74 96 66 106 60 116 52 120 44 126 54 138 62 148 68 158 76 168 90 174 104 172 88 170 74 166 62 156 42 140 32 120 33z" fill="${p.h}"/>${meche('M116 37C100 42 84 56 74 80M124 37C142 42 156 56 166 80M112 42C98 50 88 60 80 72', 1.5)}`];
  if (coupe === 'tresses') {
    const n = femme ? 9 : 6, tresse = Array.from({ length: n }, (_, i) => { const y = 124 + i * 13, x = 58 - i * .9, l = 8 - i * .25; return `<path d="M${arr(x)} ${y}q${arr(l)} 3 ${arr(l)} 9-${arr(l / 2)} 6-${arr(l)} 5-${arr(l)} 1-${arr(l)}-5 0-6 ${arr(l)}-9z" fill="${p.h}"/><path d="M${arr(x - l * .7)} ${y + 5}q${arr(l * .8)} 1 ${arr(l * 1.2)} 7" fill="none" stroke="${p.b}" stroke-width="1.300" opacity=".7"/>${i % 3 === 2 ? `<rect x="${arr(x - 5)}" y="${y + 11}" width="10" height="5" rx="1.500" fill="#d9ab52"/>` : ''}`; }).join('');
    return [double(`<path d="M82 46C62 60 52 90 52 126h13C68 100 76 76 92 60z" fill="${p.h}"/>`), double(tresse) + (coiffe ? '' : `<path d="M120 34C102 33 86 42 76 60 88 54 104 52 112 46L120 40l8 6c8 6 24 8 36 14-10-18-26-27-44-26z" fill="${p.h}"/>${meche('M114 38q-18 4-30 16M126 38q18 4 30 16', 1.5)}<path d="M120 40l5 6-5 7-5-7z" fill="#d9ab52"/>`)];
  }
  if (coupe === 'crete' && !coiffe) return ['', `<path d="M106 66q-4-20 0-34l5 8 2-22 7 12 7-12 2 22 5-8q4 14 0 34-14 12-28 0z" fill="${p.h}"/>${meche('M113 62q-3-18 0-34M120 68V32M127 62q3-18 0-34', 1.6, .7)}`];
  return ['', ''];
}
const miroir = d => `<g transform="matrix(-1 0 0 1 240 0)">${d}</g>`, double = d => d + miroir(d);

const COIFFES = {
  turban: '<path d="M60 84q2-60 60-60t60 60q-60-28-120 0z" fill="#2f747a"/><path d="M62 76q50-46 112-14M68 60q46-30 94-10M82 42q40-16 72 8" fill="none" stroke="#173f45" stroke-width="4"/><path d="M62 72q50-46 112-14M70 56q44-28 88-10" fill="none" stroke="#6bb0b1" stroke-width="1.500" opacity=".7"/><path d="M60 84q60-28 120 0l-2 8q-58-26-116 0z" fill="#b98c43"/><path d="M120 50l10 13-10 13-10-13z" fill="#e5b85c" stroke="#7a5522" stroke-width="1.500"/><circle cx="120" cy="63" r="4.500" fill="#b3313a"/><path d="M120 50q-4-22 10-36 6 18-4 36z" fill="#dfeaf0"/><path d="M122 48q2-16 7-28" stroke="#8fa8b4" fill="none"/>',
  sorcier: '<path d="M80 62Q98 2 156-10q-13 23 5 70z" fill="#414a82"/><path d="M124 61q2-42 32-71-13 23 5 70z" fill="#20254a"/><path d="M92 46q10-4 18-2M104 24q10-4 20 0M132 10q6 0 10 4" stroke="#20254a" stroke-width="3" fill="none"/><ellipse cx="120" cy="66" rx="82" ry="14" fill="#414a82"/><path d="M38 66a82 14 0 0 0 164 0q-82 20-164 0z" fill="#20254a"/><path d="M79 58q40 12 82 0l1 9q-42 10-84 0z" fill="#c99a45"/><path d="M112 59h16v13h-16z" fill="#e5c57e"/><path d="M116 62h8v7h-8z" fill="#20254a"/><g fill="#f0dca0"><path d="M108 34l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1zM136 40l1.500 3 3 .5-2 2 .5 3-3-1.500-3 1.500.5-3-2-2 3-.5z"/></g>',
  couronne: '<path d="M68 72l-9-46 28 20 33-36 33 36 28-20-9 46q-52-16-104 0z" fill="#d9ab52"/><path d="M120 10l33 36 28-20-9 46q-26-8-52-8z" fill="#a87a30"/><path d="M68 72l-2-12q54-16 108 0l-2 12q-52-16-104 0z" fill="#7d5722"/><path d="M70 62q50-14 100 0" fill="none" stroke="#f3d992" stroke-width="1.500"/><path d="M120 34l8 11-8 11-8-11z" fill="#b3313a"/><path d="M120 34l8 11-8 4z" fill="#e8737a"/><g fill="#4fa3a8"><circle cx="90" cy="52" r="4"/><circle cx="150" cy="52" r="4"/></g><g fill="#f3d992"><circle cx="59" cy="26" r="4"/><circle cx="181" cy="26" r="4"/><circle cx="120" cy="10" r="4.500"/></g>',
  casque: double('<path d="M80 62Q34 60 14-4q26 34 72 38z" fill="#dcd1b7"/><path d="M80 62Q42 58 22 22q24 28 62 30z" fill="#9c8f76"/><path d="M30 18l-7 8M42 28l-7 12M56 34l-5 16M70 36l-3 20" stroke="#7d715a" stroke-width="2"/>') + '<path d="M60 86Q60 22 120 18t60 68l-16 2q-44-20-88 0z" fill="#7d868b"/><path d="M120 18q60 4 60 68l-16 2q-20-10-44-10z" fill="#50595f"/><path d="M78 50q6-18 28-24" stroke="#c6ced1" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M111 18h18l4 92-13 14-13-14z" fill="#98a2a6"/><path d="M120 18h9l4 92-13 14z" fill="#6c767b"/><path d="M120 28l-5 10 5 10 5-10zM120 52l-5 10 5 10 5-10z" fill="none" stroke="#3f484d" stroke-width="1.800"/><path d="M60 86q60-28 120 0l-3 12q-57-25-114 0z" fill="#aeb6b8"/><g fill="#4b5459"><circle cx="72" cy="88" r="2.500"/><circle cx="88" cy="82" r="2.500"/><circle cx="152" cy="82" r="2.500"/><circle cx="168" cy="88" r="2.500"/></g>',
  capuche: double('<path d="M121 20C104 18 92 24 84 32L42 6C36 42 40 70 44 96 36 140 44 182 62 212L86 196C66 166 60 118 72 88 84 64 104 58 121 58z" fill="#34363f"/><path d="M84 32C66 48 54 72 50 104M52 22C50 48 52 70 56 88M50 120C46 150 52 178 64 200" fill="none" stroke="#14151a" stroke-width="3"/><path d="M86 196C66 166 60 118 72 88 84 64 104 58 121 58" fill="none" stroke="#b98c43" stroke-width="2.500"/><path d="M98 30C80 42 68 58 62 78" stroke="#5d606d" stroke-width="2" fill="none"/>') + '<path d="M120 44l5 7-5 7-5-7z" fill="#d9ab52"/>'
};

let numero = 0;
/** humeur : calme, joie, triste. a : { genre, pelage, yeux, coupe, cape, coiffe }, valeurs inconnues ignorées. */
function guide(humeur = 'calme', a = {}) {
  const clef = (t, k, d) => Object.hasOwn(t, k) ? k : d;
  const genre = clef(GENRES, a.genre, 'homme'), femme = genre === 'femme', p = PELAGES[clef(PELAGES, a.pelage, 'roux')], y = YEUX[clef(YEUX, a.yeux, 'ambre')], coupe = clef(COUPES, a.coupe, 'courte');
  const cape = clef(COULEURS, a.cape, 'grenat'), coiffe = clef(COIFFES, a.coiffe, ''), [c1, c2] = COULEURS[cape], T = TRAITS[genre], u = 'k' + ++numero, [fur1, fur2] = poilsDe(genre), joie = humeur === 'joie', triste = humeur === 'triste';
  const sombre = p.motif === 'masque', [derriere, devant] = coiffure(coupe, femme, p, coiffe);
  const oreille = `<path d="${T.oreille}" fill="url(#${u}${sombre ? 'm' : 'p'})"/><path d="${T.oreille}" fill="none" stroke="${p.f}" stroke-width="2"/><path d="${T.conque}" fill="url(#${u}o)"/>
    <path d="${femme ? 'M72 84q-6-20-4-34 4 18 10 30-3-18-1-28 4 18 8 26' : 'M64 86q-8-22-7-38 5 20 12 34-4-20-2-31 5 20 11 28'}" fill="none" stroke="${p.v}" stroke-width="2.200" stroke-linecap="round" opacity=".85"/>
    <path d="${femme ? 'M54 14q-2-8-6-12 8 2 11 14zM54 18q-5-5-10-6 7-1 11 4z' : 'M43 16q-3-10-8-14 10 3 14 16zM43 22q-6-6-12-7 8-2 13 4z'}" fill="${p.m}"/>`;
  const yeux = cote => {
    const [i1, i2] = cote && y[3] ? [y[3], y[4]] : [y[1], y[2]];
    if (joie) return `<path d="${femme ? 'M70 108q4-4 5-4 16-18 35 8' : 'M71 110q18-19 38 4'}" fill="none" stroke="#1b100b" stroke-width="${femme ? 4.5 : 5}" stroke-linecap="round"/>${femme ? '<path d="M75 104l-8-4M79 100l-6-6" stroke="#1b100b" stroke-width="2.500" stroke-linecap="round"/>' : ''}<path d="M78 117q14-7 26-1" fill="none" stroke="${p.v}" stroke-width="2.500" opacity=".5"/>`;
    return `<path d="${T.oeil}" fill="#150c08" stroke="#150c08" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#${u}y)"><path d="${T.oeil}" fill="#e9dcc0"/><circle cx="89" cy="${femme ? 104 : 105}" r="${femme ? 13 : 12}" fill="${i2}"/><circle cx="89" cy="${femme ? 105 : 106}" r="${femme ? 9.5 : 8.5}" fill="${i1}"/><path d="M89 94v5M89 112v6M79 106h4M95 106h5M82 99l3 3M96 99l-3 3M82 113l3-3M96 113l-3-3" stroke="${i2}" stroke-width="1.300"/><ellipse cx="89" cy="106" rx="${femme ? 3.4 : 2.7}" ry="9" fill="#0c0705"/><path d="M68 92q22-10 44 22l-2-24-30-8z" fill="#0c0705" opacity=".4"/><circle cx="${cote ? 93 : 85}" cy="101" r="3" fill="#fff"/><circle cx="${cote ? 86 : 93}" cy="111" r="1.400" fill="#fff" opacity=".8"/>${triste ? `<path d="M64 84h50v30Q90 100 64 106z" fill="${p.b}"/>` : ''}</g>
      <path d="${triste ? 'M68 105Q90 100 111 115' : T.paupiere}" fill="none" stroke="#150c08" stroke-width="${femme ? 3.6 : 3}" stroke-linecap="round"/>${femme && !triste ? '<path d="M76 94l-8-8M82 90l-5-9" stroke="#150c08" stroke-width="2.200" stroke-linecap="round"/>' : ''}<path d="M76 ${femme ? 118 : 116}q14 7 28 2" fill="none" stroke="${p.v}" stroke-width="2.500" stroke-linecap="round" opacity=".6"/>`;
  };
  const sourcil = triste ? '<path d="M72 96Q88 86 104 82" ' : femme ? '<path d="M74 86Q90 76 106 92" ' : '<path d="M70 91Q88 80 108 99" ';
  const visage = cote => `<path d="${T.tete}" fill="url(#${u}p)"/><g clip-path="url(#${u}t)">
    <path d="M121 40C104 44 92 60 90 84 104 88 114 100 121 118z" fill="${p.c}" opacity=".4"/><path d="M62 92Q66 120 92 136 78 150 84 172L40 160z" fill="${p.c}" opacity=".28"/>
    ${motifs(p, cote).replace('#MASQUE', `#${u}q`)}
    <path d="${fur1}" stroke="${p.c}" stroke-width="1.300" stroke-linecap="round" opacity=".6"/><path d="${fur2}" stroke="${p.f}" stroke-width="1.300" stroke-linecap="round" opacity=".6"/>
    <path d="M121 160Q96 176 80 158L70 190H121z" fill="${p.f}" opacity=".35"/></g>
    <path d="M110 92Q104 108 108 126L121 130V84z" fill="${sombre ? p.m : p.c}" opacity=".5"/><path d="M111 90Q104 106 107 122" fill="none" stroke="${p.f}" stroke-width="2" opacity=".6"/>
    <path d="${T.museau}" fill="${sombre ? p.m : p.v}" ${sombre ? 'opacity=".82"' : ''}/><path d="M104 136l-7 7M101 143l-8 5M100 151l-7 4M103 158l-5 6M109 163l-3 7M115 166l-1 7" stroke="${p.f}" stroke-width="1.200" stroke-linecap="round" opacity=".45"/>
    ${sourcil}fill="none" stroke="${p.m}" stroke-width="${femme ? 3 : 4.5}" stroke-linecap="round" opacity=".7"/><path d="M107 118q-7 8-9 17" fill="none" stroke="${p.m}" stroke-width="3" stroke-linecap="round" opacity=".75"/>${yeux(cote)}
    <g fill="${p.m}"><circle cx="104" cy="146" r="1.300"/><circle cx="109" cy="150" r="1.300"/><circle cx="101" cy="152" r="1.300"/><circle cx="107" cy="156" r="1.300"/></g>
    <g fill="none" stroke="#fffaf0" stroke-width="1.300" stroke-linecap="round" opacity=".9"><path d="M102 145Q76 134 44 138M101 150Q72 146 40 154M103 155Q78 158 50 174M72 82Q64 70 54 66"/></g>`;
  const ombre = `<path d="${T.tete}" fill="#140a14" opacity=".2"/>`;
  const nez = `<path d="M120 124q-9 0-15 3 1 8 8 12l7 5 7-5q7-4 8-12-6-3-15-3z" fill="${p.n}"/><path d="M110 127q8-2 14 0-6 3-13 3z" fill="#fff" opacity=".32"/><path d="M110 134q3-3 6 1M130 134q-3-3-6 1" fill="none" stroke="#150b09" stroke-width="2.200" stroke-linecap="round"/>`;
  const bouche = joie ? '<path d="M120 144v5q-10 5-18 1 5 19 18 20 13-1 18-20-8 4-18-1z" fill="#3c1214"/><path d="M111 161q9-6 18 0-4 8-9 9-5-1-9-9z" fill="#c9666a"/><path d="M106 152l4 9 3-9zM134 152l-4 9-3-9z" fill="#fffaf0"/>'
    : `<path d="${triste ? 'M120 144v7Q110 150 103 158M120 151q10-1 17 7' : 'M120 144v7q-8 9-19 3M120 151q8 9 19 3'}" fill="none" stroke="#24120d" stroke-width="2.800" stroke-linecap="round"/>${triste ? '' : '<path d="M108 156l2.500 6 2.500-6zM132 156l-2.500 6-2.500-6z" fill="#fffaf0"/>'}`;
  const bijoux = femme ? `${double('<circle cx="61" cy="66" r="5" fill="none" stroke="#e5b85c" stroke-width="2.500"/><path d="M61 71v7" stroke="#e5b85c" stroke-width="1.500"/><path d="M61 77l4 6-4 8-4-8z" fill="#4fa3a8"/>')}` : '<g fill="none" stroke="#e5b85c" stroke-width="3"><circle cx="47" cy="50" r="7"/><circle cx="50" cy="66" r="6"/><circle cx="54" cy="80" r="5"/></g>';
  const broderie = Array.from({ length: femme ? 6 : 7 }, (_, i) => { const k = i / (femme ? 5 : 6), x = femme ? 92 - 8 * Math.sin(k * 2.6) : 88 - 14 * Math.sin(k * 2.2), yb = 222 + k * 64; return `M${arr(x)} ${arr(yb)}l4 5-4 5-4-5z`; }).join('');
  const corps = `${double(`<path d="${T.cape}" fill="url(#${u}c)"/><path d="${femme ? 'M60 230Q52 258 52 292M76 222Q66 256 68 292M48 244Q42 266 42 292' : 'M48 226Q36 256 36 292M66 216Q54 252 54 292M34 246Q26 270 26 292'}" fill="none" stroke="${c2}" stroke-width="3.500" opacity=".85"/><path d="${femme ? 'M66 226Q58 256 60 292' : 'M57 220Q44 254 45 292'}" fill="none" stroke="#fff" stroke-width="1.500" opacity=".16"/>${cape === 'ecailles' ? `<g fill="none" stroke="#8ba095" stroke-width="1.600" opacity=".75">${[0, 1, 2, 3].map(i => `<path d="M${(femme ? 58 : 46) - i * 4} ${230 + i * 16}q6 11 12 0 6 11 12 0 6 11 12 0"/>`).join('')}</g>` : ''}`)}
    ${double(`<path d="${T.cou}" fill="${p.b}"/><path d="${T.cou}" fill="#140a08" opacity=".35"/><path d="M104 190l4 12M110 188l3 16M117 190l1 18M98 188l4 10" stroke="${p.v}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`)}
    ${femme
      ? `${double(`<path d="M92 208Q100 236 121 240V292H84Q80 246 92 208z" fill="url(#${u}u)"/><path d="M92 208Q100 236 121 240" fill="none" stroke="#e5b85c" stroke-width="2.500"/>`)}<path d="M112 250l16 10M128 250l-16 10M112 264l16 10M128 264l-16 10M112 278l16 10M128 278l-16 10" stroke="#d8c49a" stroke-width="2"/><path d="M120 244v48" stroke="#120c09" stroke-width="2"/>`
      : `${double(`<path d="M90 204L121 234V292H84z" fill="url(#${u}u)"/><path d="M90 204L121 234" stroke="#8a6a3a" stroke-width="3"/><path d="M96 232l16 14M94 246l18 14M92 260l20 14" stroke="#120c09" stroke-width="1.500" opacity=".6"/>`)}<path d="M84 218l62 74h14L92 208z" fill="#4c3322"/><path d="M86 216l64 76M94 212l66 78" stroke="#8a6a3a" stroke-width="1" stroke-dasharray="4 3"/><path d="M78 268h84v13H78z" fill="#241811"/><path d="M109 263h22v23h-22z" fill="#c99a45"/><path d="M114 268h12v13h-12z" fill="#241811"/><path d="M109 263h22" stroke="#f3d992" stroke-width="1.500"/>`}
    ${double(`<path d="${broderie}" fill="#d9ab52" opacity=".9"/>`)}`;
  const col = femme ? `${double(`<path d="M121 226C102 222 94 208 92 192 74 198 58 208 52 222l8 2-4 8 11-3v9l10-7 3 9 8-9 6 8 7-9 8 8 6-7 6 6z" fill="${p.motif === 'uni' ? '#e8dfce' : '#d9d1c2'}"/><path d="M68 210l-6 12M78 204l-4 16M86 202l0 18M94 210l3 14M102 218l4 10" stroke="#8d8374" stroke-width="1.500" stroke-linecap="round"/>`)}`
    : `${double(`<path d="M121 232C104 226 92 212 88 190 66 196 44 208 36 222l11 1-6 11 14-4-1 12 13-9 3 12 10-12 7 11 8-12 9 10 7-10 10 8z" fill="#75685a"/><path d="M121 232C104 226 96 216 92 204 80 208 70 216 66 226l12-2 2 10 10-8 8 10 8-9 7 8 8-5z" fill="#4c433a"/><path d="M62 206l-8 14M72 202l-5 16M80 198l-2 16M50 216l-5 8M90 208l2 14M100 220l3 10M84 204l-2 12" stroke="#a89a87" stroke-width="1.600" stroke-linecap="round"/>`)}`;
  const agrafe = `<path d="M94 204Q120 ${femme ? 244 : 236} 146 204" fill="none" stroke="#c99a45" stroke-width="2" stroke-dasharray="3 1.500"/><path d="M120 ${femme ? 214 : 210}l13 15-13 15-13-15z" fill="#d9ab52" stroke="#7a5522" stroke-width="1.500"/><circle cx="120" cy="${femme ? 229 : 225}" r="8" fill="#2a1c15"/><path d="M123 ${femme ? 222.5 : 218.5}a7 7 0 1 0 0 13 8.500 8.500 0 0 1 0-13z" fill="#f3e3b0"/>`;
  const grad = (id, l, o = 'x2="0" y2="1"') => `<linearGradient id="${u}${id}" ${o}>${l.map(([t, c]) => `<stop offset="${t}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  return `<svg class="guide ${humeur}" viewBox="0 -12 240 289" role="img" aria-label="Khajiit, ${femme ? 'femme' : 'homme'}, ${p.nom.toLowerCase()}, ${joie ? 'l\'air ravi' : triste ? 'l\'air désolé' : 'l\'air attentif'}">
<defs>${grad('p', [[0, p.c], [.45, p.b], [1, p.f]])}${grad('m', [[0, p.m], [1, p.b]])}${grad('o', [[0, '#6b3a35'], [1, '#d99c8c']])}${grad('c', [[0, c1], [1, c2]])}${grad('u', [[0, '#4a3526'], [1, '#1d140e']])}${sombre ? `<radialGradient id="${u}q"><stop offset=".35" stop-color="${p.m}"/><stop offset="1" stop-color="${p.m}" stop-opacity="0"/></radialGradient>` : ''}
<clipPath id="${u}t"><path d="${T.tete}"/></clipPath><clipPath id="${u}y"><path d="${T.oeil}"/></clipPath></defs>
${coiffe === 'capuche' ? '' : derriere}<g transform="translate(0 -14)">${corps}${col}${agrafe}</g>${double(oreille)}${bijoux}${visage(0)}${miroir(visage(1) + ombre)}${nez}${bouche}${devant}${coiffe ? `<g ${femme ? 'transform="translate(8.400 4) scale(.93)"' : ''}>${COIFFES[coiffe]}</g>` : ''}</svg>`;
}
