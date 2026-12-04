'use strict';
/* ============ Lire les histoires ============
   La liste (#/histoires) et le lecteur (#/histoire/3). Le contenu est dans histoires.js.

   Chaque phrase est découpée en mots : le site essaie d'abord le plus long mot connu
   (quatre caractères, puis trois, puis deux, puis un) parmi le vocabulaire du site et les mots
   nouveaux de l'histoire. Toucher un mot ouvre la barre du bas : pinyin, sens, son, tracé. */

const dicoHistoire = (extra) => {
  const m = new Map();
  WORDS.forEach((w) => { if (!m.has(w.hz)) m.set(w.hz, { py: w.py, fr: w.fr }); });
  // Les mots de tous les jours ne comblent que les trous : le vocabulaire du site passe avant
  MOTS_COURANTS.forEach(([hz, py, fr]) => { if (!m.has(hz)) m.set(hz, { py, fr }); });
  (extra || []).forEach(([hz, py, fr]) => m.set(hz, { py, fr, neuf: true }));
  return m;
};

function decouper(texte, dico) {
  const bouts = [];
  let i = 0;
  while (i < texte.length) {
    if (!/[一-鿿]/.test(texte[i])) { bouts.push({ t: texte[i] }); i += 1; continue; }
    let pris = null;
    for (let n = Math.min(4, texte.length - i); n >= 1 && !pris; n -= 1) {
      const bout = texte.slice(i, i + n);
      if (dico.has(bout)) pris = Object.assign({ t: bout }, dico.get(bout));
    }
    if (!pris) pris = { t: texte[i] };
    bouts.push(pris);
    i += pris.t.length;
  }
  return bouts;
}

const phraseEnMots = (hz, dico) => decouper(hz, dico).map((m) => (/[一-鿿]/.test(m.t)
  ? `<button class="mot${m.py ? '' : ' inconnu'}${m.neuf ? ' neuf' : ''}" data-mot="${esc(m.t)}" lang="zh-CN">${esc(m.t)}</button>`
  : `<span class="ponct">${esc(m.t)}</span>`)).join('');

const histoireDe = (id) => HISTOIRES.find((h) => String(h.id) === String(id));
// Le dictionnaire de l'histoire ouverte : l'écouteur des mots est posé une seule fois
let dicoCourant = null;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mot]');
  if (!b || !dicoCourant) return;
  e.stopPropagation();
  montrerMot(b.dataset.mot, dicoCourant);
}, true);
const NIVEAUX = { 1: 'Débutant', 2: 'Ça avance', 3: 'Plus costaud' };

// Les histoires qui se lisent seules, et les épisodes du feuilleton, dans l'ordre
const SEULES = HISTOIRES.filter((h) => !h.serie);
const EPISODES = HISTOIRES.filter((h) => h.serie === FEUILLETON.id).sort((a, b) => a.ep - b.ep);
const estLu = (h) => !!(S.histoires[h.id] || {}).lu;

/* ============ La liste ============ */
function histoires() {
  const lues = HISTOIRES.filter((h) => (S.histoires[h.id] || {}).lu).length;
  app.innerHTML = `
  <h2>Les histoires <span lang="zh-CN" class="h2-zh">故事</span></h2>
  <p class="sub">De petits textes à lire en entier, et un feuilleton en ${EPISODES.length} épisodes. Touche n’importe quel mot pour son pinyin, son sens et son son — le pinyin et la traduction restent cachés tant que tu n’en as pas besoin.</p>
  <section class="card">
    <p class="sub">${lues} / ${HISTOIRES.length} histoire${lues > 1 ? 's' : ''} lue${lues > 1 ? 's' : ''} · +8 XP la première fois</p>
    <div class="jauge"><i style="width:${Math.round((lues / HISTOIRES.length) * 100)}%"></i></div>
  </section>
  <div class="hist-liste mt">
    ${SEULES.map((h) => {
      const etat = S.histoires[h.id] || {};
      return `<a class="hist-case${etat.lu ? ' lue' : ''}" href="#/histoire/${h.id}">
        <span class="hist-em">${h.emoji}</span>
        <span class="hist-txt">
          <b>${esc(h.titre)}</b>
          <span class="hz" lang="zh-CN">${esc(h.zh)}</span> ${PY(h.py)}
          <small>${esc(h.resume)}</small>
          <small class="hist-meta">${NIVEAUX[h.niveau]} · ${h.texte.length} phrases${etat.lu ? ' · ✅ lue' : ''}</small>
        </span>
      </a>`;
    }).join('')}
  </div>
  ${blocFeuilleton()}`;
}
routes.histoires = histoires;

