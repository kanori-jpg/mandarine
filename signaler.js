'use strict';
/* ============ Signaler un son mal prononcé ============
   Après chaque écoute, une petite bulle « 🚩 Mal prononcé ? » apparaît quelques secondes.
   Le signalement est gardé dans S.sonsAvis : le son signalé est aussitôt écarté, et c'est la
   voix du navigateur qui prend le relais en attendant qu'il soit refait.
   Si le site tourne en local (« Lancer Zhongwen »), le signalement part aussi vers serveur.py,
   qui l'écrit dans audio/signalements.json — c'est ce que lit outils/sons.py --refaire.
   Quand un son a été refait, son 🚩 s'efface tout seul pour qu'on le réécoute. */
const SONS_REFAITS = window.SONS_REFAITS || {};
// Le serveur des signalements n'existe que sur l'ordinateur ; en ligne, tout reste dans le navigateur
const SERVEUR_SONS = location.protocol.startsWith('http') && ['localhost', '127.0.0.1'].includes(location.hostname);

// Les sons refaits depuis la dernière visite : on efface leur 🚩 et on les garde « à réécouter »
(() => {
  S.sonsAvis = S.sonsAvis || {};
  S.sonsRefaitVu = S.sonsRefaitVu || {};
  let change = false;
  Object.entries(SONS_REFAITS).forEach(([k, n]) => {
    if (S.sonsRefaitVu[k] === n) return;
    if (S.sonsAvis[k] === 'faux') delete S.sonsAvis[k];
    S.sonsRefaitVu[k] = n;
    change = true;
  });
  if (change) save();
})();

const signales = () => Object.keys(S.sonsAvis || {}).filter((k) => S.sonsAvis[k] === 'faux');
const ecartees = () => Object.keys(S.voixRefusees || {});
// Le drapeau est levé si le son de synthèse est signalé, ou si la voix humaine a été écartée
const auDrapeau = (hz) => S.sonsAvis[hz] === 'faux' || !!(S.voixRefusees || {})[hz];

// Ce qu'on sait d'un texte, pour s'y retrouver dans le fichier des signalements
function infosSon(hz) {
  const w = motDe(hz) || { py: '', fr: '' };
  return { hz, py: w.py, fr: w.fr, fichier: (window.SONS || {})[hz] || '' };
}

async function envoyerAvis(hz, avis) {
  if (!SERVEUR_SONS) return false;
  try {
    const r = await fetch('api/signalements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...infosSon(hz), avis }),
    });
    return r.ok;
  } catch { return false; }
}

// Au démarrage : les 🚩 que le serveur n'a pas encore reçus lui sont transmis
let serveurSonsOk = null;
(async () => {
  if (!SERVEUR_SONS) { serveurSonsOk = false; return; }
  try {
    const r = await fetch('api/signalements', { cache: 'no-store' });
    if (!r.ok) throw new Error('pas de serveur');
    const recus = await r.json();
    serveurSonsOk = true;
    for (const k of signales()) if (!recus[k]) await envoyerAvis(k, 'faux');
  } catch { serveurSonsOk = false; }
  if (location.hash.startsWith('#/sons')) route();
})();

function signalerSon(hz, faux) {
  // Si c'est une vraie personne qu'on vient d'entendre, le drapeau écarte sa version pour ce
  // mot-là : la voix de synthèse reprend la main, et il n'y a rien à refaire sur l'ordinateur.
  if (faux && voixDe(hz)) {
    S.voixRefusees[hz] = true; save();
    toast('Voix écartée pour ce mot : c’est la voix de synthèse qui le dira.');
    return;
  }
  if (!faux && (S.voixRefusees || {})[hz]) {
    delete S.voixRefusees[hz]; save();
    toast('Voix de la personne rétablie.');
    return;
  }
  if (faux) S.sonsAvis[hz] = 'faux'; else delete S.sonsAvis[hz];
  save();
  envoyerAvis(hz, faux ? 'faux' : 'aucun').then((ok) => {
    if (!faux) return;
    toast(ok ? '🚩 Son signalé : il sera refait avec une autre voix.' : '🚩 Son signalé. Retrouve la liste dans « Les sons ».');
  });
}

