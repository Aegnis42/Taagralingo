// Dessins du site (SVG) : paysage, ciel, constellations, adversaires, icônes.

/** Paysage de l'accueil : montagnes du nord, aurore, deux lunes, camp de la caravane. */
function decor() {
  const pic = (x, y, l, h, f, o, n) => `<path d="M${x - l} ${y}L${x - l * .42} ${y - h * .55}l${l * .1} ${h * .04}L${x} ${y - h}l${l * .3} ${h * .34} ${l * .12}-${h * .04}L${x + l} ${y}z" fill="${f}"/><path d="M${x} ${y - h}l${l * .3} ${h * .34} ${l * .12}-${h * .04}L${x + l} ${y}H${x + l * .12}l-${l * .1}-${h * .42} ${l * .08}-${h * .2}z" fill="${o}"/><path d="M${x} ${y - h}l-${l * .3} ${h * .34} ${l * .1}-${h * .03} ${l * .02} ${h * .16} ${l * .1}-${h * .13} ${l * .07} ${h * .2} ${l * .05}-${h * .22}z" fill="${n}"/>`;
  const pin = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-120l14 34-7-2 16 32-9-3 20 36H6V0h-12v-23h-28l20-36-9 3 16-32-7 2z" fill="${f}"/>`;
  const tente = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-84 0L-6-92 6-92 92 0z" fill="#6b4a30"/><path d="M0-92h6L92 0H34z" fill="#3f2b1e"/><path d="M-24 0L0-70 26 0z" fill="#1a110c"/><path d="M-12 0L0-40 14 0z" fill="#e58a35" opacity=".55"/><path d="M-12-106L4-86M12-106L-4-86" stroke="#2a1c13" stroke-width="5"/><path d="M-58-27l20 8M62-34l-16 12M-40-50l18 8" stroke="#a9762f" stroke-width="4"/></g>`;
  const arche = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#1b2d38" stroke-width="11"><path d="M0 0Q-4-84 46-104 96-84 92 0M58 0Q54-70 100-88 146-70 142 0M112 0Q110-56 150-72 190-56 188 0"/></g>`;
  const loin = (x, l, h) => pic(x, 435, l, h, '#39576a', '#2a4354', '#a9c0ca');
  return `<svg class="decor" viewBox="0 0 1400 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="nuitee" x2="0" y2="1"><stop stop-color="#05080f"/><stop offset=".45" stop-color="#10283a"/><stop offset=".8" stop-color="#4b6b78"/></linearGradient>
<linearGradient id="aur" x2="0" y2="1"><stop stop-color="#59d6b0" stop-opacity="0"/><stop offset=".7" stop-color="#4fc7ab" stop-opacity=".5"/><stop offset="1" stop-color="#8be7c0" stop-opacity="0"/></linearGradient>
<linearGradient id="brume" x2="0" y2="1"><stop stop-color="#8fb0ba" stop-opacity="0"/><stop offset="1" stop-color="#8fb0ba" stop-opacity=".42"/></linearGradient>
<radialGradient id="masser" cx=".34" cy=".32"><stop stop-color="#d98a6b"/><stop offset=".6" stop-color="#9a4b3d"/><stop offset="1" stop-color="#45202a"/></radialGradient><radialGradient id="secunda" cx=".35" cy=".3"><stop stop-color="#f6f1e2"/><stop offset="1" stop-color="#95a3ac"/></radialGradient>
<radialGradient id="braise"><stop stop-color="#ffb04f" stop-opacity=".75"/><stop offset=".4" stop-color="#e5762a" stop-opacity=".26"/><stop offset="1" stop-color="#e5762a" stop-opacity="0"/></radialGradient>
<filter id="flou" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="14"/></filter></defs>
<rect width="1400" height="560" fill="url(#nuitee)"/>
<g fill="#dfeaf0">${Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 197 + i * i * 13 + 40) % 1400}" cy="${(i * 83 + i * i * 7 + 14) % 300}" r="${.7 + i % 4 * .45}" opacity="${.3 + i % 5 * .15}"/>`).join('')}</g>
<g filter="url(#flou)"><path d="M-40 210Q180 60 420 150T860 110V10Q640 90 420 20T-40 90z" fill="url(#aur)"/><path d="M560 250Q800 130 1040 210t420-60V50Q1240 150 1040 90T560 130z" fill="url(#aur)" opacity=".75"/></g>
<circle cx="1010" cy="140" r="88" fill="url(#masser)"/><g fill="#5f2c2c" opacity=".35"><ellipse cx="980" cy="118" rx="26" ry="15"/><ellipse cx="1034" cy="166" rx="32" ry="14"/><circle cx="1010" cy="84" r="9"/><circle cx="958" cy="160" r="8"/></g>
<circle cx="1122" cy="92" r="30" fill="url(#secunda)"/><g fill="#7b8a94" opacity=".5"><circle cx="1114" cy="88" r="5"/><circle cx="1130" cy="102" r="4"/></g>
${loin(120, 260, 210)}${loin(420, 230, 170)}${loin(1250, 270, 220)}${pic(720, 440, 330, 318, '#33505f', '#213846', '#c3d5db')}${loin(980, 230, 180)}
<rect y="250" width="1400" height="200" fill="url(#brume)"/>
<path d="M0 420q120-40 260-14t250-22 260 12 260-22 220 14 150-10v200H0z" fill="#1e333f"/>${arche(300, 412, .62)}
<g>${[[30, .9], [80, 1.1], [140, .8], [205, 1], [560, .7], [600, .85], [650, .65], [930, .7], [1180, .95], [1240, 1.2], [1310, 1], [1372, 1.25]].map(([x, s]) => pin(x, 470, s, '#11212a')).join('')}</g>
<path d="M0 462q260-36 560-8t520-10 320 6v110H0z" fill="#0f1b21"/><path d="M0 478q300-26 620 2t780-14v94H0z" fill="#162329"/>
<circle cx="900" cy="482" r="230" fill="url(#braise)" class="lueur"/>
${tente(770, 490, 1.05)}${tente(1030, 494, .85)}
<g transform="translate(900 504)"><path d="M-26 0l44-13M26 0l-44-13" stroke="#2a1c13" stroke-width="8" stroke-linecap="round"/><g class="flamme"><path d="M-18-8q-6-24 10-34 0-14 8-26 4 18 14 28 10 14 2 32z" fill="#e5762a"/><path d="M-9-8q-3-16 7-24 1-8 4-13 5 12 8 18 5 10-2 19z" fill="#ffd27a"/></g></g>
${pin(20, 560, 1.7, '#070d11')}${pin(1330, 566, 1.9, '#070d11')}${pin(1240, 572, 1.3, '#070d11')}
<path d="M0 548q350-30 720-6t680-12v40H0z" fill="#0b0e11"/></svg>`;
}

/** Ciel de nébuleuse derrière une constellation : deux voiles de couleur et des étoiles. */
const TEINTES = [['#0d5b72', '#7a4a2a'], ['#254a86', '#5b2c6a'], ['#7c3d22', '#5c2240'], ['#1a6a63', '#2a3f7a']];
function nebuleuse(i) {
  const [a, b] = TEINTES[i % 4], voile = (id, graine, f, c) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="4" seed="${graine}" result="n"/><feColorMatrix in="n" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.600 1.200 0 0 -1.500" result="m"/><feFlood flood-color="${c}"/><feComposite in2="m" operator="in"/></filter>`;
  return `<svg class="nebuleuse" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${voile('v1', i * 7 + 3, '.0028 .0052', a)}${voile('v2', i * 5 + 11, '.0045 .0075', b)}</defs><rect width="1200" height="700" fill="#06090e"/><rect width="1200" height="700" filter="url(#v1)"/><rect width="1200" height="700" filter="url(#v2)" opacity=".7"/>
<g fill="#eaf4fa">${Array.from({ length: 110 }, (_, k) => `<circle cx="${(k * 211 + k * k * 17 + i * 90) % 1200}" cy="${(k * 97 + k * k * 11) % 700}" r="${.6 + k % 5 * .35}" opacity="${.25 + k % 4 * .2}"/>`).join('')}</g></svg>`;
}