/* ============ Le feuilleton ============ */
function blocFeuilleton() {
  const lus = EPISODES.filter(estLu).length;
  // Là où on en est : le premier épisode pas encore lu, ou le premier tout court
  const reprendre = EPISODES.find((e) => !estLu(e)) || EPISODES[0];
  return `<section class="card mt feuilleton">
    <h3><span class="hist-em">${FEUILLETON.emoji}</span> Le feuilleton</h3>
    <p class="feu-titre"><b>${esc(FEUILLETON.titre)}</b> <span class="hz" lang="zh-CN">${esc(FEUILLETON.zh)}</span> ${PY(FEUILLETON.py)}</p>
    <p>${esc(FEUILLETON.resume)}</p>
    <p class="sub">${lus} / ${EPISODES.length} épisodes lus · ils se lisent dans l’ordre</p>
    <div class="jauge"><i style="width:${Math.round((lus / EPISODES.length) * 100)}%"></i></div>
    <ol class="ep-liste">
      ${EPISODES.map((e) => `<li><a class="ep-case${estLu(e) ? ' lue' : ''}" href="#/histoire/${e.id}">
        <span class="ep-n">${e.ep}</span>
        <span class="hist-txt">
          <b>${esc(e.titre)}</b>
          <span class="hz" lang="zh-CN">${esc(e.zh)}</span> ${PY(e.py)}
          <small>${esc(e.resume)}</small>
          <small class="hist-meta">${NIVEAUX[e.niveau]} · ${e.texte.length} phrases${estLu(e) ? ' · ✅ lu' : ''}</small>
        </span>
      </a></li>`).join('')}
    </ol>
    <div class="row centre mt"><a class="btn" href="#/histoire/${reprendre.id}">${lus ? `▶ Reprendre à l’épisode ${reprendre.ep}` : '▶ Commencer l’épisode 1'}</a></div>
  </section>`;
}

