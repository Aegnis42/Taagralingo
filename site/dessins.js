// Tous les dessins du site (SVG) : mascotte, décors, icônes.

const COULEURS = { grenat: ['#b3203f', '#7f1230'], turquoise: ['#0f9b8e', '#0a6a68'], safran: ['#eda52f', '#b8721a'], nuit: ['#43307f', '#291b56'] };

/** La guide khajiit. humeur : calme, joie, triste. */
function guide(humeur = 'calme', cape = 'grenat', coiffe = '') {
  const [c1, c2] = COULEURS[cape] || COULEURS.grenat;
  const yeux = humeur === 'joie'
    ? '<path d="M78 106q12-15 24 0M138 106q12-15 24 0" fill="none" stroke="#2b1238" stroke-width="6" stroke-linecap="round"/>'
    : [90, 150].map(x => `<ellipse cx="${x}" cy="105" rx="14" ry="${humeur === 'triste' ? 11 : 15}" fill="#f9d04e"/><ellipse cx="${x}" cy="105" rx="5" ry="${humeur === 'triste' ? 9 : 13}" fill="#2b1238"/><circle cx="${x + 4}" cy="99" r="3.5" fill="#fff"/>`).join('')
      + (humeur === 'triste' ? '<path d="M74 88l26-7M166 88l-26-7" stroke="#5d3018" stroke-width="5" stroke-linecap="round"/>' : '');
  const bouche = { joie: '<path d="M106 135q14 22 28 0z" fill="#7f1230"/><path d="M113 141q7 7 14 0" stroke="#f08a8a" stroke-width="4" fill="none"/>', triste: '<path d="M109 144q11-10 22 0" fill="none" stroke="#5d3018" stroke-width="4" stroke-linecap="round"/>' }[humeur]
    || '<path d="M120 131v5q-7 9-15 3M120 136q7 9 15 3" fill="none" stroke="#5d3018" stroke-width="4" stroke-linecap="round"/>';
  const coiffes = {
    turban: '<path d="M62 78q4-52 58-52t58 52q-58-24-116 0z" fill="#0f9b8e"/><path d="M66 62q50-40 106 4M78 44q44-14 84 14" fill="none" stroke="#0a6a68" stroke-width="5"/><path d="M120 60l9 12-9 12-9-12z" fill="#f9d04e"/>',
    sorcier: '<path d="M84 60Q98 2 152-8q-12 22 2 66z" fill="#43307f"/><path d="M122 59q2-40 30-67-12 22 2 66z" fill="#291b56"/><ellipse cx="120" cy="63" rx="72" ry="13" fill="#43307f"/><path d="M83 56q36 12 72 0l1 8q-38 10-75 0z" fill="#f2b33d"/><circle cx="118" cy="34" r="6" fill="#f7e2a4"/>',
    couronne: '<path d="M76 66l-6-42 24 19 26-31 26 31 24-19-6 42q-44-14-88 0z" fill="#f2b33d"/><path d="M76 66l-2-12q46-14 92 0l-2 12q-44-14-88 0z" fill="#c9801d"/><circle cx="120" cy="40" r="6" fill="#b3203f"/>'
  };
  return `<svg class="guide ${humeur}" viewBox="0 -12 240 302" role="img" aria-label="Guide khajiit, ${humeur === 'joie' ? 'ravie' : humeur === 'triste' ? 'désolée' : 'souriante'}">
<ellipse cx="122" cy="279" rx="88" ry="9" fill="#2b1238" opacity=".28"/>
<path class="queue" d="M172 262c48 2 58-34 40-58-9-12-24-2-16 10 10 16-4 28-28 24z" fill="#c9813f"/><path d="M212 204c-9-12-24-2-16 10q12 4 20 2 0-7-4-12z" fill="#5d3018"/>
<path d="M62 278q-4-96 58-112 62 16 58 112z" fill="${c1}"/><path d="M130 168q52 18 48 110h-40q10-56-8-110z" fill="${c2}"/>
<path d="M98 182h44l-8 96h-28z" fill="#f7e2a4"/><path d="M100 226h40l1 13h-42z" fill="#5d3018"/><rect x="111" y="223" width="18" height="19" rx="4" fill="#f2b33d"/>
<path d="M64 96L56 24q-1-9 8-5l46 34zM176 96l8-72q1-9-8-5l-46 34z" fill="#d9924c"/><path d="M71 72l-5-38 28 22zM169 72l5-38-28 22z" fill="#f0a596"/>
<g fill="none" stroke="#f2b33d" stroke-width="4"><circle cx="58" cy="50" r="7"/><circle cx="60" cy="66" r="6"/></g>
<path d="M120 40c50 0 70 30 70 64 0 42-34 66-70 66s-70-24-70-66c0-34 20-64 70-64z" fill="#e3a055"/>
<path d="M146 44c32 8 44 33 44 60 0 42-34 66-70 66 40-14 56-76 26-126z" fill="#c9813f"/>
<g fill="#5d3018"><path d="M115 41h10l-5 32zM96 45l9-2 3 24zM144 45l-9-2-3 24zM51 100l24 7-24 5zM189 100l-24 7 24 5zM56 126l22-3-17 14zM184 126l-22-3 17 14z"/></g>
<ellipse cx="120" cy="137" rx="34" ry="25" fill="#fbe9c4"/><path d="M110 122h20q0 10-10 12-10-2-10-12z" fill="#7f1230"/>
${yeux}${bouche}
<g stroke="#fbe9c4" stroke-width="2.5" stroke-linecap="round"><path d="M84 134l-36-5M84 142l-34 6M156 134l36-5M156 142l34 6"/></g>
<path d="M74 166q46 28 92 0l8 18q-54 32-108 0z" fill="${c1}"/><path d="M126 180q22-2 40-14l8 18q-20 12-42 14z" fill="${c2}"/><circle cx="120" cy="190" r="10" fill="#f2b33d"/><path d="M123 183a7 7 0 1 0 0 14 9 9 0 0 1 0-14z" fill="#7f1230"/>
${coiffes[coiffe] || ''}</svg>`;
}

