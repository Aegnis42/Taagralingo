// La Voie des Lunes : chemin, leçons, révision, grimoire, boutique.
{
const $ = id => document.getElementById(id);
const ech = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?:;…]/g, ' ').replace(/\s+/g, ' ').trim();
const melange = a => { const t = [...a]; for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; } return t; };
const majuscule = s => s[0].toUpperCase() + s.slice(1);

// ───────── Progression (gardée dans le navigateur) ─────────
const CLE = 'voie-des-lunes';
/** Ne garde que des valeurs saines : la progression peut venir d'un code collé ou du serveur. */
function nettoyer(d) {
  const o = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, n = (x, defaut = 0) => Number.isFinite(x) ? Math.max(0, Math.round(x)) : defaut;
  const nombres = x => Object.fromEntries(Object.entries(o(x)).filter(([, v]) => Number.isFinite(v)));
  d = o(d);
  const eus = [...new Set(Array.isArray(d.achats) ? d.achats : [])], achats = [...A_VENDRE.filter(e => !e[2]).map(e => e[0]), ...eus.filter(x => A_VENDRE.some(e => e[0] === x))];
  const rendu = eus.reduce((t, x) => t + (Object.hasOwn(REPRIS, x) ? REPRIS[x] : 0), 0), allure = apparence(d);
  if (allure.coupe && !achats.includes(allure.coupe)) allure.coupe = 'B14';
  if (allure.coiffe && !achats.includes(allure.coiffe)) allure.coiffe = 'FB18';
  for (const [t, n] of Object.entries(allure.robes)) if (!achats.includes(`${t}-${n}`)) delete allure.robes[t];
  return { fait: nombres(d.fait), coffres: nombres(d.coffres), jours: nombres(d.jours), rates: nombres(d.rates), pieces: n(d.pieces) + rendu, rendu: n(d.rendu) + rendu, xp: n(d.xp), but: [15, 30, 60].includes(d.but) ? d.but : 30,
    discret: d.discret === true, ...allure,
    son: d.son !== false, micro: d.micro !== false, achats: [...new Set(achats)], atouts: ATOUTS.map(a => a[0]).filter(x => Array.isArray(d.atouts) && d.atouts.includes(x)),
    total: nombres(d.total), succes: nombres(d.succes), quetes: Object.fromEntries(Object.entries(nombres(d.quetes)).filter(([k]) => k.startsWith(jour()))), auj: { ...nombres(d.auj), d: typeof d.auj?.d === 'string' ? d.auj.d : '' } };
}
/** Réunit deux progressions (deux appareils) sans rien perdre de ce qui est acquis. */
function fusion(a, b) {
  a = nettoyer(a); b = nettoyer(b);
  const max = (x, y) => { const r = { ...x }; for (const k in y) r[k] = Math.max(r[k] || 0, y[k]); return r; };
  return { ...a, fait: max(a.fait, b.fait), coffres: max(a.coffres, b.coffres), jours: max(a.jours, b.jours), rates: max(a.rates, b.rates), pieces: Math.max(a.pieces, b.pieces), rendu: Math.max(a.rendu, b.rendu), xp: Math.max(a.xp, b.xp), atouts: ATOUTS.map(x => x[0]).filter(x => a.atouts.includes(x) || b.atouts.includes(x)),
    total: max(a.total, b.total), succes: max(a.succes, b.succes), quetes: max(a.quetes, b.quetes), auj: a.auj.d === b.auj.d ? { ...max(a.auj, b.auj), d: a.auj.d } : a.auj.d > b.auj.d ? a.auj : b.auj, achats: [...new Set([...a.achats, ...b.achats])], but: b.but, son: b.son, micro: b.micro, discret: b.discret, ...(b.genre ? { genre: b.genre, tete: b.tete, pelage: b.pelage, yeux: b.yeux, coupe: b.coupe, coiffe: b.coiffe, teinte: b.teinte, robes: { ...a.robes, ...b.robes }, iris: { ...a.iris, ...b.iris } } : {}) };
}
/** Habits de l'ancien personnage, repris par le marchand : leur prix est rendu une fois, à la lecture. */
const REPRIS = { turquoise: 40, safran: 70, nuit: 100, ombre: 150, ecailles: 200, royale: 300, bandeau: 30, fleurs: 50, turban: 60, sorcier: 120, capuche: 140, casque: 180, couronne: 250, pendants: 50, plumes: 70, chainette: 110, septum: 40, cacheoeil: 90, foulard: 100, lunettes: 120, peinture: 40, tatouage: 130, crocs: 60, perles: 80, amulette: 160 };
/** Atouts : [id, branche, nom, effet]. Le second de chaque branche demande le premier. Un point par niveau gagné. */
const ATOUTS = [['vigueur', 'Corps', 'Vigueur', 'Une vie de plus à chaque leçon'], ['ours', 'Corps', "Cœur d'ours", 'Encore une vie de plus'],
  ['flair', 'Esprit', 'Flair', 'Une fois par leçon, écarte des mauvaises réponses'], ['elan', 'Esprit', 'Élan', "Double l'expérience des enchaînements"],
  ['negoce', 'Bourse', 'Négoce', "Un quart d'or en plus à chaque leçon"], ['tresor', 'Bourse', 'Main heureuse', "15 pièces de plus par coffre"],
  ['feu', 'Veille', 'Feu de camp', 'Un jour manqué par semaine ne casse plus ta série'], ['aube', 'Veille', "Premier rayon", "10 d'expérience en plus pour la première leçon du jour"]];