/* ============ Le lecteur ============ */
function histoire(id) {
  const h = histoireDe(id);
  if (!h) { location.hash = '#/histoires'; return; }
  const dico = dicoHistoire(h.mots);
  const etat = S.histoires[h.id] || (S.histoires[h.id] = {});
  // On ne saute pas du feuilleton aux histoires seules : chaque suite reste dans sa file
  const file = h.serie ? EPISODES : SEULES;
  const place = file.indexOf(h);
  const avant = file[place - 1];
  const apres = file[place + 1];
  app.innerHTML = `
  <a class="retour" href="#/histoires">← Les histoires</a>
  <section class="card hist-tete">
    ${h.serie ? `<p class="ep-band">${FEUILLETON.emoji} ${esc(FEUILLETON.titre)} · épisode ${h.ep} sur ${EPISODES.length}</p>` : ''}
    <span class="hist-em gros">${h.emoji}</span>
    <h2>${esc(h.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(h.zh)}</p>
    ${PY(h.py)}
    <p class="sub">${NIVEAUX[h.niveau]} · ${h.texte.length} phrases · ${h.mots.length} mots nouveaux</p>
    <div class="row centre">
      <button class="btn ghost petit${S.histPy ? ' on' : ''}" id="hPy">拼 Pinyin</button>
      <button class="btn ghost petit${S.histFr ? ' on' : ''}" id="hFr">FR Traduction</button>
      <button class="btn petit" id="hTout">▶ Tout écouter</button>
    </div>
  </section>

  <section class="card mt hist-texte" id="hTexte">
    ${h.texte.map((p, n) => `<div class="hist-ph" data-n="${n}">
      <button class="say hist-say" data-say="${esc(p.hz)}" title="Écouter">🔊</button>
      <div class="hist-corps">
        <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(p.hz, dico)}</p>
        <p class="hist-py">${PY(p.py)}</p>
        <p class="hist-fr">${esc(p.fr)}</p>
      </div>
    </div>`).join('')}
  </section>

  <section class="card mt">
    <h3>Les mots nouveaux</h3>
    <div class="dico">
      ${h.mots.map(([hz, py, fr]) => `<button class="dico-case" data-mot="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}
    </div>
    <div class="row centre mt"><button class="btn ghost petit" id="hCartes">➕ Tous dans mes cartes</button></div>
  </section>

  <section class="card mt" id="hQuestion">
    <h3>Tu as bien suivi ?</h3>
    <p>${esc(h.question.q)}</p>
    <div class="choix">${h.question.choix.map((c, i) => `<button class="btn ghost" data-choix="${i}">${esc(c)}</button>`).join('')}</div>
    <p class="hist-verdict" id="hVerdict"></p>
  </section>

  <div class="row centre mt">
    ${avant ? `<a class="btn ghost petit" href="#/histoire/${avant.id}">← ${esc(avant.titre)}</a>` : ''}
    ${apres ? `<a class="btn${h.serie ? '' : ' ghost'} petit" href="#/histoire/${apres.id}">${h.serie ? `Épisode ${apres.ep} : ` : ''}${esc(apres.titre)} →</a>` : ''}
  </div>
  ${barreMot()}`;

  const texte = $('#hTexte');
  const majAffichage = () => {
    texte.classList.toggle('sans-py', !S.histPy);
    texte.classList.toggle('sans-fr', !S.histFr);
    $('#hPy').classList.toggle('on', S.histPy);
    $('#hFr').classList.toggle('on', S.histFr);
  };
  majAffichage();
  $('#hPy').onclick = () => { S.histPy = !S.histPy; save(); majAffichage(); };
  $('#hFr').onclick = () => { S.histFr = !S.histFr; save(); majAffichage(); };

  // Toucher une phrase (ailleurs que sur un mot) montre sa traduction, juste elle
  $$('.hist-ph').forEach((ph) => {
    ph.addEventListener('click', (e) => {
      if (e.target.closest('.mot, .say')) return;
      ph.classList.toggle('ouverte');
    });
  });

  dicoCourant = dico;

  $('#hTout').onclick = () => lireTout(h, $('#hTout'));
  $('#hCartes').onclick = () => {
    const neufs = h.mots.filter((m) => !WORDS.some((w) => w.hz === m[0]));
    neufs.forEach(ajouterMesMots);
    toast(neufs.length ? `${neufs.length} mot${neufs.length > 1 ? 's' : ''} ajouté${neufs.length > 1 ? 's' : ''} à tes cartes.` : 'Ils y sont déjà tous.');
    majRail();
  };

  const verdict = $('#hVerdict');
  $$('[data-choix]').forEach((b) => (b.onclick = () => {
    const bon = Number(b.dataset.choix) === h.question.bonne;
    $$('[data-choix]').forEach((x) => { x.disabled = true; x.classList.toggle('juste', Number(x.dataset.choix) === h.question.bonne); });
    b.classList.toggle('faux', !bon);
    if (bon && !etat.lu) {
      etat.lu = true; etat.date = dayKey(); save(); addXP(8); confetti(); verifierBadges();
      verdict.innerHTML = '✅ C’est ça — histoire lue ! <b>+8 XP</b>';
    } else {
      verdict.textContent = bon ? '✅ C’est ça.' : '❌ Pas tout à fait — relis la phrase qui en parle.';
    }
    verdict.className = 'hist-verdict ' + (bon ? 'bon' : 'faux');
  }));
}
routes.histoire = histoire;

/* ============ Tout écouter, phrase après phrase ============ */
let lectureEnCours = false;
async function lireTout(h, bouton) {
  if (lectureEnCours) { lectureEnCours = false; stopAudio(); return; }
  lectureEnCours = true;
  bouton.textContent = '⏸ Arrêter';
  const phrases = $$('.hist-ph');
  for (let i = 0; i < h.texte.length; i += 1) {
    if (!lectureEnCours || !bouton.isConnected) break;
    phrases.forEach((p, n) => p.classList.toggle('en-cours', n === i));
    phrases[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
    await speak(h.texte[i].hz);
    if (!lectureEnCours) break;
    await new Promise((f) => timers.push(setTimeout(f, 350)));
  }
  phrases.forEach((p) => p.classList.remove('en-cours'));
  lectureEnCours = false;
  if (bouton.isConnected) bouton.textContent = '▶ Tout écouter';
}

/* ============ La barre du mot touché ============ */
const barreMot = () => `
<div class="mot-bar" id="motBar" hidden>
  <button class="mot-bar-x" id="motX" aria-label="Fermer">✕</button>
  <div class="mot-bar-txt">
    <span class="hz moyen" id="motHz" lang="zh-CN"></span>
    <span id="motPy"></span>
    <b id="motFr"></b>
  </div>
  <div class="row" id="motActions"></div>
  <div class="mot-bar-credit" id="motCredit"></div>
