// Le Khajiit du joueur, en calques superposés : pelage, yeux, coiffure teinte.
// Les têtes d'avant sont peintes, pelage et yeux à part ; les nouveaux designs sont dessinés d'une pièce, sans coiffure (voir ROBES),
// et un calque repeint leurs yeux quand on leur choisit une autre couleur (voir YEUX_DESSINES).
// Images : images/g (grandes) et images/v (vignettes), même cadre pour tous les calques.

/** À augmenter quand des images changent : les navigateurs les gardent un an. */
const VERSION_IMAGES = 3;
const GENRES = { homme: 'Homme', femme: 'Femme' };
/** Têtes de l'homme : [nom, début du nom des images]. Les coiffures sont peintes pour la première, puis posées sur les autres (voir .t-… dans style.css). */
const TETES = { classique: ['Classique', 'h'], elance: ['Élancé', 'e'], lynx: ['Lynx', 'l'], fauve: ['Fauve', 'p'], ancien: ['Ancien', 'a'] };
/** Têtes de la femme, mêmes clés : on garde sa forme de visage en changeant de genre. Une tête sans équivalent donne la classique.
 *  Les deux premières sont des nouveaux designs. */
const TETES_FEMME = { tigree: ['Tigrée', 'tigree'], siamoise: ['Siamoise', 'siamoise'], classique: ['Classique', 'f'], elance: ['Fine', 'd'], lynx: ['Lynx', 'm'], fauve: ['Fauve', 'q'] };
const lesTetes = genre => genre === 'femme' ? TETES_FEMME : TETES;
/** La tête montrée : celle choisie si ce genre l'a, sinon la classique. */
const laTete = p => Object.hasOwn(lesTetes(p.genre), p.tete) ? p.tete : 'classique';
/** Nouveaux designs : la tête est dessinée d'une pièce, yeux compris, et ses couleurs s'achètent chez le marchand.
 *  Par tête : [numéro écrit sous le dessin, nom, prix (0 : offerte à tous)].
 *  Ces têtes se portent sans coiffure : celles d'avant ne sont pas de leur style, les leurs restent à dessiner. */
const ROBES = {
  tigree: [['01', 'Crème', 0], ['02', 'Sable', 60], ['06', 'Rousse', 100], ['07', 'Taupe', 60], ['11', 'Brune', 80], ['13', 'Blanche', 150], ['14', 'Argentée', 120], ['17', 'Ardoise', 120], ['18', 'Noire', 150]],
  siamoise: [['01', 'Lilas', 0], ['02', 'Caramel', 60], ['04', 'Abricot', 80], ['07', 'Brume', 60], ['09', 'Châtaigne', 80], ['10', 'Chocolat', 120], ['14', 'Perle', 100], ['16', 'Ébène', 160], ['18', 'Fumée', 140]]
};
/** Pelage : [nom, image] pour la femme et la tête classique de l'homme, puis [nom, image] du plus proche pour les autres têtes de l'homme. */
const PELAGES = {
  roux: ['Roux', '02', 'Roux tigré', '07'], renard: ['Roux et blanc', '15', 'Tigre', '13'], acajou: ['Acajou tigré', '10', 'Écaille de tortue', '11'], sable: ['Sable', '08', 'Puma', '03'], dune: ['Beige des dunes', '18', 'Caracal', '17'], ocelot: ['Ocelot', '05', 'Guépard', '18'],
  leopard: ['Léopard', '13', 'Léopard', '05'], neige: ['Léopard des neiges', '03', 'Léopard des neiges', '06'], blanc: ['Tigre blanc', '11', 'Blanc', '09'], argent: ['Gris clair', '17', 'Siamois lilas', '16'], brume: ['Gris tigré', '09', 'Tigre argenté', '14'], taupe: ['Taupe tigré', '01', 'Taupe rayé', '01'],
  ardoise: ['Ardoise', '14', 'Ardoise', '10'], ombre: ['Panthère', '04', 'Panthère', '08'], etoile: ['Panthère étoilée', '07', 'Noir et blanc', '04'], brun: ['Brun sombre', '16', 'Brun et blanc', '15'], masque: ['Masque de lune', '06', 'Siamois', '02'], tricolore: ['Trois couleurs', '12', 'Trois couleurs', '12']
};
/** Nom, centre de l'iris, bord de l'iris ; vairons : une couleur par œil. */
const YEUX = {
  ambre: ['Ambre', '#f2b25a', '#a8621e'], orange: ['Orange', '#e8a163', '#9a5226'], dore: ['Doré', '#cfcb92', '#7d7843'], olive: ['Olive', '#c3cb86', '#6c763a'], turquoise: ['Turquoise', '#a9d6cf', '#4a8580'],
  glace: ['Glace', '#dbe3ee', '#8793a8'], azur: ['Azur', '#c3d6e6', '#6c8ba6'], bleu: ['Bleu', '#9db4dc', '#4f6ba3'], violette: ['Violette', '#b79bc4', '#6b4c7d'], vairons: ['Vairons', '#e8a163', '#9a5226', '#c3d6e6', '#6c8ba6']
};
/** Yeux des nouveaux designs tels qu'ils sont dessinés : [centre, bord] de leur pastille. Les couleurs de YEUX s'y posent par un calque qui
 *  repeint l'iris (images « tête-yeux-numéro du pelage-couleur »). Le choix se garde par tête dans le champ « iris » ; vide : yeux dessinés. */