/* ============ La bulle après chaque écoute ============ */
let bulleSon = null, minuteurBulle = null;
// « À l'oreille » (ecouter.js) lève ce drapeau tant qu'on n'a pas répondu : la bulle montre
// le texte entendu, et c'est justement ce qu'on cherche à reconnaître. Il retombe tout seul
// dès qu'on change de page, pour qu'un oubli ne fasse pas disparaître le 🚩 ailleurs.
window.sansBulleSon = false;
addEventListener('hashchange', () => { window.sansBulleSon = false; });
function montrerBulleSon(texte) {
  if (!/[一-鿿]/.test(texte) || location.hash.startsWith('#/sons') || window.sansBulleSon) return;
  if (!(window.SONS || {})[texte] && !(window.VOIX || {})[texte] && !auDrapeau(texte)) return; // rien d'enregistré : rien à signaler
  if (!bulleSon) {
    bulleSon = document.createElement('div');
    bulleSon.className = 'bulle-son';
    bulleSon.setAttribute('role', 'status');
    document.body.appendChild(bulleSon);
  }
  const dessiner = () => {
    const faux = auDrapeau(texte);
    bulleSon.innerHTML = `<span class="hz" lang="zh-CN">${esc(texte.length > 24 ? texte.slice(0, 24) + '…' : texte)}</span>
      <button type="button" class="bulle-son-btn${faux ? ' on' : ''}">${faux ? '🚩 Signalé · annuler' : '🚩 Mal prononcé ?'}</button>`;
    bulleSon.querySelector('button').onclick = (e) => {
      e.stopPropagation();
      signalerSon(texte, !auDrapeau(texte));
      dessiner();
      garder();
    };
  };
  const garder = () => { clearTimeout(minuteurBulle); minuteurBulle = setTimeout(() => bulleSon.classList.remove('vu'), 6000); };
  dessiner();
  bulleSon.classList.add('vu');
  garder();
}
// Chaque lecture passe par speak : on l'enveloppe pour faire apparaître la bulle
const speakSansBulle = speak;
speak = (texte, ...reste) => {
  const p = speakSansBulle(texte, ...reste);
  try { montrerBulleSon(texte); } catch { /* la bulle ne doit jamais gêner l'écoute */ }
  return p;
};

