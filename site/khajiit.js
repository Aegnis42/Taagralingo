// Le Khajiit du joueur, en calques superposés : la tête, dessinée d'une pièce avec ses yeux, dans la couleur de pelage choisie,
// puis un calque qui repeint les yeux quand on leur choisit une autre couleur. Les coiffures restent à dessiner.
// Images : images/g (grandes) et images/v (vignettes), même cadre pour tous les calques.

/** À augmenter quand des images changent : les navigateurs les gardent un an. */
const VERSION_IMAGES = 3;
/** Genres, dans l'ordre où l'éditeur les propose. */
const GENRES = { homme: 'Homme', femme: 'Femme' };
/** Têtes : [nom, genre]. La clé commence le nom des images. La première est celle de qui n'a rien choisi. */
const TETES = { tigre: ['Tigré', 'homme'], siamois: ['Siamois', 'homme'], tachete: ['Tacheté', 'homme'], tigree: ['Tigrée', 'femme'], siamoise: ['Siamoise', 'femme'], tachetee: ['Tachetée', 'femme'] };
/** Pelages de chaque tête, vendus chez le marchand : [numéro écrit sous le dessin, nom, prix (0 : offert à tous)].
 *  Images « tête-pelage-numéro ». */
const ROBES = {
  tigre: [['01', 'Crème', 0], ['03', 'Sable', 60], ['06', 'Roux', 100], ['07', 'Taupe', 60], ['08', 'Fauve', 80], ['09', 'Brun', 100], ['11', 'Beige', 80], ['13', 'Blanc', 150], ['15', 'Argenté', 120]],
  siamois: [['01', 'Lilas', 0], ['02', 'Caramel', 60], ['07', 'Brume', 60], ['08', 'Noisette', 80], ['10', 'Chocolat', 120], ['12', 'Havane', 140], ['13', 'Givre', 100], ['14', 'Perle', 100], ['16', 'Ébène', 160]],
  tachete: [['01', 'Crème', 0], ['02', 'Sable', 60], ['06', 'Roux', 100], ['09', 'Brun', 80], ['10', 'Écaille', 120], ['11', 'Flamme', 100], ['13', 'Pie', 140], ['15', 'Argenté', 120], ['18', 'Noir', 150]],
  tigree: [['01', 'Crème', 0], ['02', 'Sable', 60], ['06', 'Rousse', 100], ['07', 'Taupe', 60], ['11', 'Brune', 80], ['13', 'Blanche', 150], ['14', 'Argentée', 120], ['17', 'Ardoise', 120], ['18', 'Noire', 150]],
  siamoise: [['01', 'Lilas', 0], ['02', 'Caramel', 60], ['04', 'Abricot', 80], ['07', 'Brume', 60], ['09', 'Châtaigne', 80], ['10', 'Chocolat', 120], ['14', 'Perle', 100], ['16', 'Ébène', 160], ['18', 'Fumée', 140]],
  tachetee: [['01', 'Crème', 0], ['02', 'Sable', 60], ['06', 'Rousse', 100], ['09', 'Brune', 80], ['10', 'Écaille', 120], ['11', 'Flamme', 100], ['13', 'Pie', 140], ['15', 'Argentée', 120], ['18', 'Noire', 150]]
};
/** Couleurs d'yeux : nom, puis centre et bord de la pastille ; vairons : une couleur par œil. Un calque les repeint sur l'iris du dessin
 *  (images « tête-yeux-numéro du pelage-couleur »). Le choix se garde par tête dans le champ « iris » ; vide : yeux dessinés. */
const YEUX = {
  ambre: ['Ambre', '#eeb154', '#9b6500'], orange: ['Orange', '#e99355', '#944900'], dore: ['Doré', '#dac871', '#8b7a25'], olive: ['Olive', '#abba6f', '#616d27'], turquoise: ['Turquoise', '#7ad0c5', '#2d8178'],
  glace: ['Glace', '#c7d6e6', '#7a8896'], azur: ['Azur', '#6ecbf3', '#1a7c9f'], bleu: ['Bleu', '#5d87d7', '#1b3e83'], violette: ['Violette', '#a886cf', '#5d3f7d'], vairons: ['Vairons', '#e99355', '#944900', '#6ecbf3', '#1a7c9f']
};
/** Les yeux tels qu'ils sont dessinés sur chaque tête : [centre, bord] de leur pastille. */
const YEUX_DESSINES = { tigre: ['#85b382', '#466f49'], siamois: ['#62aaef', '#2d63a9'], tachete: ['#e9bf27', '#a27a00'], tigree: ['#b9c38d', '#5d8a6d'], siamoise: ['#a8cfee', '#5b8fc4'], tachetee: ['#e6bf1b', '#9f7900'] };
/** Les pelages en articles du marchand : [identifiant « tête-numéro », nom, prix, tête]. */
const ROBES_VENDUES = Object.entries(ROBES).flatMap(([t, l]) => l.map(([n, nom, prix]) => [`${t}-${n}`, nom, prix, t]));
/** Tout ce qui s'achète : [identifiant, nom, prix]. */
const A_VENDRE = ROBES_VENDUES;

