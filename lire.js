'use strict';
/* ============ Lire les histoires ============
   La liste (#/histoires) et le lecteur (#/histoire/3). Le contenu est dans histoires.js.

   Chaque phrase est découpée en mots : le site essaie d'abord le plus long mot connu
   (quatre caractères, puis trois, puis deux, puis un) parmi le vocabulaire du site et les mots
   nouveaux de l'histoire. Toucher un mot ouvre la barre du bas : pinyin, sens, son, tracé. */

const dicoHistoire = (extra, fond) => {
  const m = new Map();
  WORDS.forEach((w) => { if (!m.has(w.hz)) m.set(w.hz, { py: w.py, fr: w.fr }); });
  // Les mots de tous les jours ne comblent que les trous : le vocabulaire du site passe avant
  MOTS_COURANTS.forEach(([hz, py, fr]) => { if (!m.has(hz)) m.set(hz, { py, fr }); });
  // Le fond : des mots déjà présentés ailleurs (les chapitres d'avant, pour le roman). Ils
  // comblent les trous comme les mots courants, sans être signalés comme nouveaux.
  (fond || []).forEach(([hz, py, fr]) => { if (!m.has(hz)) m.set(hz, { py, fr }); });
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
const NIVEAUX = { 1: 'Débutant', 2: 'Ça avance', 3: 'Plus costaud', 4: 'Du vrai chinois' };

// Les histoires qui se lisent seules, et chaque feuilleton avec ses épisodes dans l'ordre.
// Un feuilleton sans épisode écrit ne s'affiche pas : il disparaît de la liste tout seul.
const SEULES = HISTOIRES.filter((h) => !h.serie);
const SERIES = FEUILLETONS
  .map((f) => ({ ...f, eps: HISTOIRES.filter((h) => h.serie === f.id).sort((a, b) => a.ep - b.ep) }))
  .filter((f) => f.eps.length);
const serieDe = (id) => SERIES.find((f) => f.id === id);
const estLu = (h) => !!(S.histoires[h.id] || {}).lu;

/* ============ La liste ============ */
function histoires() {
  const lues = HISTOIRES.filter((h) => (S.histoires[h.id] || {}).lu).length;
  app.innerHTML = `
  <h2>Les histoires <span lang="zh-CN" class="h2-zh">故事</span></h2>
  <p class="sub">De petits textes à lire en entier, et ${SERIES.length} feuilletons dont les épisodes se suivent. Touche n’importe quel mot pour son pinyin, son sens et son son — le pinyin et la traduction restent cachés tant que tu n’en as pas besoin.</p>
  <section class="card">
    <p class="sub">${lues} / ${HISTOIRES.length} texte${lues > 1 ? 's' : ''} lu${lues > 1 ? 's' : ''}, épisodes compris · +8 XP la première fois</p>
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
  <h3 class="mt">Les feuilletons 连载</h3>
  <p class="sub">Chacun garde ses personnages d’un épisode à l’autre, et monte de niveau en avançant.</p>
  ${SERIES.map(blocFeuilleton).join('')}`;
}
routes.histoires = histoires;

/* ============ Les feuilletons ============ */
function blocFeuilleton(f) {
  const lus = f.eps.filter(estLu).length;
  // Là où on en est : le premier épisode pas encore lu, ou le premier tout court
  const reprendre = f.eps.find((e) => !estLu(e)) || f.eps[0];
  return `<section class="card mt feuilleton">
    <h3><span class="hist-em">${f.emoji}</span> ${esc(f.titre)}</h3>
    <p class="feu-titre"><span class="hz" lang="zh-CN">${esc(f.zh)}</span> ${PY(f.py)}</p>
    <p>${esc(f.resume)}</p>
    <p class="sub">${lus} / ${f.eps.length} épisodes lus · ils se lisent dans l’ordre</p>
    <div class="jauge"><i style="width:${Math.round((lus / f.eps.length) * 100)}%"></i></div>
    <ol class="ep-liste">
      ${f.eps.map((e) => `<li><a class="ep-case${estLu(e) ? ' lue' : ''}" href="#/histoire/${e.id}">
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
  // On ne saute pas d'un feuilleton aux histoires seules, ni d'un feuilleton à l'autre :
  // chaque suite reste dans sa file
  const serie = h.serie ? serieDe(h.serie) : null;
  const file = serie ? serie.eps : SEULES;
  const place = file.indexOf(h);
  const avant = file[place - 1];
  const apres = file[place + 1];
  app.innerHTML = `
  <a class="retour" href="#/histoires">← Les histoires</a>
  <section class="card hist-tete">
    ${serie ? `<p class="ep-band">${serie.emoji} ${esc(serie.titre)} · épisode ${h.ep} sur ${serie.eps.length}</p>` : ''}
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
  // Un mot que les thèmes ignorent a quand même sa fiche depuis que les lectures ont leur
  // lexique (lexique.js) : on peut le rouvrir plus tard au lieu de le perdre avec la page.
  const fiche = connu || (typeof lexDe === 'function' && lexDe(hz));
  $('#motHz').innerHTML = info.py ? HZ(hz, '', info.py) : esc(hz);
  $('#motPy').innerHTML = info.py ? PY(info.py, 'gros') : '';
  $('#motFr').textContent = info.fr || 'Pas dans le vocabulaire du site — écoute-le et regarde son tracé.';
  $('#motActions').innerHTML = `
    <button class="btn petit" data-say="${esc(hz)}">🔊 Écouter</button>
    ${[...hz].length === 1 ? `<a class="btn ghost petit" href="#/tracer/${encodeURIComponent(hz)}">✍️ Tracé</a>` : ''}
    ${fiche ? `<a class="btn ghost petit" href="#/dictionnaire/${encodeURIComponent(hz)}">📔 Sa fiche</a>` : ''}
    ${!connu && info.py ? '<button class="btn ghost petit" id="motCarte">➕ Mes cartes</button>' : ''}`;
  $('#motCredit').innerHTML = creditVoix(hz);
  const carte = $('#motCarte');
  if (carte) carte.onclick = () => { if (ajouterMesMots([hz, info.py, info.fr])) { toast('Ajouté à tes cartes.'); majRail(); } };
  $('#motX').onclick = () => { barre.hidden = true; };
  barre.hidden = false;
  speak(hz);
}

/* ============ L'étagère : les romans ============
   Deux récits entiers, à lire chacun dans l'ordre. Le lecteur est celui des histoires —
   découpage en mots, barre du mot touché, tout écouter — mais la page est à eux : un signet
   ramène où l'on s'est arrêté, et le dictionnaire grossit de chapitre en chapitre au lieu de
   repartir de zéro.

   Chaque livre garde son coin dans S (S.roman / S.romanOu pour le premier, S.mur / S.murOu
   pour le second) : avancer dans l'un ne touche pas l'autre. Les adresses : #/roman l'étagère,
   #/roman/mur la table des matières d'un livre, #/roman/mur/7 un chapitre. Et #/roman/7, sans
   nom de livre, reste le chapitre 7 du premier roman — c'est l'ancienne adresse, celle que le
   parcours et les anciens signets connaissent. */

const LIVRES = [
  { id: 'sud', data: ROMAN, cle: 'roman', cleOu: 'romanOu', em: '📕' },
  { id: 'mur', data: MUR, cle: 'mur', cleOu: 'murOu', em: '📗' },
  { id: 'pluie', data: PLUIE, cle: 'pluie', cleOu: 'pluieOu', em: '📘' },
  { id: 'jours', data: JOURS, cle: 'jours', cleOu: 'joursOu', em: '📙' },
  { id: 'ecart', data: ECART, cle: 'ecart', cleOu: 'ecartOu', em: '📓' },
  { id: 'groupe', data: GROUPE, cle: 'groupe', cleOu: 'groupeOu', em: '📒' },
];
const livreDe = (id) => LIVRES.find((l) => l.id === id);
// Le titre de l'étagère se compte tout seul : ajouter un livre à LIVRES suffit.
const COMBIEN = { 1: 'Un', 2: 'Deux', 3: 'Trois', 4: 'Quatre', 5: 'Cinq', 6: 'Six', 7: 'Sept', 8: 'Huit' };
const chapitreDe = (L, n) => L.data.chapitres.find((c) => String(c.n) === String(n));
const chapLu = (L, c) => !!((S[L.cle] || {})[c.n] || {}).lu;
const lusDe = (L) => L.data.chapitres.filter((c) => chapLu(L, c)).length;
// Le signet : le dernier chapitre ouvert s'il n'est pas fini, sinon le premier pas encore lu
function signetDe(L) {
  const ouvert = chapitreDe(L, S[L.cleOu]);
  return (ouvert && !chapLu(L, ouvert) && ouvert)
    || L.data.chapitres.find((c) => !chapLu(L, c))
    || L.data.chapitres[L.data.chapitres.length - 1];
}
// Les niveaux traversés par un livre, du plus facile au plus costaud
const niveauxDe = (L) => [...new Set(L.data.chapitres.map((c) => c.niveau))].sort();
function monteeDe(L) {
  const ns = niveauxDe(L);
  return ns.length > 1 ? `${NIVEAUX[ns[0]]} → ${NIVEAUX[ns[ns.length - 1]]}` : NIVEAUX[ns[0]];
}

// Le dictionnaire d'un chapitre : ses mots nouveaux par-dessus, et en fond ceux de tous les
// chapitres d'avant du même livre. Un mot présenté au chapitre 3 reste lisible au chapitre 19.
const dicoChapitre = (L, c) => dicoHistoire(
  c.mots,
  L.data.chapitres.filter((x) => x.n < c.n).reduce((t, x) => t.concat(x.mots), []),
);

/* Les chapitres coupés en parties. Un chapitre qu'aucune partie ne couvre n'est pas perdu :
   il finit sous « La suite », pour qu'un chapitre ajouté sans toucher aux bornes se voie. */
function partiesRoman(L) {
  const parts = L.data.parties
    .map(([titre, zh, de, a]) => [titre, zh, L.data.chapitres.filter((c) => c.n >= de && c.n <= a)])
    .filter(([, , cs]) => cs.length);
  const dedans = new Set(parts.reduce((t, [, , cs]) => t.concat(cs.map((c) => c.n)), []));
  const reste = L.data.chapitres.filter((c) => !dedans.has(c.n));
  if (reste.length) parts.push(['La suite', '后面', reste]);
  return parts;
}

/* ============ L'étagère ============ */
function etagereRomans() {
  app.innerHTML = `
  <h2>Les romans <span lang="zh-CN" class="h2-zh">长篇</span></h2>
  <p class="sub">${COMBIEN[LIVRES.length] || LIVRES.length} récits entiers, à lire chapitre par chapitre. Chacun garde son signet : tu peux en commencer un sans perdre les autres.</p>
  <div class="etagere">
  ${LIVRES.map((L) => {
    const total = L.data.chapitres.length;
    const lus = lusDe(L);
    const phrases = L.data.chapitres.reduce((t, c) => t + c.texte.length, 0);
    const signet = signetDe(L);
    return `<section class="card roman-tete roman-dos mt">
      <h3>${L.em} ${esc(L.data.titre)}</h3>
      <p class="hz moyen" lang="zh-CN">${esc(L.data.zh)}</p>
      ${PY(L.data.py)}
      <p class="roman-resume">${esc(L.data.resume)}</p>
      <p class="sub">${total} chapitres · ${phrases} phrases · ${monteeDe(L)}</p>
      <p class="sub">${lus} / ${total} chapitre${lus > 1 ? 's' : ''} lu${lus > 1 ? 's' : ''} · +8 XP la première fois</p>
      <div class="jauge"><i style="width:${Math.round((lus / total) * 100)}%"></i></div>
      <div class="row centre mt">
        <a class="btn" href="#/roman/${L.id}/${signet.n}">${signet.n === 1 && !lus ? '▶ Commencer le chapitre 1' : `▶ Reprendre au chapitre ${signet.n}`}</a>
        <a class="btn ghost petit" href="#/roman/${L.id}">Tous les chapitres</a>
      </div>
    </section>`;
  }).join('')}
  </div>`;
}

/* ============ La table des matières d'un livre ============ */
function listeRoman(L) {
  const lus = lusDe(L);
  const total = L.data.chapitres.length;
  const phrases = L.data.chapitres.reduce((t, c) => t + c.texte.length, 0);
  const signet = signetDe(L);
  app.innerHTML = `
  <a class="retour" href="#/roman">← Les romans</a>
  <h2>${esc(L.data.titre)} <span lang="zh-CN" class="h2-zh">${esc(L.data.zh)}</span></h2>
  <p class="sub">Un seul récit, ${total} chapitres, ${phrases} phrases. Les chapitres se lisent dans l’ordre, et chaque mot présenté reste expliqué jusqu’au bout du livre.</p>
  <section class="card roman-tete">
    ${PY(L.data.py)}
    <p class="roman-resume">${esc(L.data.resume)}</p>
    <p class="sub">${lus} / ${total} chapitre${lus > 1 ? 's' : ''} lu${lus > 1 ? 's' : ''} · ${monteeDe(L)} · +8 XP la première fois</p>
    <div class="jauge"><i style="width:${Math.round((lus / total) * 100)}%"></i></div>
    <div class="row centre mt"><a class="btn" href="#/roman/${L.id}/${signet.n}">${signet.n === 1 && !lus ? '▶ Commencer le chapitre 1' : `▶ Reprendre au chapitre ${signet.n}`}</a></div>
  </section>
  ${partiesRoman(L).map(([titre, zh, cs]) => {
    const faits = cs.filter((c) => chapLu(L, c)).length;
    return `<h3 class="mt">${esc(titre)} <span lang="zh-CN" class="h2-zh">${esc(zh)}</span></h3>
    <p class="sub">Chapitres ${cs[0].n} à ${cs[cs.length - 1].n} · ${faits} / ${cs.length} lus · ${NIVEAUX[cs[0].niveau]}</p>
    <ol class="ep-liste">
      ${cs.map((c) => `<li><a class="ep-case${chapLu(L, c) ? ' lue' : ''}" href="#/roman/${L.id}/${c.n}">
        <span class="ep-n">${c.n}</span>
        <span class="hist-txt">
          <b>${esc(c.titre)}</b>
          <span class="hz" lang="zh-CN">${esc(c.zh)}</span> ${PY(c.py)}
          <small>${esc(c.resume)}</small>
          <small class="hist-meta">${NIVEAUX[c.niveau]} · ${c.texte.length} phrases${chapLu(L, c) ? ' · ✅ lu' : ''}</small>
        </span>
      </a></li>`).join('')}
    </ol>`;
  }).join('')}`;
}

/* ============ Le lecteur d'un chapitre ============ */
function chapitreRoman(L, n) {
  const c = chapitreDe(L, n);
  if (!c) { location.hash = `#/roman/${L.id}`; return; }
  const dico = dicoChapitre(L, c);
  if (!S[L.cle]) S[L.cle] = {};
  const etat = S[L.cle][c.n] || (S[L.cle][c.n] = {});
  // Le signet suit la lecture : rouvrir le livre ramène ici
  S[L.cleOu] = c.n; save();
  const partie = partiesRoman(L).find(([, , cs]) => cs.includes(c));
  const avant = chapitreDe(L, c.n - 1);
  const apres = chapitreDe(L, c.n + 1);
  const vus = L.data.chapitres.filter((x) => x.n < c.n).reduce((t, x) => t + x.mots.length, 0);
  app.innerHTML = `
  <a class="retour" href="#/roman/${L.id}">← ${esc(L.data.titre)}</a>
  <section class="card hist-tete">
    <p class="ep-band">${L.em} ${esc(L.data.titre)} · chapitre ${c.n} sur ${L.data.chapitres.length}${partie ? ` · ${esc(partie[0])}` : ''}</p>
    <h2>${esc(c.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(c.zh)}</p>
    ${PY(c.py)}
    <p class="sub">${NIVEAUX[c.niveau]} · ${c.texte.length} phrases · ${c.mots.length} mot${c.mots.length > 1 ? 's' : ''} nouveau${c.mots.length > 1 ? 'x' : ''}${vus ? ` · ${vus} déjà présentés` : ''}</p>
    <div class="row centre">
      <button class="btn ghost petit${S.histPy ? ' on' : ''}" id="hPy">拼 Pinyin</button>
      <button class="btn ghost petit${S.histFr ? ' on' : ''}" id="hFr">FR Traduction</button>
      <button class="btn petit" id="hTout">▶ Tout écouter</button>
    </div>
  </section>

  <section class="card mt hist-texte" id="hTexte">
    ${c.texte.map((ph, i) => `<div class="hist-ph" data-n="${i}">
      <button class="say hist-say" data-say="${esc(ph.hz)}" title="Écouter">🔊</button>
      <div class="hist-corps">
        <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(ph.hz, dico)}</p>
        <p class="hist-py">${PY(ph.py)}</p>
        <p class="hist-fr">${esc(ph.fr)}</p>
      </div>
    </div>`).join('')}
  </section>

  ${c.mots.length ? `<section class="card mt">
    <h3>Les mots nouveaux</h3>
    <p class="sub">Ceux de ce chapitre. Les mots des chapitres d’avant restent cliquables dans le texte.</p>
    <div class="dico">
      ${c.mots.map(([hz, py, fr]) => `<button class="dico-case" data-mot="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}
    </div>
    <div class="row centre mt"><button class="btn ghost petit" id="hCartes">➕ Tous dans mes cartes</button></div>
  </section>` : ''}

  <section class="card mt" id="hQuestion">
    <h3>Tu as bien suivi ?</h3>
    <p>${esc(c.question.q)}</p>
    <div class="choix">${c.question.choix.map((x, i) => `<button class="btn ghost" data-choix="${i}">${esc(x)}</button>`).join('')}</div>
    <p class="hist-verdict" id="hVerdict"></p>
  </section>

  <div class="row centre mt">
    ${avant ? `<a class="btn ghost petit" href="#/roman/${L.id}/${avant.n}">← Chapitre ${avant.n}</a>` : ''}
    ${apres ? `<a class="btn petit" href="#/roman/${L.id}/${apres.n}">Chapitre ${apres.n} : ${esc(apres.titre)} →</a>` : `<a class="btn petit" href="#/roman/${L.id}">Fin du roman · retour à la liste</a>`}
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

  $$('.hist-ph').forEach((ph) => {
    ph.addEventListener('click', (e) => {
      if (e.target.closest('.mot, .say')) return;
      ph.classList.toggle('ouverte');
    });
  });

  dicoCourant = dico;

  $('#hTout').onclick = () => lireTout(c, $('#hTout'));
  if ($('#hCartes')) $('#hCartes').onclick = () => {
    const neufs = c.mots.filter((m) => !WORDS.some((w) => w.hz === m[0]));
    neufs.forEach(ajouterMesMots);
    toast(neufs.length ? `${neufs.length} mot${neufs.length > 1 ? 's' : ''} ajouté${neufs.length > 1 ? 's' : ''} à tes cartes.` : 'Ils y sont déjà tous.');
    majRail();
  };

  const verdict = $('#hVerdict');
  $$('[data-choix]').forEach((b) => (b.onclick = () => {
    const bon = Number(b.dataset.choix) === c.question.bonne;
    $$('[data-choix]').forEach((x) => { x.disabled = true; x.classList.toggle('juste', Number(x.dataset.choix) === c.question.bonne); });
    b.classList.toggle('faux', !bon);
    if (bon && !etat.lu) {
      etat.lu = true; etat.date = dayKey(); save(); addXP(8); confetti(); verifierBadges();
      verdict.innerHTML = `✅ C’est ça — chapitre ${c.n} lu ! <b>+8 XP</b>`;
    } else {
      verdict.textContent = bon ? '✅ C’est ça.' : '❌ Pas tout à fait — relis la phrase qui en parle.';
    }
    verdict.className = 'hist-verdict ' + (bon ? 'bon' : 'faux');
  }));
}

/* Une seule route pour les trois pages : #/roman l'étagère, #/roman/mur la table des matières,
   #/roman/mur/7 le chapitre. Le rail n'a donc rien à traduire — la vue s'appelle « roman »
   dans les trois cas. Le dernier cas, #/roman/7, est l'ancienne adresse : un nombre à la place
   d'un nom de livre, c'est le premier roman. */
routes.roman = (a, b) => {
  if (a === undefined) return etagereRomans();
  const L = livreDe(a);
  if (L) return b === undefined ? listeRoman(L) : chapitreRoman(L, b);
  return chapitreRoman(LIVRES[0], a);
};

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
    <p class="sub">${faits} / ${DOCUMENTS.length} documents déchiffrés · +10 XP la première fois</p>
    <div class="jauge"><i style="width:${Math.round((faits / DOCUMENTS.length) * 100)}%"></i></div>
  </section>
  <a class="hist-case appel-case mt" href="#/chercher">
    <span class="hist-em">🔍</span>
    <span class="hist-txt">
      <b>Chercher dans un document</b>
      <span class="hz" lang="zh-CN">找一找</span> ${PY('zhǎo yi zhǎo')}
      <small>Une question, un document entier en chinois, et la ligne qui répond à trouver. Ni pinyin ni traduction : on balaie, comme devant un panneau.</small>
      <small class="hist-meta">${TOUR} questions${S.best.chercher ? ` · 🏆 record ${mmss(S.best.chercher)}` : ''}</small>
    </span>
  </a>
  <a class="hist-case appel-case" href="#/ecouter">
    <span class="hist-em">🔊</span>
    <span class="hist-txt">
      <b>À l’oreille</b>
      <span class="hz" lang="zh-CN">听一听</span> ${PY('tīng yi tīng')}
      <small>Une annonce qui passe, et rien à lire : un haut-parleur de gare, une voix dans un magasin, quelqu’un au téléphone. Le chinois ne s’affiche qu’après.</small>
      <small class="hist-meta">${ANNONCES.length} annonces${ANNONCES.filter(annonceComprise).length ? ` · ${ANNONCES.filter(annonceComprise).length} comprise${ANNONCES.filter(annonceComprise).length > 1 ? 's' : ''}` : ''}</small>
    </span>
  </a>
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

/* ============ Chercher dans un document ============
   Les tâches, à la fin de chaque document, donnent trois réponses à choisir. Ici, aucune : une
   question en français, le document entier en chinois — sans pinyin, sans traduction — et il
   faut toucher la ligne qui répond. C'est ce que fait l'œil devant un panneau ou un écran
   d'aéroport : il ne lit pas tout, il balaie jusqu'à tomber sur ce qu'il cherche. Le temps
   court, mais rien n'oblige à se presser : il ne sert qu'à garder un record. */

const CHERCHABLES = DOCUMENTS.filter((d) => (d.cherche || []).length);
const TOUR = 6; // le nombre de questions dans une manche
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

let cheManche = null, chePas = 0, cheDebut = 0, cheTrouvees = 0, cheRatees = 0, cheRepondu = false, cheTic = null;

// Chaque question vient d'un document différent : on ne cherche jamais deux fois dans la même
// feuille de papier, sinon la deuxième fois on la connaît déjà par cœur.
const tirerManche = () => pick(CHERCHABLES, TOUR).map((d) => {
  const c = d.cherche[(Math.random() * d.cherche.length) | 0];
  return { doc: d, q: c.q, hz: c.hz };
});

function chercher() {
  cheManche = null;
  app.innerHTML = `
  <a class="retour" href="#/documents">← Dans la vraie vie</a>
  <h2>Chercher <span lang="zh-CN" class="h2-zh">找一找</span></h2>
  <p class="sub">Comprendre un document en entier, c’est un exercice. Y trouver une information, c’en est un autre — et c’est celui qu’on fait vraiment, tous les jours, devant un panneau qu’on ne lit qu’à moitié.</p>
  <section class="card centre">
    <p class="che-grand">🔍</p>
    <p>${TOUR} questions, ${TOUR} documents. À chaque fois une question en français, le document en chinois, et une ligne à toucher : celle qui répond.</p>
    <p class="sub">Ni pinyin ni traduction avant de l’avoir trouvée. Une fausse piste ne coûte rien que le temps qu’elle prend.</p>
    ${S.best.chercher ? `<p><span class="pastille">record : ${mmss(S.best.chercher)}</span></p>` : ''}
    <div class="row centre mt"><button class="btn" id="cheGo">▶ Commencer</button></div>
  </section>`;
  $('#cheGo').onclick = lancerManche;
}
routes.chercher = chercher;

function lancerManche() {
  cheManche = tirerManche();
  chePas = 0; cheTrouvees = 0; cheRatees = 0; cheDebut = Date.now();
  if (cheTic) clearInterval(cheTic);
  // le chrono se remet à jour tout seul, et s'arrête avec la page
  cheTic = setInterval(() => {
    const e = $('#cheChrono');
    if (e) e.textContent = mmss(Math.round((Date.now() - cheDebut) / 1000));
  }, 500);
  timers.push(cheTic);
  poserQuestion();
}

// Une ligne à balayer : le chinois seul, dans la forme du document. Son pinyin et sa
// traduction sont là, mais cachés, et n'apparaissent qu'une fois la ligne trouvée.
const ligneCherchee = (b, i) => {
  const hz = b.k === 'champ'
    ? `<span class="doc-etiq">${esc(b.hz.split('：')[0])}</span><span class="doc-val">${esc(b.hz.split('：').slice(1).join('：'))}</span>`
    : esc(b.hz);
  return `<button type="button" class="che-ligne doc-bloc doc-${b.k}${b.qui ? ' bulle-' + b.qui : ''}" data-i="${i}">
    <span class="hist-corps">
      <span class="hz hist-hz" lang="zh-CN">${hz}</span>
      <span class="che-dit">${PY(b.py)}<small>${esc(b.fr)}</small></span>
    </span>
  </button>`;
};

// Le site a des barres collées en haut : le rail sur un téléphone, la ligne des points.
// L'en-tête de la recherche se pose juste dessous — et se repose si la fenêtre change de
// taille, sinon il passerait dessous au premier défilement.
function collerTete() {
  const tete = $('.che-tete');
  if (!tete) return;
  const r = tete.getBoundingClientRect();
  const haut = $$('.rail, .top').reduce((m, e) => {
    if (getComputedStyle(e).position !== 'sticky') return m;
    const b = e.getBoundingClientRect();
    // seule compte une barre qui passe au-dessus de l'en-tête, pas la colonne de gauche
    return b.right > r.left + 8 && b.left < r.right - 8 ? Math.max(m, e.offsetHeight) : m;
  }, 0);
  tete.style.top = `${haut}px`;
}
addEventListener('resize', collerTete);

function poserQuestion() {
  const t = cheManche[chePas];
  const lignes = blocsLus(t.doc);
  cheRepondu = false;
  app.innerHTML = `
  <div class="che-tete">
    <p class="che-compte"><span>Question ${chePas + 1} sur ${cheManche.length}</span><b id="cheChrono">${mmss(Math.round((Date.now() - cheDebut) / 1000))}</b></p>
    <p class="che-q">${esc(t.q)}</p>
    <p class="che-ou">${t.doc.emoji} ${esc(t.doc.genre)} · touche la ligne qui répond</p>
  </div>
  <section class="card doc-feuille che-feuille">
    ${lignes.map(ligneCherchee).join('')}
  </section>
  <div class="row centre mt" id="cheBas">
    <button class="btn ghost petit" id="chePasse">Je ne trouve pas</button>
  </div>
  <p class="hist-verdict centre" id="cheVerdict"></p>`;
  collerTete();

  // Trouvée ou donnée, la bonne ligne se découvre : pinyin, traduction, et on l'entend
  const finir = (bon) => {
    cheRepondu = true;
    const juste = $$('.che-ligne').find((b) => lignes[Number(b.dataset.i)].hz === t.hz);
    juste.classList.add(bon ? 'juste' : 'montree');
    if (bon) { cheTrouvees += 1; speak(t.hz); } else { juste.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    const verdict = $('#cheVerdict');
    verdict.textContent = bon ? '✅ C’est bien cette ligne.' : '👀 C’était celle-ci.';
    verdict.className = 'hist-verdict centre ' + (bon ? 'bon' : 'faux');
    const dernier = chePas + 1 >= cheManche.length;
    $('#cheBas').innerHTML = `<button class="btn" id="cheSuite">${dernier ? 'Voir le résultat' : 'Question suivante →'}</button>`;
    $('#cheSuite').onclick = () => { chePas += 1; if (dernier) finManche(); else poserQuestion(); };
  };

  $$('.che-ligne').forEach((b) => (b.onclick = () => {
    if (cheRepondu) return;
    if (lignes[Number(b.dataset.i)].hz === t.hz) { finir(true); return; }
    if (b.classList.contains('rate')) return;
    b.classList.add('rate');
    cheRatees += 1;
  }));
  $('#chePasse').onclick = () => { if (!cheRepondu) finir(false); };
}

function finManche() {
  if (cheTic) { clearInterval(cheTic); cheTic = null; }
  const secs = Math.round((Date.now() - cheDebut) / 1000);
  const toutes = cheTrouvees === cheManche.length;
  // deux XP par ligne trouvée, six de plus si la manche est sans faute
  const xp = cheTrouvees * 2 + (toutes && !cheRatees ? 6 : 0);
  if (xp) addXP(xp);
  // le record est un temps, et seulement pour une manche entière : une fausse piste se paie
  // déjà en secondes, inutile de la compter deux fois
  const record = toutes && (!S.best.chercher || secs < S.best.chercher);
  if (record) S.best.chercher = secs;
  save();
  if (toutes) { confetti(); verifierBadges(); }
  app.innerHTML = `
  <a class="retour" href="#/documents">← Dans la vraie vie</a>
  <section class="card centre">
    <p class="che-grand">${toutes ? '🎯' : '🔍'}</p>
    <h2>${cheTrouvees} ligne${cheTrouvees > 1 ? 's' : ''} sur ${cheManche.length}</h2>
    <p class="sub">en ${mmss(secs)}${cheRatees ? ` · ${cheRatees} fausse${cheRatees > 1 ? 's' : ''} piste${cheRatees > 1 ? 's' : ''}` : ' · sans une fausse piste'}</p>
    ${xp ? `<p><b>+${xp} XP</b></p>` : ''}
    ${record ? '<p><span class="pastille">🏆 nouveau record</span></p>' : S.best.chercher ? `<p class="sub">record : ${mmss(S.best.chercher)}</p>` : ''}
    <div class="row centre mt">
      <button class="btn" id="cheEncore">↻ Encore</button>
      <a class="btn ghost" href="#/documents">Les documents</a>
    </div>
  </section>
  <section class="card mt">
    <h3>Ce qu’il fallait trouver</h3>
    <div class="che-bilan">
      ${cheManche.map((t) => {
        const b = t.doc.blocs.find((x) => x.hz === t.hz) || { py: '', fr: '' };
        return `<div class="che-bilan-l">
          <p class="doc-q">${esc(t.q)}</p>
          <p class="hz" lang="zh-CN">${esc(t.hz)}</p>
          ${PY(b.py)}
          <p>${esc(b.fr)}</p>
          <a class="sub" href="#/document/${t.doc.id}">${t.doc.emoji} ${esc(t.doc.titre)} →</a>
        </div>`;
      }).join('')}
    </div>
  </section>`;
  $('#cheEncore').onclick = lancerManche;
}