/** Grand décor de l'accueil : crépuscule, deux lunes, citadelle et caravane. */
function decor() {
  const tente = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0Q-20-30 0-92 20-30 70 0z" fill="${a}"/><path d="M0-92Q20-30 70 0H22Q16-46 0-92z" fill="${b}"/><path d="M-14 0Q-4-20 0-46 8-20 12 0z" fill="#2b1238"/><path d="M0-92v-22l24 9-24 8z" fill="#f2b33d"/></g>`;
  const tour = (x, y, l, h, f) => `<path d="M${x} ${y}v-${h}h${l}v${h}z" fill="${f}"/><path d="M${x - 5} ${y - h}q${l / 2 + 5}-${l * 1.5} ${l + 10} 0z" fill="${f}"/><path d="M${x + l / 2} ${y - h - l * .7}v-18" stroke="${f}" stroke-width="3"/><path d="M${x + l / 2 - 4} ${y - h + 34}v-12q4-7 8 0v12z" fill="#f9c65a"/>`;
  const dromadaire = x => `<g transform="translate(${x} 0)" fill="#2b1238"><path d="M0 396q2-22 16-22 10-24 24 0 12 0 14 10l10-24q1-9 14-8 9 1 8 7l-12 3-14 34q-4 6-12 5l4 32h-5l-7-30H20l-4 30h-5l1-33q-9-1-12-4z"/><path d="M14 374q13-12 28 0l2 16H12z" fill="#b3203f"/></g>`;
  return `<svg class="decor" viewBox="0 0 1400 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="ciel" x2="0" y2="1"><stop stop-color="#2b1238"/><stop offset=".5" stop-color="#7c2a62"/><stop offset=".82" stop-color="#e2684f"/></linearGradient>
<linearGradient id="dune" x2="1" y2="1"><stop stop-color="#f7c65f"/><stop offset="1" stop-color="#e0893a"/></linearGradient><clipPath id="m"><circle cx="985" cy="140" r="92"/></clipPath></defs>
<rect width="1400" height="520" fill="url(#ciel)"/>
<g fill="#fbe9c4">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 197 + 40) % 1400}" cy="${(i * 83 + 14) % 230}" r="${1 + i % 3 * .7}" opacity="${.4 + i % 4 * .18}"/>`).join('')}</g>
<circle cx="985" cy="140" r="92" fill="#f08a5b"/><g clip-path="url(#m)"><circle cx="1030" cy="178" r="104" fill="#c9503f" opacity=".6"/><g fill="#d96d4a"><circle cx="945" cy="110" r="17"/><circle cx="995" cy="168" r="11"/><circle cx="978" cy="84" r="8"/></g></g>
<circle cx="1130" cy="76" r="32" fill="#fbf0d4"/><circle cx="1122" cy="70" r="6" fill="#e3d1ac"/><circle cx="1139" cy="86" r="4" fill="#e3d1ac"/>
<path d="M0 352l120-70 90 40 130-92 120 84 130-56 150 70 180-60 170 64 130-40 180 60v170H0z" fill="#8e2f5c"/>
<g>${tour(690, 360, 34, 122, '#5a1f52')}${tour(742, 360, 50, 170, '#4b1f57')}${tour(812, 360, 32, 104, '#5a1f52')}<path d="M660 360v-62h14v10h14v-10h14v10h14v-10h14v10h14v-10h14v10h14v-10h14v10h14v-10h14v10h14v-10h14v10h14v-10h14v62z" fill="#4b1f57"/><path d="M750 360v-26q17-24 34 0v26z" fill="#f9c65a"/></g>
<path d="M0 388q210-70 470-28t480-8 450 14v154H0z" fill="#c2503f"/>
<g>${dromadaire(430)}${dromadaire(535)}${dromadaire(640)}</g>
<path d="M0 432q300-60 620-12t780-20v120H0z" fill="url(#dune)"/><path d="M620 420q220 34 430 2-150 60-330 98H470q170-40 150-100z" fill="#c96f2f" opacity=".55"/>
${tente(1120, 432, 1.15, '#0f9b8e', '#0a6a68')}${tente(1270, 452, .85, '#b3203f', '#7f1230')}
<g transform="translate(90 440)"><path d="M0 0q-8-70 10-124l8 2Q6-62 14 0z" fill="#5d3018"/><g fill="#0a6a68"><path d="M14-124q-46-34-82 4 44-8 82-4zM14-124q46-34 82 4-44-8-82-4zM14-124q-34-4-56 42 26-30 56-42zM14-124q34-4 56 42-26-30-56-42zM14-124q-12-34 12-56 6 28-12 56z"/></g></g>
<path d="M0 492q350-36 720-4t680-12v44H0z" fill="#f7d58a"/></svg>`;
}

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
  fermer: '<path d="M8 5l8 8 8-8 3 3-8 8 8 8-3 3-8-8-8 8-3-3 8-8-8-8z"/>'
};
const ico = n => `<svg class="ico ico-${n}" viewBox="0 0 32 32" aria-hidden="true">${ICONES[n]}</svg>`;

/** Petit décor à côté de chaque étape du chemin. */
const PAYSAGES = [
  '<path d="M20 130V50h16V36h12v14h44V36h12v14h16v80z" fill="var(--o1)"/><path d="M52 130V96q18-26 36 0v34z" fill="var(--o3)"/><path d="M70 36V10l26 9-26 9" fill="var(--o2)"/>',
  '<path d="M62 130q-8-54 8-92l8 3q-12 36-2 89z" fill="var(--o1)"/><path d="M74 40Q34 14 8 46q36-10 66-6zm0 0q40-26 60 6-34-10-60-6zm0 0Q46 44 32 82q18-26 42-42zm0 0q28 4 38 42-16-26-38-42z" fill="var(--o2)"/><ellipse cx="72" cy="130" rx="62" ry="9" fill="var(--o3)"/>',
  '<path d="M8 130Q56 100 70 24q16 76 64 106z" fill="var(--o2)"/><path d="M70 24q16 76 64 106H94Q88 80 70 24z" fill="var(--o1)"/><path d="M56 130q12-18 14-44 4 26 16 44z" fill="var(--o3)"/>',
  '<path d="M34 130V62h72v68z" fill="var(--o1)"/><path d="M26 66Q34 18 70 10q36 8 44 56z" fill="var(--o2)"/><path d="M56 130v-34q14-20 28 0v34z" fill="var(--o3)"/><circle cx="70" cy="46" r="9" fill="var(--o3)"/>'
];
const paysage = i => `<svg class="paysage" viewBox="0 0 140 140" aria-hidden="true">${PAYSAGES[i % 4]}</svg>`;