const lireInvite = () => { try { return nettoyer(JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { return nettoyer(); } };
let P = lireInvite();
const compte = creerComptes({
  lire: () => P, poser: p => { P = p ? nettoyer(p) : lireInvite(); }, fusion,
  vide: () => { try { localStorage.removeItem(CLE); } catch (e) { /* tant pis */ } },
  change: quoi => { majCompte(); if (quoi === 'compte' ? compte.pret : compte.etat === 'ok') chargerClasse(); if (quoi === 'compte' && compte.pret) rafraichirParole(); // le studio dépend du compte
    if (quoi === 'compte' && !S && !$('vue').contains(document.activeElement?.closest?.('form'))) afficher(); }
});
const garder = () => { if (compte.noter()) return; try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) { /* tant pis */ } };
function jour(d = 0) { const t = new Date(); t.setDate(t.getDate() + d); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; }
/** Jours de suite. Avec l'atout Feu de camp, un jour manqué isolé est pardonné tous les sept jours joués. */
function serie() {
  let n = 0, d = P.jours[jour()] ? 0 : -1, depuis = 7;
  for (;;) {
    if (P.jours[jour(d)]) { n++; depuis++; d--; }
    else if (atout('feu') && depuis >= 7 && P.jours[jour(d - 1)]) { depuis = 0; d--; }
    else return n;
  }
}

// ───────── Niveaux, quêtes du jour, hauts faits ─────────
const atout = id => P.atouts.includes(id);
/** Le niveau 2 demande 40 points d'expérience, puis chaque niveau 10 de plus que le précédent. */
function niveau(xp = P.xp) { let n = 1, cout = 40; while (xp >= cout) { xp -= cout; n++; cout += 10; } return { n, dans: xp, cout }; }
const TITRES = ['Patte novice', 'Patte agile', 'Compagnon de route', 'Griffe des sables', 'Voix de la caravane', 'Ombre des dunes', 'Œil du désert', 'Mémoire du clan', 'Danse des lunes', 'Crinière'];
const titre = n => TITRES[Math.min(TITRES.length, Math.ceil(n / 2)) - 1];
const points = () => Math.max(0, Math.min(ATOUTS.length, niveau().n - 1) - P.atouts.length);
/** Compte pour aujourd'hui et pour toujours. haut : garde le meilleur score au lieu d'ajouter. */
function compter(quoi, v = 1, haut = false) {
  if (P.auj.d !== jour()) P.auj = { d: jour() };
  for (const o of [P.auj, P.total]) o[quoi] = haut ? Math.max(o[quoi] || 0, v) : (o[quoi] || 0) + v;
}
const QUETES = [['xp', "Gagne 40 points d'expérience", 40], ['haltes', 'Termine 2 leçons', 2], ['justes', 'Donne 25 bonnes réponses', 25], ['parfaits', 'Termine une leçon sans faute', 1], ['combo', 'Enchaîne 8 bonnes réponses', 8], ['revisions', 'Fais une révision', 1]];
const PRIME = 15;
/** Trois quêtes par jour, les mêmes pour tous. */
function quetesDuJour() {
  const n = Math.floor(Date.parse(jour()) / 864e5), q = [n % 6, (n + 1 + (n / 6 | 0) % 2) % 6, (n + 4) % 6];
  return q.map(i => { const [id, texte, but] = QUETES[i], fait = id === 'xp' ? P.jours[jour()] || 0 : P.auj.d === jour() ? P.auj[id] || 0 : 0; return { id, texte, but, fait: Math.min(but, fait) }; });
}
// Les leçons vont par ciels de douze : rien d'autre ne dépend de leur nombre.
const PAR_CIEL = 12, NB_CIELS = Math.ceil(LECONS.length / PAR_CIEL), LES_CIELS = typeof CIELS === 'undefined' ? [] : CIELS; // CIELS : [nom, ce qu'on y apprend], dans lecons.js
const nomCiel = k => LES_CIELS[k]?.[0] ?? `Ciel ${k + 1}`, sousCiel = k => LES_CIELS[k]?.[1] ?? '';
const cielDe = c => Math.floor(c / PAR_CIEL), duCiel = k => LECONS.map((_, c) => c).filter(c => cielDe(c) === k);
const RANGS = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième'], ROMAINS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const complete = c => !!P.fait[c + 'e'], completes = () => LECONS.filter((_, c) => complete(c)).length, combatsGagnes = k => duCiel(k).filter(complete).length;
const SUCCES = [['pas', 'Premiers pas', 'Termine une leçon', () => Object.keys(P.fait).length > 0], ['parfait', 'Sans une éraflure', 'Termine une leçon sans faute', () => P.total.parfaits > 0],
  ['combo', 'Langue déliée', 'Enchaîne 12 bonnes réponses', () => P.total.combo >= 12], ['loup', 'Premier sang', 'Remporte un combat', () => completes() > 0],
  ['six', 'À mi-ciel', 'Remporte 6 combats', () => completes() >= 6], ['dragon', 'Tueur de dragon', `Bats le ${adversaire(PAR_CIEL - 1)[1]}`, () => complete(PAR_CIEL - 1)],
  // « ciel » garde son nom d'origine : ceux qui l'ont gagné à douze leçons le conservent.
  ['ciel', NB_CIELS > 1 ? 'Premier ciel complet' : 'Ciel complet', `Remporte les ${duCiel(0).length} combats${NB_CIELS > 1 ? ' du premier ciel' : ''}`, () => combatsGagnes(0) === duCiel(0).length],
  ...Array.from({ length: NB_CIELS - 1 }, (_, i) => [`ciel${i + 2}`, nomCiel(i + 1), `Remporte les ${duCiel(i + 1).length} combats du ${RANGS[i + 1] ?? `${i + 2}e`} ciel`, () => combatsGagnes(i + 1) === duCiel(i + 1).length]),
  ...(NB_CIELS > 1 ? [['firmament', 'Firmament', `Remporte les ${LECONS.length} combats`, () => completes() === LECONS.length]] : []),
  ['cent', 'Cent bonnes réponses', 'Donne 100 bonnes réponses', () => P.total.justes >= 100], ['mille', 'Mille bonnes réponses', 'Donne 1 000 bonnes réponses', () => P.total.justes >= 1000],
  ['trois', 'Trois nuits', 'Joue 3 jours de suite', () => serie() >= 3], ['sept', 'Sept nuits', 'Joue 7 jours de suite', () => serie() >= 7], ['lune', 'Une lune entière', 'Joue 30 jours de suite', () => serie() >= 30],
  ['voix', 'Voix du désert', 'Prononce 10 fois juste au micro', () => P.total.voix >= 10], ['quetes', 'Parole tenue', 'Accomplis 10 quêtes', () => P.total.quetes >= 10],
  ['podium', 'Sur le podium', 'Entre dans les 3 premiers de la semaine, à 3 joueurs au moins', () => classe?.moi?.rang <= 3 && classe.nombre >= 3],
  ['niveau', 'Griffe confirmée', 'Atteins le niveau 10', () => niveau().n >= 10], ['garde', 'Garde-robe', 'Achète 5 coiffures', () => TOUTES_COUPES.filter(x => x[2] && P.achats.includes(x[0])).length >= 5]];
let classe = null; // dernier classement reçu
/** Bandeau à la manière du jeu, un à la fois. */
const file = [];
function annoncer(petit, grand) {
  file.push([petit, grand]);
  if (file.length > 1) return;
  (function suivant() {
    if (!file.length) return;
    if (S && !S.fin) return void setTimeout(suivant, 500); // jamais par-dessus un exercice
    $('annonces').innerHTML = `<div><small>${ech(file[0][0])}</small>${ech(file[0][1])}</div>`;
    setTimeout(() => { file.shift(); $('annonces').innerHTML = ''; suivant(); }, 3400);
  })();
}
/** Verse les primes des quêtes finies et note les nouveaux hauts faits. */
function bilan() {
  for (const q of quetesDuJour()) {
    const cle = `${jour()}:${q.id}`;
    if (q.fait < q.but || P.quetes[cle]) continue;
    P.quetes[cle] = 1; P.pieces += PRIME; compter('quetes');
    annoncer(`Quête accomplie, ${PRIME} pièces d'or`, q.texte);
  }
  for (const [id, nom, , test] of SUCCES) if (!P.succes[id] && test()) { P.succes[id] = 1; annoncer('Haut fait', nom); }
}

// ───────── Chemin : chaque leçon devient plusieurs haltes ─────────
const utile = ([ta, fr]) => !/^-|\/|…/.test(ta) && !/^conditionnel/.test(fr) && norm(ta) !== norm(fr);
const LOT = 8;
const faireChemin = () => LECONS.flatMap((l, c) => {
  const lots = Math.min(3, Math.ceil(l.voc.filter(utile).length / LOT)); // trois haltes de mots au plus : une constellation n'a que sept étoiles
  return [...Array.from({ length: lots }, (_, i) => ({ id: `${c}m${i}`, c, type: 'mots', i, lots, nom: lots > 1 ? `Les mots, ${i + 1} sur ${lots}` : 'Les mots' })),
    { id: `${c}p`, c, type: 'phrases', nom: 'Les phrases' }, ...(parole.voix ? [{ id: `${c}v`, c, type: 'voix', nom: 'La prononciation' }] : []), { id: `${c}e`, c, type: 'epreuve', nom: "L'épreuve" }];
});
let CHEMIN = faireChemin();
const halte = id => CHEMIN.find(h => h.id === id);
const suivante = () => CHEMIN.find(h => !P.fait[h.id] && !(h.type === 'voix' && P.fait[h.c + 'e'])); // la prononciation, ajoutée après coup, ne fait pas reculer
// Une épreuve est toujours ouverte : la réussir valide toute l'étape.
const ouverte = h => h.type === 'epreuve' || P.fait[h.id] || h === suivante() || (h.type === 'voix' && P.fait[h.c + 'p']);

const DICO = [...new Map(LECONS.flatMap(l => l.voc.filter(utile)).map(v => [norm(v[0]), v])).values()];
const GLOSE = new Map(DICO.map(([t, f]) => [norm(t), f]));
const phrases = l => [...l.ex, ...l.oral.map(([f, t]) => [t, f])].filter(([t]) => !t.includes('…')).map(([t, f]) => [t, f.replace(/\s*\(.*?\)/g, '')]);
const jetons = s => s.split(/\s+/).map(x => x.replace(/^[«.,!?:;]+|[».,!?:;]+$/g, '')).filter(Boolean);

// ───────── Fabrication des exercices ─────────
const LIBRES = ['revision', 'voix']; // séries sans vies ni halte
const dicible = t => !/[\/…(]|^-/.test(t);
const memeSon = t => parole.sons(t).replace(/-/g, '');
const auMicro = () => parole.micro && P.micro;
function ecoute(v, parmi) {
  const pris = new Set([memeSon(v[0])]), o = [v[0]];
  for (const [t] of [...melange(parmi), ...melange(DICO)]) if (o.length < 4 && dicible(t) && !pris.has(memeSon(t))) { pris.add(memeSon(t)); o.push(t); }
  const m = melange(o);
  return { k: 'choix', titre: 'Qu\'entends-tu ?', oral: v[0], dit: v[0], dtTa: true, o: m, a: m.indexOf(v[0]), mot: v[0], sens: v[1] };
}
function dictee(x) {
  const e = ordre(x, true), mots = jetons(x[0]), pris = new Set(mots.map(memeSon));
  return { ...e, titre: 'Reconstitue ce que tu entends', oral: x[0], dtTa: true, sens: x[1], tuiles: e.tuiles.filter(t => mots.some(m => norm(m) === norm(t)) || !pris.has(memeSon(t))) };
}
const parler = ([ta, fr], mot) => ({ k: 'parler', titre: mot ? 'Prononce ce mot' : 'Prononce cette phrase', dit: ta, sens: fr, mot: mot ? ta : undefined });
function fabriquerVoix(voc, ph) { // les mots de deux sons sont trop courts pour être jugés au micro
  const v = melange(voc.filter(x => dicible(x[0]) && memeSon(x[0]).length > 2)), p = melange(ph.filter(x => dicible(x[0]) && jetons(x[0]).length > 1 && jetons(x[0]).length < 7)), m = auMicro();
  const bloc = (i) => v.length ? [v[i % v.length]] : [];
  return [...bloc(0).map(x => ecoute(x, voc)), ...bloc(0).map(x => m ? parler(x, true) : ecoute(x, voc)), ...bloc(1).map(x => ecoute(x, voc)), ...bloc(1).map(x => m ? parler(x, true) : ecoute(x, voc)), ...p.slice(0, 1).map(dictee),
    ...bloc(2).map(x => m ? parler(x, true) : ecoute(x, voc)), ...p.slice(0, 1).filter(() => m).map(x => parler(x)), ...bloc(3).map(x => ecoute(x, voc)), ...p.slice(1, 2).map(dictee), ...p.slice(1, 2).filter(() => m).map(x => parler(x))];
}
function leurres(mot, cote, n, parmi) {
  const vus = new Set([norm(mot[cote])]), r = [];
  for (const v of [...melange(parmi), ...melange(DICO)]) {
    if (r.length === n) break;
    if (norm(v[0]) === norm(mot[0]) || norm(v[1]) === norm(mot[1]) || vus.has(norm(v[cote]))) continue;
    vus.add(norm(v[cote])); r.push(v[cote]);
  }
  return r;
}
function choixMot(v, versTa, parmi) {
  const cote = versTa ? 0 : 1, o = melange([v[cote], ...leurres(v, cote, 3, parmi)]);
  return { k: 'choix', titre: versTa ? 'Comment le dit-on en ta\'agra ?' : 'Que veut dire ce mot ?', dit: v[1 - cote], dtTa: !versTa, o, a: o.indexOf(v[cote]), mot: v[0] };
}
const ecrire = v => ({ k: 'ecrire', titre: 'Écris-le en ta\'agra', dit: v[1], bonne: v[0], mot: v[0] });
/** Noms propres (liste PROPRES de lecons.js) : leur majuscule reste sur les tuiles, même en tête de phrase et avec un suffixe (Elsweyrali).
 *  Un mot que le vocabulaire écrit en minuscules reste un nom commun, même s'il commence comme un nom propre (alkoshpal, le jour d'Alkosh). */
const PROPRE = new RegExp(`^(${(typeof PROPRES === 'undefined' || !PROPRES.length ? ['Elsweyr', 'Zakhar'] : PROPRES).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
const COMMUNS = new Set(LECONS.flatMap(l => l.voc).map(v => v[0]).filter(t => t === t.toLowerCase())), propre = m => PROPRE.test(m) && !COMMUNS.has(m.toLowerCase());
function ordre([ta, fr], versTa) {
  const bonne = versTa ? ta : fr, mots = jetons(bonne), pris = new Set(mots.map(norm));
  const reserve = versTa ? DICO.map(v => v[0]) : LECONS.flatMap(phrases).flatMap(p => jetons(p[1]));
  const intrus = [...new Set(melange(reserve).map(x => x.replace(/ \?$/, '')).filter(x => !/\s/.test(x)).map(x => x.toLowerCase()))].filter(x => !pris.has(x)).slice(0, mots.length > 4 ? 2 : 3);
  return { k: 'ordre', titre: versTa ? 'Traduis en ta\'agra' : 'Traduis en français', dit: versTa ? fr : ta, dtTa: !versTa, bonne, tuiles: melange([...mots.map(m => /^[A-ZÉÀ]/.test(m) && mots.indexOf(m) > 0 || propre(m) ? m : m.toLowerCase()), ...intrus]) };
}
const paires = l => { const p = l.filter((v, i) => l.findIndex(w => w[1] === v[1]) === i).slice(0, 5); return { k: 'paires', titre: 'Associe les paires', l: p, g: melange(p.map((_, i) => i)), d: melange(p.map((_, i) => i)) }; };

function fabriquer(h) {
  const l = LECONS[h.c], voc = l.voc.filter(utile), q = [];
  if (h.type === 'mots') {
    const taille = Math.ceil(voc.length / h.lots), lot = voc.slice(h.i * taille, (h.i + 1) * taille), moitie = Math.ceil(lot.length / 2);
    for (const g of [lot.slice(0, moitie), lot.slice(moitie)].filter(x => x.length)) {
      q.push({ k: 'neufs', titre: 'De nouveaux mots', l: g });
      q.push(...melange(g).map(v => choixMot(v, false, lot)), ...melange(g).slice(0, 2).map(v => choixMot(v, true, lot)));
    }
    if (lot.length > 2) q.push(paires(melange(lot)));
    if (parole.voix) q.push(...melange(lot.filter(v => dicible(v[0]))).slice(0, 2).map(v => ecoute(v, lot)));
    q.push(...melange(lot).slice(0, 3).map(ecrire));
  } else if (h.type === 'phrases') {
    const p = phrases(l);
    q.push({ k: 'regle', titre: l.t, h: l.body, table: l.table, dialogue: l.dialogue });
    q.push(...l.ex.map(([t, f]) => [t, f.replace(/\s*\(.*?\)/g, '')]).filter(x => jetons(x[1]).length > 1).slice(0, 3).map(x => ordre(x, false)));
    q.push(...melange(p.filter(x => jetons(x[0]).length > 1)).slice(0, 6).map(x => ordre(x, true)));
  } else if (h.type === 'voix') {
    q.push(...fabriquerVoix(voc, phrases(l)));
  } else {
    q.push(...l.quiz.map(([t, o, a]) => { const m = melange(o.map((_, i) => i)); return { k: 'choix', titre: 'Réponds à la question', dit: t, o: m.map(i => o[i]), a: m.indexOf(a) }; })); // réponses mélangées à chaque fois
    q.push(...melange(phrases(l).filter(x => jetons(x[0]).length > 1)).slice(0, 4).map(x => ordre(x, true)), ...melange(voc).slice(0, 2).map(ecrire));
  }
  return q;
}
function fabriquerVoixLibre() {
  const c = new Set(CHEMIN.filter(h => P.fait[h.id]).map(h => h.c)), l = LECONS.filter((_, i) => c.has(i) || (!c.size && !i));
  return fabriquerVoix(l.flatMap(x => x.voc.filter(utile)), l.flatMap(phrases));
}
function fabriquerRevision() {
  const vus = [...new Map(CHEMIN.filter(h => P.fait[h.id]).flatMap(h => LECONS[h.c].voc.filter(utile)).map(v => [v[0], v])).values()];
  const base = vus.length ? vus : LECONS[0].voc.filter(utile);
  const choisis = melange(base).sort((a, b) => (P.rates[b[0]] || 0) - (P.rates[a[0]] || 0)).slice(0, 9);
  return [...choisis.slice(0, 4).map(v => choixMot(v, true, base)), paires(choisis.slice(4)), ...choisis.slice(4).map(v => choixMot(v, false, base)), ...choisis.slice(0, 4).map(ecrire)];
}

// ───────── Sons ─────────
let audio;
function son(ok, notes) {
  if (!P.son) return;
  try {
    audio ??= new AudioContext();
    (notes || (ok ? [523, 784] : [220, 165]).map(f => ok ? f * 2 ** (Math.min(S?.combo || 0, 12) / 24) : f)).forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .24); });
  } catch (e) { /* pas de son */ }
}

// ───────── Leçon ─────────
let S = null; // { id, q, n (réussis), vies, fautes, r (réponse en cours), v (verdict), fin }
const VIES = 5, ESSAIS = 3;
let lu = null; // exercice dont l'audio a déjà été lu tout seul
function commencer(id) {
  S = { id, q: id === 'revision' ? fabriquerRevision() : id === 'voix' ? fabriquerVoixLibre() : fabriquer(halte(id)), n: 0, vies: VIES + atout('vigueur') + atout('ours'), fautes: 0, combo: 0, meilleur: 0, flair: atout('flair'), r: {}, v: null, fin: null };
  lu = null; $('annonces').innerHTML = '';
  if (S.q.some(e => e.k === 'parler')) parole.preparer();
  dessinerLecon(); instantane();
}
const prete = e => e.k === 'neufs' || e.k === 'regle' || (e.k === 'choix' && S.r.c !== undefined) || (e.k === 'ordre' && S.r.m?.length) || (e.k === 'ecrire' && S.r.t?.trim()) || (e.k === 'parler' && S.r.essais >= ESSAIS) || false;

function valider() {
  const e = S.q[0];
  if (S.v) return avancer();
  if (!prete(e)) return;
  if (e.k === 'neufs' || e.k === 'regle') return avancer(true);
  if (e.k === 'parler') return avancer(true); // trois essais : on continue, sans perdre de vie
  let ok, note = '';
  if (e.k === 'choix') ok = S.r.c === e.a;
  if (e.k === 'ordre') ok = norm(S.r.m.map(i => e.tuiles[i]).join(' ')) === jetons(e.bonne).map(norm).join(' ');
  if (e.k === 'ecrire') {
    const a = norm(S.r.t), b = norm(e.bonne);
    ok = a === b || a.replace(/['\s]/g, '') === b.replace(/['\s]/g, '');
    if (ok && a !== b) note = `Attention à l'écriture : ${e.bonne}`;
  }
  if (ok && e.oral) note = e.sens;
  S.v = { ok, note, bonne: (e.k === 'choix' ? e.o[e.a] : e.bonne) + (e.oral ? ` (${e.sens})` : '') };
  if (e.mot) { P.rates[e.mot] = Math.max(0, (P.rates[e.mot] || 0) + (ok ? -1 : 2)); garder(); }
  if (ok) reussite(); else { S.fautes++; S.combo = 0; if (!LIBRES.includes(S.id)) S.vies--; }
  son(ok); dessinerLecon(); instantane();
}
function reussite() { S.combo++; S.meilleur = Math.max(S.meilleur, S.combo); compter('justes'); compter('combo', S.combo, true); garder(); }
/** Atout Flair : retire deux mauvaises réponses, ou une seule s'il n'y a que trois choix. */
function flairer() {
  const e = S.q[0]; if (!S.flair || S.v || e.k !== 'choix') return;
  S.flair = false;
  S.r.ote = melange(e.o.map((_, i) => i).filter(i => i !== e.a)).slice(0, e.o.length > 3 ? 2 : 1);
  if (S.r.ote.includes(S.r.c)) delete S.r.c;
  dessinerLecon(); instantane();
}
function avancer(libre) {
  const e = S.q.shift();
  if (libre || S.v?.ok) S.n++; else S.q.push(e); // une erreur revient à la fin
  S.r = {}; S.v = null;
  if (S.vies <= 0) S.fin = { perdu: true };
  else if (!S.q.length) terminer();
  dessinerLecon(); instantane();
}
function terminer() {
  const h = halte(S.id), parfait = !S.fautes, premier = !P.jours[jour()], avant = niveau().n;
  const elan = Math.floor(S.meilleur / 5) * (atout('elan') ? 4 : 2);
  const xp = (h?.type === 'epreuve' ? 20 : 10) + (parfait ? 5 : 0) + elan + (premier && atout('aube') ? 10 : 0);
  const pieces = Math.round((h && !P.fait[h.id] ? 10 : 4) * (atout('negoce') ? 1.25 : 1));
  P.xp += xp; P.pieces += pieces; P.jours[jour()] = (P.jours[jour()] || 0) + xp;
  if (h) { P.fait[h.id] = 1; if (h.type === 'epreuve') CHEMIN.filter(x => x.c === h.c).forEach(x => { P.fait[x.id] = 1; }); }
  compter('haltes'); if (parfait) compter('parfaits'); if (S.id === 'revision') compter('revisions');
  bilan(); garder();
  const n = niveau().n;
  S.fin = { xp, pieces, parfait, combo: S.meilleur, serie: premier ? serie() : 0, niveau: n > avant ? n : 0, vaincu: h?.type === 'epreuve' ? h.c : undefined };
  if (n > avant) son(true, [262, 392, 523, 659, 784]);
}
function quitter() { const h = halte(S.id), fini = S.fin && !S.fin.perdu; if (h) ciel = fini && P.fait[h.c + 'e'] && P.coffres[h.c] ? null : h.c; S = null; parole.taire(); parole.finir(); $('lecon').hidden = true; document.body.classList.remove('en-lecon'); instantane(); afficher(); if (h) $('ciel')?.scrollIntoView(); }

/** Mots que le juge compare au mot attendu : ceux de sa leçon, puis des leçons voisines (le serveur n'en lit que 300). */
function rivaux(mot) {
  const c = Math.max(0, LECONS.findIndex(l => l.voc.some(v => v[0] === mot)));
  const proches = LECONS.map((_, i) => i).sort((a, b) => Math.abs(a - c) - Math.abs(b - c));
  return [...new Set(proches.flatMap(i => LECONS[i].voc.filter(utile).map(v => v[0]).filter(dicible)))].slice(0, 300);
}
/** Enregistre, fait juger, puis montre les mots justes et les mots à reprendre. */
async function parlerMaintenant() {
  const e = S.q[0], s = S, la = () => S === s && s.q[0] === e && !s.v;
  if (s.r.etat === 'ecoute') return parole.finir();
  if (s.r.etat) return;
  s.r = { ...s.r, etat: 'ecoute', msg: '', mots: null }; dessinerLecon();
  let msg = '', d = null;
  try {
    const audio = await parole.enregistrer(n => $('micro')?.style.setProperty('--n', n));
    if (!la()) return;
    if (!audio) msg = 'Je n\'ai rien entendu. Rapproche-toi du micro et réessaie.';
    else { s.r.etat = 'analyse'; dessinerLecon(); d = await parole.juger(e.dit, audio, e.mot ? rivaux(e.mot) : []); }
  } catch (x) {
    msg = x.name === 'NotAllowedError' ? 'Le micro est bloqué. Autorise-le dans ton navigateur, puis réessaie.' : x.name === 'NotFoundError' ? 'Aucun micro trouvé sur cet appareil.' : x.message;
  }
  if (!la()) return;
  s.r.etat = '';
  if (d && !d.entendu) msg = 'Je n\'ai pas reconnu de paroles. Réessaie un peu plus fort.';
  else if (d) {
    s.r.mots = d.mots; s.r.essais = (s.r.essais || 0) + 1;
    if (e.mot) { P.rates[e.mot] = Math.max(0, (P.rates[e.mot] || 0) + (d.ok ? -1 : s.r.essais === 1 ? 1 : 0)); garder(); }
    if (d.ok) { reussite(); compter('voix'); garder(); }
    if (d.ok) s.v = { ok: true, note: d.mots.every(m => m[1]) ? e.sens : 'Presque parfait : les mots en rouge sont à soigner.' };
    else msg = s.r.essais >= ESSAIS ? 'Pas encore tout à fait. Tu peux réessayer, ou continuer.' : 'Pas encore. Écoute le modèle, puis réessaie.';
    son(d.ok);
  }
  s.r.msg = msg; dessinerLecon(); instantane();
}
/** « Je ne peux pas parler / écouter maintenant » : retire ces exercices de la série. */
function dispenser(quoi) {
  parole.finir(); parole.taire();
  S.q = S.q.filter(e => quoi === 'parler' ? e.k !== 'parler' : e.k !== 'parler' && !e.oral);
  S.r = {}; S.v = null;
  if (!S.q.length) { if (!S.n) return quitter(); terminer(); }
  dessinerLecon(); instantane();
}
const boutonSon = t => parole.voix && dicible(t) ? `<button type="button" class="hp" data-hp="${ech(t)}" aria-label="Écouter ${ech(t)}">${ico('hp')}</button>` : '';
const boutonsSon = t => `<span class="ecouter"><button type="button" class="btn" data-hp="${ech(t)}">${ico('hp')}Écouter</button><button type="button" class="btn doux" data-hp="${ech(t)}" data-lent="1">Lentement</button></span>`;
const dispense = q => `<button type="button" class="lien" data-a="sans-${q}">Je ne peux pas ${q === 'parler' ? 'parler' : 'écouter'} maintenant</button>`;

const avecGloses = t => t.split(/(\s+)/).map(m => { const g = GLOSE.get(norm(m)); return g ? `<button type="button" class="glose" data-g="${ech(m.replace(/[.,!?]/g, ''))} : ${ech(g)}">${ech(m)}</button>` : `<span class="ta">${ech(m)}</span>`; }).join('');
const enCombat = () => halte(S?.id)?.type === 'epreuve';
const bulle = (e, humeur) => `<div class="bulle">${enCombat() ? bete(halte(S.id).c, S.v ? (S.v.ok ? 'touche' : 'attaque') : '') : guide(humeur, P)}${e.oral && !S.v ? boutonsSon(e.oral) + '</div>' + dispense('ecouter') : `<p>${e.dtTa ? boutonSon(e.dit) : ''}${e.dtTa && e.k === 'ordre' && !e.oral ? avecGloses(e.dit) : e.dtTa ? `<span class="ta">${ech(e.dit)}</span>` : ech(majuscule(e.dit))}</p></div>`}`;

function corps(e) {
  const humeur = S.v ? (S.v.ok ? 'joie' : 'triste') : 'calme', fige = S.v ? 'disabled' : '';
  if (e.k === 'neufs') return `<div class="neufs">${e.l.map(([t, f]) => `<div><span class="ta">${boutonSon(t)}${ech(t)}</span><span>${ech(f)}</span></div>`).join('')}</div>`;
  if (e.k === 'parler') {
    const r = S.r, mots = r.mots ? r.mots.map(([m, j]) => `<span class="${j ? 'juste' : 'rate'}">${ech(m)}</span>`).join(' ') : ech(e.dit), etat = r.etat || '';
    return `<div class="bulle">${guide(humeur, P)}<p><span class="ta">${mots}</span><small>${ech(parole.sons(e.dit))}</small><small>${ech(e.sens)}</small></p></div><div class="oral">${boutonsSon(e.dit)}<button type="button" id="micro" class="${etat}" data-a="micro" ${S.v || etat === 'analyse' ? 'disabled' : ''}>${ico('voix')}<b>${etat === 'ecoute' ? 'Je t\'écoute…' : etat === 'analyse' ? 'J\'analyse…' : r.essais ? 'Réessayer' : 'Parler'}</b></button><p class="sens" role="status">${ech(r.msg || (r.essais ? '' : 'Ta voix est analysée par le site, puis oubliée.'))}</p>${S.v ? '' : dispense('parler')}</div>`;
  }
  if (e.k === 'regle') return `<div class="regles">${e.h.map(b => `<p>${b}</p>`).join('')}${tableau(e)}</div>`;
  if (e.k === 'choix') return bulle(e, humeur) + `<div class="choix">${e.o.map((x, i) => `<button type="button" id="c${i}" data-c="${i}" ${fige || (S.r.ote?.includes(i) ? 'disabled' : '')} aria-pressed="${S.r.c === i}" class="${S.v ? (i === e.a ? 'bon' : i === S.r.c ? 'faux' : '') : S.r.c === i ? 'pris' : S.r.ote?.includes(i) ? 'ote' : ''}"><kbd>${i + 1}</kbd>${ech(x)}</button>`).join('')}</div>${S.flair && !S.v ? '<button type="button" class="lien" data-a="flair">Utiliser ton flair</button>' : ''}`;
  if (e.k === 'paires') {
    const f = S.r.f || [], b = (i, cote) => `<button type="button" id="p${cote}${i}" data-p="${cote}${i}" ${f.includes(i) ? 'disabled' : ''} class="${f.includes(i) ? 'bon' : S.r.non?.includes(cote + i) ? 'faux' : S.r.s === cote + i ? 'pris' : ''}">${ech(e.l[i][cote === 'g' ? 0 : 1])}</button>`;
    return `<div class="paires">${e.g.map((i, n) => b(i, 'g') + b(e.d[n], 'd')).join('')}</div>`;
  }
  if (e.k === 'ordre') { const m = S.r.m || [];
    return bulle(e, humeur) + (e.dtTa && !e.oral ? '<p class="sens" id="sens" aria-live="polite">Touche un mot souligné pour voir son sens.</p>' : '') + `<div class="ligne" aria-label="Ta réponse">${m.map((i, n) => `<button type="button" class="tuile" id="r${n}" data-r="${n}" ${fige}>${ech(e.tuiles[i])}</button>`).join('')}</div><div class="banque">${e.tuiles.map((t, i) => `<button type="button" class="tuile ${m.includes(i) ? 'vide' : ''}" id="t${i}" data-t="${i}" ${fige}>${ech(t)}</button>`).join('')}</div>`; }
  return bulle(e, humeur) + `<input id="ecrit" aria-label="Ta réponse en ta'agra" placeholder="Ta réponse en ta'agra" autocomplete="off" autocapitalize="off" spellcheck="false" value="${ech(S.r.t || '')}" ${fige}>`;
}
const tableau = l => (l.table ? `<table>${l.table.map(([f, t]) => `<tr><td>${ech(f)}</td><td class="ta">${ech(t)}</td></tr>`).join('')}</table>` : '') + (l.dialogue ? `<table>${l.dialogue.map(([q, t, f]) => `<tr><td>${ech(q)}</td><td><span class="ta">${ech(t)}</span><br>${ech(f)}</td></tr>`).join('')}</table>` : '');

function dessinerLecon() {
  const focus = document.activeElement?.id, z = $('lecon');
  z.hidden = false; document.body.classList.add('en-lecon');
  if (S.fin) {
    const f = S.fin;
    const n = niveau(), combat = f.vaincu ?? (f.perdu && enCombat() ? halte(S.id).c : undefined);
    z.classList.remove('combat');
    z.innerHTML = `<div></div><div class="lc"><div class="fin">${combat === undefined ? guide(f.perdu ? 'triste' : 'joie', P) : bete(combat, f.perdu ? '' : 'vaincu')}${f.perdu
      ? `<h1>${combat === undefined ? 'La caravane fait demi-tour' : 'Tu bats en retraite'}</h1><p>Tu n'as plus de vies. Relis les mots dans le grimoire ou retente ta chance tout de suite.</p>`
      : `<h1>${combat !== undefined ? `${adversaire(combat)[1]}, ${adversaire(combat)[2] === 'f' ? 'vaincue' : 'vaincu'}` : f.parfait ? 'Sans une faute' : 'Étoile allumée'}</h1><div class="gains"><div><b>${f.xp}</b>expérience</div><div><b>${f.pieces}</b>pièces d'or</div>${f.combo > 4 ? `<div><b>${f.combo}</b>coups d'affilée</div>` : ''}${f.serie ? `<div><b>${f.serie}</b>jour${f.serie > 1 ? 's' : ''} de suite</div>` : ''}</div>
      ${f.niveau ? `<div class="montee"><b>Niveau ${f.niveau}</b><p>${titre(f.niveau)}${points() ? `. Tu as ${points()} point${points() > 1 ? 's' : ''} d'atout à placer.` : ''}</p></div>` : `<div style="width:100%"><div class="jauge" style="margin:0 auto 8px"><i style="width:${n.dans / n.cout * 100}%"></i></div><p class="sens">Niveau ${n.n}, encore ${n.cout - n.dans} points avant le suivant</p></div>`}`}</div></div>
      <div class="lf"><div>${f.perdu ? '<button type="button" class="btn doux" data-a="quitter">Retour au ciel</button><button type="button" class="btn" data-a="refaire">Réessayer</button>' : `${f.niveau && points() ? '<button type="button" class="btn doux" data-a="atouts">Choisir un atout</button>' : '<p></p>'}<button type="button" class="btn" data-a="quitter" id="valider">Reprendre la route</button>`}</div></div>`;
    z.querySelector('.btn:last-child').focus(); return;
  }
  const e = S.q[0], v = S.v, part = S.n / (S.n + S.q.length) * 100;
  const jauge = (nom, genre, l) => `<div class="jauge ${genre}" role="progressbar" aria-label="${nom}" aria-valuenow="${Math.round(l)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${l}%"></i></div>`;
  z.classList.toggle('combat', enCombat());
  z.innerHTML = `<div class="lh"><button type="button" data-a="sortir" aria-label="Quitter la leçon">${ico('fermer')}</button>${enCombat() ? `<div class="adversaire">${adversaire(halte(S.id).c)[1]}${jauge("Santé de l'adversaire", 'sang', 100 - part - (v?.ok ? 100 / (S.n + S.q.length) : 0))}</div>` : jauge('Avancement', '', Math.max(3, part))}${LIBRES.includes(S.id) ? '' : `<span class="sante" aria-label="${S.vies} vies restantes">${ico('vie')}${S.vies}</span>`}</div>
  <div class="lc"><div><div class="titre"><h2>${ech(e.titre)}</h2>${S.combo > 2 ? `<span class="combo ${v?.ok ? 'neuf' : ''}">${S.combo} d'affilée</span>` : ''}</div>${corps(e)}</div></div>
  <div class="lf ${v ? (v.ok ? 'bon' : 'faux') : ''}"><div><p role="status">${v ? (v.ok ? `<strong>${enCombat() ? 'Touché !' : 'Bien vu !'}</strong>${ech(v.note)}` : `<strong>Pas tout à fait</strong>Réponse : ${ech(v.bonne)}`) : ''}</p>${e.k === 'paires' ? '' : `<button type="button" class="btn ${v && !v.ok ? 'rouge' : ''}" id="valider" data-a="valider" ${v || prete(e) ? '' : 'disabled'}>${v || ['neufs', 'regle', 'parler'].includes(e.k) ? 'Continuer' : 'Vérifier'}</button>`}</div></div>`;
  if (lu !== e) { lu = e; parole.taire(); if ((e.oral || e.k === 'parler') && !v) parole.lire(e.oral || e.dit); }
  if (v || e.k === 'neufs' || e.k === 'regle') $('valider').focus({ preventScroll: true });
  else if (e.k === 'ecrire') $('ecrit').focus();
  else if (focus) $(focus)?.focus({ preventScroll: true });
}

function toucherPaire(p) {
  const e = S.q[0], r = S.r, i = +p.slice(1); r.non = null;
  if (!r.s || r.s[0] === p[0]) r.s = p;
  else if (+r.s.slice(1) === i) { r.f = [...(r.f || []), i]; r.s = null; son(true); if (r.f.length === e.l.length) return avancer(true); }
  else { r.non = [r.s, p]; r.s = null; S.fautes++; S.combo = 0; son(false); }
  dessinerLecon(); instantane();
}
$('lecon').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !S) return;
  const d = b.dataset;
  if (d.hp) parole.lire(d.hp, !!d.lent);
  else if (d.a === 'micro') parlerMaintenant();
  else if (d.a?.startsWith('sans-')) dispenser(d.a.slice(5));
  else if (d.a === 'valider') valider();
  else if (d.a === 'quitter') quitter();
  else if (d.a === 'atouts') { quitter(); location.hash = 'heros'; }
  else if (d.a === 'flair') flairer();
  else if (d.a === 'refaire') commencer(S.id);
  else if (d.a === 'sortir') demander('Quitter la leçon ?', '<p>Les réponses de cette leçon seront perdues.</p>', [['Continuer la leçon', ''], ['Quitter', 'doux', quitter]]);
  else if (d.g) $('sens').textContent = d.g;
  else if (S.v) return;
  else if (d.c) { S.r.c = +d.c; dessinerLecon(); instantane(); }
  else if (d.p) toucherPaire(d.p);
  else if (d.t) { if (!S.r.m?.includes(+d.t)) { S.r.m = [...(S.r.m || []), +d.t]; dessinerLecon(); instantane(); } }
  else if (d.r) { S.r.m.splice(+d.r, 1); dessinerLecon(); instantane(); }
});
$('lecon').addEventListener('input', ev => { if (ev.target.id === 'ecrit') { S.r.t = ev.target.value; $('valider').disabled = !S.r.t.trim(); instantane(); } });
addEventListener('keydown', ev => {
  if (!S || S.fin || $('boite').open || ev.ctrlKey || ev.metaKey) return;
  if (ev.key === 'Enter' && (ev.target.id === 'ecrit' || ev.target === document.body)) { ev.preventDefault(); valider(); }
  else if (S.q[0].k === 'choix' && !S.v && S.q[0].o[+ev.key - 1] && !S.r.ote?.includes(+ev.key - 1)) { S.r.c = +ev.key - 1; dessinerLecon(); $('valider').focus(); }
});

// ───────── Boîte de dialogue ─────────
function demander(titre, html, boutons) {
  const b = $('boite');
  b.innerHTML = `<h3>${titre}</h3>${html}<div class="rang">${boutons.map(([t, c], i) => `<button type="button" class="btn ${c}" data-b="${i}">${t}</button>`).join('')}</div>`;
  b.onclick = ev => { const i = ev.target.closest('[data-b]')?.dataset.b; if (i === undefined) return; if (boutons[i][2]?.() !== false) b.close(); };
  if (!b.open) b.showModal();
}
$('sauvegarde').addEventListener('click', () => {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(P))));
  demander('Ta progression', `<p>Copie ce code pour la garder ou la reprendre sur un autre appareil. Pour en restaurer une, remplace-le par ton code.</p><textarea id="code" aria-label="Code de progression" spellcheck="false">${code}</textarea><p id="codeinfo" role="status"></p>`, [
    ['Copier', '', () => { $('code').select(); navigator.clipboard?.writeText($('code').value).then(() => { $('codeinfo').textContent = 'Code copié.'; }, () => { $('codeinfo').textContent = 'Copie refusée : sélectionne le texte et copie-le à la main.'; }); return false; }],
    ['Restaurer', 'doux', () => {
      try {
        const d = JSON.parse(decodeURIComponent(escape(atob($('code').value.trim()))));
        const objets = ['fait', 'coffres', 'jours', 'rates'].every(k => d[k] && typeof d[k] === 'object');
        if (!objets || !Number.isFinite(d.pieces) || !Number.isFinite(d.xp) || !Array.isArray(d.achats)) throw 0;
        P = nettoyer(d);
        garder(); afficher();
      } catch (e) { $('codeinfo').textContent = 'Ce code n\'est pas valide.'; return false; }
    }], ['Fermer', 'doux']]);
});

// ───────── Pages ─────────
let ciel = null; // constellation affichée ; null : celle d'un coffre à ouvrir, sinon de la prochaine leçon
const plaque = () => { const n = niveau(); return `<div class="plaque"><span><small>${compte.nom ? 'Nom' : 'Rang'}</small>${compte.nom ? ech(compte.nom) : titre(n.n)}</span><span><small>Niveau</small>${n.n}<span class="jauge" role="img" aria-label="${n.dans} points sur ${n.cout} avant le niveau suivant"><i style="width:${n.dans / n.cout * 100}%"></i></span></span>${compte.nom ? `<span class="rang-joueur"><small>Rang</small>${titre(n.n)}</span>` : ''}</div>`; };
const COURTS = { phrases: 'Phrases', voix: 'Voix', epreuve: 'Combat', coffre: 'Coffre' };
const haltes = c => [...CHEMIN.filter(h => h.c === c), { id: 'coffre' + c, c, type: 'coffre', nom: 'Le coffre' }];
const gagnee = h => h.type === 'coffre' ? !!P.coffres[h.c] : !!P.fait[h.id];
const miniature = c => `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="silhouette" d="${constellation(c)[1]}" vector-effect="non-scaling-stroke"/>${constellation(c)[2].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.300" fill="${complete(c) ? '#ffe2a6' : '#dbe9f0'}"/>`).join('')}</svg>`;
/** Constellation montrée quand on choisit un ciel : la prochaine leçon si elle s'y trouve, sinon son premier combat à gagner. */
const entree = k => { const l = duCiel(k), ici = suivante()?.c; return l.includes(ici) ? ici : l.find(c => !complete(c)) ?? l[0]; };
/** Le choix du ciel : une pastille par ciel, puis le nom et l'avancée de celui qu'on regarde. */
function lesCieux(k) {
  if (NB_CIELS < 2) return '';
  const pastille = i => { const n = combatsGagnes(i), t = duCiel(i).length; return `<button type="button" id="voute-${i}" data-ciel="${entree(i)}" aria-pressed="${i === k}" class="${n === t ? 'fait' : ''}" aria-label="${ech(nomCiel(i))}, ${n} combat${n > 1 ? 's' : ''} sur ${t}">${ROMAINS[i] ?? i + 1}</button>`; };
  return `<div class="cieux"><div class="pastilles" role="group" aria-label="Choisir un ciel">${Array.from({ length: NB_CIELS }, (_, i) => pastille(i)).join('')}</div><p><strong>${ech(nomCiel(k))}</strong><span>${sousCiel(k) ? `${ech(sousCiel(k))}, ` : ''}<b>${combatsGagnes(k)} combat${combatsGagnes(k) > 1 ? 's' : ''} sur ${duCiel(k).length}</b></span></p></div>`;
}
function leCiel() {
  const ici = suivante(), attend = LECONS.findIndex((_, i) => complete(i) && !P.coffres[i]), c = ciel ?? (attend >= 0 ? attend : ici?.c ?? 0), hs = haltes(c), pts = etoiles(c, hs.length), l = LECONS[c], n = hs.filter(gagnee).length, N = LECONS.length, [nom, trace, astres] = constellation(c);
  const fils = hs.slice(1).map((h, i) => `<path class="fil ${gagnee(h) && gagnee(hs[i]) ? 'vif' : ''}" d="M${pts[i]}L${pts[i + 1]}" vector-effect="non-scaling-stroke"/>`).join('');
  const noeuds = hs.map((h, i) => {
    const coffre = h.type === 'coffre', fait = gagnee(h), ok = coffre ? complete(c) : ouverte(h), court = h.type === 'mots' ? (h.lots > 1 ? `Mots ${h.i + 1}` : 'Mots') : COURTS[h.type];
    return `<button type="button" class="noeud ${fait ? 'fait' : ok ? '' : 'ferme'} ${h === ici ? 'ici' : ''}" id="n-${h.id}" data-n="${h.id}" style="left:${pts[i][0]}%;top:${pts[i][1]}%" aria-label="${ech(h.type === 'epreuve' ? `Combat : ${adversaire(c)[1]}` : h.nom)}${fait ? ', terminé' : ok ? '' : ', fermé'}" ${ok && !(coffre && fait) ? '' : 'aria-disabled="true"'}><b>${ico(fait && !coffre ? 'coche' : ok || coffre ? h.type : 'cadenas')}</b>${court}</button>`;
  }).join('');
  // Les voisines passent d'une constellation à l'autre à travers tous les ciels ; la rangée ne montre que le ciel regardé.
  return `${nebuleuse(c)}${plaque()}${lesCieux(cielDe(c))}<div class="voute"><button type="button" class="voisine" data-ciel="${(c + N - 1) % N}" aria-label="Constellation précédente">${miniature((c + N - 1) % N)}</button>
    <div class="figure"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="silhouette" d="${trace}" vector-effect="non-scaling-stroke"/>${fils}<path class="astre" d="${astres.filter(p => !pts.includes(p)).map(p => `M${p}h0`).join('')}" vector-effect="non-scaling-stroke"/></svg>${noeuds}</div>
    <button type="button" class="voisine" data-ciel="${(c + 1) % N}" aria-label="Constellation suivante">${miniature((c + 1) % N)}</button></div>
    <div class="legende"><h2 class="num">${ech(l.t)} <b>${n}/${hs.length}</b></h2><p>${nom}. ${l.but}</p><a class="lien" href="#regle-${c + 1}">Lire les règles</a></div>
    <div class="rangee">${duCiel(cielDe(c)).map(i => { const h = haltes(i); return `<button type="button" data-ciel="${i}" id="ciel-${i}" aria-pressed="${i === c}" aria-label="${ech(constellation(i)[0])}, ${ech(LECONS[i].t)}">${constellation(i)[0]}<span class="mini"><i style="width:${h.filter(gagnee).length / h.length * 100}%"></i></span></button>`; }).join('')}</div>`;
}
/** Centre la constellation choisie dans la rangée du bas, sans bouger la page. */
function centrerRangee() { const b = document.querySelector('.rangee [aria-pressed=true]'), z = b?.parentElement; if (z) z.scrollLeft = b.offsetLeft - z.offsetLeft - (z.clientWidth - b.clientWidth) / 2; }
function choisirCiel(c, focus) { const z = document.querySelector('.rangee')?.scrollLeft; ciel = c; $('ciel').innerHTML = leCiel(); document.querySelector('.rangee').scrollLeft = z; centrerRangee(); (typeof focus === 'string' ? $(focus) : document.querySelectorAll('.voisine')[focus])?.focus({ preventScroll: true }); }
function pageChemin() {
  const ici = suivante(), faits = CHEMIN.filter(h => P.fait[h.id]).length, xpJour = P.jours[jour()] || 0;
  const sem = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i - 6); return `<span class="${P.jours[jour(i - 6)] ? 'fait' : ''}">${ico('feu')}${'DLMMJVS'[d.getDay()]}</span>`; }).join('');
  return `<div class="hero">${decor()}<div><div class="mot"><h1>Apprends à parler comme un Khajiit</h1><p>${faits ? `${faits} étoile${faits > 1 ? 's' : ''} allumée${faits > 1 ? 's' : ''} sur ${CHEMIN.length}. La caravane t'attend près du feu.` : `Allume les étoiles des ${LECONS.length} constellations et apprends le ta'agra, quelques minutes par jour.`}</p>
    <button type="button" class="btn" data-n="${ici ? ici.id : 'revision'}" id="reprendre">${!ici ? 'Réviser' : faits ? 'Reprendre la route' : 'Prendre la route'}</button>${P.genre ? '' : '<a class="btn doux" href="#apparence">Créer mon Khajiit</a>'}</div>${guide('calme', P)}</div></div>
  <section class="ciel" id="ciel" aria-label="Constellations">${leCiel()}</section>
  <div class="panneaux"><div class="carte"><h3>Quêtes du jour</h3>${quetesDuJour().map(q => `<div class="quete ${q.fait >= q.but ? 'fait' : ''}"><i></i><span>${q.texte}</span><b>${q.fait >= q.but ? 'Accomplie' : `${q.fait}/${q.but}`}</b></div>`).join('')}<p class="sens">${PRIME} pièces d'or par quête. Elles changent chaque nuit.</p></div>
    <div class="carte"><h3>Objectif du jour</h3><div class="jauge or"><i style="width:${Math.min(100, xpJour / P.but * 100)}%"></i></div><p>${Math.min(xpJour, P.but)} sur ${P.but} points d'expérience${xpJour >= P.but ? ', objectif atteint' : ''}</p>
    <label for="but">Mon rythme <select id="but">${[[15, 'Tranquille'], [30, 'Régulier'], [60, 'Intense']].map(([n, t]) => `<option value="${n}" ${P.but === n ? 'selected' : ''}>${t}, ${n}</option>`).join('')}</select></label><label for="son">Sons <select id="son"><option value="1" ${P.son ? 'selected' : ''}>Activés</option><option value="" ${P.son ? '' : 'selected'}>Coupés</option></select></label>${parole.micro ? `<label for="micro-regl">Micro <select id="micro-regl"><option value="1" ${P.micro ? 'selected' : ''}>Activé</option><option value="" ${P.micro ? '' : 'selected'}>Coupé</option></select></label>` : ''}</div>
    ${compte.serveur ? `<div class="carte"><h3>Classement de la semaine</h3><div id="classe-court">${classeCourt()}</div><a class="lien" href="#classement">Voir tout le classement</a></div>` : ''}
    <div class="carte"><h3>${serie()} jour${serie() > 1 ? 's' : ''} de suite</h3><div class="jours">${sem}</div></div>${parole.studio ? `<div class="carte"><h3>La voix du site</h3><p>${TEXTES.mots.filter(x => enregistre(x[0])).length} mots sur ${TEXTES.mots.length} enregistrés.</p><p style="margin-top:14px"><a class="btn doux" href="#studio">Ouvrir le studio</a></p></div>` : ''}${compte.serveur && !compte.nom ? '<div class="carte"><h3>Garde ta progression</h3><p>Un compte l\'enregistre et te suit sur chaque appareil.</p><p style="margin-top:14px"><a class="btn doux" href="#compte">Créer un compte</a></p></div>' : ''}</div>`;
}
// ───────── Classement de la semaine ─────────
const ligneClasse = (j, portrait) => `<div class="rang-ligne ${j.moi ? 'moi' : ''}"><b>${j.rang}</b>${portrait ? guide('calme', j.allure, true) : ''}<span>${ech(j.nom)}${portrait ? `<small>Niveau ${niveau(Math.min(1e7, Number(j.xp) || 0)).n}</small>` : ''}</span><strong>${j.points}</strong></div>`;
const classeCourt = () => !classe ? '<p class="sens">Chargement…</p>' : classe.erreur ? '<p class="sens">Classement indisponible pour le moment.</p>' : classe.joueurs.length ? classe.joueurs.slice(0, 3).map(j => ligneClasse(j)).join('') + (classe.moi?.rang > 3 ? ligneClasse(classe.moi) : '') : '<p>Personne n\'a encore joué cette semaine. La première place est libre.</p>';
function classeLong() {
  if (!classe || classe.erreur || !classe.joueurs.length) return classeCourt();
  const { joueurs: l, moi, gagnant, reste } = classe, devant = moi && l.find(j => j.rang === moi.rang - 1), j = Math.floor(reste / 86400), h = Math.max(1, Math.floor(reste / 3600));
  const mot = P.discret ? 'Tu as choisi de ne pas apparaître.' : !compte.nom ? 'Crée un compte pour y entrer.' : !moi ? 'Termine une leçon pour y entrer.' : moi.rang === 1 ? 'Tu es en tête. Tiens bon !' : devant ? `Encore ${devant.points - moi.points + 1} points pour passer devant ${ech(devant.nom)}.` : `Tu es à la place ${moi.rang}.`;
  return `<p>${mot} ${j ? `Il reste ${j} jour${j > 1 ? 's' : ''}` : `Il reste ${h} heure${h > 1 ? 's' : ''}`} avant la remise à zéro.</p><div class="rangs">${l.map(x => ligneClasse(x, true)).join('')}${moi?.rang > l.length ? ligneClasse(moi, true) : ''}</div>${gagnant ? `<p class="sens">La semaine passée : ${ech(gagnant.nom)}, avec ${gagnant.points} points.</p>` : ''}`;
}
let demande = 0;
async function chargerClasse() {
  if (!compte.serveur) return;
  const moi = ++demande;
  let d; try { d = await compte.classement(); } catch (e) { d = classe || { erreur: true, joueurs: [] }; }
  if (moi !== demande) return;
  classe = d;
  if ($('classe-court')) $('classe-court').innerHTML = classeCourt();
  if ($('classe-long')) $('classe-long').innerHTML = classeLong();
  if (compte.nom && !P.succes.podium && SUCCES.find(x => x[0] === 'podium')[3]()) { bilan(); garder(); }
}
function pageClassement() {
  return `<div class="page"><h1>Classement</h1><p>Les points d'expérience gagnés depuis lundi. Tout le monde repart de zéro chaque semaine.</p>${compte.serveur ? `<div id="classe-long">${classeLong()}</div>${compte.nom ? `<label class="enchainer"><input type="checkbox" id="visible" ${P.discret ? '' : 'checked'}> Afficher mon nom et mon Khajiit aux autres voyageurs</label>` : '<p style="margin-top:22px"><a class="btn" href="#compte">Créer un compte</a></p>'}` : '<p>Le classement ne marche que si le site est ouvert par son serveur.</p>'}</div>`;
}

// ───────── Apparence ─────────
let onglet = 'corps', rayon = '', essai = null; // essai : coiffure ou robe pas encore achetée, montrée sur le portrait
const ONGLETS = { corps: 'Corps', coupe: 'Coiffure' };
const volets = (l, choisi, data, nom) => `<div class="volets rayons" role="group" aria-label="${nom}">${Object.entries(l).map(([k, t]) => `<button type="button" id="${data}-${k}" data-${data}="${k}" aria-pressed="${choisi === k}">${t}</button>`).join('')}</div>`;
const oeil = (a, b) => `<i style="background:radial-gradient(circle,#0c0705 22%,${a} 26%,${b} 70%)"></i>`;
function pageApparence() {
  const g = P.genre || 'homme', moi = { ...P, genre: g, tete: laTete({ ...P, genre: g }) }, cc = champCoupe(g), e = essai && A_VENDRE.find(x => x[0] === essai);
  const vu = e ? { ...moi, ...porter(e[0], moi) } : moi, robes = ROBES[moi.tete]; // vu : le portrait, article essayé compris
  const coiffures = coiffable(moi), volet = coiffures ? onglet : 'corps';
  const choix = (champ, id, contenu, nom) => `<button type="button" id="ap-${champ}-${id}" data-ap="${champ}" data-v="${id}" aria-pressed="${(champ === 'robe' ? laRobe(vu)[0] : champ === 'iris' ? lIris(moi) : champ === cc ? vu[cc] : moi[champ]) === id}">${contenu}<span>${nom}</span></button>`;
  const aVendre = (id, nom, prix) => P.achats.includes(id) ? nom : `${nom} <b class="prix">${ico('piece')}${prix}</b>`;
  const corps = {
    corps: () => `<h3>Genre</h3><div class="options">${Object.entries(GENRES).map(([k, t]) => choix('genre', k, guide('calme', { ...moi, genre: k }, true), t)).join('')}</div>
    <h3>Tête</h3><div class="options">${Object.entries(lesTetes(g)).map(([k, t]) => choix('tete', k, guide('calme', { ...moi, tete: k }, true), t[0])).join('')}</div>${robes
      ? `<h3>Yeux</h3><div class="options teintes">${choix('iris', '', oeil(...YEUX_DESSINES[moi.tete]), 'Naturels')}${Object.entries(YEUX).map(([k, y]) => choix('iris', k, oeil(y[1], y[2]) + (y[3] ? oeil(y[3], y[4]) : ''), y[0])).join('')}</div>
    <h3>Pelage</h3><div class="options">${robes.map(([n, nom, prix]) => choix('robe', n, guide('calme', { ...moi, robes: { ...moi.robes, [moi.tete]: n } }, true), aVendre(`${moi.tete}-${n}`, nom, prix))).join('')}</div>`
      : `<h3>Yeux</h3><div class="options teintes">${Object.entries(YEUX).map(([k, y]) => choix('yeux', k, oeil(y[1], y[2]) + (y[3] ? oeil(y[3], y[4]) : ''), y[0])).join('')}</div>
    <h3>Pelage</h3><div class="options">${Object.keys(PELAGES).map(k => choix('pelage', k, guide('calme', { ...moi, pelage: k }, true), lePelage({ ...moi, pelage: k })[0])).join('')}</div>`}`,
    coupe: () => `<h3>Couleur</h3><div class="options teintes">${choix('teinte', '', '', 'Comme le pelage')}${TEINTES_POIL.map(([k, nom, f, b, c]) => choix('teinte', k, `<i style="background:linear-gradient(135deg,${c},${b} 55%,${f})"></i>`, nom)).join('')}</div>
    ${Object.entries(lesRayons(g)).map(([r, titre], i) => `<h3>${titre}</h3><div class="options">${i ? '' : choix(cc, '', guide('calme', { ...moi, [cc]: '' }, true), 'Poil ras')}${lesCoupes(g).filter(x => x[3] === r).map(([id, nom, prix]) => choix(cc, id, guide('calme', { ...moi, [cc]: id }, true), aVendre(id, nom, prix))).join('')}</div>`).join('')}`
  }[volet]();
  return `<div class="page apparence"><div class="portrait">${guide('calme', vu)}${e
    ? `<p>${P.pieces < e[2] ? `Il te manque ${e[2] - P.pieces} pièce${e[2] - P.pieces > 1 ? 's' : ''} d'or pour l'acheter.` : `Tu as ${P.pieces} pièces d'or.`}</p><div class="actions"><button type="button" class="btn or" id="ap-acheter" data-achat="${e[0]}" ${P.pieces < e[2] ? 'disabled' : ''}>Acheter ${ico('piece')}${e[2]}</button><button type="button" class="btn doux" id="ap-reposer" data-ap="reposer">Reposer</button></div>`
    : '<button type="button" class="btn doux" id="ap-hasard" data-ap="hasard">Au hasard</button>'}</div><div>
    <h1>Ton Khajiit</h1>${coiffures ? volets(ONGLETS, onglet, 'onglet', "Parties de l'apparence") : '<p class="note">Pas encore de coiffure pour cette tête.</p>'}${corps}</div></div>`;
}
/** Redessine la page sans bouger, et rend le clavier au bouton touché. */
function surPlace(id) { const y = scrollY; afficher(); scrollTo(0, y); $(id)?.focus({ preventScroll: true }); }
/** Le bouton d'un article du marchand dans la page d'apparence. */
const boutonArticle = id => { const r = ROBES_VENDUES.find(x => x[0] === id); return r ? `ap-robe-${id.slice(r[3].length + 1)}` : `ap-${champCoupe(P.genre)}-${id}`; };
function changerApparence(champ, v) {
  if (champ === 'reposer') { const e = essai; essai = null; return surPlace(boutonArticle(e)); }
  const tete = laTete(P), article = champ === 'robe' ? `${tete}-${v}` : champ === champCoupe(P.genre) ? v : '';
  if (article && !P.achats.includes(article)) { essai = article; surPlace(`ap-${champ}-${v}`); if (innerWidth <= 880) document.querySelector('.portrait').scrollIntoView({ block: 'center' }); return; }
  if (champ !== 'teinte' && champ !== 'iris') essai = null; // les couleurs se choisissent aussi pendant un essai
  if (champ === 'hasard') {
    const un = l => l[Math.random() * l.length | 0];
    const genre = un(Object.keys(GENRES)), t = un(Object.keys(lesTetes(genre)));
    if (ROBES[t]) { P.robes = { ...P.robes, [t]: un(ROBES[t].map(r => r[0]).filter(n => P.achats.includes(`${t}-${n}`))) }; P.iris = { ...P.iris, [t]: un(['', '', ...Object.keys(YEUX)]) }; }
    Object.assign(P, { genre, tete: t, pelage: un(Object.keys(PELAGES)), yeux: un(Object.keys(YEUX)), coupe: un(['', ...COUPES.map(c => c[0]).filter(c => P.achats.includes(c))]), coiffe: un(['', ...COUPES_FEMME.map(c => c[0]).filter(c => P.achats.includes(c))]), teinte: un(['', '', ...TEINTES_POIL.map(t => t[0])]) });
  } else if (champ === 'robe') P.robes = { ...P.robes, [tete]: v };
  else if (champ === 'iris') P.iris = { ...P.iris, [tete]: v };
  else { P[champ] = v; P.genre ||= 'homme'; }
  garder(); surPlace(champ === 'hasard' ? 'ap-hasard' : `ap-${champ}-${v}`);
}
function pageHeros() {
  const libres = points(), gagnes = SUCCES.filter(x => P.succes[x[0]]).length, branches = [...new Set(ATOUTS.map(a => a[1]))];
  const bouton = ([id, , nom, effet], i, l) => { const pret = !atout(id) && (!i || atout(l[0][0])); return `${i ? `<span class="lienatout ${atout(id) ? 'vif' : ''}"></span>` : ''}<button type="button" class="atout ${atout(id) ? 'acquis' : pret && libres ? 'libre' : ''}" id="at-${id}" data-atout="${id}" ${pret && libres ? '' : 'aria-disabled="true"'}><b></b><strong>${nom}</strong><span>${effet}${atout(id) ? '<br><span class="ta">Acquis</span>' : ''}</span></button>`; };
  return `<div class="page">${plaque()}<div class="tete" style="margin-top:30px">${guide('calme', P)}<div><h1>Héros</h1><p style="margin-bottom:16px">${GENRES[P.genre || 'homme']}, ${lePelage(P)[0].toLowerCase()}.</p><a class="btn doux" href="#apparence">Changer d'apparence</a></div></div><h2>Atouts</h2><p>Chaque niveau donne un point à placer. ${libres ? `Tu en as ${libres} : touche une étoile bleue.` : P.atouts.length === ATOUTS.length ? 'Tu les as tous.' : `Le prochain est à ${niveau().cout - niveau().dans} points d'expérience.`}</p>
    <div class="atouts">${nebuleuse(1)}${branches.map(b => `<div class="branche"><h3>${b}</h3>${ATOUTS.filter(a => a[1] === b).map(bouton).join('')}</div>`).join('')}</div>
    <h2>Hauts faits ${gagnes}/${SUCCES.length}</h2><div class="faits">${SUCCES.map(([id, nom, comment]) => `<div class="${P.succes[id] ? 'acquis' : ''}">${ico('etoile')}<strong>${nom}</strong><small>${comment}</small></div>`).join('')}</div></div>`;
}
function pageRevision() {
  const durs = DICO.filter(v => P.rates[v[0]] > 0).sort((a, b) => P.rates[b[0]] - P.rates[a[0]]).slice(0, 18);
  return `<div class="page"><div class="tete">${guide('calme', P)}<div><h1>Révision au coin du feu</h1><p>Une leçon courte, sans vies à perdre, qui ramène d'abord les mots que tu as ratés.</p></div></div><button type="button" class="btn" data-n="revision" id="reviser">Lancer une révision</button>${parole.voix ? ' <button type="button" class="btn doux" data-n="voix" id="oral">Travailler ma prononciation</button>' : ''}${parole.studio ? ' <a class="btn doux" href="#studio">Enregistrer ma voix</a>' : ''}
  <h2 style="margin-top:36px">Mots à retravailler</h2>${durs.length ? liste(durs) : '<p>Aucun pour l\'instant. Les mots que tu rates en leçon apparaîtront ici, et disparaîtront quand tu les sauras.</p>'}</div>`;
}
const liste = l => `<div class="mots">${l.map(([t, f]) => `<div><span class="ta">${boutonSon(t)}${ech(t)}</span><span>${ech(f)}</span></div>`).join('')}</div>`;
const SONS = [['a, i, o', 'comme en français', 'gadana'], ['e', 'toujours « é »', 'tonshe'], ['u', '« ou »', 'urada'], ['ay', '« aï »', "dras'kay"], ['aa, ii', 'la même voyelle, tenue plus longtemps', 'jaadi'], ['j', '« dj », ou « j » tout court', 'jer'], ['kh', '« k » soufflé', 'khajiit'], ['q', '« k »', 'qara'], ['sh', '« ch »', 'bishu'], ['th', '« t » soufflé', 'fith'], ['s', 'toujours « ss »', 'yosan'], ['g', 'toujours dur, comme dans « gare »', 'magrus'], ['w', 'comme dans « oui »', 'warith'], ["'", 'une toute petite pause', "da'khe"]];
function pageGrimoire(n) {
  return `<div class="page"><h1>Le grimoire</h1><p>Toutes les règles et tous les mots du voyage, étape par étape.</p><input type="search" id="cherche" placeholder="Chercher un mot, en français ou en ta'agra" aria-label="Chercher un mot"><div id="trouve"></div>
  <div id="chapitres"><details><summary>Prononcer le ta'agra</summary><div><p>Aucun guide officiel n'existe. Voici la convention de ce site, pensée pour un francophone : une lettre, un son, et rien n'est muet.</p><table>${SONS.map(([l, s, m]) => `<tr><td class="ta">${l}</td><td>${s}</td><td><span class="ta">${boutonSon(m)}${m}</span> ${parole.sons(m)}</td></tr>`).join('')}</table><p>Les mots que personne n'a enregistrés sont lus par une voix de synthèse française : le « h » soufflé n'y est pas marqué, et il n'est pas exigé au micro.</p>${parole.studio ? '<p><a class="btn" href="#studio">Enregistrer ma voix</a></p>' : ''}</div></details>${Array.from({ length: NB_CIELS }, (_, k) => `${NB_CIELS > 1 ? `<h2 class="chapitre">${ech(nomCiel(k))}<small>${ech(sousCiel(k))}</small></h2>` : ''}${duCiel(k).map(i => { const ouvert = i + 1 === n || (!n && i === 0); return `<details id="regle-${i + 1}" data-lecon="${i}" ${ouvert ? 'open' : ''}><summary><span class="no">${i + 1}</span>${LECONS[i].t}</summary>${ouvert ? chapitre(i) : ''}</details>`; }).join('')}`).join('')}</div></div>`;
}
/** Règles, mots et exemples d'une leçon. Seul le volet ouvert est écrit avec la page ; les autres le sont à l'ouverture ou pendant les temps morts. */
const chapitre = i => { const l = LECONS[i]; return `<div>${l.body.map(b => `<p>${b}</p>`).join('')}${tableau(l)}${liste(l.voc)}<h3>Exemples</h3>${liste(l.ex)}</div>`; };
const plusTard = window.requestIdleCallback || setTimeout;
/** Écrit les volets encore vides, un par temps mort : la page s'affiche tout de suite et la recherche du navigateur (Ctrl+F) finit par tout trouver. */
function finirGrimoire() {
  const d = [...document.querySelectorAll('#chapitres details[data-lecon]')].find(x => !x.querySelector(':scope > div'));
  if (!d) return;
  d.insertAdjacentHTML('beforeend', chapitre(+d.dataset.lecon)); plusTard(finirGrimoire);
}
function pageBoutique() {
  const moi = { ...P, genre: P.genre || 'homme' }, cc = champCoupe(P.genre), tetes = lesTetes(moi.genre), designs = Object.keys(tetes).filter(t => ROBES[t]), coiffures = coiffable(moi);
  // Les pelages des nouveaux designs ont leur rayon, le premier, là où le genre en a. Les coiffures ne se vendent qu'à une tête qui en porte.
  const rayons = { ...(designs.length ? { pelages: 'Pelages' } : {}), ...(coiffures ? lesRayons(P.genre) : {}) }, leRayon = rayons[rayon] ? rayon : Object.keys(rayons)[0];
  const carte = (id, nom, prix, porte) => {
    const a = P.achats.includes(id);
    return `<div class="carte">${guide('calme', { ...moi, ...porter(id, moi) }, true)}<h3>${nom}</h3><button type="button" class="btn ${a ? 'doux' : 'or'}" id="a-${id}" data-achat="${id}" ${porte || (!a && P.pieces < prix) ? 'disabled' : ''}>${porte || (a ? 'Porter' : `${ico('piece')}${prix}`)}</button></div>`;
  };
  const etal = leRayon === 'pelages'
    ? designs.map(t => `<h3>${tetes[t][0]}</h3><div class="etal">${ROBES[t].map(([n, nom, prix]) => carte(`${t}-${n}`, nom, prix, laTete(moi) === t && laRobe(moi, t)[0] === n && 'Porté')).join('')}</div>`).join('')
    : `<div class="etal">${lesCoupes(P.genre).filter(x => x[3] === leRayon).map(([id, nom, prix]) => carte(id, nom, prix, P[cc] === id && 'Portée')).join('')}</div>`;
  return `<div class="page boutique"><h1>L'étal du marchand</h1><p>${!designs.length ? 'Le marchand coiffe les voyageurs' : coiffures ? 'Le marchand vend pelages et coiffures' : 'Le marchand vend des pelages'} contre les pièces gagnées en chemin. Tu as ${P.pieces} pièce${P.pieces > 1 ? 's' : ''} d'or.${coiffures ? '' : " Il n'a pas encore de coiffure pour ta tête."}</p>${P.rendu ? `<p class="sens">Il a repris tes anciens habits et t'a rendu ${P.rendu} pièces.</p>` : ''}${Object.keys(rayons).length > 1 ? volets(rayons, leRayon, 'rayon', 'Rayons') : ''}${etal}</div>`;
}

// ───────── Compte ─────────
let volet = 'inscription'; // inscription, connexion, secours
const ETATS = { ok: 'Progression enregistrée', envoi: 'Enregistrement…', attente: 'Serveur injoignable, nouvel essai bientôt', expire: 'Session terminée, reconnecte-toi pour enregistrer' };
const saisie = (id, nom, type, auto, aide = '') => `<label for="${id}">${nom}<input id="${id}" name="${id}" type="${type}" autocomplete="${auto}" required ${type === 'password' ? `maxlength="128" ${auto === 'new-password' ? 'minlength="8"' : ''}` : 'autocapitalize="off" spellcheck="false"'}>${aide ? `<small>${aide}</small>` : ''}</label>`;
const formulaire = (nom, champs, bouton, genre = '') => `<form data-f="${nom}">${champs}<p class="alerte" role="alert"></p><button class="btn ${genre}">${bouton}</button></form>`;
const FORMULAIRES = {
  inscription: () => formulaire('inscription', saisie('nom', 'Nom de voyageur', 'text', 'username', '3 à 24 caractères') + saisie('mdp', 'Mot de passe', 'password', 'new-password', '8 caractères au moins') + saisie('mdp2', 'Le même, encore une fois', 'password', 'new-password'), 'Créer mon compte'),
  connexion: () => formulaire('connexion', saisie('nom', 'Nom de voyageur', 'text', 'username') + saisie('mdp', 'Mot de passe', 'password', 'current-password'), 'Se connecter') + '<button type="button" class="lien" data-volet="secours">Mot de passe oublié</button>',
  secours: () => formulaire('secours', saisie('nom', 'Nom de voyageur', 'text', 'username') + saisie('code', 'Code de secours', 'text', 'off', "Donné à la création du compte") + saisie('mdp', 'Nouveau mot de passe', 'password', 'new-password', '8 caractères au moins'), 'Changer et me connecter')
};
let admins = null;
const listeAdmins = () => admins ? admins.map(n => `<div><b>${ech(n)}</b>${n === compte.nom ? '<span>toi</span>' : `<button type="button" class="lien" data-retirer="${ech(n)}">Retirer</button>`}</div>`).join('') : '<p>Chargement…</p>';
const majAdmins = l => { admins = l; if ($('admins')) $('admins').innerHTML = listeAdmins(); };
function pageCompte() {
  const tete = (h, p) => `<div class="page"><div class="tete">${guide('calme', P)}<div><h1>${h}</h1><p>${p}</p></div></div>`;
  if (!compte.pret) return tete('Ton compte', 'Un instant, la caravane arrive…') + '</div>';
  if (!compte.serveur) return tete('Ton compte', 'Les comptes ne marchent que si le site est ouvert par son serveur, voie-des-lunes.exe. Ici, ta progression reste dans ce navigateur.') + '</div>';
  if (!compte.nom || compte.etat === 'expire') {
    const v = compte.etat === 'expire' && volet === 'inscription' ? 'connexion' : volet;
    return tete(compte.etat === 'expire' ? 'Reconnecte-toi' : 'Ton carnet de voyage', 'Avec un compte, ta progression est enregistrée toute seule et te suit sur chaque appareil.') + `<div class="carte compte"><div class="volets">${[['inscription', 'Créer un compte'], ['connexion', 'Se connecter']].map(([k, t]) => `<button type="button" data-volet="${k}" id="v-${k}" aria-pressed="${v === k}">${t}</button>`).join('')}</div>${v === 'secours' ? '<h3>Mot de passe oublié</h3>' : ''}${FORMULAIRES[v]()}</div></div>`;
  }
  const faits = CHEMIN.filter(h => P.fait[h.id]).length;
  return tete(ech(compte.nom), '<span class="etat-compte"></span>') + `<div class="gains"><div><b>${faits}</b>étoile${faits > 1 ? 's' : ''} sur ${CHEMIN.length}</div><div><b>${niveau().n}</b>niveau</div><div><b>${P.xp}</b>expérience</div><div><b>${P.pieces}</b>pièces d'or</div></div>
    <p style="margin:24px 0"><button type="button" class="btn doux" id="deconnexion">Se déconnecter</button></p><p class="alerte" id="alerte-compte" role="alert"></p>
    ${compte.admin ? `<details open><summary>Administration</summary><div><p>Les administrateurs enregistrent la voix du site et peuvent en nommer d'autres.</p>${parole.studio ? '<p><a class="btn" href="#studio">Ouvrir le studio</a></p>' : ''}<div id="admins">${listeAdmins()}</div>${formulaire('nommer', saisie('nouvel-admin', 'Nommer un administrateur', 'text', 'off', 'Le nom exact de son compte'), 'Nommer')}</div></details>` : ''}
    <details><summary>Changer mon mot de passe</summary><div>${formulaire('motdepasse', `<input type="text" name="username" autocomplete="username" value="${ech(compte.nom)}" hidden>` + saisie('mdp', 'Mot de passe actuel', 'password', 'current-password') + saisie('nouveau', 'Nouveau mot de passe', 'password', 'new-password', 'Tes autres appareils seront déconnectés'), 'Changer')}</div></details>
    <details><summary>Supprimer mon compte</summary><div><p>Ton compte et toute sa progression seront effacés définitivement.</p>${formulaire('suppression', saisie('mdp-sup', 'Mot de passe', 'password', 'current-password'), 'Supprimer mon compte', 'rouge')}</div></details></div>`;
}
function majCompte() {
  const l = $('lien-compte');
  l.textContent = compte.nom || (compte.serveur ? 'Se connecter' : 'Compte');
  l.dataset.etat = compte.nom ? compte.etat : ''; l.title = compte.nom ? ETATS[compte.etat] : '';
  $('ou').textContent = compte.nom ? 'Ta progression est enregistrée dans ton compte.' : 'Ta progression reste dans ce navigateur.';
  document.querySelectorAll('.etat-compte').forEach(e => { e.textContent = ETATS[compte.etat]; });
}
function montrerCode(code, suite) {
  demander('Ton code de secours', `<p>Note-le : c'est le seul moyen de retrouver ton compte si tu oublies ton mot de passe. Il ne sera plus affiché.</p><p class="code" id="code-secours">${ech(code)}</p><p id="codeinfo" role="status"></p>`, [
    ['Je l\'ai noté', '', suite], ['Copier', 'doux', () => { navigator.clipboard?.writeText(code).then(() => { $('codeinfo').textContent = 'Code copié.'; }, () => { $('codeinfo').textContent = 'Copie refusée : note-le à la main.'; }); return false; }]]);
}
const auChemin = () => { if (location.hash === '#chemin') afficher(); else location.hash = 'chemin'; };
/** Après connexion : propose d'ajouter ce qui a été joué sans compte sur cet appareil. */
function reprendreInvite() {
  const invite = lireInvite(), n = Object.keys(invite.fait).length;
  auChemin();
  if (n) demander('Progression trouvée ici', `<p>${n} étoile${n > 1 ? 's ont été allumées' : ' a été allumée'} sans compte sur cet appareil. L'ajouter au compte ${ech(compte.nom)} ?</p>`, [
    ['Ajouter', '', () => { P = fusion(P, invite); try { localStorage.removeItem(CLE); } catch (e) { /* tant pis */ } garder(); afficher(); }], ['Non', 'doux']]);
}
const ACTIONS = {
  async inscription(f) {
    if (f.mdp !== f.mdp2) throw new Error('Les deux mots de passe sont différents.');
    const code = await compte.inscrire(f.nom, f.mdp); auChemin(); montrerCode(code);
  },
  async connexion(f) { await compte.connecter(f.nom, f.mdp); reprendreInvite(); },
  async secours(f) { const code = await compte.secourir(f.nom, f.code, f.mdp); auChemin(); montrerCode(code, () => { setTimeout(reprendreInvite); }); },
  async motdepasse(f) { await compte.changerMdp(f.mdp, f.nouveau); afficher(); $('alerte-compte').textContent = 'Mot de passe changé.'; },
  async nommer(f) { majAdmins(await compte.nommer(f['nouvel-admin'], true)); $('nouvel-admin').value = ''; },
  async suppression(f) { await compte.supprimer(f['mdp-sup']); auChemin(); }
};
$('vue').addEventListener('submit', async ev => {
  const f = ev.target, a = ACTIONS[f.dataset.f]; if (!a) return;
  ev.preventDefault();
  const b = f.querySelector('.btn'), alerte = f.querySelector('.alerte');
  b.disabled = true; alerte.textContent = '';
  document.activeElement?.blur();
  try { await a(Object.fromEntries(new FormData(f))); } catch (e) { alerte.textContent = e.message; }
  b.disabled = false;
});

