'use strict';
/* ============ La progression d'un appareil à l'autre ============
   Tout le site tient dans le localStorage d'un seul navigateur. C'est ce qui le rend sûr —
   rien ne sort d'ici, pas de compte, pas de serveur — et c'est aussi ce qui fait qu'on
   recommence à zéro sur le téléphone après quatre mois sur l'ordinateur. Le fichier à
   enregistrer soi-même (« Mes progrès ») répond à la perte, pas au va-et-vient.

   D'où ceci, repris du site frère en hébreu : la progression est rangée dans un gist
   secret du compte GitHub, sous le nom zhongwen-progression.json. Chaque appareil garde
   son propre code d'accès (permission « gist » seulement), dans ce navigateur uniquement :
   il n'est jamais mis dans la progression ni dans les fichiers de sauvegarde.

   Le point délicat n'est pas l'envoi, c'est la rencontre. Deux appareils qui ont travaillé
   chacun de leur côté ne se remplacent pas l'un l'autre : on fusionne, et on garde le
   meilleur des deux. Une carte garde la boîte la plus avancée, un chapitre reste lu s'il
   a été lu quelque part, l'XP et les records prennent le plus haut, et les réglages — le
   thème, l'objectif, le pinyin caché — viennent de l'appareil qui a servi en dernier.

   Un seul cas demande de la méfiance : la remise à zéro. Sans marque, l'autre appareil
   ramènerait tout dès la synchronisation suivante, et le bouton rouge ne voudrait plus
   rien dire. La marque, c'est S.remiseAZero (la date, en millisecondes) : quand les deux
   côtés ne portent pas la même, le plus ancien ne garde que les signalements de sons.
   Et le fichier change de nom à chaque remise (zhongwen-progression-<date>.json) : on lit
   toujours le plus récent, si bien qu'un appareil resté sur une vieille version du site,
   qui n'écrit que dans zhongwen-progression.json, ne peut plus rien faire revenir.

   Un mot retiré de « Mes mots » demande la même méfiance, pour la même raison : absent ici,
   présent là-bas, il ressemble à un mot neuf, et la fusion le remettrait. D'où S.mesMotsAjouts
   et S.mesMotsRetires, deux dates par mot, tenues par-dessus ajouterMesMots() et
   retirerMesMots() sans toucher à app.js : un mot retiré après son dernier ajout ne revient
   pas, un mot rajouté après son retrait revient.

   La carte de réglage est à la fin de « Mes progrès », sous l'enregistrement par fichier
   (l'ancre #syncCarte, dans pages.js). */