/* ============ La page « Les sons » ============ */
function sons() {
  const liste = signales();
  const refaits = Object.keys(SONS_REFAITS).filter((k) => (window.SONS || {})[k]).slice(-18).reverse();
  const commande = liste.length ? `python outils/sons.py --refaire ${liste.join(' ')}` : '';
  const ligne = (hz, marque) => {
    const w = motDe(hz) || { py: '', fr: '' };
    return `<div class="son-ligne">
      <button class="son-ecoute" data-say="${esc(hz)}" title="Écouter">🔊</button>
      <span class="son-txt">${HZ(hz, '', w.py)} ${w.py ? PY(w.py) : ''}<small>${esc(w.fr || '')}</small></span>
      ${marque}
    </div>`;
  };
  app.innerHTML = `
  <h2>Les sons <span lang="zh-CN" class="h2-zh">声音</span></h2>
  <p class="sub">Chaque mot est enregistré : par un locuteur de Lingua Libre quand il en existe un, sinon avec une voix de synthèse chinoise. Si l’un d’eux sonne faux, touche 🚩 : le site descend d’un cran, et tu retrouves ici ce qu’il a mis de côté.</p>

  <section class="card">
    <h3>À refaire <span class="pastille">${liste.length}</span></h3>
    ${liste.length ? `
      <div class="sons-liste">${liste.map((hz) => ligne(hz, `<button class="lien-x" data-annuler="${esc(hz)}" title="Finalement il est juste">✕</button>`)).join('')}</div>
      <p class="note" id="sonTransmis">…</p>
      ${commande ? `<div class="row"><code class="commande" id="commande">${esc(commande)}</code><button class="btn ghost petit" id="copier">Copier</button></div>` : ''}
    ` : '<p class="sub">Aucun son signalé. Touche 🚩 sous un son mal prononcé pour l’ajouter ici.</p>'}
  </section>

  ${refaits.length ? `<section class="card mt">
    <h3>🔧 Sons corrigés récemment</h3>
    <p class="sub">Refaits avec une autre voix : réécoute-les, et resignale-les s’ils ne vont toujours pas.</p>
    <div class="sons-liste">${refaits.map((hz) => ligne(hz, `<small class="marque">voix n° ${SONS_REFAITS[hz] + 1}</small>`)).join('')}</div>
  </section>` : ''}

  <section class="card mt">
    <h3>Des voix de vraies personnes</h3>
    <p>Quand un mot a été enregistré par un locuteur sur Lingua Libre, c’est sa voix qu’on entend, avant celle de synthèse. ${Object.keys(window.VOIX || {}).length} mots du site sont dans ce cas.</p>
    <label class="coche"><input type="checkbox" id="voixOn"${S.voixHumaines !== false ? ' checked' : ''}> Préférer les voix de vraies personnes</label>
    ${ecartees().length ? `
      <h3 class="mt">Voix écartées <span class="pastille">${ecartees().length}</span></h3>
      <p class="sub">Pour ces mots-là, tu as préféré la voix de synthèse.</p>
      <div class="sons-liste">${ecartees().map((hz) => ligne(hz, `<button class="lien-x" data-rendre="${esc(hz)}" title="Reprendre la voix de la personne">↺</button>`)).join('')}</div>
    ` : ''}
  </section>

  <section class="card mt">
    <h3>Comment ça marche</h3>
    <p>Les enregistrements de synthèse sont fabriqués par <code>outils/sons.py</code> avec les voix neuronales chinoises de Microsoft. Un son de synthèse signalé est refait avec la voix suivante : Xiaoxiao, puis Yunxi, puis Xiaoyi, puis Yunjian.</p>
    <p class="sub">Le drapeau 🚩 fait toujours descendre d’un cran : une voix humaine signalée laisse la place à la synthèse, une synthèse signalée à la voix du navigateur.</p>
    <p class="sub">${(window.SONS ? Object.keys(window.SONS).length : 0)} sons enregistrés · ${Object.keys(SONS_REFAITS).length} refaits à ce jour.</p>
  </section>
  <p class="sub center mt"><a href="#/progres">← Mes progrès</a></p>`;

  majTransmission();
  $$('[data-annuler]').forEach((b) => (b.onclick = () => { signalerSon(b.dataset.annuler, false); sons(); }));
  $$('[data-rendre]').forEach((b) => (b.onclick = () => { signalerSon(b.dataset.rendre, false); sons(); }));
  $('#voixOn').onchange = (e) => { S.voixHumaines = e.target.checked; save(); sons(); };
  const copier = $('#copier');
  if (copier) copier.onclick = async () => {
    try { await navigator.clipboard.writeText(commande); toast('Commande copiée.'); }
    catch { const r = document.createRange(); r.selectNode($('#commande')); getSelection().removeAllRanges(); getSelection().addRange(r); toast('Sélectionnée : copie-la avec Ctrl+C.'); }
  };
}
routes.sons = sons;

function majTransmission() {
  const z = $('#sonTransmis');
  if (!z) return;
  z.textContent = serveurSonsOk
    ? '✅ Tes signalements sont arrivés sur l’ordinateur : lance « python outils/sons.py --refaire » pour les remplacer, ou dis-moi simplement « j’ai signalé des sons ».'
    : 'Le site n’est pas ouvert avec « Lancer Zhongwen » : copie la commande ci-dessous et colle-la dans le terminal de l’ordinateur.';
}