/** Une constellation par étape : nom, silhouette et sept étoiles dans l'ordre du chemin (cadre de 100 sur 100). */
const cercle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0`;
const arr = v => Math.round(v * 10) / 10;
/** Pièces de dessin : maillon de chaîne penché, étoile à quatre branches, cercle festonné. */
const maillon = (x, y) => `M${arr(x - 14.3)} ${arr(y - 15.4)}a21 12 47 1 0 28.6 30.8a21 12 47 1 0-28.6-30.8M${arr(x - 8.2)} ${arr(y - 8.8)}a12 4.5 47 1 0 16.4 17.6a12 4.5 47 1 0-16.4-17.6`;
const eclat = (x, y, r) => { const a = r / 4, b = r * .75; return `M${x} ${y - r}l${a} ${b} ${b} ${a} ${-b} ${a} ${-a} ${b} ${-a} ${-b} ${-b} ${-a} ${b} ${-a}z`; };
const feston = (x, y, r, n, h) => `M${x + r} ${y}` + Array.from({ length: n }, (_, k) => { const a = (k + .5) / n * 2 * Math.PI, b = (k + 1) / n * 2 * Math.PI; return `Q${arr(x + (r + h) * Math.cos(a))} ${arr(y + (r + h) * Math.sin(a))} ${arr(x + r * Math.cos(b))} ${arr(y + r * Math.sin(b))}`; }).join('') + 'z';
const CONSTELLATIONS = [
  ['La Patte', 'M50 46C68 46 80 60 76 74 71 90 60 83 50 85 40 83 29 90 24 74 20 60 32 46 50 46z' + cercle(14, 40, 9) + cercle(34, 18, 10) + cercle(64, 16, 10) + cercle(86, 38, 9), [[14, 40], [34, 18], [64, 16], [86, 38], [76, 70], [50, 85], [24, 70]]],
  ['Le Visage', 'M22 10L37 27Q50 23 63 27L78 10 86 44Q88 68 50 88 12 68 14 44zM28 46Q38 38 46 52 34 54 28 46zM72 46Q62 38 54 52 66 54 72 46zM45 64h10l-5 6z', [[22, 11], [14, 44], [27, 70], [50, 87], [73, 70], [86, 44], [78, 11]]],
  ['Le Cimeterre', 'M30 72Q72 60 80 6 102 56 38 82zM23 62L44 90M33 77L10 88', [[11, 86], [34, 78], [57, 69], [76, 54], [87, 32], [80, 8], [56, 32]]],
  ['Les Deux Lunes', cercle(41, 52, 33) + cercle(87, 15, 9) + cercle(30, 44, 6) + cercle(52, 64, 8), [[41, 19], [11, 38], [14, 70], [41, 85], [69, 70], [72, 40], [87, 15]]],
  ['Le Coureur', 'M8 24Q14 48 28 45 48 35 70 37L77 22 84 28Q97 29 95 40L83 49 80 62 91 80 83 83 70 61Q54 60 41 59L23 83 14 81 27 57Q6 54 8 24z', [[8, 24], [28, 45], [18, 81], [47, 59], [87, 80], [71, 38], [93, 30]]],
  ['La Bourse', 'M36 24L28 9H72L64 24Q92 46 85 74 78 89 50 89 22 89 15 74 8 46 36 24zM34 25H66', [[72, 9], [28, 9], [14, 48], [22, 78], [50, 88], [78, 78], [86, 48]]],
  ['Le Bouclier', 'M50 7L87 19Q90 62 50 90 10 62 13 19zM50 7V90M13 42H87', [[50, 8], [13, 20], [16, 51], [33, 77], [67, 77], [84, 51], [87, 20]]],
  ["L'Œil", 'M6 47Q50 4 94 47 50 92 6 47zM50 30Q42 47 50 64 58 47 50 30z' + cercle(50, 47, 18), [[7, 47], [30, 27], [68, 26], [93, 47], [69, 69], [31, 69], [50, 47]]],
  ['Le Sablier', 'M18 9H82Q80 34 56 49 80 64 82 88H18Q20 64 44 49 20 34 18 9zM32 76Q50 62 68 76', [[82, 9], [18, 9], [32, 34], [51, 49], [70, 66], [82, 88], [18, 88]]],
  ['La Voile', 'M8 68H92Q84 88 68 88H32Q16 88 8 68zM50 68V8Q84 24 80 56H50M45 16Q20 34 20 56H45', [[24, 40], [50, 9], [80, 46], [92, 68], [67, 88], [33, 88], [8, 68]]],
  ['La Balance', 'M50 8V88M32 88H68M14 20H86M14 20L3 56H25zM86 20L75 56H97zM3 56Q14 70 25 56M75 56Q86 70 97 56', [[14, 58], [14, 20], [50, 9], [86, 20], [86, 58], [50, 46], [50, 87]]],
  ['La Tente', 'M50 10L94 86H6zM50 10L34 86M50 10L66 86M46 2L54 18M54 2L46 18', [[7, 84], [27, 48], [50, 11], [73, 48], [93, 84], [64, 80], [37, 80]]],
  // Deuxième ciel : le foyer
  ['Le Masque', 'M8 30Q50 14 92 30Q94 62 70 74Q56 78 50 64Q44 78 30 74Q6 62 8 30zM22 42Q32 32 43 44Q32 52 22 42zM78 42Q68 32 57 44Q68 52 78 42zM8 30L3 16M92 30L97 16', [[10, 33], [34, 23], [66, 23], [90, 33], [80, 67], [50, 64], [20, 67]]],
  ['La Griffe', 'M18 14Q40 4 58 16Q84 34 82 90Q70 56 46 44Q30 38 16 40Q8 26 18 14zM30 22Q56 26 68 52', [[82, 88], [79, 54], [70, 28], [46, 9], [19, 15], [18, 41], [50, 46]]],
  ['Le Prisme', 'M44 12L74 74H14zM4 53L29 43M59 43L96 29M59 43L97 45M59 43L95 63', [[6, 52], [44, 12], [14, 74], [74, 74], [59, 43], [94, 30], [94, 62]]],
  ['Le Poisson', 'M8 50Q36 16 70 44L92 26Q86 50 92 74L70 56Q36 84 8 50zM38 30Q52 12 60 34M38 37Q46 50 38 63' + cercle(22, 46, 3), [[8, 50], [38, 31], [68, 43], [92, 26], [92, 74], [61, 63], [38, 69]]],
  ['Le Chaton', 'M30 30L32 12L44 22Q52 20 58 22L70 12L72 30Q76 44 64 52Q80 64 76 88H30Q24 66 38 52Q26 44 30 30zM76 88Q96 86 90 64M42 36h5M55 36h5M49 42h4', [[32, 12], [70, 12], [73, 38], [90, 64], [76, 87], [30, 87], [29, 66]]],
  ['Le Chaudron', 'M14 30H86M18 30Q4 74 34 84H66Q96 74 82 30M30 83L24 94M70 83L76 94M38 22Q32 14 40 8M50 20Q44 12 52 4M62 22Q56 14 64 8', [[14, 30], [50, 9], [86, 30], [87, 60], [66, 85], [34, 85], [13, 60]]],
  ['La Chope', 'M24 26H66V86H24zM24 40H66M24 72H66M66 36Q92 36 90 56Q88 76 66 74M24 26Q20 14 32 14Q36 6 46 10Q54 4 60 12Q72 12 66 26', [[22, 27], [44, 9], [68, 27], [90, 56], [66, 86], [24, 86], [23, 56]]],
  ['Le Bol', 'M8 44H92Q88 80 62 84H38Q12 80 8 44zM38 84L34 92H66L62 84M36 34Q30 24 38 16M52 34Q46 22 54 12M68 34Q62 24 70 16', [[8, 44], [54, 12], [92, 44], [84, 68], [64, 88], [36, 88], [16, 68]]],
  ['La Maison', 'M14 46V88H86V46M6 50L50 12L94 50M42 88V64H58V88M70 29V14H80V38M22 58h12v12H22z', [[10, 48], [50, 12], [76, 15], [90, 48], [86, 88], [50, 65], [14, 88]]],
  ['La Botte', 'M34 8H62V54Q64 64 80 68Q94 72 92 88H30V60Q36 40 34 8zM30 80H92M34 20H62', [[34, 8], [62, 8], [62, 40], [86, 70], [90, 88], [30, 88], [31, 56]]],
  ["L'Arbre", 'M50 6Q72 4 76 22Q94 26 88 46Q90 62 68 60Q60 68 50 62Q40 68 32 60Q10 62 12 46Q6 26 24 22Q28 4 50 6zM44 63Q46 80 34 92H66Q54 80 56 63M50 62V40M50 48L38 36M50 44L62 32', [[50, 6], [86, 36], [70, 60], [62, 90], [38, 90], [30, 60], [14, 36]]],
  ['La Lanterne', cercle(50, 9, 5) + 'M30 28L50 15L70 28zM32 28V76H68V28M26 76H74V86H26zM50 40Q60 52 50 66Q40 52 50 40z', [[50, 6], [72, 28], [70, 54], [74, 84], [26, 84], [30, 54], [28, 28]]],
  // Troisième ciel : le sablier
  ['Le Soleil levant', 'M6 70H94M24 70A26 26 0 0 1 76 70M50 34V12M30 42L16 24M70 42L84 24M20 56L4 48M80 56L96 48M30 80H70M40 90H60', [[8, 70], [16, 24], [50, 12], [84, 24], [92, 70], [50, 88], [50, 45]]],
  ['La Roue', cercle(50, 50, 40) + cercle(50, 50, 8) + 'M50 42V10M56.3 45L81.3 25.1M57.8 51.8L89 58.9M53.5 57.2L67.4 86M46.5 57.2L32.6 86M42.2 51.8L11 58.9M43.7 45L18.7 25.1', [[50, 10], [81, 25], [89, 59], [67, 86], [33, 86], [11, 59], [19, 25]]],
  ['Le Boulier', 'M10 14H90V86H10zM10 32H90M10 50H90M10 68H90' + [[26, 32], [38, 32], [70, 32], [30, 50], [62, 50], [74, 50], [22, 68], [50, 68], [78, 68]].map(([x, y]) => cercle(x, y, 5)).join(''), [[10, 14], [50, 14], [90, 14], [90, 50], [90, 86], [10, 86], [10, 50]]],
  ['La Feuille', 'M50 6Q88 30 76 62Q68 82 50 86Q32 82 24 62Q12 30 50 6zM50 14V96M50 34L66 24M50 34L34 24M50 50L72 40M50 50L28 40M50 66L68 58M50 66L32 58', [[50, 6], [75, 33], [76, 62], [50, 92], [24, 62], [25, 33], [50, 50]]],
  ['La Graine', 'M6 62H94M50 62Q70 66 68 80Q62 94 50 94Q38 94 32 80Q30 66 50 62zM50 62V36M50 38Q30 36 24 16Q46 14 50 38zM50 38Q70 36 76 16Q54 14 50 38z', [[8, 62], [24, 16], [50, 40], [76, 16], [92, 62], [50, 92], [50, 65]]],
  ['Les Deux Tours', 'M14 90V20H10V8H18V14H26V8H34V14H42V8H50V20H46V90zM58 90V52H54V40H62V46H70V40H78V46H86V40H94V52H90V90zM26 90V74Q30 68 34 74V90M70 90V78Q74 72 78 78V90M30 34V44M74 60V66', [[14, 88], [12, 10], [48, 10], [46, 50], [92, 42], [90, 88], [52, 88]]],
  ["L'Échelle", 'M22 94L40 6M60 94L78 6M37 20H75M33.5 38H71.5M30 56H68M26 74H64', [[22, 92], [30, 56], [37, 20], [78, 8], [71, 40], [65, 70], [60, 92]]],
  ['La Rose des vents', 'M50 4L58 42L96 50L58 58L50 96L42 58L4 50L42 42zM26 26L50 44L74 26L56 50L74 74L50 56L26 74L44 50z', [[50, 6], [74, 26], [94, 50], [74, 74], [50, 94], [6, 50], [26, 26]]],
  ['La Clef', cercle(50, 26, 20) + cercle(50, 26, 9) + 'M46 46V94H54V46M54 66H72V76H54M54 82H66V90H54' + cercle(16, 12, 9), [[10, 10], [30, 28], [50, 6], [70, 28], [50, 52], [72, 72], [50, 92]]],
  ['La Chaîne', maillon(24, 22) + maillon(50, 50) + maillon(76, 78), [[10, 8], [33, 14], [37, 36], [59, 42], [63, 64], [85, 70], [90, 92]]],
  ['La Flèche', 'M12 88L78 22M90 10L62 18L82 38zM12 88L10 70M12 88L30 92M22 78L20 60M22 78L44 84M32 68L30 50M32 68L50 72', [[90, 10], [64, 18], [82, 36], [56, 44], [34, 66], [12, 88], [44, 85]]],
  ['La Porte', 'M20 92V40Q20 8 50 8Q80 8 80 40V92zM50 8V92M35 11V92M65 11V92M20 34H32M20 70H32M10 92H90' + cercle(58, 58, 3), [[20, 90], [20, 52], [28, 18], [50, 8], [72, 18], [80, 52], [80, 90]]],
  // Quatrième ciel : Tamriel
  ['Le Palmier', 'M44 92Q40 60 51 36L58 38Q48 62 55 92zM54 36Q32 20 8 36M54 36Q40 10 16 10M54 36Q56 14 48 4M54 36Q68 10 90 10M54 36Q80 24 96 42M54 36Q70 38 78 54M22 92H82', [[8, 34], [18, 10], [50, 6], [86, 12], [94, 40], [50, 62], [50, 92]]],
  ["L'Éclair", 'M22 50Q6 48 8 34Q10 20 26 22Q32 6 50 10Q66 6 72 22Q90 20 92 36Q92 50 76 50zM52 50L36 72H50L42 94L68 64H54L62 50', [[8, 36], [26, 18], [50, 8], [74, 18], [92, 36], [66, 64], [42, 92]]],
  ['Le Puits', 'M18 30L50 8L82 30zM28 30V62M72 30V62M28 38H72M50 38V50M44 50H56L54 60H46zM18 62H82V90H18zM18 76H82M34 62V76M50 76V90M66 62V76', [[18, 30], [50, 8], [82, 30], [82, 62], [82, 90], [18, 90], [18, 62]]],
  ['Le Marteau', 'M32 32L52 12L92 52L72 72zM9 89L49 49L55 55L15 95z', [[12, 92], [32, 72], [52, 52], [32, 32], [52, 12], [92, 52], [72, 72]]],
  ['Le Chariot', 'M10 34H72V62H10zM10 34Q41 2 72 34M72 54L96 44' + cercle(26, 74, 14) + cercle(60, 74, 14) + cercle(26, 74, 3) + cercle(60, 74, 3), [[10, 34], [41, 18], [72, 34], [94, 46], [60, 88], [26, 88], [10, 60]]],
  ['Le Heaume', 'M22 62Q20 18 50 16Q80 18 78 62zM46 62V84H54V62M22 62L26 84L40 70M78 62L74 84L60 70M24 40Q4 36 6 10Q14 28 28 30M76 40Q96 36 94 10Q86 28 72 30M22 50H78', [[6, 10], [50, 16], [94, 10], [78, 58], [50, 84], [22, 58], [50, 48]]],
  ['Les Lames croisées', 'M88 8L74 14L22 66L32 76L84 24zM14 62L36 84M25 73L12 86M12 8L26 14L78 66L68 76L16 24zM86 62L64 84M75 73L88 86' + cercle(10, 88, 4) + cercle(90, 88, 4), [[12, 8], [50, 44], [88, 8], [86, 62], [90, 88], [10, 88], [14, 62]]],
  ["L'Étendard", 'M20 6V94M20 12H84L70 30L84 48H20' + cercle(44, 30, 8), [[20, 8], [52, 12], [84, 12], [84, 48], [48, 48], [20, 50], [20, 92]]],
  ['Le Croissant', 'M64 10A42 42 0 1 0 88 62A34 34 0 1 1 64 10z' + eclat(72, 36, 10), [[64, 10], [30, 11], [8, 36], [12, 70], [40, 90], [72, 84], [88, 62]]],
  ['Le Bâton', 'M44 94L48 36H54L50 94zM40 34Q36 18 46 8M62 34Q66 18 56 8' + cercle(51, 20, 9) + eclat(20, 24, 8) + eclat(82, 40, 8) + eclat(24, 64, 7) + eclat(78, 74, 7), [[51, 10], [20, 24], [50, 50], [82, 40], [78, 74], [47, 92], [24, 64]]],
  ['Le Cadenas', 'M30 46V30Q30 8 50 8Q70 8 70 30V46M40 46V30Q40 18 50 18Q60 18 60 30V46M18 46H82V92H18zM47 68L44 82H56L53 68' + cercle(50, 64, 6), [[50, 8], [70, 26], [82, 48], [82, 90], [18, 90], [18, 48], [30, 26]]],
  ['La Couronne', 'M10 78L6 30L30 52L50 16L70 52L94 30L90 78zM10 68H90' + cercle(50, 11, 4) + cercle(6, 25, 4) + cercle(94, 25, 4), [[6, 28], [30, 52], [50, 14], [70, 52], [94, 28], [90, 78], [10, 78]]],
  // Cinquième ciel : les sages
  ['La Fiole', 'M42 6H58V14H42zM44 14V34Q14 46 16 70Q20 92 50 92Q80 92 84 70Q86 46 56 34V14M18 62Q34 54 50 62Q66 70 82 62' + cercle(40, 76, 3) + cercle(58, 74, 4), [[50, 8], [76, 46], [84, 70], [50, 92], [16, 70], [24, 46], [50, 62]]],
  ['Le Cœur', 'M50 88Q6 56 8 32Q10 10 30 10Q44 10 50 26Q56 10 70 10Q90 10 92 32Q94 56 50 88z', [[50, 88], [16, 56], [9, 28], [32, 10], [68, 10], [91, 28], [84, 56]]],
  ['Le Miroir', 'M50 6Q82 6 82 38Q82 68 50 68Q18 68 18 38Q18 6 50 6zM50 14Q74 14 74 38Q74 60 50 60Q26 60 26 38Q26 14 50 14zM44 68L46 94H54L56 68M38 30Q42 22 52 22', [[50, 6], [80, 22], [78, 54], [50, 68], [50, 93], [22, 54], [20, 22]]],
  ['Le Joyau', 'M26 14H74L94 40L50 92L6 40zM6 40H94M26 14L38 40L50 14L62 40L74 14M38 40L50 92L62 40', [[26, 14], [74, 14], [94, 40], [72, 66], [50, 92], [28, 66], [6, 40]]],
  ['La Plume', 'M88 8Q62 8 44 26Q24 46 30 70Q54 76 74 56Q92 36 88 8zM84 12L30 70L12 92M40 60L56 62M50 48L68 50M60 36L78 36', [[12, 92], [30, 68], [36, 36], [60, 12], [88, 8], [86, 40], [62, 66]]],
  ['Le Tambour', 'M12 40a38 12 0 1 0 76 0a38 12 0 1 0-76 0M12 40V76M88 40V76M12 76a38 12 0 0 0 76 0M12 50L31 84L50 54L69 84L88 50M30 30L70 6M70 30L30 6', [[28, 6], [72, 6], [88, 40], [88, 76], [50, 88], [12, 76], [12, 40]]],
  ["L'Épi", 'M50 96V30M50 70Q64 66 64 52Q52 54 50 70zM50 70Q36 66 36 52Q48 54 50 70zM50 52Q64 48 64 34Q52 36 50 52zM50 52Q36 48 36 34Q48 36 50 52zM50 30Q58 18 50 6Q42 18 50 30zM64 52L84 38M36 52L18 36M64 34L80 16M36 34L20 16M50 88Q28 84 14 66M50 88Q72 84 86 66', [[50, 6], [80, 16], [84, 40], [86, 66], [50, 94], [14, 66], [20, 16]]],
  ["L'Ancre", cercle(50, 12, 7) + 'M50 19V88M30 32H70M10 58Q14 88 50 88Q86 88 90 58M10 58L4 70M10 58L22 64M90 58L96 70M90 58L78 64', [[30, 32], [50, 6], [70, 32], [90, 58], [50, 88], [10, 58], [50, 56]]],
  ['Le Museau', 'M42 34H58L50 46zM50 46V54Q42 66 32 60M50 54Q58 66 68 60M40 72Q50 82 60 72M24 52L4 44M22 58L4 60M24 64L6 76M76 52L96 44M78 58L96 60M76 64L94 76M44 34Q42 22 36 12M56 34Q58 22 64 12' + cercle(36, 58, 15) + cercle(64, 58, 15) + cercle(31, 55, 1.5) + cercle(37, 62, 1.5) + cercle(69, 55, 1.5) + cercle(63, 62, 1.5), [[6, 44], [36, 12], [64, 12], [94, 44], [94, 76], [50, 80], [6, 76]]],
  ["L'Oiseau", 'M50 8Q56 14 54 26Q72 22 94 34Q74 40 60 52Q58 64 66 90L50 76L34 90Q42 64 40 52Q26 40 6 34Q28 22 46 26Q44 14 50 8z', [[50, 8], [94, 34], [62, 52], [66, 90], [34, 90], [38, 52], [6, 34]]],
  ['Le Cor', 'M10 30Q8 22 16 22Q50 24 70 44Q88 62 92 84Q78 90 66 84Q64 70 52 58Q38 44 12 40Q8 38 10 30zM66 84Q78 74 92 84M34 27L30 43M56 37L48 54M16 22Q44-6 72 44', [[10, 30], [44, 13], [70, 44], [82, 62], [92, 84], [66, 84], [46, 54]]],
  ['Le Mortier', 'M12 44H88Q86 78 60 84H40Q14 78 12 44zM36 84L32 94H68L64 84M54 44L80 8L90 14L66 44M30 44Q22 30 28 16Q38 28 30 44z', [[12, 44], [28, 16], [86, 10], [88, 44], [80, 70], [50, 92], [20, 70]]],
  // Sixième ciel : les lunes
  ['La Comète', eclat(74, 28, 20) + cercle(74, 28, 8) + 'M62 38L6 60M66 42L18 90M72 46L46 92', [[74, 8], [92, 28], [56, 30], [42, 66], [6, 60], [18, 90], [46, 92]]],
  ['Le Moulin', 'M36 92L42 44H58L64 92zM46 92V78H54V92M50 38L16 12L26 4zM50 38L84 10L92 20zM50 38L82 66L72 74zM50 38L18 64L10 54z', [[16, 10], [50, 38], [86, 12], [84, 68], [64, 92], [36, 92], [14, 60]]],
  ['Le Nœud', 'M44 44H56V58H44zM44 46Q24 8 8 34Q4 62 44 56M56 46Q76 8 92 34Q96 62 56 56M46 58L26 90L38 92L50 66L62 92L74 90L54 58', [[10, 48], [30, 27], [50, 50], [70, 27], [90, 48], [72, 88], [28, 88]]],
  ["L'Enclume", 'M8 26H70Q84 26 94 34Q80 40 66 40Q62 52 68 66H82V80H22V66H36Q42 52 36 40H22Q10 38 8 26zM16 80H88V90H16z', [[8, 26], [40, 26], [70, 26], [94, 34], [52, 52], [86, 88], [16, 88]]],
  ['La Toile', 'M6 50H94M50 6V94M19 19L81 81M81 19L19 81M78 50L70 30L50 22L30 30L22 50L30 70L50 78L70 70zM64 50L60 40L50 36L40 40L36 50L40 60L50 64L60 60z', [[50, 6], [81, 19], [94, 50], [81, 81], [50, 94], [19, 81], [6, 50]]],
  ['Le Sceau', feston(50, 40, 30, 12, 5) + cercle(50, 40, 18) + 'M36 66L26 94L38 86L44 94L48 70M64 66L74 94L62 86L56 94L52 70', [[50, 8], [80, 26], [82, 54], [74, 92], [26, 92], [18, 54], [20, 26]]],
  ['Le Compas', cercle(50, 12, 6) + 'M45 16L19 92L27 88L53 18zM55 16L81 92L73 88L47 18zM32 58Q50 50 68 58M10 84Q50 100 90 84', [[50, 8], [58, 28], [66, 50], [80, 90], [50, 94], [20, 90], [34, 50]]],
  ['Le Parchemin', 'M20 14Q14 6 26 6H82Q90 6 88 16Q86 22 80 20V84Q80 94 70 94H18Q10 94 12 84Q14 78 20 80zM80 20Q74 18 76 12M20 80Q26 82 24 88H70M32 30H68M32 42H68M32 54H68M32 66H54', [[20, 10], [54, 6], [88, 14], [80, 50], [72, 93], [14, 86], [20, 46]]],
  ['Le Croc', 'M10 20Q50 4 90 20M22 18Q20 56 34 90Q42 56 42 14M58 14Q58 56 66 90Q80 56 78 18M44 14L47 30L50 14L53 30L56 14', [[10, 20], [50, 12], [90, 20], [76, 52], [66, 88], [34, 88], [24, 52]]],
  ['Le Hibou', 'M24 20L30 6L44 16Q50 14 56 16L70 6L76 20Q88 50 76 76Q66 92 50 92Q34 92 24 76Q12 50 24 20zM46 44L50 54L54 44zM24 50Q34 70 30 84M76 50Q66 70 70 84' + cercle(38, 34, 10) + cercle(62, 34, 10) + cercle(38, 34, 3) + cercle(62, 34, 3), [[30, 6], [70, 6], [82, 46], [72, 82], [28, 82], [18, 46], [50, 54]]],
  ['La Bougie', 'M50 6Q62 22 50 34Q38 22 50 6zM50 34V40M38 40H62V80H38zM62 40V52Q58 58 56 50V40M14 80H86Q82 92 66 92H34Q18 92 14 80z', [[50, 6], [62, 40], [86, 80], [50, 92], [14, 80], [38, 40], [50, 62]]],
  ['Le Trône', 'M26 50V14Q50 2 74 14V50M14 50H86V62H14zM14 50V36H24V50M86 50V36H76V50M20 62V92H30V62M70 62V92H80V62M6 92H94' + cercle(26, 10, 4) + cercle(74, 10, 4), [[26, 16], [50, 8], [74, 16], [86, 50], [76, 92], [24, 92], [14, 50]]],
  // Septième ciel : les griffes
  ['Le Pinceau', 'M84 6L92 14 54 52 46 44zM46 44L54 52 46 60 38 52zM38 52L46 60Q40 76 20 80Q24 62 38 52zM20 80Q32 96 46 92T72 84Q86 78 92 62', [[88, 10], [68, 30], [46, 52], [20, 80], [46, 92], [72, 84], [92, 62]]],
  ['La Lance', 'M8 8L34 14 24 24 14 34zM24 24L88 88M40 40L26 66 52 52z', [[8, 8], [34, 14], [14, 34], [48, 48], [26, 66], [68, 68], [88, 88]]],
  ['La Catapulte', 'M8 84H92M40 84L50 44 60 84M24 64L82 20M17 64h14v14h-14zM78 14Q58 2 42 10' + cercle(26, 84, 7) + cercle(74, 84, 7) + cercle(34, 12, 6), [[24, 64], [26, 84], [50, 84], [74, 84], [50, 44], [82, 20], [34, 12]]],
  ['Le Grimoire', 'M50 24Q30 12 8 20V80Q30 72 50 84 70 72 92 80V20Q70 12 50 24zM50 24V84M18 36Q30 32 40 38M18 50Q30 46 40 52M60 38Q70 32 82 36M60 52Q70 46 82 50', [[8, 20], [50, 24], [92, 20], [92, 80], [50, 84], [8, 80], [50, 54]]],
  ['Les Anneaux', cercle(36, 52, 26) + cercle(64, 52, 26) + 'M36 26L29 16 36 6 43 16z', [[36, 6], [10, 52], [36, 78], [50, 52], [64, 78], [90, 52], [64, 26]]],
  ['La Cible', cercle(46, 54, 36) + cercle(46, 54, 22) + cercle(46, 54, 8) + 'M46 54L92 8M80 8H92V20', [[92, 8], [69, 31], [46, 54], [10, 54], [46, 90], [82, 54], [46, 18]]],
  ['La Larme', 'M50 8Q84 50 78 66A28 28 0 0 1 22 66Q16 50 50 8zM38 62Q36 74 48 80', [[50, 8], [67, 31], [78, 66], [64, 90], [36, 90], [22, 66], [33, 31]]],
  ['La Main', 'M30 90Q22 70 26 52L22 28Q22 22 27 22 32 22 33 28L36 46 38 16Q38 10 43 10 48 10 48 16L49 44 53 12Q54 6 59 7 64 8 63 14L60 46 68 22Q70 17 74 19 78 21 77 26L70 56Q84 48 88 54 90 58 84 62L66 80Q62 88 58 90z', [[30, 90], [26, 52], [43, 10], [74, 19], [88, 54], [58, 90], [54, 56]]],
  ['Le Balai', 'M88 6L46 54M38 48L54 60M38 48L8 68 20 92 48 92 54 60M44 53L14 80M47 55L34 92', [[88, 6], [67, 30], [46, 54], [8, 68], [20, 92], [48, 92], [32, 73]]],
  ['Le Cactus', 'M42 90V26Q42 12 50 12 58 12 58 26V90M42 62H32Q22 62 22 52V40Q22 34 27 34 32 34 32 40V50H42M58 54H68Q78 54 78 44V30Q78 24 73 24 68 24 68 30V42H58M24 90H76', [[50, 12], [27, 34], [22, 56], [26, 90], [74, 90], [78, 48], [73, 24]]],
  ['Les Ciseaux', 'M20 8L55 49 62 70 45 55zM80 8L45 49 38 70 55 55z' + cercle(26, 79, 15) + cercle(74, 79, 15) + cercle(50, 52, 2), [[20, 8], [50, 52], [80, 8], [88, 74], [66, 92], [34, 92], [12, 74]]],
  ['Le Chameau', 'M10 50Q12 40 22 40 30 40 34 30 42 14 50 30 54 40 62 40L70 38Q76 20 78 14L88 10Q94 12 92 18L84 20Q82 36 80 46 78 56 72 58L74 88H68L64 60H36L32 88H26V60Q14 60 10 50z', [[10, 50], [42, 22], [91, 14], [80, 46], [71, 88], [29, 88], [50, 60]]],
  // Huitième ciel : les maîtres
  ["L'Escalier", 'M8 92H26V72H44V52H62V32H80V12H92V92z', [[8, 92], [26, 72], [44, 52], [62, 32], [80, 12], [92, 52], [50, 92]]],
  ['Le Papillon', 'M50 12Q54 50 50 92Q46 50 50 12zM50 12Q44 4 36 5M50 12Q56 4 64 5M50 42C40 14 16 8 8 24C4 40 26 54 50 52M50 42C60 14 84 8 92 24C96 40 74 54 50 52M50 56C32 54 12 58 14 70C16 84 40 82 50 64M50 56C68 54 88 58 86 70C84 84 60 82 50 64', [[8, 24], [50, 12], [92, 24], [86, 70], [50, 92], [14, 70], [50, 50]]],
  ['La Pioche', 'M20 12Q70 6 92 56Q68 14 22 20zM63 21L70 27 19 92 12 86zM76 78l9 8-9 8-9-8z', [[20, 12], [66, 24], [92, 56], [50, 46], [33, 68], [16, 90], [76, 86]]],
  ["L'Équerre", 'M10 90V10L92 90zM26 78V48L57 78zM10 26h7M10 42h7M10 58h7M10 74h7', [[10, 10], [37, 36], [68, 66], [92, 90], [51, 90], [10, 90], [26, 62]]],
  ["L'Aiguille", 'M84 8L92 16 12 90z' + cercle(87, 13, 2.5) + 'M88 13C100 30 98 46 92 58S74 78 66 92', [[89, 11], [70, 31], [50, 51], [30, 72], [12, 90], [66, 92], [92, 58]]],
  ['La Rose', cercle(50, 29, 21) + 'M50 30Q44 22 39 30Q40 42 52 40Q63 37 59 25Q52 14 41 18M50 50V92M50 70Q30 54 10 66Q28 82 50 70zM50 78Q70 62 90 72Q72 90 50 78z', [[50, 8], [29, 29], [71, 29], [50, 52], [90, 72], [50, 92], [10, 66]]],
  ['Le Dé', 'M50 8L90 28 50 48 10 28zM10 28V72L50 92V48M90 28V72L50 92' + cercle(50, 28, 3.5) + cercle(22, 46, 3) + cercle(38, 74, 3) + cercle(62, 74, 3) + cercle(70, 60, 3) + cercle(78, 46, 3), [[50, 8], [90, 28], [90, 72], [50, 92], [10, 72], [10, 28], [50, 48]]],
  ['La Faux', 'M64 10Q26 4 8 44Q30 24 60 24zM60 9L66 11 38 92 32 90z' + eclat(84, 72, 8), [[8, 44], [22, 22], [63, 11], [52, 42], [44, 66], [35, 91], [84, 72]]],
  ['Le Nuage', 'M20 56Q8 56 8 44Q8 32 22 32Q26 12 50 12Q72 12 76 30Q92 30 92 44Q92 56 80 56zM54 56L44 72H54L50 90M22 60L16 70M36 62L30 74M72 62L66 74M88 60L84 70', [[8, 44], [50, 12], [92, 44], [84, 70], [50, 90], [16, 70], [50, 50]]],
  ['La Louche', 'M10 68H50A20 22 0 0 1 10 68zM47 66L87 4 93 8 53 70zM90 6Q99 2 96 13M30 60Q20 54 28 48T22 36', [[90, 6], [77, 27], [63, 47], [50, 68], [30, 90], [10, 68], [22, 36]]],
  ['Le Pont', 'M6 30H94V88H84V66A14 16 0 0 0 56 66V88H44V66A14 16 0 0 0 16 66V88H6zM6 40H94', [[8, 30], [50, 30], [92, 30], [90, 88], [50, 88], [10, 88], [30, 50]]],
  ['Le Flambeau', 'M44 56L48 92H52L56 56zM34 46H66L60 56H40zM50 46Q30 34 40 18Q44 28 48 22Q46 12 52 6Q56 20 64 26Q72 36 50 46zM50 44Q42 36 49 29Q56 36 50 44z' + eclat(8, 30, 6) + eclat(92, 30, 6), [[50, 92], [50, 71], [50, 50], [8, 30], [50, 28], [92, 30], [50, 6]]]
];
/** Jamais d'erreur si une leçon n'a pas encore son dessin : on reprend ceux du début. */
const constellation = c => CONSTELLATIONS[c] ?? CONSTELLATIONS[c % CONSTELLATIONS.length];
/** Les n étoiles d'une étape, réparties sur les sept de sa constellation. */
const etoiles = (c, n) => Array.from({ length: n }, (_, i) => constellation(c)[2][n > 1 ? Math.round(i * 6 / (n - 1)) : 3]);

/** Adversaires des épreuves, vus de face. */
const BETES = {
  loup: '<path d="M30 26l32 34h36l32-34 4 62-18 22-12 40-24 22-24-22-12-40-18-22z" fill="#56656e"/><path d="M80 60h18l32-34 4 62-18 22-12 40-24 22z" fill="#38444c"/><path d="M62 112l18-30 18 30-5 34-13 14-13-14z" fill="#a8b6bc"/><path d="M80 82l18 30-5 34-13 14z" fill="#7c8b93"/><path d="M69 122h22l-11 13z" fill="#11181c"/><path d="M62 144q18 14 36 0l-5 18-13 10-13-10z" fill="#3c1416"/><path d="M66 147l4 12 4-9zM94 147l-4 12-4-9z" fill="#f1efe6"/><path d="M38 40l16 24-14 12zM122 40l-16 24 14 12z" fill="#1d262b"/><path d="M42 90l28 12-20 6zM118 90l-28 12 20 6z" fill="#ffcf5c"/>',
  araignee: '<g fill="none" stroke="#2c3a40" stroke-width="8" stroke-linejoin="round"><path d="M58 92L26 60 8 96M54 104L18 92 4 138M56 118L26 124 18 168M64 128L44 150 46 184M102 92l32-32 18 36M106 104l36-12 14 46M104 118l30 6 8 44M96 128l20 22-2 34"/></g><ellipse cx="80" cy="66" rx="36" ry="38" fill="#4c5f66"/><path d="M80 28q36 2 36 38t-36 38z" fill="#33434a"/><path d="M80 40l10 14-10 16-10-16z" fill="#9fc4cf"/><ellipse cx="80" cy="116" rx="27" ry="25" fill="#5d727a"/><path d="M80 91q27 2 27 25t-27 25z" fill="#3e5058"/><g fill="#ff6a4d"><circle cx="69" cy="112" r="5.500"/><circle cx="91" cy="112" r="5.500"/><circle cx="60" cy="104" r="3"/><circle cx="100" cy="104" r="3"/><circle cx="74" cy="101" r="2.500"/><circle cx="86" cy="101" r="2.500"/></g><path d="M70 134q-6 18 6 28l2-24zM90 134q6 18-6 28l-2-24z" fill="#d9d2bd"/>',
  mort: '<path d="M40 76Q12 66 8 18q18 26 42 30zM120 76q28-10 32-58-18 26-42 30z" fill="#b5a98e"/><path d="M36 92Q34 26 80 22t44 70l-8 12H44z" fill="#59625f"/><path d="M80 22q46 4 44 70l-8 12H80z" fill="#3c4442"/><path d="M42 94h76l-4 44-18 30H64l-18-30z" fill="#8c9384"/><path d="M80 94h38l-4 44-18 30H80z" fill="#666d60"/><path d="M74 22h12l3 88-9 12-9-12z" fill="#848d89"/><path d="M36 92q44-18 88 0l-3 10q-41-16-82 0z" fill="#9aa39f"/><path d="M48 104l26 4-6 16-16-2zM112 104l-26 4 6 16 16-2z" fill="#0e1414"/><circle cx="62" cy="114" r="4.500" fill="#7fe3ff"/><circle cx="98" cy="114" r="4.500" fill="#7fe3ff"/><path d="M60 146h40l-4 12H64z" fill="#191d1b"/><path d="M66 146v8M73 146v10M80 146v10M87 146v10M94 146v8" stroke="#cfc8ae" stroke-width="3.500"/><path d="M64 168l16 24 16-24z" fill="#4f5650"/>',
  dragon: '<path d="M44 72Q18 50 16 4q20 34 46 40zM116 72q26-22 28-68-20 34-46 40z" fill="#cbb995"/><path d="M34 92L6 84l22 22-18 8 30 12zM126 92l28-8-22 22 18 8-30 12z" fill="#5d3a2c"/><path d="M80 34l30 14 18 42-14 34-10 46-24 22-24-22-10-46-14-34 18-42z" fill="#8a5238"/><path d="M80 34l30 14 18 42-14 34-10 46-24 22z" fill="#5d3427"/><path d="M80 30l7 26-7 30-7-30zM60 48l6 22-8 14zM100 48l-6 22 8 14z" fill="#d3a86b"/><path d="M42 92l32 14-14 10-16-8zM118 92l-32 14 14 10 16-8z" fill="#1a0e0b"/><path d="M50 98l18 9-10 4zM110 98l-18 9 10 4z" fill="#ffb02e"/><path d="M66 140l6 4M94 140l-6 4" stroke="#1a0e0b" stroke-width="5" stroke-linecap="round"/><path d="M56 154q24 16 48 0l-6 18-18 14-18-14z" fill="#2c0f0c"/><path d="M60 157l5 14 5-10zM100 157l-5 14-5-10zM74 162l3 9 3-9 3 9 3-9" fill="#efe6cf"/>'
};
/** Adversaire de chaque leçon : dessin, nom, genre du nom (f : « vaincue »). Le douzième de chaque ciel est un dragon. */
const ADVERSAIRES = [
  ['loup', 'Loup affamé'], ['araignee', 'Araignée des grottes', 'f'], ['mort', 'Draugr agité'], ['loup', 'Loup des glaces'], ['araignee', 'Araignée givrée', 'f'], ['mort', 'Draugr cupide'],
  ['loup', 'Meneur de la meute'], ['araignee', 'Tisseuse géante', 'f'], ['mort', 'Seigneur draugr'], ['loup', 'Loup spectral'], ['mort', 'Prêtre oublié'], ['dragon', 'Dragon ancien'],
  ['loup', 'Chacal des dunes'], ['araignee', 'Araignée des sables', 'f'], ['mort', 'Squelette errant'], ['loup', 'Louve grise', 'f'], ['araignee', 'Veuve des caves', 'f'], ['mort', 'Draugr affamé'],
  ['loup', 'Chien de guerre'], ['araignee', 'Fileuse de minuit', 'f'], ['mort', 'Gardien du tertre'], ['loup', 'Loup des cendres'], ['mort', 'Spectre du foyer'], ['dragon', 'Dragon des sables'],
  ['loup', "Loup de l'aube"], ['araignee', 'Araignée du crépuscule', 'f'], ['mort', 'Draugr sans âge'], ['loup', "Loup de l'hiver"], ['araignee', 'Tisseuse des saisons', 'f'], ['mort', 'Veilleur du tombeau'],
  ['loup', 'Rôdeur des cols'], ['araignee', 'Araignée boréale', 'f'], ['mort', 'Draugr enchaîné'], ['loup', 'Loup des carrefours'], ['mort', 'Liche patiente', 'f'], ['dragon', 'Dragon du temps'],
  ['loup', 'Loup des marais'], ['araignee', "Araignée de l'orage", 'f'], ['mort', 'Fantôme des remparts'], ['loup', 'Molosse du forgeron'], ['araignee', 'Embusquée des routes', 'f'], ['mort', 'Draugr en armure'],
  ['loup', 'Loup de guerre'], ['araignee', 'Araignée des ruines', 'f'], ['mort', 'Prêtre-dragon'], ['loup', 'Loup ensorcelé'], ['mort', 'Brigand maudit'], ['dragon', 'Dragon de sang'],
  ['loup', 'Loup enragé'], ['araignee', 'Araignée mélancolique', 'f'], ['mort', 'Draugr orgueilleux'], ['loup', "Loup d'ébonite"], ['araignee', 'Tisseuse de runes', 'f'], ['mort', 'Barde défunt'],
  ['loup', 'Loup des moissons'], ['araignee', 'Araignée des récifs', 'f'], ['mort', 'Guetteur aveugle'], ['loup', 'Coureur des steppes'], ['mort', 'Héraut des morts'], ['dragon', 'Dragon vénérable'],
  ['loup', "Loup d'autrefois"], ['araignee', 'Araignée laborieuse', 'f'], ['mort', 'Double spectral'], ['loup', 'Loup de forge'], ['araignee', 'Reine des toiles', 'f'], ['mort', 'Roi sans nom'],
  ['loup', 'Loup géant'], ['araignee', 'Araignée bavarde', 'f'], ['mort', 'Draugr mal embouché'], ['loup', 'Loup rusé'], ['mort', 'Veilleur sans sommeil'], ['dragon', 'Dragon des lunes'],
  ['loup', 'Loup des batailles'], ['araignee', 'Araignée des douves', 'f'], ['mort', 'Soldat sans repos'], ['loup', 'Loup des frontières'], ['araignee', 'Tisseuse de complots', 'f'], ['mort', 'Roi déchu'],
  ['loup', 'Loup balafré'], ['araignee', 'Araignée couronnée', 'f'], ['mort', 'Général sans armée'], ['loup', 'Loup sans maître'], ['mort', 'Cavalier sans tête'], ['dragon', 'Dragon légendaire'],
  ['loup', 'Loup aux mille crocs'], ['araignee', 'Araignée changeante', 'f'], ['mort', 'Artisan défunt'], ['loup', 'Loup colossal'], ['araignee', 'Araignée minutieuse', 'f'], ['mort', 'Amant éconduit'],
  ['loup', 'Loup malchanceux'], ['araignee', 'Étrangleuse des ombres', 'f'], ['mort', 'Noyé des orages'], ['loup', 'Loup glouton'], ['mort', 'Forgeron spectral'], ['dragon', 'Dragon du firmament']
];
/** Jamais d'erreur si une leçon n'a pas encore son adversaire : on reprend ceux du début. */
const adversaire = c => ADVERSAIRES[c] ?? ADVERSAIRES[c % ADVERSAIRES.length];
const bete = (c, etat = '') => `<svg class="bete ${etat}" viewBox="0 0 160 196" role="img" aria-label="${adversaire(c)[1]}">${BETES[adversaire(c)[0]]}</svg>`;

const ICONES = {
  mots: '<path d="M6 8q6-3 10 1 4-4 10-1v15q-6-3-10 1-4-4-10-1z"/><path d="M16 9v15" class="creux"/>',
  phrases: '<path d="M5 8h22v13H16l-7 6v-6H5z"/><path d="M10 12h12M10 16.500h8" class="creux"/>',
  epreuve: '<path d="M7 4l14 14-3 3L5 8zM25 4L11 18l3 3L27 8zM5 20l7 7-2 2-7-7zM27 20l-7 7 2 2 7-7z"/>',
  coffre: '<path d="M5 14q0-8 11-8t11 8z"/><path d="M5 16h8v4h6v-4h8v10H5z"/>',
  coche: '<path d="M6 17l4-4 4 4 9-10 4 4-13 14z"/>',
  cadenas: '<path d="M10 14v-4q0-6 6-6t6 6v4h2v12H8V14zm3 0h6v-4q0-3-3-3t-3 3z"/>',
  feu: '<path d="M16 3q1 6 6 10t3 10q-2 6-9 6t-9-6q-2-6 3-10 0 4 3 4 4-5 3-14z"/>',
  piece: '<circle cx="16" cy="16" r="12"/><path d="M19 9a7.500 7.500 0 1 0 0 14 9 9 0 0 1 0-14z" class="plein"/>',
  vie: '<path d="M16 28Q3 19 4 11q2-7 8-5 3 1 4 4 1-3 4-4 6-2 8 5 1 8-12 17z"/>',
  etoile: '<path d="M16 3l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z"/>',
  voix: '<path d="M12 8q0-5 4-5t4 5v8q0 5-4 5t-4-5z"/><path d="M8 15q0 9 8 9t8-9M16 24v5M11 29h10" class="creux"/>',
  hp: '<path d="M4 12h6l8-7v22l-8-7H4z"/><path d="M22 11q4 5 0 10M25 7q7 9 0 18" class="creux"/>',
  heros: '<path d="M5 4l8 6h6l8-6 1 13-5 8-7 4-7-4-5-8z"/><path d="M10 16l4 2M22 16l-4 2M14 22l2 2 2-2" class="creux"/>',
  classement: '<path d="M4 9l6 5 6-9 6 9 6-5-3 15H7z"/><path d="M8 20h16" class="creux"/>',
  revision: '<path d="M16 5a11 11 0 1 0 11 11h-4a7 7 0 1 1-7-7v4l7-6-7-6z"/>',
  eclair: '<path d="M18 2L6 18h8l-3 12 15-18h-9z"/>',
  fermer: '<path d="M8 5l8 8 8-8 3 3-8 8 8 8-3 3-8-8-8 8-3-3 8-8-8-8z"/>'
};
const ico = n => `<svg class="ico ico-${n}" viewBox="0 0 32 32" aria-hidden="true">${ICONES[n]}</svg>`;