// ───────── Studio : la voix du site, enregistrée par le joueur ─────────
const ST = { type: 'mots', i: 0, etat: '', msg: '', suite: false };
const TEXTES = {
  mots: DICO.filter(v => dicible(v[0])),
  phrases: (mots => [...new Map(LECONS.flatMap(phrases).filter(([t]) => dicible(t) && jetons(t).length > 1 && !mots.has(parole.cle(t))).map(x => [parole.cle(x[0]), x])).values()])(new Set(DICO.map(v => parole.cle(v[0]))))
};
const enregistre = t => !!parole.miennes[parole.cle(t)];
function pageStudio() {
  if (!parole.studio) return `<div class="page"><h1>Le studio</h1><p>Le studio est réservé aux administrateurs du site.</p>${compte.serveur && !compte.nom ? '<p><a class="btn" href="#compte">Se connecter</a></p>' : ''}</div>`;
  const l = TEXTES[ST.type], [ta, fr] = l[ST.i], fait = enregistre(ta), n = l.filter(x => enregistre(x[0])).length, occupe = ST.etat ? 'disabled' : '';
  return `<div class="page studio"><h1>Le studio</h1><p>Lis chaque mot à ta façon : ta voix remplace la voix de synthèse dans tout le site, et sert de modèle pour juger les réponses. Tous les joueurs l'entendront.</p>
  <div class="volets">${[['mots', 'Les mots'], ['phrases', 'Les phrases']].map(([k, t]) => `<button type="button" id="st-${k}" data-st="type" data-v="${k}" aria-pressed="${ST.type === k}" ${occupe}>${t}, ${TEXTES[k].filter(x => enregistre(x[0])).length} sur ${TEXTES[k].length}</button>`).join('')}</div>
  <div class="jauge" role="progressbar" aria-label="Enregistrés" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${l.length}"><i style="width:${n / l.length * 100}%"></i></div>
  <div class="carte prise"><p class="mot-prise"><span class="ta">${ech(ta)}</span><small>${ech(fr)}</small></p>
    <button type="button" id="micro" class="${ST.etat}" data-st="prise" ${ST.etat === 'garde' ? 'disabled' : ''}>${ico('voix')}<b>${ST.etat === 'ecoute' ? 'Parle…' : ST.etat === 'garde' ? 'Un instant…' : fait ? 'Refaire' : 'Enregistrer'}</b></button>
    <p class="sens" role="status">${ech(ST.msg || (fait ? 'Enregistré avec ta voix.' : ST.type === 'phrases' && parole.mienne(ta) ? 'Pour l\'instant, tes mots sont mis bout à bout.' : 'Voix de synthèse pour l\'instant.'))}</p>
    <div class="rang"><button type="button" class="btn doux" id="st-avant" data-st="avant" ${occupe}>Précédent</button><button type="button" class="btn" id="st-lire" data-hp="${ech(ta)}" ${occupe}>${ico('hp')}Écouter</button>${fait ? `<button type="button" class="btn doux" id="st-effacer" data-st="effacer" ${occupe}>Effacer</button>` : ''}<button type="button" class="btn" id="st-apres" data-st="apres" ${occupe}>Suivant</button></div>
    <label class="enchainer"><input type="checkbox" id="st-suite" ${ST.suite ? 'checked' : ''}> Enchaîner : réécoute, puis passe seul au mot suivant</label></div>
  <div class="prises">${l.map(([t, f], i) => `<button type="button" data-st="aller" data-v="${i}" id="st-l${i}" ${i === ST.i ? 'aria-current="true"' : ''} ${occupe}><span class="${enregistre(t) ? 'fait' : ''}">${enregistre(t) ? ico('coche') : ''}</span><span class="ta">${ech(t)}</span><span>${ech(f)}</span></button>`).join('')}</div></div>`;
}
const auStudio = () => location.hash === '#studio' && !S;
/** Redessine sans perdre ni la position ni le bouton actif. */
function majStudio(focus = document.activeElement?.id) { if (!auStudio()) return; const y = scrollY; $('vue').innerHTML = pageStudio(); scrollTo(0, y); $(focus)?.focus({ preventScroll: true }); }
function avancerStudio() {
  const l = TEXTES[ST.type], n = l.length, reste = Array.from({ length: n - 1 }, (_, k) => (ST.i + 1 + k) % n).find(i => !enregistre(l[i][0]));
  ST.i = reste ?? (ST.i + 1) % n; ST.msg = '';
  return reste !== undefined;
}
async function prise() {
  if (ST.etat === 'ecoute') { ST.suite = false; return parole.finir(); }
  if (ST.etat) return;
  const [ta] = TEXTES[ST.type][ST.i];
  let ok = false;
  ST.etat = 'ecoute'; ST.msg = ''; majStudio('micro');
  try {
    const audio = await parole.enregistrer(n => $('micro')?.style.setProperty('--n', n), true);
    if (!auStudio()) { ST.etat = ''; return; } // page quittée : la prise est jetée
    if (!audio) ST.msg = 'Je n\'ai rien entendu. Rapproche-toi du micro.';
    else { ST.etat = 'garde'; majStudio(); await parole.garder(ta, audio); ok = true; }
  } catch (x) {
    ST.msg = x.name === 'NotAllowedError' ? 'Le micro est bloqué. Autorise-le dans ton navigateur, puis réessaie.' : x.name === 'NotFoundError' ? 'Aucun micro trouvé.' : x.message;
  }
  ST.etat = ''; if (!ok) ST.suite = false;
  majStudio(ok ? 'st-apres' : 'micro');
  if (!ok || !auStudio()) return;
  const i = ST.i, type = ST.type;
  await parole.lire(ta);
  if (ST.suite && auStudio() && !ST.etat && ST.i === i && ST.type === type) { if (avancerStudio()) prise(); else { ST.suite = false; ST.msg = 'Tout est enregistré !'; majStudio('micro'); } }
}
function actionStudio(quoi, v) {
  const l = TEXTES[ST.type];
  if (quoi === 'prise') return prise();
  parole.taire(); ST.suite = false;
  if (quoi === 'effacer') return demander('Effacer cette prise ?', `<p>Ton enregistrement de « ${ech(l[ST.i][0])} » sera supprimé définitivement.</p>`, [['Garder', ''], ['Effacer', 'rouge', () => { parole.effacer(l[ST.i][0]).catch(e => { ST.msg = e.message; }).then(() => majStudio('micro')); }]]);
  ST.msg = '';
  if (quoi === 'type') { ST.type = v; ST.i = Math.max(0, TEXTES[v].findIndex(x => !enregistre(x[0]))); return majStudio(); }
  if (quoi === 'apres') avancerStudio();
  if (quoi === 'avant') ST.i = (ST.i - 1 + l.length) % l.length;
  if (quoi === 'aller') { ST.i = +v; majStudio('micro'); $('micro').scrollIntoView({ block: 'center' }); return; }
  majStudio(quoi === 'apres' ? 'micro' : undefined);
}