const YEUX_DESSINES = { tigree: ['#b9c38d', '#5d8a6d'], siamoise: ['#a8cfee', '#5b8fc4'] };
/** Teinte des cheveux : [numéro, nom, ombre, milieu, lumière], mêmes numéros que les pelages dont elles viennent. */
const TEINTES_POIL = [
  ['04', 'Noir', '#231815', '#332723', '#53433f'], ['07', 'Corbeau', '#261c19', '#382d2a', '#5a4b47'], ['14', 'Ardoise', '#261c19', '#392e2b', '#5d4f4a'], ['09', 'Gris cendré', '#312420', '#4e3f3b', '#7c6a65'],
  ['01', 'Taupe', '#2e1f19', '#43322b', '#6d574e'], ['06', 'Brun fumé', '#2f1f19', '#413029', '#665047'], ['13', 'Brun profond', '#291913', '#3c2a23', '#6b554c'], ['16', 'Brun sombre', '#2a1b15', '#412d26', '#61483e'], ['12', 'Châtain foncé', '#2f201a', '#44312a', '#755649'],
  ['05', 'Châtain', '#362118', '#543a2e', '#856252'], ['02', 'Auburn', '#341d14', '#4c2f22', '#7f5543'], ['10', 'Acajou', '#341c12', '#4f3022', '#865944'], ['15', 'Roux', '#432417', '#683f2d', '#9f6b52'],
  ['08', 'Noisette', '#472d21', '#69493a', '#987260'], ['18', 'Blond cendré', '#614132', '#8c6a59', '#c6a491'], ['17', 'Argent', '#6b544b', '#9a837a', '#d4bdb4'], ['03', 'Neige', '#6b544b', '#9e867d', '#d7c0b6'], ['11', 'Blanc', '#775e54', '#a58d82', '#dac3b9']
];
/** Coiffures de l'homme : [numéro, nom, prix, rayon]. Prix 0 : offerte à tous. */
const COUPES = [
  ['B14', 'En arrière', 0, 'courtes'], ['B01', 'Vent de dune', 0, 'courtes'], ['B04', 'Crête', 0, 'courtes'], ['A14', 'Toupet noué', 30, 'courtes'], ['B02', 'Coiffée lisse', 50, 'courtes'], ['B03', 'Mèche de côté', 50, 'courtes'],
  ['B18', "Mèche d'aube", 50, 'courtes'], ['A08', 'Chignon ébouriffé', 50, 'courtes'], ['B08', 'Boucles sages', 60, 'courtes'], ['B12', 'Raie du marchand', 60, 'courtes'], ['A03', 'Houppe de neige', 60, 'courtes'], ['B07', 'Frange du voleur', 70, 'courtes'],
  ['B11', 'Cheveux longs', 0, 'longues'], ['A16', 'Grande crinière', 0, 'longues'], ['A09', 'Chignon du chaman', 0, 'longues'], ['B05', 'Ondulée', 80, 'longues'], ['B09', 'Mi-longue', 80, 'longues'], ['B06', 'Mèches libres', 90, 'longues'],
  ['B15', 'Boucles du barde', 100, 'longues'], ['B16', 'Boucles sauvages', 100, 'longues'], ['A15', 'Crinière à la natte', 160, 'longues'], ['A05', 'Nomade des dunes', 180, 'longues'],
  ['A02', 'Quatre nattes', 0, 'tressees'], ['A04', 'Natte du novice', 40, 'tressees'], ['A01', 'Tresse du guetteur', 40, 'tressees'], ['B10', 'Tresses serrées', 90, 'tressees'], ['B13', 'Nattes collées', 90, 'tressees'], ['A07', 'Frange du contrebandier', 110, 'tressees'],
  ['A18', "Perles d'os", 120, 'tressees'], ['A12', 'Nattes du mercenaire', 130, 'tressees'], ['A10', 'Natte du chef', 140, 'tressees'], ['A13', 'Perles de cuivre', 150, 'tressees'], ['A06', "Maître d'armes", 160, 'tressees'], ['A11', 'Passeur des sables', 170, 'tressees'],
  ['B17', 'Nattes du noble', 200, 'tressees'], ['A17', 'Seigneur des lunes', 250, 'tressees']
];
/** Coiffures de la femme, même forme ; l'image est le numéro sans son F. Le choix est gardé à part de celui de l'homme (champ « coiffe »). */
const COUPES_FEMME = [
  ['FB14', 'Mèche au vent', 0, 'courtes'], ['FB04', 'Courte ébouriffée', 0, 'courtes'], ['FA17', 'Bandeau tressé', 0, 'courtes'], ['FA12', 'Mèches du couchant', 60, 'courtes'], ['FA04', 'Deux fines nattes', 90, 'courtes'], ['FA07', 'Frange rebelle', 110, 'courtes'],
  ['FB02', 'Chignon bas', 70, 'attachees'], ['FA14', 'Chignon bouclé', 70, 'attachees'], ['FB08', 'Chignon de la marchande', 80, 'attachees'], ['FB12', 'Couronne tressée', 90, 'attachees'], ['FA16', 'Queue de la chasseuse', 100, 'attachees'],
  ['FA02', 'Chignon aux nattes', 100, 'attachees'], ['FA10', 'Chignon de la danseuse', 110, 'attachees'], ['FA08', 'Queue haute', 120, 'attachees'], ['FB15', 'Ruban de soie', 130, 'attachees'],
  ['FB18', 'Vagues et tresse', 0, 'longues'], ['FB01', 'Longue ondulée', 0, 'longues'], ['FB06', 'Longue sage', 0, 'longues'], ['FA06', 'Frange droite', 90, 'longues'], ['FB09', 'Demi-chignon', 90, 'longues'], ['FB07', 'Boucles de la nomade', 130, 'longues'],
  ['FA18', 'Boucles couronnées', 140, 'longues'], ['FA15', 'Cascade de cuivre', 150, 'longues'], ['FA11', 'Torsade de neige', 160, 'longues'], ['FA01', 'Grandes boucles nattées', 170, 'longues'], ['FB17', 'Dame des lunes', 200, 'longues'],
  ['FB11', 'Deux nattes', 0, 'tressees'], ['FB03', 'Natte de côté', 70, 'tressees'], ['FB16', 'Nattes de la guerrière', 120, 'tressees'], ['FA03', 'Grande natte de côté', 130, 'tressees'], ['FB13', "Tresses aux perles d'os", 150, 'tressees'],
  ['FA09', 'Cent nattes', 150, 'tressees'], ['FB05', 'Perles de cuivre', 160, 'tressees'], ['FB10', 'Cordes du désert', 170, 'tressees'], ['FA13', 'Chamane des sables', 190, 'tressees'], ['FA05', 'Reine des dunes', 250, 'tressees']
];
const TOUTES_COUPES = [...COUPES, ...COUPES_FEMME];
/** Les robes en articles du marchand : [identifiant « tête-numéro », nom, prix, tête]. */
const ROBES_VENDUES = Object.entries(ROBES).flatMap(([t, l]) => l.map(([n, nom, prix]) => [`${t}-${n}`, nom, prix, t]));
/** Tout ce qui s'achète : [identifiant, nom, prix]. */
const A_VENDRE = [...TOUTES_COUPES, ...ROBES_VENDUES];
const lesCoupes = genre => genre === 'femme' ? COUPES_FEMME : COUPES;
/** Le champ où la coiffure de ce genre est gardée. */
const champCoupe = genre => genre === 'femme' ? 'coiffe' : 'coupe';
const RAYONS = { courtes: 'Courtes', attachees: 'Attachées', longues: 'Longues', tressees: 'Tressées' };
const lesRayons = genre => Object.fromEntries(Object.entries(RAYONS).filter(([r]) => lesCoupes(genre).some(c => c[3] === r)));