(() => {
  const CLE_SYNC = 'zhongwen-sync', CLE_AVANT = 'zhongwen-avant-synchro';
  const API = 'https://api.github.com', FICHIER = 'zhongwen-progression.json';
  // Après une remise à zéro, voilà tout ce que l'autre appareil a encore le droit d'apporter :
  // les sons signalés ne sont pas de la progression, et les re-signaler un par un serait une peine
  const GARDES_REMISE = ['sonsAvis', 'sonsRefaitVu', 'voixRefusees'];

  const setItemOrig = Storage.prototype.setItem;
  const lireConf = () => { try { return JSON.parse(localStorage.getItem(CLE_SYNC) || '{}') || {}; } catch { return {}; } };
  let conf = lireConf();
  const ecrireConf = () => setItemOrig.call(localStorage, CLE_SYNC, JSON.stringify(conf));
  const actif = () => !!(conf.token && conf.gistId);
  const nomAppareil = () => (/iPhone|Android.+Mobile/.test(navigator.userAgent) ? 'téléphone' : /iPad|Android/.test(navigator.userAgent) ? 'tablette' : 'ordinateur');

  /* ---------- Fusion de deux progressions ---------- */
  const estObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const canon = (v) => (Array.isArray(v) ? `[${v.map(canon).join(',')}]` : estObj(v) ? `{${Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',')}}` : JSON.stringify(v));
  const vide = (d) => !(d.xp > 0) && !Object.keys(d.cards || {}).length;

  /* Tout ce qui se « fait » et ne se défait pas : histoires, romans, scènes, documents,
     annonces, enquête, leçons, paliers du parcours. Les formes diffèrent ({ lu, date },
     { faites: {…} }, { best, reussi, date }…), mais la règle est la même à tous les
     étages : ce qui est vrai quelque part reste vrai, un nombre prend le plus haut, et
     une date prend la plus ancienne — c'est la première fois que la chose a été faite. */
  const FAITS = ['histoires', 'roman', 'mur', 'pluie', 'jours', 'ecart', 'groupe', 'parler', 'enquete', 'docs', 'annonces', 'lecons', 'paliers', 'jour', 'tonsChanges'];
  function fusFait(a, b) {
    Object.entries(b || {}).forEach(([k, x]) => {
      const y = a[k];
      if (y === undefined || y === null) { if (x !== undefined) a[k] = x; return; }
      if (typeof y === 'boolean' || typeof x === 'boolean') { a[k] = !!(y || x); return; }
      if (typeof y === 'number' && typeof x === 'number') { a[k] = Math.max(y, x); return; }
      if (Array.isArray(y) && Array.isArray(x)) { if (x.length > y.length) a[k] = x; return; }
      if (estObj(y) && estObj(x)) { fusFait(y, x); return; }
      if (typeof y === 'string' && typeof x === 'string' && x < y) a[k] = x;
    });
  }
  // Une carte (ou un point de grammaire) : la boîte la plus avancée, et à boîte égale la revue la plus lointaine
  function fusBoites(a, b) {
    Object.entries(b || {}).forEach(([w, cb]) => {
      const ca = a[w];
      if (!ca || (cb.box || 0) > (ca.box || 0) || ((cb.box || 0) === (ca.box || 0) && (cb.due || '') > (ca.due || ''))) a[w] = cb;
    });
  }
  // Une remise à zéro (ou une restauration de fichier) faite d'un côté ne se laisse pas défaire par l'autre
  function apresRemise(local, distant) {
    const ra = local.remiseAZero || 0, rd = distant.remiseAZero || 0;
    if (ra === rd) return [local, distant];
    const garder = (p) => { const g = { remiseAZero: p.remiseAZero || 0 }; GARDES_REMISE.forEach((k) => { if (p[k] !== undefined) g[k] = p[k]; }); return g; };
    return ra > rd ? [local, garder(distant)] : [garder(local), distant];
  }

  function fusionner(local0, distant0, localPlusRecent) {
    const [local, distant] = apresRemise(local0, distant0);
    // « base » : l'appareil qui a servi en dernier (ses réglages l'emportent) ; une progression vide ne l'emporte jamais
    const [base, autre] = vide(local) ? [distant, local] : vide(distant) ? [local, distant] : localPlusRecent ? [local, distant] : [distant, local];
    const r = JSON.parse(JSON.stringify(base));
    Object.keys(autre).forEach((k) => {
      const a = r[k], b = autre[k];
      if (a === undefined || a === null) { if (b !== undefined) r[k] = b; return; }
      if (FAITS.includes(k)) { if (estObj(a) && estObj(b)) fusFait(a, b); return; }
      switch (k) {
        case 'cards': case 'gram': if (estObj(a) && estObj(b)) fusBoites(a, b); return;
        // Les jours travaillés, et les mots qui résistent : le compte le plus haut
        case 'days': case 'erreurs':
          Object.entries(b || {}).forEach(([d, x]) => { a[d] = Math.max(a[d] || 0, x || 0); }); return;
        case 'xp': case 'cartesRaz': case 'pcFaites': case 'remiseAZero': r[k] = Math.max(a || 0, b || 0); return;
        case 'best': case 'stats':
          Object.entries(b || {}).forEach(([kk, x]) => { if (typeof x === 'number') a[kk] = Math.max(a[kk] || 0, x); }); return;
        case 'lastDay': case 'cartesJour': case 'pcJour': case 'lastExport':
          if ((b || '') > (a || '')) r[k] = b; return;
        // Les dates d'ajout et de retrait d'un mot : la plus récente des deux appareils
        case 'mesMotsAjouts': case 'mesMotsRetires':
          Object.entries(b || {}).forEach(([w, d]) => { a[w] = Math.max(a[w] || 0, d || 0); }); return;
        // Mes mots : les deux listes réunies, sans doublon
        case 'mesMots': {
          if (!Array.isArray(a) || !Array.isArray(b)) return;
          const vus = new Set(a.map((m) => m[0]));
          b.forEach((m) => { if (!vus.has(m[0])) { a.push(m); vus.add(m[0]); } });
          return;
        }
        default:
          // Ce qui s'accumule (badges, pinyin vu, clés vues, caractères tracés…) : la réunion des deux
          if (Array.isArray(a) && Array.isArray(b)) { const vus = new Set(a.map(canon)); b.forEach((x) => { if (!vus.has(canon(x))) a.push(x); }); }
          // Ce qui se marque une fois (sons signalés, voix écartées…) : tout ce qui est marqué d'un côté ou de l'autre
          else if (estObj(a) && estObj(b)) Object.entries(b).forEach(([kk, x]) => { if (!(kk in a)) a[kk] = x; });
          // Les nombres (yuans, objectif) et les réglages (thème, nuit, pinyin) : ceux de l'appareil le plus récent
      }
    });
    // Un mot retiré après son dernier ajout ne revient pas par l'autre appareil
    if (Array.isArray(r.mesMots)) {
      const ret = r.mesMotsRetires || {}, aj = r.mesMotsAjouts || {};
      r.mesMots = r.mesMots.filter((m) => !ret[m[0]] || (aj[m[0]] || 0) > ret[m[0]]);
    }
    // La série de jours : celle de l'appareil qui a travaillé le plus récemment
    if ((autre.lastDay || '') > (base.lastDay || '')) r.streak = autre.streak;
    return r;
  }

  /* Ne garder que des clés connues, et du bon genre : un fichier abîmé ou écrit par une
     version plus vieille ne doit pas pouvoir casser le site au démarrage. */
  const HORS_DEFAUTS = ['remiseAZero', 'mesMotsAjouts', 'mesMotsRetires']; // tenues par synchro.js, pas par app.js
  function nettoyer(p) {
    if (!estObj(p)) return null;
    const d = defaults(), net = {};
    Object.entries(p).forEach(([k, v]) => {
      if (!(k in d) && !HORS_DEFAUTS.includes(k)) return;
      const ref = d[k];
      if (Array.isArray(ref) && !Array.isArray(v)) return;
      if (estObj(ref) && !estObj(v)) return;
      if (typeof ref === 'number' && v !== null && typeof v !== 'number') return;
      net[k] = v;
    });
    return net;
  }

  /* ---------- Échanges avec GitHub ---------- */
  class ErreurJeton extends Error {}
  async function gh(chemin, options = {}) {
    const r = await fetch(API + chemin, {
      ...options,
      cache: 'no-store',
      headers: { Authorization: 'Bearer ' + conf.token, Accept: 'application/vnd.github+json', ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
    });
    if (r.status === 401) throw new ErreurJeton('Le code d’accès n’est plus valable (expiré ou supprimé).');
    if (r.status === 404 && chemin.startsWith('/gists/')) throw new Error('Le fichier de synchronisation est introuvable sur GitHub.');
    if (!r.ok) throw new Error(`GitHub a répondu ${r.status}.`);
    return r.status === 204 ? null : r.json();
  }
  const nomFichier = (p) => (p && p.remiseAZero ? `zhongwen-progression-${p.remiseAZero}.json` : FICHIER);
  const numero = (nom) => { const m = /^zhongwen-progression(?:-(\d+))?\.json$/.exec(nom); return m ? +(m[1] || 0) : -1; };
  async function lireDistant() {
    const g = await gh('/gists/' + conf.gistId);
    const noms = Object.keys(g.files || {}).filter((n) => numero(n) >= 0).sort((a, b) => numero(b) - numero(a));
    const f = noms.length && g.files[noms[0]];
    if (!f) return null;
    const texte = f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content;
    try { return JSON.parse(texte); } catch { return null; }
  }
  const contenu = (progression, savedAt) => JSON.stringify({ application: 'zhongwen', version: 1, savedAt, appareil: nomAppareil(), progression });

  /* ---------- « Mes mots » : garder la date de chaque ajout et de chaque retrait ----------
     app.js ne les garde pas, et n'a pas à connaître la synchronisation : on se pose par-dessus
     ses deux fonctions, que tout le site appelle par leur nom. */
  const ajouterOrig = ajouterMesMots, retirerOrig = retirerMesMots;
  ajouterMesMots = function (m) {
    const pris = ajouterOrig.call(this, m);
    if (pris) { S.mesMotsAjouts = S.mesMotsAjouts || {}; S.mesMotsAjouts[m[0]] = Date.now(); save(); }
    return pris;
  };
  retirerMesMots = function (hz) {
    S.mesMotsRetires = S.mesMotsRetires || {};
    S.mesMotsRetires[hz] = Date.now();
    return retirerOrig.call(this, hz);
  };

  /* ---------- Mettre la progression fusionnée en place, sans recharger ---------- */
  function appliquer(p) {
    const avant = new Set((S.mesMots || []).map((m) => m[0]));
    Object.keys(p).forEach((k) => { S[k] = p[k]; });
    setItemOrig.call(localStorage, KEY, JSON.stringify(S));
    const apres = new Set((S.mesMots || []).map((m) => m[0]));
    // Les mots retirés sur l'autre appareil quittent aussi les cartes et le dictionnaire d'ici
    // (la fonction d'origine : le retrait est déjà daté, il ne faut pas le redater)
    avant.forEach((hz) => { if (!apres.has(hz)) retirerOrig(hz); });
    // Et les mots ajoutés là-bas y entrent
    (S.mesMots || []).forEach((m) => { if (!avant.has(m[0])) inscrireMot(m); });
    if (typeof header === 'function') header();
    if (typeof majRail === 'function') majRail();
    // On ne redessine que les pages d'ensemble : jamais un exercice, une leçon ou un chapitre en cours
    const ici = location.hash.replace(/^#\/?/, '').split('/')[0];
    if (['', 'progres', 'cartes', 'dictionnaire', 'jeux', 'histoires', 'lecons', 'roman', 'parcours'].includes(ici)
      && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) route();
  }

  let enCours = null;
  function synchroniser() {
    if (!actif()) return Promise.resolve();
    if (enCours) return enCours;
    enCours = (async () => {
      try {
        const distant = await lireDistant();
        const local = JSON.parse(localStorage.getItem(KEY) || '{}');
        let resultat = local;
        if (distant && distant.progression) {
          const d = nettoyer(distant.progression);
          if (d) {
            resultat = fusionner(local, d, (conf.localAt || 0) >= (distant.savedAt || 0));
            if (canon(resultat) !== canon(local)) {
              // Première fusion sur cet appareil : on garde une copie de l'ancienne progression, pour pouvoir revenir en arrière
              if (!conf.copieFaite) { setItemOrig.call(localStorage, CLE_AVANT, JSON.stringify(local)); conf.copieFaite = true; }
              appliquer(resultat);
            }
          }
        }
        if (!distant || !distant.progression || canon(resultat) !== canon(distant.progression)) {
          const savedAt = Date.now();
          await gh('/gists/' + conf.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [nomFichier(resultat)]: { content: contenu(resultat, savedAt) } } }) });
          conf.remoteAt = savedAt;
        } else conf.remoteAt = distant.savedAt;
        conf.dernier = Date.now(); conf.erreur = null; conf.jetonInvalide = false;
      } catch (e) {
        conf.erreur = e.message || 'La synchronisation n’a pas marché.';
        if (e instanceof ErreurJeton) conf.jetonInvalide = true;
      } finally {
        ecrireConf(); enCours = null; majCarte();
      }
    })();
    return enCours;
  }

  // Chaque enregistrement de la progression déclenche un envoi, quelques secondes plus tard
  let minuteur = null;
  Storage.prototype.setItem = function (k, v) {
    setItemOrig.call(this, k, v);
    if (this === localStorage && k === KEY && actif()) {
      conf.localAt = Date.now(); ecrireConf();
      clearTimeout(minuteur); minuteur = setTimeout(synchroniser, 4000);
    }
  };
  // En quittant le site, on envoie tout de suite ; en y revenant, on va chercher les nouveautés
  let cacheeDepuis = 0;
  document.addEventListener('visibilitychange', () => {
    if (!actif()) return;
    if (document.visibilityState === 'hidden') { cacheeDepuis = Date.now(); if (minuteur) { clearTimeout(minuteur); minuteur = null; synchroniser(); } }
    else if (Date.now() - cacheeDepuis > 30000) synchroniser();
  });

  /* ---------- Relier un appareil ---------- */
  async function connecter(jeton) {
    conf = { token: jeton.trim() };
    const r = await fetch(API + '/user', { headers: { Authorization: 'Bearer ' + conf.token, Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    if (!r.ok) { conf = {}; throw new Error('GitHub n’accepte pas ce code : vérifie que tu l’as copié en entier.'); }
    const portees = r.headers.get('x-oauth-scopes');
    if (portees !== null && !portees.split(',').map((s) => s.trim()).includes('gist')) { conf = {}; throw new Error('Ce code n’a pas la permission « gist » : coche la case « gist » en le créant.'); }
    conf.login = (await r.json()).login;
    // Un fichier de synchronisation existe-t-il déjà, posé par un autre appareil ?
    let id = null;
    for (let page = 1; page <= 5 && !id; page++) {
      const liste = await gh(`/gists?per_page=100&page=${page}`);
      if (!liste.length) break;
      const g = liste.find((x) => x.files && Object.keys(x.files).some((n) => numero(n) >= 0));
      if (g) id = g.id;
    }
    if (!id) {
      const savedAt = Date.now();
      const p = JSON.parse(localStorage.getItem(KEY) || '{}');
      const g = await gh('/gists', {
        method: 'POST',
        body: JSON.stringify({ description: 'Zhongwen ! — ma progression (synchronisation entre appareils)', public: false, files: { [nomFichier(p)]: { content: contenu(p, savedAt) } } }),
      });
      id = g.id; conf.remoteAt = savedAt; conf.cree = true;
    }
    conf.gistId = id; conf.localAt = 0; // cet appareil arrive : c'est la version en ligne qui donne les réglages
    ecrireConf();
    await synchroniser();
  }
  function deconnecter() { conf = {}; setItemOrig.call(localStorage, CLE_SYNC, '{}'); majCarte(); }

  /* ---------- La carte « Entre mes appareils », sous la sauvegarde par fichier ---------- */
  const ilYa = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; };
  function majCarte() {
    const z = document.getElementById('syncCarte');
    if (!z) return;
    if (!actif()) {
      z.innerHTML = `<div class="card">
        <p class="sub" style="margin:0 0 8px">Ta progression peut passer toute seule d’un appareil à l’autre — ordinateur, téléphone, tablette — en se rangeant dans un fichier secret de ton compte GitHub. À faire une fois sur chaque appareil :</p>
        <ol class="sub" style="margin:0 0 10px;padding-left:20px">
          <li>Ouvre <a href="https://github.com/settings/tokens/new?scopes=gist&description=Zhongwen%20synchronisation" target="_blank" rel="noopener">cette page GitHub</a> (connecte-toi si besoin).</li>
          <li>« Expiration » : choisis <b>No expiration</b> (ou 1 an). Ne coche rien d’autre que <b>gist</b>, déjà cochée.</li>
          <li>Tout en bas, clique <b>Generate token</b>, puis copie le code qui commence par <b>ghp_</b>.</li>
          <li>Colle-le ici :</li>
        </ol>
        <div class="row"><input class="input" id="syncJeton" type="password" placeholder="ghp_…" autocomplete="off" spellcheck="false"><button class="btn" id="syncGo">Relier cet appareil</button></div>
        <p class="sub" id="syncMsg" style="margin:8px 0 0">Ce code reste dans ce navigateur : il n’est ni dans ta progression, ni dans les fichiers de sauvegarde. Il ne sert qu’à lire et écrire tes gists.</p>
      </div>`;
      const go = $('#syncGo');
      go.onclick = async () => {
        const j = $('#syncJeton').value.trim();
        if (!j) return;
        go.disabled = true; $('#syncMsg').textContent = '⏳ Connexion à GitHub…';
        try { await connecter(j); toast('☁️ Synchronisation en marche.'); }
        catch (e) { $('#syncMsg').textContent = '⚠️ ' + e.message; go.disabled = false; }
      };
      return;
    }
    const etat = conf.erreur
      ? `⚠️ ${esc(conf.erreur)}${conf.jetonInvalide ? ' Délie cet appareil, puis relie-le avec un nouveau code.' : ' Nouvel essai au prochain enregistrement.'}`
      : conf.dernier ? `✅ Synchronisée ${ilYa(conf.dernier)}.` : '⏳ Première synchronisation…';
    z.innerHTML = `<div class="card">
      <p style="margin:0 0 6px"><b>${etat}</b></p>
      <p class="sub" style="margin:0 0 12px">Cet appareil (${nomAppareil()}) est relié au compte GitHub <b>${esc(conf.login || '')}</b>. Ta progression part quelques secondes après chaque exercice, et se met à jour quand tu ouvres le site.</p>
      <div class="row"><button class="btn" id="syncNow">🔄 Synchroniser maintenant</button><button class="btn ghost" id="syncOff">Délier cet appareil</button></div>
    </div>`;
    $('#syncNow').onclick = async (e) => { e.currentTarget.disabled = true; await synchroniser(); if (!conf.erreur) toast('☁️ Progression synchronisée.'); };
    $('#syncOff').onclick = () => { deconnecter(); toast('Cet appareil n’est plus synchronisé (ta progression reste ici).'); };
  }

  // La page « Mes progrès » pose l'ancre #syncCarte ; on la remplit après chaque passage
  const progresOrig = routes.progres;
  if (progresOrig) routes.progres = function (...args) { progresOrig.apply(this, args); majCarte(); };
  majCarte();

  window.ZhongwenSync = { fusionner, synchroniser, connecter, deconnecter, conf: () => conf };
  // Au démarrage : on va chercher ce que les autres appareils ont fait
  if (actif()) synchroniser();
})();