function afficher() {
  const h = location.hash.slice(1), regle = h.match(/^regle-(\d+)$/), page = regle ? 'grimoire' : ['revision', 'grimoire', 'boutique', 'heros', 'classement', 'apparence', 'compte', 'studio'].includes(h) ? h : 'chemin';
  $('compteurs').innerHTML = `<span class="niv"><small>Niveau</small>${niveau().n}</span><span title="Jours de suite">${ico('feu')}${serie()}</span><span title="Pièces d'or">${ico('piece')}${P.pieces}</span>`;
  document.querySelectorAll('#menu a').forEach(a => a.hash === '#' + (page === 'apparence' ? 'heros' : page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('vue').innerHTML = { chemin: pageChemin, revision: pageRevision, grimoire: () => pageGrimoire(regle ? +regle[1] : 0), boutique: pageBoutique, heros: pageHeros, classement: pageClassement, apparence: pageApparence, compte: pageCompte, studio: pageStudio }[page]();
  page === 'compte' ? $('lien-compte').setAttribute('aria-current', 'page') : $('lien-compte').removeAttribute('aria-current');
  majCompte();
  if (page === 'chemin') centrerRangee();
  if (page === 'compte' && compte.admin) compte.admins().then(majAdmins, () => {});
  if (regle) $(h)?.scrollIntoView();
  if (page === 'grimoire') plusTard(finirGrimoire);
}
$('vue').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  const { n, achat } = b.dataset;
  if (b.dataset.ciel) return choisirCiel(+b.dataset.ciel, b.id || [...document.querySelectorAll('.voisine')].indexOf(b));
  if (b.dataset.onglet) { onglet = b.dataset.onglet; essai = null; return surPlace('onglet-' + onglet); }
  if (b.dataset.rayon) { rayon = b.dataset.rayon; return surPlace('rayon-' + rayon); }
  if (b.dataset.ap) return changerApparence(b.dataset.ap, b.dataset.v);
  if (b.dataset.atout) {
    const [id, branche, nom, effet] = ATOUTS.find(a => a[0] === b.dataset.atout), base = ATOUTS.find(a => a[1] === branche);
    if (atout(id)) return;
    if (base[0] !== id && !atout(base[0])) return demander(nom, `<p>${effet}.</p><p>Débloque d'abord « ${base[2]} ».</p>`, [['Compris', '']]);
    if (!points()) return demander(nom, `<p>${effet}.</p><p>Il te faut un point d'atout : gagne un niveau.</p>`, [['Compris', '']]);
    return demander(nom, `<p>${effet}.</p><p>Ce choix est définitif. Il te reste ${points()} point${points() > 1 ? 's' : ''}.</p>`, [['Débloquer', '', () => { P.atouts = [...P.atouts, id]; garder(); son(true, [392, 587, 784]); afficher(); $('at-' + id).focus({ preventScroll: true }); }], ['Plus tard', 'doux']]);
  }
  if (b.dataset.hp) return parole.lire(b.dataset.hp);
  if (b.dataset.st) return actionStudio(b.dataset.st, b.dataset.v);
  if (b.dataset.volet) { volet = b.dataset.volet; afficher(); $('nom').focus(); return; }
  if (b.dataset.retirer) return demander('Retirer cet administrateur ?', `<p>${ech(b.dataset.retirer)} n'aura plus accès au studio. Son compte et sa progression ne changent pas.</p>`, [['Annuler', ''], ['Retirer', 'rouge', () => { compte.nommer(b.dataset.retirer, false).then(majAdmins, e => { $('alerte-compte').textContent = e.message; }); }]]);
  if (b.id === 'deconnexion') { b.disabled = true; compte.quitter().then(() => { volet = 'connexion'; auChemin(); }, e => { b.disabled = false; $('alerte-compte').textContent = e.message; }); return; }
  if (n?.startsWith('coffre')) {
    const c = n.slice(6);
    if (P.coffres[c]) return;
    if (!P.fait[c + 'e']) return demander('Coffre scellé', '<p>Remporte le combat de cette constellation pour l\'ouvrir.</p>', [['Compris', '']]);
    const or = atout('tresor') ? 40 : 25;
    P.coffres[c] = 1; P.pieces += or; ciel = +c; garder(); son(true); afficher();
    demander(`${or} pièces d'or`, '<p>Le coffre était bien rempli. Dépense-les chez le marchand.</p>', [['Prendre', '']]);
  } else if (LIBRES.includes(n)) commencer(n);
  else if (n) ouverte(halte(n)) ? commencer(n) : demander('Étoile éteinte', '<p>Allume d\'abord l\'étoile précédente. Tu connais déjà cette étape ? Remporte son combat : il est ouvert et valide tout le reste.</p>', [['Compris', ''], ['Combattre', 'doux', () => commencer(halte(n).c + 'e')]]);
  else if (achat) {
    const [id, , prix] = A_VENDRE.find(x => x[0] === achat);
    if (!P.achats.includes(id)) { if (P.pieces < prix) return; P.pieces -= prix; P.achats = [...P.achats, id]; }
    P.genre ||= 'homme'; Object.assign(P, porter(id, P)); essai = null; bilan(); garder(); surPlace(location.hash === '#apparence' ? boutonArticle(id) : 'a-' + id);
  }
});
$('vue').addEventListener('change', ev => {
  if (ev.target.id === 'but') { P.but = +ev.target.value; garder(); afficher(); $('but').focus({ preventScroll: true }); }
  if (ev.target.id === 'visible') { P.discret = !ev.target.checked; garder(); }
  if (ev.target.id === 'st-suite') ST.suite = ev.target.checked;
  if (ev.target.id === 'micro-regl') { P.micro = !!ev.target.value; garder(); }
  if (ev.target.id === 'son') { P.son = !!ev.target.value; garder(); }
});
$('vue').addEventListener('toggle', ev => { const d = ev.target; if (d.open && d.dataset?.lecon && !d.querySelector(':scope > div')) d.insertAdjacentHTML('beforeend', chapitre(+d.dataset.lecon)); }, true);
const plat = s => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
$('vue').addEventListener('input', ev => {
  if (ev.target.id !== 'cherche') return;
  const q = plat(ev.target.value), r = q ? LECONS.flatMap(l => l.voc).filter((v, i, t) => v.some(x => plat(x).includes(q)) && t.findIndex(w => w[0] === v[0]) === i) : [];
  $('chapitres').hidden = !!q;
  $('trouve').innerHTML = q ? (r.length ? liste(r) : '<p>Aucun mot trouvé dans les leçons.</p>') : '';
});
addEventListener('hashchange', () => { if (S) return; essai = null; parole.finir(); parole.taire(); afficher(); if (!/^#regle-/.test(location.hash)) scrollTo(0, 0); });

/** Voix, micro et studio disponibles : à l'arrivée, puis à chaque changement de compte. */
async function rafraichirParole() {
  const avant = JSON.stringify([parole.voix, parole.micro, parole.studio]);
  await parole.demarrer();
  if (JSON.stringify([parole.voix, parole.micro, parole.studio]) === avant) return;
  CHEMIN = faireChemin();
  if (!S && !document.activeElement?.closest?.('form')) afficher();
}

// Une nouvelle version de la page recharge le site : on garde la leçon en cours.
const instantane = () => window.claude?.hot?.snapshot?.(() => ({ S }));
const demarrer = d => { afficher(); if (d?.S?.q) { S = d.S; S.r.etat = ''; dessinerLecon(); } };
window.claude?.hot?.ready ? window.claude.hot.ready(demarrer) : demarrer(window.claude?.hot?.data);
document.querySelectorAll('#menu a').forEach(a => a.insertAdjacentHTML('afterbegin', ico({ chemin: 'etoile', grimoire: 'mots', boutique: 'piece' }[a.hash.slice(1)] || a.hash.slice(1))));
compte.demarrer();
}
