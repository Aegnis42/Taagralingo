// Comptes des joueurs : dialogue avec le serveur et sauvegarde automatique.
// Sans serveur (fichier ouvert directement), le jeu marche comme avant, sans compte.

/** jeu : { lire(), poser(p), vide(), fusion(a, b), change() } */
function creerComptes(jeu) {
  const CACHE = nom => 'voie-des-lunes:' + nom.toLowerCase();
  const c = { pret: false, serveur: false, nom: null, admin: false, version: 0, etat: 'ok' }; // etat : ok, envoi, attente, expire
  let minuterie = 0, envoi = null, sale = false;

  async function appel(methode, chemin, corps, options) {
    let r, d;
    try {
      r = await fetch('/api/' + chemin, { method: methode, headers: corps ? { 'Content-Type': 'application/json' } : {}, body: corps && JSON.stringify(corps), ...options });
      d = await r.json();
    } catch (e) { throw Object.assign(new Error('Le serveur ne répond pas.'), { code: 0 }); }
    if (!r.ok) throw Object.assign(new Error(d.erreur || 'Le serveur a refusé la demande.'), { code: r.status, d });
    return d;
  }

  const etat = e => { c.etat = e; jeu.change('etat'); };
  const cacher = () => { try { localStorage.setItem(CACHE(c.nom), JSON.stringify({ p: jeu.lire(), sale, v: c.version })); } catch (e) { /* tant pis */ } };
  const lireCache = nom => { try { return JSON.parse(localStorage.getItem(CACHE(nom))); } catch (e) { return null; } };
  const oublierCache = nom => { try { localStorage.removeItem(CACHE(nom)); } catch (e) { /* tant pis */ } };

  /** Le compte devient actif. Des points restés sur cet appareil sont fusionnés. */
  function entrer(d) {
    const cache = lireCache(d.nom);
    Object.assign(c, { nom: d.nom, admin: d.admin === true, version: d.version, etat: 'ok' });
    sale = !!cache?.sale;
    // Rien de neuf sur le serveur : la copie locale est la suite directe. Sinon, on réunit les deux.
    jeu.poser(!sale ? d.progression : cache.v === d.version ? cache.p : jeu.fusion(d.progression, cache.p));
    cacher();
    if (sale) programmer();
    jeu.change('compte');
  }
  function sortir() { clearTimeout(minuterie); oublierCache(c.nom); Object.assign(c, { nom: null, admin: false, version: 0, etat: 'ok' }); sale = false; jeu.poser(null); jeu.change('compte'); }

  function programmer(delai = 500) { clearTimeout(minuterie); minuterie = setTimeout(envoyer, delai); }
  function envoyer() { return envoi ??= pousser().finally(() => { envoi = null; if (sale && c.nom && c.etat !== 'expire') programmer(c.etat === 'attente' ? 10000 : 300); }); }
  async function pousser() {
    const nom = c.nom;
    if (!nom || !sale) return;
    sale = false; etat('envoi');
    try {
      const d = await appel('PUT', 'progression', { version: c.version, progression: jeu.lire() });
      if (c.nom !== nom) return;
      c.version = d.version; cacher(); etat('ok');
    } catch (e) {
      if (c.nom !== nom) return;
      sale = true;
      if (e.code === 409) { c.version = e.d.version; jeu.poser(jeu.fusion(e.d.progression, jeu.lire())); jeu.change('compte'); }
      cacher(); etat(e.code === 409 ? 'envoi' : e.code === 401 ? 'expire' : 'attente');
    }
  }
  // Page fermée avant l'envoi : dernière chance, sinon le cache de l'appareil prend le relais.
  addEventListener('pagehide', () => { if (c.nom && sale && !envoi) appel('PUT', 'progression', { version: c.version, progression: jeu.lire() }, { keepalive: true }).catch(() => {}); });
  addEventListener('online', () => { if (c.nom && sale) programmer(0); });

  return Object.assign(c, {
    /** À chaque changement de la progression. Rend false pour un invité. */
    noter() { if (!c.nom) return false; sale = true; cacher(); if (c.etat !== 'expire') programmer(); return true; },
    async demarrer() {
      if (location.protocol !== 'file:') try { const d = await appel('GET', 'moi'); c.serveur = 'nom' in d; if (d.nom) entrer(d); } catch (e) { /* pas de serveur de comptes */ }
      c.pret = true; jeu.change('compte');
    },
    async inscrire(nom, mdp) { const p = jeu.lire(), d = await appel('POST', 'inscription', { nom, mdp, progression: p }); jeu.vide(); entrer({ ...d, progression: p }); return d.secours; },
    async connecter(nom, mdp) { entrer(await appel('POST', 'connexion', { nom, mdp })); },
    async secourir(nom, code, nouveau) { const d = await appel('POST', 'secours', { nom, code, nouveau }); entrer(d); return d.secours; },
    /** Envoie ce qui reste, puis ferme la session. Échoue si la sauvegarde n'est pas passée. */
    async quitter() {
      if (c.etat !== 'expire') {
        clearTimeout(minuterie);
        for (let i = 0; i < 4 && (sale || envoi); i++) await envoyer();
        if (sale) throw new Error('Ta progression n\'est pas encore enregistrée. Réessaie quand le serveur répond.');
        await appel('POST', 'deconnexion', {});
      }
      const garde = c.etat === 'expire' && sale ? lireCache(c.nom) : null, nom = c.nom;
      sortir();
      if (garde) try { localStorage.setItem(CACHE(nom), JSON.stringify(garde)); } catch (e) { /* tant pis */ }
    },
    classement: () => appel('GET', 'classement'),
    admins: () => appel('GET', 'admins').then(d => d.admins),
    nommer: (nom, admin) => appel('PUT', 'admins', { nom, admin }).then(d => d.admins),
    changerMdp: (mdp, nouveau) => appel('PUT', 'mot-de-passe', { mdp, nouveau }),
    async supprimer(mdp) { await appel('DELETE', 'compte', { mdp }); sortir(); }
  });
}