</div>`;

function montrerMot(hz, dico) {
  const barre = $('#motBar');
  if (!barre) return;
  const info = dico.get(hz) || {};
  const connu = WORDS.find((w) => w.hz === hz);
  $('#motHz').innerHTML = info.py ? HZ(hz, '', info.py) : esc(hz);
  $('#motPy').innerHTML = info.py ? PY(info.py, 'gros') : '';
  $('#motFr').textContent = info.fr || 'Pas dans le vocabulaire du site — écoute-le et regarde son tracé.';
  $('#motActions').innerHTML = `
    <button class="btn petit" data-say="${esc(hz)}">🔊 Écouter</button>
    ${[...hz].length === 1 ? `<a class="btn ghost petit" href="#/tracer/${encodeURIComponent(hz)}">✍️ Tracé</a>` : ''}
    ${connu ? `<a class="btn ghost petit" href="#/dictionnaire/${encodeURIComponent(hz)}">📔 Sa fiche</a>`
      : info.py ? `<button class="btn ghost petit" id="motCarte">➕ Mes cartes</button>` : ''}`;
  $('#motCredit').innerHTML = creditVoix(hz);
  const carte = $('#motCarte');
  if (carte) carte.onclick = () => { if (ajouterMesMots([hz, info.py, info.fr])) { toast('Ajouté à tes cartes.'); majRail(); } };
  $('#motX').onclick = () => { barre.hidden = true; };
  barre.hidden = false;
  speak(hz);
}

/* ============ Dans la vraie vie : les documents ============
   Même machinerie que les histoires (découpage en mots, barre du mot touché, tout écouter),
   mais la lecture n'a pas le même but : on ne lit pas tout, on cherche une information. */

const docDe = (id) => DOCUMENTS.find((d) => d.id === id);
const docFait = (d) => !!(S.docs[d.id] || {}).fait;
// Les blocs qui se lisent et s'écoutent : la note du site, en français, n'en est pas un
const blocsLus = (d) => d.blocs.filter((b) => b.k !== 'note');

function documents() {
  const faits = DOCUMENTS.filter(docFait).length;
  app.innerHTML = `
  <h2>Dans la vraie vie <span lang="zh-CN" class="h2-zh">生活中文</span></h2>
  <p class="sub">Les textes de tous les jours, dans leur forme exacte : une recette, un billet de train, une carte de restaurant, un avis de colis. Ils ne sont pas écrits pour être faciles — on n’y comprend jamais tout, et ce n’est pas le but. Il s’agit d’y trouver ce qu’on cherche.</p>
  <section class="card">
    <p class="sub">${faits} / ${DOCUMENTS.length} document${faits > 1 ? 's' : ''} déchiffré${faits > 1 ? 's' : ''} · +10 XP la première fois</p>
    <div class="jauge"><i style="width:${Math.round((faits / DOCUMENTS.length) * 100)}%"></i></div>
  </section>
  <div class="hist-liste mt">
    ${DOCUMENTS.map((d) => `<a class="hist-case${docFait(d) ? ' lue' : ''}" href="#/document/${d.id}">
      <span class="hist-em">${d.emoji}</span>
      <span class="hist-txt">
        <b>${esc(d.titre)}</b>
        <span class="hz" lang="zh-CN">${esc(d.zh)}</span> ${PY(d.py)}
        <small>${esc(d.genre)}</small>
        <small class="hist-meta">${blocsLus(d).length} lignes · ${d.mots.length} mots${docFait(d) ? ' · ✅ déchiffré' : ''}</small>
      </span>
    </a>`).join('')}
  </div>`;
}
routes.documents = documents;

function blocDoc(b, dico, n) {
  if (b.k === 'note') return `<p class="doc-note">💡 ${esc(b.fr)}</p>`;
  // Un champ s'écrit « étiquette：valeur » : on le montre en deux colonnes, comme sur le papier
  const corps = b.k === 'champ'
    ? `<p class="hz hist-hz" lang="zh-CN"><span class="doc-etiq">${phraseEnMots(b.hz.split('：')[0], dico)}</span><span class="doc-val">${phraseEnMots(b.hz.split('：').slice(1).join('：'), dico)}</span></p>`
    : `<p class="hz hist-hz" lang="zh-CN">${phraseEnMots(b.hz, dico)}</p>`;
  return `<div class="hist-ph doc-bloc doc-${b.k}${b.qui ? ' bulle-' + b.qui : ''}" data-n="${n}">
    <button class="say hist-say" data-say="${esc(b.hz)}" title="Écouter">🔊</button>
    <div class="hist-corps">
      ${corps}
      <p class="hist-py">${PY(b.py)}</p>
      <p class="hist-fr">${esc(b.fr)}</p>
    </div>
  </div>`;
}

function document_(id) {
  const d = docDe(id);
  if (!d) { location.hash = '#/documents'; return; }
  const dico = dicoHistoire(d.mots);
  const etat = S.docs[d.id] || (S.docs[d.id] = {});
  const lus = blocsLus(d);
  let n = -1;
  app.innerHTML = `
  <a class="retour" href="#/documents">← Dans la vraie vie</a>
  <section class="card hist-tete">
    <span class="hist-em gros">${d.emoji}</span>
    <h2>${esc(d.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(d.zh)}</p>
    ${PY(d.py)}
    <p class="sub">${esc(d.genre)} · ${esc(d.ou)}</p>
    <div class="row centre">
      <button class="btn ghost petit${S.histPy ? ' on' : ''}" id="hPy">拼 Pinyin</button>
      <button class="btn ghost petit${S.histFr ? ' on' : ''}" id="hFr">FR Traduction</button>
      <button class="btn petit" id="hTout">▶ Tout écouter</button>
    </div>
  </section>

  <section class="card mt hist-texte doc-feuille" id="hTexte">
    ${d.blocs.map((b) => blocDoc(b, dico, b.k === 'note' ? -1 : (n += 1))).join('')}
  </section>

  <section class="card mt">
    <h3>Les mots du document</h3>
    <div class="dico">
      ${d.mots.map(([hz, py, fr]) => `<button class="dico-case" data-mot="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}
    </div>
    <div class="row centre mt"><button class="btn ghost petit" id="hCartes">➕ Tous dans mes cartes</button></div>
  </section>

  <section class="card mt">
    <h3>Trouve l’information</h3>
    <p class="sub">Inutile de tout comprendre : la réponse est quelque part dans le document.</p>
    ${d.taches.map((t, i) => `<div class="doc-tache">
      <p class="doc-q">${esc(t.q)}</p>
      <div class="choix">${t.choix.map((c, j) => `<button class="btn ghost" data-t="${i}" data-c="${j}">${esc(c)}</button>`).join('')}</div>
    </div>`).join('')}
    <p class="hist-verdict" id="docVerdict"></p>
  </section>
  ${barreMot()}`;

  const texte = $('#hTexte');
  const majAffichage = () => {
    texte.classList.toggle('sans-py', !S.histPy);
    texte.classList.toggle('sans-fr', !S.histFr);
    $('#hPy').classList.toggle('on', S.histPy);
    $('#hFr').classList.toggle('on', S.histFr);
  };
  majAffichage();
  $('#hPy').onclick = () => { S.histPy = !S.histPy; save(); majAffichage(); };
  $('#hFr').onclick = () => { S.histFr = !S.histFr; save(); majAffichage(); };

  $$('.hist-ph').forEach((ph) => {
    ph.addEventListener('click', (e) => {
      if (e.target.closest('.mot, .say')) return;
      ph.classList.toggle('ouverte');
    });
  });

  dicoCourant = dico;

  $('#hTout').onclick = () => lireTout({ texte: lus }, $('#hTout'));
  $('#hCartes').onclick = () => {
    const neufs = d.mots.filter((m) => !WORDS.some((w) => w.hz === m[0]));
    neufs.forEach(ajouterMesMots);
    toast(neufs.length ? `${neufs.length} mot${neufs.length > 1 ? 's' : ''} ajouté${neufs.length > 1 ? 's' : ''} à tes cartes.` : 'Ils y sont déjà tous.');
    majRail();
  };

  // Les tâches : une réponse par question, et les XP seulement si tout est juste du premier coup
  const verdict = $('#docVerdict');
  const reponses = {};
  $$('[data-t]').forEach((b) => (b.onclick = () => {
    const i = Number(b.dataset.t);
    if (i in reponses) return;
    const bon = Number(b.dataset.c) === d.taches[i].bonne;
    reponses[i] = bon;
    $$(`[data-t="${i}"]`).forEach((x) => {
      x.disabled = true;
      x.classList.toggle('juste', Number(x.dataset.c) === d.taches[i].bonne);
    });
    b.classList.toggle('faux', !bon);
    if (Object.keys(reponses).length < d.taches.length) return;
    const tout = d.taches.every((_, j) => reponses[j]);
    if (tout && !etat.fait) {
      etat.fait = true; etat.date = dayKey(); save(); addXP(10); confetti(); verifierBadges();
      verdict.innerHTML = '✅ Tout y est — document déchiffré ! <b>+10 XP</b>';
    } else {
      verdict.textContent = tout ? '✅ Tout y est.' : '❌ Pas tout : reviens-y, la réponse est dans une ligne du document.';
    }
    verdict.className = 'hist-verdict ' + (tout ? 'bon' : 'faux');
  }));
}
routes.document = document_;