/** Choix faits avec l'ancien personnage, et ce qui leur ressemble le plus. */
const ANCIENS = {
  pelage: { cuivre: 'acajou', spectral: 'ardoise', lune: 'renard' }, yeux: { emeraude: 'olive', cuivre: 'orange' },
  coupe: { arriere: 'B14', courte: '', criniere: 'A16', longue: 'B11', tresses: 'A02', chignon: 'A09', crete: 'B04' }
};
/** Une apparence toujours valable, quelle que soit sa provenance. */
function apparence(a) {
  a = a || {};
  const lire = (champ, liste, defaut) => { const v = Object.hasOwn(ANCIENS[champ] || {}, a[champ]) ? ANCIENS[champ][a[champ]] : a[champ]; return v === '' || (typeof v === 'string' && Object.hasOwn(liste, v)) ? v : defaut; };
  const parNumero = l => Object.fromEntries(l.map(c => [c[0], c]));
  const choisies = a.robes && typeof a.robes === 'object' ? a.robes : {}, robes = Object.fromEntries(Object.entries(ROBES).filter(([t, l]) => Object.hasOwn(choisies, t) && l.some(r => r[0] === choisies[t])).map(([t]) => [t, choisies[t]]));
  const voulus = a.iris && typeof a.iris === 'object' ? a.iris : {}, iris = Object.fromEntries(Object.keys(ROBES).filter(t => Object.hasOwn(voulus, t) && (voulus[t] === '' || (typeof voulus[t] === 'string' && Object.hasOwn(YEUX, voulus[t])))).map(t => [t, voulus[t]]));
  return { genre: a.genre === 'femme' || a.genre === 'homme' ? a.genre : '', pelage: lire('pelage', PELAGES, '') || 'roux', yeux: lire('yeux', YEUX, '') || 'ambre', tete: typeof a.tete === 'string' && (Object.hasOwn(TETES, a.tete) || Object.hasOwn(TETES_FEMME, a.tete)) ? a.tete : 'classique', robes, iris, coupe: lire('coupe', parNumero(COUPES), 'B14'), coiffe: lire('coiffe', parNumero(COUPES_FEMME), 'FB18'), teinte: lire('teinte', parNumero(TEINTES_POIL), '') };
}
/** La robe portée sur cette tête : celle choisie, sinon la première, offerte. Rien pour une tête d'avant. */
const laRobe = (p, tete = laTete(p)) => ROBES[tete] && (ROBES[tete].find(r => r[0] === p.robes?.[tete]) || ROBES[tete][0]);
/** La couleur d'yeux choisie pour cette tête, si c'est un nouveau design : une clé de YEUX, ou rien pour les yeux dessinés. */
const lIris = (p, tete = laTete(p)) => (ROBES[tete] && p.iris?.[tete]) || '';
/** Vrai si cette tête porte des coiffures : toutes, sauf les nouveaux designs pour l'instant. */
const coiffable = p => !ROBES[laTete(p)];
/** Ce qui change dans l'apparence quand on porte cet article : une robe (et sa tête) ou une coiffure. */
const porter = (id, a) => { const r = ROBES_VENDUES.find(x => x[0] === id); return r ? { tete: r[3], robes: { ...a.robes, [r[3]]: id.slice(r[3].length + 1) } } : { [champCoupe(a.genre)]: id }; };
/** Le pelage tel qu'il est peint sur cette tête : [nom, image]. */
const lePelage = p => { const tete = laTete(p), robe = laRobe(p, tete); return robe ? [`${lesTetes(p.genre)[tete][0]} ${robe[1].toLowerCase()}`, robe[0]] : tete === 'classique' || p.genre === 'femme' ? PELAGES[p.pelage] : PELAGES[p.pelage].slice(2); };
/** Le personnage. humeur : calme, joie ou triste ; petit : vignette cadrée sur la tête. */
function guide(humeur = 'calme', a = {}, petit = false) {
  const p = apparence(a), femme = p.genre === 'femme', tete = laTete(p), robe = laRobe(p, tete), [nom, n] = lePelage(p), coupe = p[champCoupe(p.genre)], debut = lesTetes(p.genre)[tete][1], iris = lIris(p, tete);
  const oreilles = femme ? tete === 'fauve' : tete !== 'classique'; // ailleurs, la coiffure laisse déjà la place aux oreilles
  const calque = (f, c = '') => `<img${c} src="images/${petit ? 'v' : 'g'}/${f}.webp?v=${VERSION_IMAGES}" alt="" draggable="false"${petit ? ' loading="lazy"' : ''}>`;
  const cheveux = coupe && !robe ? calque(`${femme ? 'f' : 'h'}-coupe-${coupe.slice(-3)}-${p.teinte || PELAGES[p.pelage][1]}`, ` class="${femme ? 'tf' : 't'}-${tete}"`) + (oreilles ? calque(`${debut}-oreilles-${n}`) : '') : '';
  return `<span class="guide ${humeur}${petit ? ' petit' : ''}" role="img" aria-label="Khajiit, ${femme ? 'femme' : 'homme'}, ${nom.toLowerCase()}${humeur === 'joie' ? ', heureux de toi' : humeur === 'triste' ? ', déçu avec toi' : ''}"><span>${calque(`${debut}-pelage-${n}`)}${robe ? (iris ? calque(`${debut}-yeux-${n}-${iris}`) : '') : calque(`${debut}-yeux-${p.yeux}`)}${cheveux}</span></span>`;
}
