// Prononciation : lire un mot à voix haute, écouter le joueur au micro.
// La voix est celle du studio si le mot y a été enregistré, sinon une voix de synthèse.
// Le serveur fait tout lui-même (Whisper compris) et ne garde aucun son des joueurs ; sans lui, rien ne s'affiche.
const parole = (() => {
  const p = { voix: false, micro: false, studio: false, miennes: {} };
  let ctx = null, source = null, lecteur = null, tour = 0, arreter = null;
  const sons = new Map();
  const contexte = () => { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };

  p.demarrer = async () => {
    if (location.protocol === 'file:') return;
    try {
      const d = await fetch('/api/parole').then(r => r.ok ? r.json() : {});
      p.voix = d.voix === true; p.miennes = d.miennes || {};
      p.micro = p.voix && d.micro === true && !!navigator.mediaDevices?.getUserMedia && !!window.MediaRecorder;
      p.studio = d.studio === true && !!navigator.mediaDevices?.getUserMedia && !!window.MediaRecorder;
    } catch (e) { /* pas de serveur */ }
  };
  /** Charge le modèle d'écoute à l'avance : il met quelques secondes. */
  p.preparer = () => { if (p.micro) fetch('/api/parole/preparer').catch(() => {}); };

  p.cle = t => t.toLowerCase().replace(/[^\p{L}'-]+/gu, ' ').trim();
  /** Version de l'enregistrement du studio (ou de ses mots mis bout à bout), sinon ''. */
  p.mienne = texte => {
    const c = p.cle(texte), mots = c.split(' ');
    return p.miennes[c] ? String(p.miennes[c]) : mots.every(m => p.miennes[m]) ? mots.map(m => p.miennes[m]).join('-') : '';
  };
  // La version dans l'adresse : une nouvelle prise n'est jamais masquée par le cache.
  const adresse = (texte, lent) => { const v = p.mienne(texte); return `/api/voix?t=${encodeURIComponent(texte)}${v ? '&v=' + v : lent ? '&lent=1' : ''}`; };

  function charger(texte, lent) {
    const cle = adresse(texte, lent);
    if (!sons.has(cle)) {
      const s = fetch(cle).then(r => { if (!r.ok) throw new Error('voix'); return r.arrayBuffer(); }).then(b => contexte().decodeAudioData(b));
      s.catch(() => sons.delete(cle));
      sons.set(cle, s);
    }
    return sons.get(cle);
  }
  p.taire = () => { tour++; try { source?.stop(); } catch (e) { /* déjà fini */ } source = null; lecteur?.pause(); lecteur = null; };
  /** Lit le texte ; la promesse se termine à la fin du son. */
  p.lire = async (texte, lent = false) => {
    if (!p.voix) return;
    p.taire();
    const moi = tour;
    try {
      if (lent && p.mienne(texte)) { // ta voix ralentie, sans devenir plus grave
        const a = lecteur = new Audio(adresse(texte));
        a.preservesPitch = true; a.playbackRate = .65;
        await a.play();
        return await new Promise(f => { a.onended = a.onpause = f; });
      }
      const son = await charger(texte, lent);
      if (moi !== tour) return;
      source = contexte().createBufferSource();
      source.buffer = son; source.connect(contexte().destination);
      const s = source; await new Promise(f => { s.onended = f; s.start(); });
    } catch (e) { /* le bouton reste là pour réessayer */ }
  };

  /** Coupe les blancs, remonte le volume et adoucit les bords d'une prise du studio. */
  function nettoyer(x, hz) {
    const pas = hz / 100 | 0, forces = [];
    for (let i = 0; i + pas <= x.length; i += pas) forces.push(Math.sqrt(x.subarray(i, i + pas).reduce((s, v) => s + v * v, 0) / pas));
    const seuil = Math.max(...forces) * .06, a = forces.findIndex(f => f > seuil), b = forces.findLastIndex(f => f > seuil);
    const y = x.slice(Math.max(0, (a - 6) * pas), Math.min(x.length, (b + 14) * pas)), crete = y.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1, bord = Math.min(pas, y.length >> 1);
    return y.map((v, i) => v * .85 / crete * Math.min(1, (i + 1) / bord, (y.length - i) / bord));
  }
  /** Enregistre jusqu'au silence. Rend l'audio en base64 (16 kHz, 24 au studio), ou null si rien n'a été dit. */
  p.enregistrer = async (niveau, studio = false) => {
    p.taire();
    const flux = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: !studio, noiseSuppression: !studio, autoGainControl: !studio } });
    const c = contexte(), entree = c.createMediaStreamSource(flux), an = c.createAnalyser(), t = new Float32Array(1024);
    an.fftSize = 1024; entree.connect(an);
    const bouts = [], rec = new MediaRecorder(flux);
    rec.ondataavailable = e => bouts.push(e.data);
    let parle = 0, dernier = 0, fond = 1;
    const debut = performance.now();
    await new Promise(fini => {
      const stop = () => { if (rec.state !== 'inactive') rec.stop(); };
      const horloge = setInterval(() => {
        an.getFloatTimeDomainData(t);
        const force = Math.sqrt(t.reduce((s, x) => s + x * x, 0) / t.length), ms = performance.now() - debut;
        if (ms < 300) fond = Math.min(fond, force);
        niveau(Math.min(1, force * 7));
        if (force > Math.max(studio ? .006 : .012, Math.min(.05, fond * 3))) { parle += 1; dernier = ms; }
        if (parle >= 3 ? ms - dernier > 1000 : ms > 6000) stop();
        if (ms > 9000) stop();
      }, 50);
      rec.onstop = () => { clearInterval(horloge); flux.getTracks().forEach(x => x.stop()); entree.disconnect(); arreter = null; fini(); };
      arreter = stop;
      rec.start();
    });
    if (parle < 3) return null;
    const hz = studio ? 24000 : 16000, brut = await c.decodeAudioData(await new Blob(bouts, { type: rec.mimeType }).arrayBuffer());
    const hors = new OfflineAudioContext(1, Math.ceil(brut.duration * hz), hz), s = hors.createBufferSource();
    s.buffer = brut; s.connect(hors.destination); s.start();
    const rendu = (await hors.startRendering()).getChannelData(0), x = studio ? nettoyer(rendu, hz) : rendu, o = new Uint8Array(new Int16Array(x.length).map((_, i) => Math.max(-1, Math.min(1, x[i])) * 32767).buffer);
    let b = '';
    for (let i = 0; i < o.length; i += 8192) b += String.fromCharCode(...o.subarray(i, i + 8192));
    return btoa(b);
  };
  p.finir = () => arreter?.();
  p.juger = async (attendu, audio, parmi) => {
    const r = await fetch('/api/ecoute', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ attendu, audio, parmi }) }), d = await r.json();
    if (!r.ok) throw new Error(d.erreur || 'Le serveur a refusé l\'enregistrement.');
    return d; // { ok, entendu, mots: [[mot, juste]] }
  };

  async function studio(methode, corps) {
    const r = await fetch('/api/studio', { method: methode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) }), d = await r.json();
    if (!r.ok) throw new Error(d.erreur || 'Le serveur a refusé l\'enregistrement.');
    p.miennes = d.miennes; p.voix = true;
  }
  p.garder = (texte, audio) => studio('POST', { texte, audio });
  p.effacer = texte => studio('DELETE', { texte });

  /** Écriture à la française : « khajiit » → « ka-djit », « tonshe » → « tonn-ché ». */
  const LETTRES = { a: 'a', e: 'é', i: 'i', o: 'o', u: 'ou', j: 'dj', q: 'k', c: 'k', x: 'ks', S: 'ch', Z: 'dj' };
  p.sons = texte => texte.split(/\s+/).map(mot => {
    const l = mot.toLowerCase().replace(/[^a-z]/g, '').replace(/sh|ch/g, 'S').replace(/zh/g, 'Z').replace(/([ktdg])h/g, '$1').replace(/h/g, '').replace(/(.)\1+/g, '$1');
    const v = c => 'aeiou'.includes(c), r = [];
    for (let i = 0; i < l.length; i++) {
      const c = l[i], avant = l[i - 1], apres = l[i + 1];
      let s = LETTRES[c] || c;
      if (c === 'y' && avant && v(avant) && !(apres && v(apres))) s = 'ï';
      if (c === 's' && avant && v(avant) && apres && v(apres)) s = 'ss';
      if (c === 'g' && (apres === 'e' || apres === 'i')) s = 'gu';
      if ('nm'.includes(c) && avant && v(avant) && !(apres && v(apres))) s = c + c; // jamais nasal
      // Coupe avant une consonne suivie d'une voyelle ; « dr », « kr », « bl » restent ensemble.
      const liee = 'rl'.includes(c) && avant && 'pbtdkgfvq'.includes(avant), groupe = 'pbtdkgfvq'.includes(c) && apres && 'rl'.includes(apres) && l[i + 2] && v(l[i + 2]);
      const coupe = i > 0 && r.length && [...l.slice(0, i)].some(v) && (v(c) ? v(avant) : groupe || (apres && v(apres) && !liee));
      r.push((coupe ? '-' : '') + s);
    }
    return r.join('');
  }).filter(Boolean).join(' ');
  return p;
})();
