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
  const achats = ['grenat', ...(Array.isArray(d.achats) ? d.achats : []).filter(x => ETAL.some(e => e[0] === x))];
  return { fait: nombres(d.fait), coffres: nombres(d.coffres), jours: nombres(d.jours), rates: nombres(d.rates), pieces: n(d.pieces), xp: n(d.xp), but: [15, 30, 60].includes(d.but) ? d.but : 30,
    son: d.son !== false, micro: d.micro !== false, achats: [...new Set(achats)], cape: COULEURS[d.cape] && achats.includes(d.cape) ? d.cape : 'grenat', coiffe: ['turban', 'sorcier', 'couronne'].includes(d.coiffe) && achats.includes(d.coiffe) ? d.coiffe : '' };
}
/** Réunit deux progressions (deux appareils) sans rien perdre de ce qui est acquis. */
function fusion(a, b) {
  a = nettoyer(a); b = nettoyer(b);
  const max = (x, y) => { const r = { ...x }; for (const k in y) r[k] = Math.max(r[k] || 0, y[k]); return r; };
  return { ...a, fait: max(a.fait, b.fait), coffres: max(a.coffres, b.coffres), jours: max(a.jours, b.jours), rates: max(a.rates, b.rates), pieces: Math.max(a.pieces, b.pieces), xp: Math.max(a.xp, b.xp), achats: [...new Set([...a.achats, ...b.achats])], but: b.but, son: b.son, micro: b.micro, cape: b.cape, coiffe: b.coiffe };
}
const ETAL = [['grenat', 'Cape grenat', 0, 'cape'], ['turquoise', "Cape de l'oasis", 40, 'cape'], ['safran', 'Cape de safran', 70, 'cape'], ['nuit', 'Cape de nuit', 100, 'cape'], ['turban', 'Turban du caravanier', 60, 'coiffe'], ['sorcier', 'Chapeau de mage', 120, 'coiffe'], ['couronne', 'Couronne des dunes', 250, 'coiffe']];
const lireInvite = () => { try { return nettoyer(JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { return nettoyer(); } };
let P = lireInvite();
const compte = creerComptes({
  lire: () => P, poser: p => { P = p ? nettoyer(p) : lireInvite(); }, fusion,
  vide: () => { try { localStorage.removeItem(CLE); } catch (e) { /* tant pis */ } },
  change: quoi => { majCompte(); if (quoi === 'compte' && compte.pret) rafraichirParole(); // le studio dépend du compte
    if (quoi === 'compte' && !S && !$('vue').contains(document.activeElement?.closest?.('form'))) afficher(); }
});
const garder = () => { if (compte.noter()) return; try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) { /* tant pis */ } };
const jour = (d = 0) => { const t = new Date(); t.setDate(t.getDate() + d); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
function serie() { let n = 0, d = P.jours[jour()] ? 0 : -1; while (P.jours[jour(d)]) { n++; d--; } return n; }

// ───────── Chemin : chaque leçon devient plusieurs haltes ─────────
const utile = ([ta, fr]) => !/^-|\/|…/.test(ta) && !/^conditionnel/.test(fr) && norm(ta) !== norm(fr);
const LOT = 8;
const faireChemin = () => LECONS.flatMap((l, c) => {
  const lots = Math.ceil(l.voc.filter(utile).length / LOT);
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
function ordre([ta, fr], versTa) {
  const bonne = versTa ? ta : fr, mots = jetons(bonne), pris = new Set(mots.map(norm));
  const reserve = versTa ? DICO.map(v => v[0]) : LECONS.flatMap(phrases).flatMap(p => jetons(p[1]));
  const intrus = [...new Set(melange(reserve).map(x => x.replace(/ \?$/, '')).filter(x => !/\s/.test(x)).map(x => x.toLowerCase()))].filter(x => !pris.has(x)).slice(0, mots.length > 4 ? 2 : 3);
  return { k: 'ordre', titre: versTa ? 'Traduis en ta\'agra' : 'Traduis en français', dit: versTa ? fr : ta, dtTa: !versTa, bonne, tuiles: melange([...mots.map(m => /^[A-ZÉÀ]/.test(m) && mots.indexOf(m) > 0 || /^(Elsweyr|Zakhar)/.test(m) ? m : m.toLowerCase()), ...intrus]) };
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
    q.push(...l.quiz.map(([t, o, a]) => ({ k: 'choix', titre: 'Réponds à la question', dit: t, o, a })));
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
function son(ok) {
  if (!P.son) return;
  try {
    audio ??= new AudioContext();
    (ok ? [523, 784] : [220, 165]).forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .24); });
  } catch (e) { /* pas de son */ }
}

// ───────── Leçon ─────────
let S = null; // { id, q, n (réussis), vies, fautes, r (réponse en cours), v (verdict), fin }
const VIES = 5, ESSAIS = 3;
let lu = null; // exercice dont l'audio a déjà été lu tout seul
function commencer(id) {
  S = { id, q: id === 'revision' ? fabriquerRevision() : id === 'voix' ? fabriquerVoixLibre() : fabriquer(halte(id)), n: 0, vies: VIES, fautes: 0, r: {}, v: null, fin: null };
  audio ??= null; lu = null;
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
  if (!ok) { S.fautes++; if (!LIBRES.includes(S.id)) S.vies--; }
  son(ok); dessinerLecon(); instantane();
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
  const h = halte(S.id), parfait = !S.fautes, xp = (h?.type === 'epreuve' ? 20 : 10) + (parfait ? 5 : 0), pieces = h && !P.fait[h.id] ? 10 : 4;
  const premier = !P.jours[jour()];
  P.xp += xp; P.pieces += pieces; P.jours[jour()] = (P.jours[jour()] || 0) + xp;
  if (h) { P.fait[h.id] = 1; if (h.type === 'epreuve') CHEMIN.filter(x => x.c === h.c).forEach(x => { P.fait[x.id] = 1; }); }
  garder(); S.fin = { xp, pieces, parfait, serie: premier ? serie() : 0 };
}
function quitter() { S = null; parole.taire(); parole.finir(); $('lecon').hidden = true; document.body.classList.remove('en-lecon'); instantane(); afficher(); $('vue').querySelector('.ici')?.scrollIntoView({ block: 'center' }); }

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
    else { s.r.etat = 'analyse'; dessinerLecon(); d = await parole.juger(e.dit, audio, e.mot ? DICO.map(v => v[0]).filter(dicible) : []); }
  } catch (x) {
    msg = x.name === 'NotAllowedError' ? 'Le micro est bloqué. Autorise-le dans ton navigateur, puis réessaie.' : x.name === 'NotFoundError' ? 'Aucun micro trouvé sur cet appareil.' : x.message;
  }
  if (!la()) return;
  s.r.etat = '';
  if (d && !d.entendu) msg = 'Je n\'ai pas reconnu de paroles. Réessaie un peu plus fort.';
  else if (d) {
    s.r.mots = d.mots; s.r.essais = (s.r.essais || 0) + 1;
    if (e.mot) { P.rates[e.mot] = Math.max(0, (P.rates[e.mot] || 0) + (d.ok ? -1 : s.r.essais === 1 ? 1 : 0)); garder(); }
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
const boutonsSon = t => `<span class="ecouter"><button type="button" class="btn or" data-hp="${ech(t)}">${ico('hp')}Écouter</button><button type="button" class="btn doux" data-hp="${ech(t)}" data-lent="1">Lentement</button></span>`;
const dispense = q => `<button type="button" class="lien" data-a="sans-${q}">Je ne peux pas ${q === 'parler' ? 'parler' : 'écouter'} maintenant</button>`;

const avecGloses = t => t.split(/(\s+)/).map(m => { const g = GLOSE.get(norm(m)); return g ? `<button type="button" class="glose" data-g="${ech(m.replace(/[.,!?]/g, ''))} : ${ech(g)}">${ech(m)}</button>` : `<span class="ta">${ech(m)}</span>`; }).join('');
const bulle = (e, humeur) => `<div class="bulle">${guide(humeur, P.cape, P.coiffe)}${e.oral && !S.v ? boutonsSon(e.oral) + '</div>' + dispense('ecouter') : `<p>${e.dtTa ? boutonSon(e.dit) : ''}${e.dtTa && e.k === 'ordre' && !e.oral ? avecGloses(e.dit) : e.dtTa ? `<span class="ta">${ech(e.dit)}</span>` : ech(majuscule(e.dit))}</p></div>`}`;

function corps(e) {
  const humeur = S.v ? (S.v.ok ? 'joie' : 'triste') : 'calme', fige = S.v ? 'disabled' : '';
  if (e.k === 'neufs') return `<div class="neufs">${e.l.map(([t, f]) => `<div><span class="ta">${boutonSon(t)}${ech(t)}</span><span>${ech(f)}</span></div>`).join('')}</div>`;
  if (e.k === 'parler') {
    const r = S.r, mots = r.mots ? r.mots.map(([m, j]) => `<span class="${j ? 'juste' : 'rate'}">${ech(m)}</span>`).join(' ') : ech(e.dit), etat = r.etat || '';
    return `<div class="bulle">${guide(humeur, P.cape, P.coiffe)}<p><span class="ta">${mots}</span><small>${ech(parole.sons(e.dit))}</small><small>${ech(e.sens)}</small></p></div><div class="oral">${boutonsSon(e.dit)}<button type="button" id="micro" class="${etat}" data-a="micro" ${S.v || etat === 'analyse' ? 'disabled' : ''}>${ico('voix')}<b>${etat === 'ecoute' ? 'Je t\'écoute…' : etat === 'analyse' ? 'J\'analyse…' : r.essais ? 'Réessayer' : 'Parler'}</b></button><p class="sens" role="status">${ech(r.msg || (r.essais ? '' : 'Ta voix est analysée par le site, puis oubliée.'))}</p>${S.v ? '' : dispense('parler')}</div>`;
  }
  if (e.k === 'regle') return `<div class="regles">${e.h.map(b => `<p>${b}</p>`).join('')}${tableau(e)}</div>`;
  if (e.k === 'choix') return bulle(e, humeur) + `<div class="choix">${e.o.map((x, i) => `<button type="button" id="c${i}" data-c="${i}" ${fige} aria-pressed="${S.r.c === i}" class="${S.v ? (i === e.a ? 'bon' : i === S.r.c ? 'faux' : '') : S.r.c === i ? 'pris' : ''}"><kbd>${i + 1}</kbd>${ech(x)}</button>`).join('')}</div>`;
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
    z.innerHTML = `<div></div><div class="lc"><div class="fin">${guide(f.perdu ? 'triste' : 'joie', P.cape, P.coiffe)}${f.perdu
      ? '<h1>La caravane fait demi-tour</h1><p>Tu n\'as plus de vies. Relis les mots dans le grimoire ou retente ta chance tout de suite.</p>'
      : `<h1>${f.parfait ? 'Sans une faute !' : 'Halte atteinte'}</h1><div class="gains"><div><b>${f.xp}</b>expérience</div><div><b>${f.pieces}</b>pièces d'or</div>${f.serie ? `<div><b>${f.serie}</b>jour${f.serie > 1 ? 's' : ''} de suite</div>` : ''}</div>`}</div></div>
      <div class="lf"><div>${f.perdu ? '<button type="button" class="btn doux" data-a="quitter">Retour au chemin</button><button type="button" class="btn" data-a="refaire">Réessayer</button>' : '<p></p><button type="button" class="btn" data-a="quitter" id="valider">Reprendre la route</button>'}</div></div>`;
    z.querySelector('.btn:last-child').focus(); return;
  }
  const e = S.q[0], v = S.v, part = S.n / (S.n + S.q.length) * 100;
  z.innerHTML = `<div class="lh"><button type="button" data-a="sortir" aria-label="Quitter la leçon">${ico('fermer')}</button><div class="jauge" role="progressbar" aria-label="Avancement" aria-valuenow="${Math.round(part)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(3, part)}%"></i></div>${LIBRES.includes(S.id) ? '' : `<span aria-label="${S.vies} vies restantes">${ico('vie')}${S.vies}</span>`}</div>
  <div class="lc"><div><h2>${ech(e.titre)}</h2>${corps(e)}</div></div>
  <div class="lf ${v ? (v.ok ? 'bon' : 'faux') : ''}"><div><p role="status">${v ? (v.ok ? `<strong>Bien vu !</strong>${ech(v.note)}` : `<strong>Pas tout à fait</strong>Réponse : ${ech(v.bonne)}`) : ''}</p>${e.k === 'paires' ? '' : `<button type="button" class="btn ${v && !v.ok ? 'rouge' : ''}" id="valider" data-a="valider" ${v || prete(e) ? '' : 'disabled'}>${v || ['neufs', 'regle', 'parler'].includes(e.k) ? 'Continuer' : 'Vérifier'}</button>`}</div></div>`;
  if (lu !== e) { lu = e; parole.taire(); if ((e.oral || e.k === 'parler') && !v) parole.lire(e.oral || e.dit); }
  if (v || e.k === 'neufs' || e.k === 'regle') $('valider').focus({ preventScroll: true });
  else if (e.k === 'ecrire') $('ecrit').focus();
  else if (focus) $(focus)?.focus({ preventScroll: true });
}

function toucherPaire(p) {
  const e = S.q[0], r = S.r, i = +p.slice(1); r.non = null;
  if (!r.s || r.s[0] === p[0]) r.s = p;
  else if (+r.s.slice(1) === i) { r.f = [...(r.f || []), i]; r.s = null; son(true); if (r.f.length === e.l.length) return avancer(true); }
  else { r.non = [r.s, p]; r.s = null; S.fautes++; son(false); }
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
  else if (d.a === 'refaire') commencer(S.id);
  else if (d.a === 'sortir') demander('Quitter la leçon ?', '<p>Les réponses de cette halte seront perdues.</p>', [['Continuer la leçon', ''], ['Quitter', 'doux', quitter]]);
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
  else if (S.q[0].k === 'choix' && !S.v && S.q[0].o[+ev.key - 1]) { S.r.c = +ev.key - 1; dessinerLecon(); $('valider').focus(); }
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
const HAUT = 138;
function pageChemin() {
  const ici = suivante(), faits = CHEMIN.filter(h => P.fait[h.id]).length, xpJour = P.jours[jour()] || 0;
  const etapes = LECONS.map((l, c) => {
    const hs = [...CHEMIN.filter(h => h.c === c), { id: 'coffre' + c, c, type: 'coffre', nom: 'Le coffre' }];
    const x = i => 215 + Math.round(Math.sin((i + c * 1.4) * 1.15) * 105), y = i => 92 + i * HAUT, h = hs.length * HAUT + 50;
    const trace = hs.map((_, i) => i ? `C${x(i - 1)} ${y(i - 1) + 60} ${x(i)} ${y(i) - 60} ${x(i)} ${y(i)}` : `M${x(0)} ${y(0)}`).join('');
    const noeuds = hs.map((n, i) => {
      const coffre = n.type === 'coffre', pris = P.coffres[c], ok = coffre ? P.fait[c + 'e'] : ouverte(n), fait = coffre ? pris : P.fait[n.id];
      const etat = fait ? 'fait' : ok ? '' : 'ferme', nom = coffre ? (pris ? 'Coffre ouvert' : 'Le coffre') : n.nom;
      return `<button type="button" class="noeud ${etat} ${n === ici ? 'ici' : ''}" id="n-${n.id}" data-n="${n.id}" style="left:${x(i) / 4.3}%;top:${y(i) - 34}px" ${ok && !(coffre && pris) ? '' : 'aria-disabled="true"'}>${n === ici ? `<em>${faits ? 'Continuer' : 'Commencer'}</em>` : ''}<b>${ico(fait && !coffre ? 'coche' : ok || coffre ? n.type : 'cadenas')}</b><span>${nom}</span></button>`;
    }).join('');
    const p = 1 + c % 2, gauche = x(p) > 215;
    return `<section class="etape" id="etape-${c + 1}"><div class="banniere"><div><h2>${l.t}</h2><p>${l.but}</p></div><a href="#regle-${c + 1}">Règles</a></div>
      <div class="piste" style="height:${h}px"><svg class="trace" viewBox="0 0 430 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${trace}"/></svg><div style="position:absolute;top:${y(p) - 50}px;${gauche ? 'left:0' : 'right:112px'}">${paysage(c)}</div>${noeuds}</div></section>`;
  }).join('');
  const sem = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i - 6); return `<span class="${P.jours[jour(i - 6)] ? 'fait' : ''}">${ico('feu')}${'DLMMJVS'[d.getDay()]}</span>`; }).join('');
  return `<div class="hero">${decor()}<div><div class="mot"><h1>Apprends à parler comme un Khajiit</h1><p>${faits ? `${faits} halte${faits > 1 ? 's' : ''} franchie${faits > 1 ? 's' : ''} sur ${CHEMIN.length}. La caravane t'attend.` : 'Suis la caravane de halte en halte et apprends le ta\'agra, quelques minutes par jour.'}</p>
    <button type="button" class="btn or" data-n="${ici ? ici.id : 'revision'}" id="reprendre">${!ici ? 'Réviser' : faits ? 'Reprendre la route' : 'Prendre la route'}</button></div>${guide('joie', P.cape, P.coiffe)}</div></div>
  <div class="corps"><div>${etapes}</div><aside class="cote"><div class="carte"><h3>Objectif du jour</h3><div class="jauge"><i style="width:${Math.min(100, xpJour / P.but * 100)}%"></i></div><p>${Math.min(xpJour, P.but)} sur ${P.but} points d'expérience${xpJour >= P.but ? ', objectif atteint' : ''}</p>
    <label for="but">Mon rythme <select id="but">${[[15, 'Tranquille'], [30, 'Régulier'], [60, 'Intense']].map(([n, t]) => `<option value="${n}" ${P.but === n ? 'selected' : ''}>${t}, ${n}</option>`).join('')}</select></label></div>
    <div class="carte"><h3>${serie()} jour${serie() > 1 ? 's' : ''} de suite</h3><div class="jours">${sem}</div><label for="son">Sons <select id="son"><option value="1" ${P.son ? 'selected' : ''}>Activés</option><option value="" ${P.son ? '' : 'selected'}>Coupés</option></select></label>${parole.micro ? `<label for="micro-regl">Micro <select id="micro-regl"><option value="1" ${P.micro ? 'selected' : ''}>Activé</option><option value="" ${P.micro ? '' : 'selected'}>Coupé</option></select></label>` : ''}</div>${parole.studio ? `<div class="carte"><h3>La voix du site</h3><p>${TEXTES.mots.filter(x => enregistre(x[0])).length} mots sur ${TEXTES.mots.length} enregistrés avec ta voix.</p><p style="margin-top:14px"><a class="btn or" href="#studio">Ouvrir le studio</a></p></div>` : ''}${compte.serveur && !compte.nom ? '<div class="carte"><h3>Garde ta progression</h3><p>Un compte l\'enregistre et te suit sur chaque appareil.</p><p style="margin-top:14px"><a class="btn" href="#compte">Créer un compte</a></p></div>' : ''}</aside></div>`;
}
function pageRevision() {
  const durs = DICO.filter(v => P.rates[v[0]] > 0).sort((a, b) => P.rates[b[0]] - P.rates[a[0]]).slice(0, 18);
  return `<div class="page"><div class="tete">${guide('calme', P.cape, P.coiffe)}<div><h1>Révision au coin du feu</h1><p>Une série courte, sans vies à perdre, qui ramène d'abord les mots que tu as ratés.</p></div></div><button type="button" class="btn" data-n="revision" id="reviser">Lancer une révision</button>${parole.voix ? ' <button type="button" class="btn or" data-n="voix" id="oral">Travailler ma prononciation</button>' : ''}${parole.studio ? ' <a class="btn doux" href="#studio">Enregistrer ma voix</a>' : ''}
  <h2 style="margin-top:36px">Mots à retravailler</h2>${durs.length ? liste(durs) : '<p>Aucun pour l\'instant. Les mots que tu rates en leçon apparaîtront ici, et disparaîtront quand tu les sauras.</p>'}</div>`;
}
const liste = l => `<div class="mots">${l.map(([t, f]) => `<div><span class="ta">${boutonSon(t)}${ech(t)}</span><span>${ech(f)}</span></div>`).join('')}</div>`;
const SONS = [['a, i, o', 'comme en français', 'gadana'], ['e', 'toujours « é »', 'tonshe'], ['u', '« ou »', 'urada'], ['ay', '« aï »', "dras'kay"], ['aa, ii', 'la même voyelle, tenue plus longtemps', 'jaadi'], ['j', '« dj », ou « j » tout court', 'jer'], ['kh', '« k » soufflé', 'khajiit'], ['q', '« k »', 'qara'], ['sh', '« ch »', 'bishu'], ['th', '« t » soufflé', 'fith'], ['s', 'toujours « ss »', 'yosan'], ['g', 'toujours dur, comme dans « gare »', 'magrus'], ['w', 'comme dans « oui »', 'warith'], ["'", 'une toute petite pause', "da'khe"]];
function pageGrimoire(n) {
  return `<div class="page"><h1>Le grimoire</h1><p>Toutes les règles et tous les mots du voyage, étape par étape.</p><input type="search" id="cherche" placeholder="Chercher un mot, en français ou en ta'agra" aria-label="Chercher un mot"><div id="trouve"></div>
  <div id="chapitres"><details><summary>Prononcer le ta'agra</summary><div><p>Aucun guide officiel n'existe. Voici la convention de ce site, pensée pour un francophone : une lettre, un son, et rien n'est muet.</p><table>${SONS.map(([l, s, m]) => `<tr><td class="ta">${l}</td><td>${s}</td><td><span class="ta">${boutonSon(m)}${m}</span> ${parole.sons(m)}</td></tr>`).join('')}</table><p>Les mots que personne n'a enregistrés sont lus par une voix de synthèse française : le « h » soufflé n'y est pas marqué, et il n'est pas exigé au micro.</p>${parole.studio ? '<p><a class="btn" href="#studio">Enregistrer ma voix</a></p>' : ''}</div></details>${LECONS.map((l, i) => `<details id="regle-${i + 1}" ${i + 1 === n || (!n && i === 0) ? 'open' : ''}><summary>${l.t}</summary><div>${l.body.map(b => `<p>${b}</p>`).join('')}${tableau(l)}${liste(l.voc)}<h3>Exemples</h3>${liste(l.ex)}</div></details>`).join('')}</div></div>`;
}
function pageBoutique() {
  return `<div class="page"><h1>L'étal du marchand</h1><p>Habille ta guide avec les pièces gagnées en chemin. Tu as ${P.pieces} pièce${P.pieces > 1 ? 's' : ''} d'or.</p><div class="etal">${ETAL.map(([id, nom, prix, type]) => {
    const a = P.achats.includes(id), porte = P[type] === id;
    return `<div class="carte">${type === 'cape' ? guide('calme', id, '') : guide('calme', P.cape, id)}<h3>${nom}</h3><button type="button" class="btn ${a ? 'doux' : 'or'}" id="a-${id}" data-achat="${id}" ${(porte && type === 'cape') || (!a && P.pieces < prix) ? 'disabled' : ''}>${porte ? (type === 'cape' ? 'Portée' : 'Retirer') : a ? 'Porter' : `${ico('piece')}${prix}`}</button></div>`;
  }).join('')}</div></div>`;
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
  const tete = (h, p) => `<div class="page"><div class="tete">${guide('calme', P.cape, P.coiffe)}<div><h1>${h}</h1><p>${p}</p></div></div>`;
  if (!compte.pret) return tete('Ton compte', 'Un instant, la caravane arrive…') + '</div>';
  if (!compte.serveur) return tete('Ton compte', 'Les comptes ne marchent que si le site est ouvert par son serveur, voie-des-lunes.exe. Ici, ta progression reste dans ce navigateur.') + '</div>';
  if (!compte.nom || compte.etat === 'expire') {
    const v = compte.etat === 'expire' && volet === 'inscription' ? 'connexion' : volet;
    return tete(compte.etat === 'expire' ? 'Reconnecte-toi' : 'Ton carnet de voyage', 'Avec un compte, ta progression est enregistrée toute seule et te suit sur chaque appareil.') + `<div class="carte compte"><div class="volets">${[['inscription', 'Créer un compte'], ['connexion', 'Se connecter']].map(([k, t]) => `<button type="button" data-volet="${k}" id="v-${k}" aria-pressed="${v === k}">${t}</button>`).join('')}</div>${v === 'secours' ? '<h3>Mot de passe oublié</h3>' : ''}${FORMULAIRES[v]()}</div></div>`;
  }
  const faits = CHEMIN.filter(h => P.fait[h.id]).length;
  return tete(ech(compte.nom), '<span class="etat-compte"></span>') + `<div class="gains"><div><b>${faits}</b>halte${faits > 1 ? 's' : ''} sur ${CHEMIN.length}</div><div><b>${P.xp}</b>expérience</div><div><b>${P.pieces}</b>pièces d'or</div></div>
    <p style="margin:24px 0"><button type="button" class="btn doux" id="deconnexion">Se déconnecter</button></p><p class="alerte" id="alerte-compte" role="alert"></p>
    ${compte.admin ? `<details open><summary>Administration</summary><div><p>Les administrateurs enregistrent la voix du site et peuvent en nommer d'autres.</p>${parole.studio ? '<p><a class="btn or" href="#studio">Ouvrir le studio</a></p>' : ''}<div id="admins">${listeAdmins()}</div>${formulaire('nommer', saisie('nouvel-admin', 'Nommer un administrateur', 'text', 'off', 'Le nom exact de son compte'), 'Nommer')}</div></details>` : ''}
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
  if (n) demander('Progression trouvée ici', `<p>${n} halte${n > 1 ? 's ont été franchies' : ' a été franchie'} sans compte sur cet appareil. L'ajouter au compte ${ech(compte.nom)} ?</p>`, [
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
  phrases: [...new Map(LECONS.flatMap(phrases).filter(([t]) => dicible(t) && jetons(t).length > 1 && !DICO.some(v => parole.cle(v[0]) === parole.cle(t))).map(x => [parole.cle(x[0]), x])).values()]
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
    <div class="rang"><button type="button" class="btn doux" id="st-avant" data-st="avant" ${occupe}>Précédent</button><button type="button" class="btn or" id="st-lire" data-hp="${ech(ta)}" ${occupe}>${ico('hp')}Écouter</button>${fait ? `<button type="button" class="btn doux" id="st-effacer" data-st="effacer" ${occupe}>Effacer</button>` : ''}<button type="button" class="btn" id="st-apres" data-st="apres" ${occupe}>Suivant</button></div>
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
  const h = location.hash.slice(1), regle = h.match(/^regle-(\d+)$/), page = regle ? 'grimoire' : ['revision', 'grimoire', 'boutique', 'compte', 'studio'].includes(h) ? h : 'chemin';
  $('compteurs').innerHTML = `<span title="Jours de suite">${ico('feu')}${serie()}</span><span title="Pièces d'or">${ico('piece')}${P.pieces}</span>`;
  document.querySelectorAll('#menu a').forEach(a => a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('vue').innerHTML = { chemin: pageChemin, revision: pageRevision, grimoire: () => pageGrimoire(regle ? +regle[1] : 0), boutique: pageBoutique, compte: pageCompte, studio: pageStudio }[page]();
  page === 'compte' ? $('lien-compte').setAttribute('aria-current', 'page') : $('lien-compte').removeAttribute('aria-current');
  majCompte();
  if (page === 'compte' && compte.admin) compte.admins().then(majAdmins, () => {});
  if (regle) $(h)?.scrollIntoView();
}
$('vue').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  const { n, achat } = b.dataset;
  if (b.dataset.hp) return parole.lire(b.dataset.hp);
  if (b.dataset.st) return actionStudio(b.dataset.st, b.dataset.v);
  if (b.dataset.volet) { volet = b.dataset.volet; afficher(); $('nom').focus(); return; }
  if (b.dataset.retirer) return demander('Retirer cet administrateur ?', `<p>${ech(b.dataset.retirer)} n'aura plus accès au studio. Son compte et sa progression ne changent pas.</p>`, [['Annuler', ''], ['Retirer', 'rouge', () => { compte.nommer(b.dataset.retirer, false).then(majAdmins, e => { $('alerte-compte').textContent = e.message; }); }]]);
  if (b.id === 'deconnexion') { b.disabled = true; compte.quitter().then(() => { volet = 'connexion'; auChemin(); }, e => { b.disabled = false; $('alerte-compte').textContent = e.message; }); return; }
  if (n?.startsWith('coffre')) {
    const c = n.slice(6);
    if (P.coffres[c]) return;
    if (!P.fait[c + 'e']) return demander('Coffre scellé', '<p>Réussis l\'épreuve de cette étape pour l\'ouvrir.</p>', [['Compris', '']]);
    P.coffres[c] = 1; P.pieces += 25; garder(); son(true); afficher();
    demander('25 pièces d\'or', '<p>Le coffre était bien rempli. Dépense-les chez le marchand.</p>', [['Prendre', 'or']]);
  } else if (LIBRES.includes(n)) commencer(n);
  else if (n) ouverte(halte(n)) ? commencer(n) : demander('Halte fermée', '<p>Termine d\'abord la halte précédente. Tu connais déjà cette étape ? Réussis son épreuve : elle est ouverte et valide tout le reste.</p>', [['Compris', ''], ['Passer l\'épreuve', 'doux', () => commencer(halte(n).c + 'e')]]);
  else if (achat) {
    const [id, , prix, type] = ETAL.find(x => x[0] === achat);
    if (!P.achats.includes(id)) { if (P.pieces < prix) return; P.pieces -= prix; P.achats = [...P.achats, id]; P[type] = id; }
    else P[type] = P[type] === id && type === 'coiffe' ? '' : id;
    garder(); afficher(); $('a-' + id).focus({ preventScroll: true });
  }
});
$('vue').addEventListener('change', ev => {
  if (ev.target.id === 'but') { P.but = +ev.target.value; garder(); afficher(); $('but').focus({ preventScroll: true }); }
  if (ev.target.id === 'st-suite') ST.suite = ev.target.checked;
  if (ev.target.id === 'micro-regl') { P.micro = !!ev.target.value; garder(); }
  if (ev.target.id === 'son') { P.son = !!ev.target.value; garder(); }
});
const plat = s => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
$('vue').addEventListener('input', ev => {
  if (ev.target.id !== 'cherche') return;
  const q = plat(ev.target.value), r = q ? LECONS.flatMap(l => l.voc).filter((v, i, t) => t.findIndex(w => w[0] === v[0]) === i && v.some(x => plat(x).includes(q))) : [];
  $('chapitres').hidden = !!q;
  $('trouve').innerHTML = q ? (r.length ? liste(r) : '<p>Aucun mot trouvé dans les leçons.</p>') : '';
});
addEventListener('hashchange', () => { if (S) return; parole.finir(); parole.taire(); afficher(); if (!/^#regle-/.test(location.hash)) scrollTo(0, 0); });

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
compte.demarrer();
}