/** Une apparence toujours valable, quelle que soit sa provenance. tete est vide tant que le joueur n'a rien choisi ;
 *  genre est celui de sa tête, ou sans tête celui qu'il avait choisi autrefois, qui désigne alors la tête montrée. */
function apparence(a) {
  a = a || {};
  const parTete = (champ, bon) => { const v = a[champ] && typeof a[champ] === 'object' ? a[champ] : {}; return Object.fromEntries(Object.keys(ROBES).filter(t => Object.hasOwn(v, t) && bon(t, v[t])).map(t => [t, v[t]])); };
  const tete = typeof a.tete === 'string' && Object.hasOwn(TETES, a.tete) ? a.tete : '';
  return { genre: tete ? TETES[tete][1] : a.genre === 'femme' || a.genre === 'homme' ? a.genre : '', tete,
    robes: parTete('robes', (t, n) => ROBES[t].some(r => r[0] === n)), iris: parTete('iris', (t, c) => c === '' || (typeof c === 'string' && Object.hasOwn(YEUX, c))) };
}
/** La première tête d'un genre : celle qu'on prend en le choisissant. */
const teteDuGenre = g => Object.keys(TETES).find(t => TETES[t][1] === g);
/** La tête montrée : celle choisie, sinon la première de son genre, sinon la première. */
const laTete = p => Object.hasOwn(TETES, p.tete) ? p.tete : teteDuGenre(p.genre) || Object.keys(TETES)[0];
/** Le pelage porté sur cette tête : celui choisi, sinon le premier, offert. */
const laRobe = (p, tete = laTete(p)) => ROBES[tete].find(r => r[0] === p.robes?.[tete]) || ROBES[tete][0];
/** La couleur d'yeux choisie pour cette tête : une clé de YEUX, ou rien pour les yeux dessinés. */
const lIris = (p, tete = laTete(p)) => p.iris?.[tete] || '';
/** Ce qui change dans l'apparence quand on porte cet article : le pelage, et sa tête. */
const porter = (id, a) => { const r = ROBES_VENDUES.find(x => x[0] === id); return { tete: r[3], genre: TETES[r[3]][1], robes: { ...a.robes, [r[3]]: id.slice(r[3].length + 1) } }; };
/** Le pelage porté : [nom avec celui de la tête, numéro]. */
const lePelage = p => { const tete = laTete(p), robe = laRobe(p, tete); return [`${TETES[tete][0]} ${robe[1].toLowerCase()}`, robe[0]]; };
/** Le personnage. humeur : calme, joie ou triste ; petit : vignette cadrée sur la tête. */
function guide(humeur = 'calme', a = {}, petit = false) {
  const p = apparence(a), tete = laTete(p), [nom, n] = lePelage(p), iris = lIris(p, tete), elle = TETES[tete][1] === 'femme';
  const calque = f => `<img src="images/${petit ? 'v' : 'g'}/${tete}-${f}.webp?v=${VERSION_IMAGES}" alt="" draggable="false"${petit ? ' loading="lazy"' : ''}>`;
  return `<span class="guide ${humeur}${petit ? ' petit' : ''}" role="img" aria-label="Khajiit, ${TETES[tete][1]}, ${nom.toLowerCase()}${humeur === 'joie' ? `, ${elle ? 'heureuse' : 'heureux'} de toi` : humeur === 'triste' ? `, ${elle ? 'déçue' : 'déçu'} avec toi` : ''}"><span>${calque(`pelage-${n}`)}${iris ? calque(`yeux-${n}-${iris}`) : ''}</span></span>`;
}
