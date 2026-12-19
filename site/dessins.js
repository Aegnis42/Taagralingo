// Tous les dessins du site (SVG) : guide, paysage, ciel, constellations, adversaires, icônes.

const COULEURS = { grenat: ['#7d2a2c', '#541a1f'], turquoise: ['#2c6a70', '#1b464c'], safran: ['#a9762f', '#75501d'], nuit: ['#3a4172', '#252a4e'], ecailles: ['#4c5a52', '#303a35'] };

/** La guide khajiit. humeur : calme, joie, triste. */
function guide(humeur = 'calme', cape = 'grenat', coiffe = '') {
  const [c1, c2] = COULEURS[cape] || COULEURS.grenat, miroir = d => `${d}<g transform="matrix(-1 0 0 1 240 0)">${d}</g>`, bas = humeur === 'triste';
  const yeux = miroir(humeur === 'joie'
    ? '<path d="M72 110q16-17 35 2" fill="none" stroke="#22130d" stroke-width="5.500" stroke-linecap="round"/>'
    : `<path d="M68 ${bas ? 110 : 102}Q88 ${bas ? 100 : 91} 108 113 86 121 68 ${bas ? 110 : 102}z" fill="#22130d"/><path d="M73 ${bas ? 110 : 104}Q88 ${bas ? 103 : 96} 103 112 87 117 73 ${bas ? 110 : 104}z" fill="#f0b93f"/><ellipse cx="89" cy="107" rx="3.500" ry="8" fill="#22130d"/><circle cx="85" cy="103" r="2" fill="#fff3cf"/>`)
    + (bas ? miroir('<path d="M70 96l30-9" stroke="#4a2c1a" stroke-width="6" stroke-linecap="round"/>') : '');
  const bouche = { joie: '<path d="M102 151q18 20 36 0-18 7-36 0z" fill="#4a1a1a"/><path d="M106 152l4 7 3-6zM134 152l-4 7-3-6z" fill="#fbf3df"/>', triste: '<path d="M107 161q13-10 26 0" fill="none" stroke="#4a2c1a" stroke-width="3.500" stroke-linecap="round"/>' }[humeur]
    || '<path d="M120 141v9q-8 8-18 2M120 150q8 8 18 2" fill="none" stroke="#4a2c1a" stroke-width="3.500" stroke-linecap="round"/>';
  const coiffes = {
    turban: '<path d="M58 82q4-56 62-56t62 56q-62-26-124 0z" fill="#2c6a70"/><path d="M62 66q54-42 114 4M76 46q46-14 88 16" fill="none" stroke="#1b464c" stroke-width="5"/><path d="M120 54l9 12-9 12-9-12z" fill="#e5b85c"/>',
    sorcier: '<path d="M80 62Q98 2 154-8q-12 22 6 68z" fill="#3a4172"/><path d="M122 61q2-42 32-69-12 22 6 68z" fill="#252a4e"/><ellipse cx="120" cy="65" rx="78" ry="13" fill="#3a4172"/><path d="M79 58q40 12 82 0l1 8q-42 10-84 0z" fill="#c99a45"/>',
    couronne: '<path d="M70 70l-8-44 27 20 31-34 31 34 27-20-8 44q-50-15-100 0z" fill="#d9ab52"/><path d="M70 70l-2-12q52-15 104 0l-2 12q-50-15-100 0z" fill="#93692a"/><path d="M120 34l7 9-7 9-7-9z" fill="#8e2f31"/>',
    casque: `${miroir('<path d="M80 62Q38 58 22 2q22 30 64 34z" fill="#d8cdb4"/><path d="M80 62Q46 56 30 24q20 26 54 28z" fill="#9c8f76"/>')}<path d="M62 84Q62 24 120 20t58 64l-16 2q-42-18-84 0z" fill="#7d868b"/><path d="M120 20q58 4 58 64l-16 2q-20-9-42-9z" fill="#565f65"/><path d="M112 20h16l4 96-12 12-12-12z" fill="#99a2a6"/><path d="M62 84q58-26 116 0l-3 12q-55-22-110 0z" fill="#aeb6b8"/>`
  };
  return `<svg class="guide ${humeur}" viewBox="0 -12 240 302" role="img" aria-label="Guide khajiit, ${humeur === 'joie' ? 'ravie' : bas ? 'désolée' : 'attentive'}">
<path d="M22 290q2-78 66-104h64q64 26 66 104z" fill="${c1}"/><path d="M120 186h32q64 26 66 104h-98z" fill="${c2}"/>
<path d="M96 200l24 22 24-22-6 90h-36z" fill="#3b2c22"/><path d="M120 222l24-22-6 90h-18z" fill="#2a1f18"/><path d="M98 244h44v13H98z" fill="#1c1511"/><path d="M111 240h18v21h-18z" fill="#b98c43"/><path d="M116 245h8v11h-8z" fill="#1c1511"/>
${cape === 'ecailles' ? miroir('<g fill="none" stroke="#7f9186" stroke-width="2" opacity=".7"><path d="M44 236q8 10 16 0 8 10 16 0 8 10 16 0M36 256q8 10 16 0 8 10 16 0 8 10 16 0 8 10 16 0M34 276q8 10 16 0 8 10 16 0 8 10 16 0 8 10 16 0"/></g>') : ''}
${miroir('<path d="M62 100L46 20q0-8 7-5l48 44z" fill="#a06b3d"/><path d="M66 80L55 32l30 30z" fill="#d39a82"/><path d="M47 22l-6-18 15 13z" fill="#4a2c1a"/>')}
<g fill="none" stroke="#d9ab52" stroke-width="3.500"><circle cx="50" cy="56" r="7"/><circle cx="54" cy="73" r="6"/></g>
<path d="M120 38l40 10 24 40 14 30-16 8 8 18-22 4-8 22-40 22-40-22-8-22-22-4 8-18-16-8 14-30 24-40z" fill="#bd8550"/>
<path d="M120 38l40 10 24 40 14 30-16 8 8 18-22 4-8 22-40 22z" fill="#95633a"/>
<path d="M120 38l-40 10-22 38 34-8 28 22 28-22 34 8-22-38z" fill="#cf9a62"/><path d="M120 38l40 10 22 38-34-8-28 22z" fill="#a8723f"/>
<g fill="#4a2c1a"><path d="M113 37h14l-7 44zM92 43l10-2 6 32zM148 43l-10-2-6 32zM44 116l30 8-26 4zM196 116l-30 8 26 4zM56 142l24-6-18 16zM184 142l-24-6 18 16z"/></g>
<path d="M120 104l14 18 16 12 2 24-18 18-14 8-14-8-18-18 2-24 16-12z" fill="#e9d8b7"/><path d="M120 104l14 18 16 12 2 24-18 18-14 8z" fill="#cdb68f"/>
<path d="M106 126h28l-6 10-8 6-8-6z" fill="#4a231f"/><path d="M109 128h12l-4 4z" fill="#8a4d45"/>
${yeux}${bouche}
<g stroke="#f4ead2" stroke-width="2" stroke-linecap="round" opacity=".85"><path d="M92 144l-46-8M92 151l-44 4M94 158l-38 14M148 144l46-8M148 151l44 4M146 158l38 14"/></g>
<path d="M50 196l18-20 10 8 10-12 12 14 10-8 10 10 10-10 10 8 12-14 10 12 10-8 18 20 10 26-18-8-8 14-16-12-12 14-14-12-12 12-12-12-14 12-12-14-16 12-8-14-18 8z" fill="#6f6357"/><path d="M120 190l10-10 10 8 12-14 10 12 10-8 18 20 10 26-18-8-8 14-16-12-12 14-14-12-12 12z" fill="#4e463e"/>
<path d="M120 200l13 15-13 15-13-15z" fill="#d9ab52"/><path d="M123 207a8.500 8.500 0 1 0 0 16 10.500 10.500 0 0 1 0-16z" fill="#33261b"/>
${coiffes[coiffe] || ''}</svg>`;
}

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
  ['La Voile', 'M8 68H92Q84 88 68 88H32Q16 88 8 68zM50 68V8Q84 24 80 56H50M45 16Q20 34 20 56H45', [[20, 50], [50, 9], [80, 46], [92, 68], [67, 88], [33, 88], [8, 68]]],
  ['La Balance', 'M50 8V88M32 88H68M14 20H86M14 20L3 56H25zM86 20L75 56H97zM3 56Q14 70 25 56M75 56Q86 70 97 56', [[14, 58], [14, 20], [50, 9], [86, 20], [86, 58], [50, 46], [50, 87]]],
  ['La Tente', 'M50 10L94 86H6zM50 10L34 86M50 10L66 86M46 2L54 18M54 2L46 18', [[7, 84], [27, 48], [50, 11], [73, 48], [93, 84], [64, 80], [37, 80]]]
];
/** Les n étoiles d'une étape, réparties sur les sept de sa constellation. */
const etoiles = (c, n) => Array.from({ length: n }, (_, i) => CONSTELLATIONS[c][2][n > 1 ? Math.round(i * 6 / (n - 1)) : 3]);

/** Adversaires des épreuves, vus de face. */
const BETES = {
  loup: '<path d="M30 26l32 34h36l32-34 4 62-18 22-12 40-24 22-24-22-12-40-18-22z" fill="#56656e"/><path d="M80 60h18l32-34 4 62-18 22-12 40-24 22z" fill="#38444c"/><path d="M62 112l18-30 18 30-5 34-13 14-13-14z" fill="#a8b6bc"/><path d="M80 82l18 30-5 34-13 14z" fill="#7c8b93"/><path d="M69 122h22l-11 13z" fill="#11181c"/><path d="M62 144q18 14 36 0l-5 18-13 10-13-10z" fill="#3c1416"/><path d="M66 147l4 12 4-9zM94 147l-4 12-4-9z" fill="#f1efe6"/><path d="M38 40l16 24-14 12zM122 40l-16 24 14 12z" fill="#1d262b"/><path d="M42 90l28 12-20 6zM118 90l-28 12 20 6z" fill="#ffcf5c"/>',
  araignee: '<g fill="none" stroke="#2c3a40" stroke-width="8" stroke-linejoin="round"><path d="M58 92L26 60 8 96M54 104L18 92 4 138M56 118L26 124 18 168M64 128L44 150 46 184M102 92l32-32 18 36M106 104l36-12 14 46M104 118l30 6 8 44M96 128l20 22-2 34"/></g><ellipse cx="80" cy="66" rx="36" ry="38" fill="#4c5f66"/><path d="M80 28q36 2 36 38t-36 38z" fill="#33434a"/><path d="M80 40l10 14-10 16-10-16z" fill="#9fc4cf"/><ellipse cx="80" cy="116" rx="27" ry="25" fill="#5d727a"/><path d="M80 91q27 2 27 25t-27 25z" fill="#3e5058"/><g fill="#ff6a4d"><circle cx="69" cy="112" r="5.500"/><circle cx="91" cy="112" r="5.500"/><circle cx="60" cy="104" r="3"/><circle cx="100" cy="104" r="3"/><circle cx="74" cy="101" r="2.500"/><circle cx="86" cy="101" r="2.500"/></g><path d="M70 134q-6 18 6 28l2-24zM90 134q6 18-6 28l-2-24z" fill="#d9d2bd"/>',
  mort: '<path d="M40 76Q12 66 8 18q18 26 42 30zM120 76q28-10 32-58-18 26-42 30z" fill="#b5a98e"/><path d="M36 92Q34 26 80 22t44 70l-8 12H44z" fill="#59625f"/><path d="M80 22q46 4 44 70l-8 12H80z" fill="#3c4442"/><path d="M42 94h76l-4 44-18 30H64l-18-30z" fill="#8c9384"/><path d="M80 94h38l-4 44-18 30H80z" fill="#666d60"/><path d="M74 22h12l3 88-9 12-9-12z" fill="#848d89"/><path d="M36 92q44-18 88 0l-3 10q-41-16-82 0z" fill="#9aa39f"/><path d="M48 104l26 4-6 16-16-2zM112 104l-26 4 6 16 16-2z" fill="#0e1414"/><circle cx="62" cy="114" r="4.500" fill="#7fe3ff"/><circle cx="98" cy="114" r="4.500" fill="#7fe3ff"/><path d="M60 146h40l-4 12H64z" fill="#191d1b"/><path d="M66 146v8M73 146v10M80 146v10M87 146v10M94 146v8" stroke="#cfc8ae" stroke-width="3.500"/><path d="M64 168l16 24 16-24z" fill="#4f5650"/>',
  dragon: '<path d="M44 72Q18 50 16 4q20 34 46 40zM116 72q26-22 28-68-20 34-46 40z" fill="#cbb995"/><path d="M34 92L6 84l22 22-18 8 30 12zM126 92l28-8-22 22 18 8-30 12z" fill="#5d3a2c"/><path d="M80 34l30 14 18 42-14 34-10 46-24 22-24-22-10-46-14-34 18-42z" fill="#8a5238"/><path d="M80 34l30 14 18 42-14 34-10 46-24 22z" fill="#5d3427"/><path d="M80 30l7 26-7 30-7-30zM60 48l6 22-8 14zM100 48l-6 22 8 14z" fill="#d3a86b"/><path d="M42 92l32 14-14 10-16-8zM118 92l-32 14 14 10 16-8z" fill="#1a0e0b"/><path d="M50 98l18 9-10 4zM110 98l-18 9 10 4z" fill="#ffb02e"/><path d="M66 140l6 4M94 140l-6 4" stroke="#1a0e0b" stroke-width="5" stroke-linecap="round"/><path d="M56 154q24 16 48 0l-6 18-18 14-18-14z" fill="#2c0f0c"/><path d="M60 157l5 14 5-10zM100 157l-5 14-5-10zM74 162l3 9 3-9 3 9 3-9" fill="#efe6cf"/>'
};
const ADVERSAIRES = [['loup', 'Loup affamé'], ['araignee', 'Araignée des grottes'], ['mort', 'Draugr agité'], ['loup', 'Loup des glaces'], ['araignee', 'Araignée givrée'], ['mort', 'Draugr cupide'], ['loup', 'Meneur de la meute'], ['araignee', 'Tisseuse géante'], ['mort', 'Seigneur draugr'], ['loup', 'Loup spectral'], ['mort', 'Prêtre oublié'], ['dragon', 'Dragon ancien']];
const bete = (c, etat = '') => `<svg class="bete ${etat}" viewBox="0 0 160 196" role="img" aria-label="${ADVERSAIRES[c][1]}">${BETES[ADVERSAIRES[c][0]]}</svg>`;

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
  eclair: '<path d="M18 2L6 18h8l-3 12 15-18h-9z"/>',
  fermer: '<path d="M8 5l8 8 8-8 3 3-8 8 8 8-3 3-8-8-8 8-3-3 8-8-8-8z"/>'
};
const ico = n => `<svg class="ico ico-${n}" viewBox="0 0 32 32" aria-hidden="true">${ICONES[n]}</svg>`;
