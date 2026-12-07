'use strict';
/* ============ L'enquête ============
   Le moteur de 《十一楼》 (le contenu est dans temoins.js).

   Quatre pages, une seule route : #/enquete la liste, #/enquete/ch/7 un chapitre,
   #/enquete/accuser/2 une accusation, #/enquete/fin le chapitre 19 et le récapitulatif.
   Le rail n'a donc rien à traduire — la vue s'appelle « enquete » dans les quatre cas.

   Le lecteur lui-même est celui du roman : mêmes classes .hist-ph / .hist-py / .hist-fr,
   mêmes bascules 拼 et FR, même « tout écouter », même dictionnaire cumulatif. Ce qui
   change, c'est autour.

   L'ORDRE EST IMPOSÉ, et c'est la condition du dictionnaire cumulatif : le chapitre n se
   lit avec ses mots plus ceux des chapitres 1 à n-1, donc on ne peut pas commencer par le
   onzième. Un chapitre s'ouvre quand le précédent a été ouvert — ouvert, pas réussi : une
   mauvaise réponse à la question ne doit jamais fermer la suite. Le premier chapitre d'un
   tour attend en plus l'accusation du tour d'avant.

   ON ACCUSE TROIS FOIS, après les chapitres 6, 12 et 18, et une accusation donnée ne se
   reprend pas : le livre se termine en remontrant les trois, dans l'ordre, et c'est tout
   l'intérêt de les avoir figées. « Je ne sais pas » est une réponse comme les autres.

   LE CHAPITRE 19 n'est pas dans TEMOINS.chapitres : il vit dans TEMOINS.aveu et ne
   s'atteint que les trois accusations données. Il parle avec le dictionnaire des dix-huit
   autres derrière lui. */

const ENQ = TEMOINS;
const ENQ_CHAPS = ENQ.chapitres;
const ENQ_XP_CHAP = 8, ENQ_XP_ACCUSE = 12, ENQ_XP_FIN = 40;

/* L'état, dans une seule clé : ce qui est ouvert et lu, les trois accusations, le signet,
   et si le chapitre 19 a été lu. */
function enqEtat() {
  const e = S.enquete || (S.enquete = {});
  if (!e.chaps) e.chaps = {};
  if (!e.qui) e.qui = {};
  return e;
}
const enqChap = (n) => ENQ_CHAPS.find((c) => String(c.n) === String(n));
const enqVoix = (id) => ENQ.voix.find((v) => v.id === id) || null;
const enqTour = (n) => ENQ.tours.find((t) => String(t.n) === String(n));
const enqSien = (c) => { const e = enqEtat(); return e.chaps[c.n] || (e.chaps[c.n] = {}); };
const enqOuvert = (c) => !!c && !!(enqEtat().chaps[c.n] || {}).ouvert;
const enqLu = (c) => !!c && !!(enqEtat().chaps[c.n] || {}).lu;
const enqQui = (n) => enqEtat().qui[n] || '';
const enqChapsDe = (t) => ENQ_CHAPS.filter((c) => c.tour === t.n);

// Le nom affichable d'une accusation : un id de voix, ou '?' pour « je ne sais pas »
const enqNom = (id) => (id === '?' ? 'Je ne sais pas' : (enqVoix(id) ? `${enqVoix(id).nom} — ${enqVoix(id).fr.toLowerCase()}` : '—'));

/* Le dictionnaire d'un chapitre : ses mots nouveaux par-dessus, et en fond ceux de tous les
   chapitres d'avant. L'aveu porte le n° 19, donc les dix-huit lui servent de fond. */
const enqDico = (c) => dicoHistoire(
  c.mots,
  ENQ_CHAPS.filter((x) => x.n < c.n).reduce((t, x) => t.concat(x.mots), []),
);

/* Le chapitre d'avant de la même voix, et celui d'après. C'est par là qu'on suit quelqu'un :
   une fois que le gardien a parlé au chapitre 1, ses chapitres 7 et 13 s'ouvrent l'un après
   l'autre sans qu'on ait à traverser les cinq autres voix. */
function enqMemeVoix(c, pas) {
  const v = enqVoix(c.voix);
  if (!v) return null;
  const i = v.chapitres.indexOf(c.n);
  return i < 0 ? null : enqChap(v.chapitres[i + pas]) || null;
}
const enqSuitSaVoix = (c) => { const a = enqMemeVoix(c, -1); return !!a && enqOuvert(a); };

/* L'ordre imposé, avec une porte. Un chapitre s'ouvre si le précédent a été ouvert — et,
   en tête de tour, si l'accusation du tour d'avant est donnée. OU BIEN si la personne qui
   parle a déjà parlé juste avant : c'est la seule façon de tenir ce que la page promet,
   qu'une débutante lise les trois chapitres du gardien dès le premier jour sans passer par
   l'avocate du 9e. Le dictionnaire reste celui du livre, cumulatif sur tous les chapitres
   d'avant, donc rien ne devient illisible : les mots des chapitres sautés sont donnés sans
   être signalés neufs — six pour le gardien, dix-huit au pire pour l'avocate. */
function enqOuvrable(c) {
  // Rien ne se referme derrière soi : un chapitre déjà ouvert le reste.
  if (enqOuvert(c)) return true;
  // L'accusation est due dès qu'elle est possible. Sans ça, suivre les voix une à une
  // ouvrirait le deuxième tour en entier et l'accusation du premier se sauterait toute
  // seule — alors qu'elle est la moitié du livre.
  const avant = c.tour > 1 && enqTour(c.tour - 1);
  if (avant && enqAccusable(avant) && !enqQui(avant.n)) return false;
  if (enqSuitSaVoix(c)) return true;
  // L'ordre du livre demande TOUT ce qui précède, pas seulement le chapitre d'avant : sans
  // ça, suivre le gardien jusqu'au 7 ouvrirait le 8, et on lirait le deuxième chapitre de
  // 林阿姨 sans avoir lu le premier.
  if (!ENQ_CHAPS.every((x) => x.n >= c.n || enqOuvert(x))) return false;
  const t = enqTour(c.tour);
  return c.n !== t.de || c.tour === 1 || !!enqQui(c.tour - 1);
}
// Ce qui ouvrirait un chapitre encore fermé, pour le dire au lecteur plutôt que de le laisser
// deviner : le chapitre d'avant, ou celui d'avant de la même voix quand il y en a un.
function enqCequiOuvre(c) {
  const avant = c.tour > 1 && enqTour(c.tour - 1);
  // Quand l'accusation du tour d'avant est due, c'est la seule chose à dire
  if (avant && enqAccusable(avant) && !enqQui(avant.n)) return `accusé après le chapitre ${avant.a}`;
  const sien = enqMemeVoix(c, -1);
  const t = enqTour(c.tour);
  const parOrdre = c.n === t.de
    ? `accusé après le chapitre ${enqTour(c.tour - 1).a}`
    : `lu le chapitre ${c.n - 1}`;
  return sien ? `${parOrdre}, ou lu le chapitre ${sien.n} pour suivre ${enqVoix(c.voix).nom}` : parOrdre;
}
// On accuse quand les six du tour ont été ouverts
const enqAccusable = (t) => enqOuvert(enqChap(t.a));
const enqTroisFaites = () => ENQ.tours.every((t) => enqQui(t.n));

/* Où reprendre : le premier chapitre pas encore ouvert, sinon l'accusation qui attend,
   sinon le chapitre 19. */
function enqSignet() {
  for (let i = 0; i < ENQ.tours.length; i += 1) {
    const t = ENQ.tours[i];
    const pas = enqChapsDe(t).find((c) => !enqOuvert(c));
    if (pas) {
      return { href: `#/enquete/ch/${pas.n}`, txt: pas.n === 1 ? '▶ Commencer : chapitre 1' : `▶ Reprendre au chapitre ${pas.n}` };
    }
    if (!enqQui(t.n)) return { href: `#/enquete/accuser/${t.n}`, txt: `▶ Accuser — ${t.titre.toLowerCase()}` };
  }
  return { href: '#/enquete/fin', txt: enqEtat().fin ? '▶ Revoir le chapitre 19' : '▶ Le chapitre 19' };
}

/* Le pied d'un portrait : où en est cette voix, et par où la suivre. Trois cas — ses trois
   chapitres sont lus, le prochain est à portée, ou il faut encore arriver jusqu'à elle. */
function enqSuivre(v) {
  const siens = v.chapitres.map(enqChap);
  const prochain = siens.find((c) => !enqLu(c));
  if (!prochain) return '<p class="sub">✅ Ses trois chapitres sont lus.</p>';
  if (enqOuvrable(prochain)) {
    const premier = prochain.n === v.chapitres[0];
    return `<p class="row centre"><a class="btn ghost petit" href="#/enquete/ch/${prochain.n}">${premier ? '▶ Suivre cette voix' : `▶ La suivre au chapitre ${prochain.n}`}</a></p>`;
  }
  return `<p class="sub">Son chapitre ${prochain.n} s’ouvre quand tu auras ${esc(enqCequiOuvre(prochain))}.</p>`;
}

/* ============ La page de tête ============ */
function enqueteListe() {
  const lus = ENQ_CHAPS.filter(enqLu).length;
  const total = ENQ_CHAPS.length;
  const phrases = ENQ_CHAPS.reduce((t, c) => t + c.texte.length, 0);
  const signet = enqSignet();
  const faites = ENQ.tours.filter((t) => enqQui(t.n)).length;
  app.innerHTML = `
  <h2>L’enquête <span lang="zh-CN" class="h2-zh">调查</span></h2>
  <p class="sub">Six habitants d’un immeuble parlent trois fois chacun : ${total} chapitres, ${phrases} phrases, et personne d’autre — pas de narrateur, pas de police. Chaque voix garde son niveau d’un bout à l’autre, du gardien qui parle en phrases de six mots à l’avocate du 9<sup>e</sup> qui en fait trente.</p>

  <section class="card roman-tete">
    <h3>${esc(ENQ.titre)}</h3>
    <p class="hz moyen" lang="zh-CN">${esc(ENQ.zh)}</p>
    ${PY(ENQ.py)}
    <p class="roman-resume">${esc(ENQ.resume)}</p>
    <p class="enq-cadre">${esc(ENQ.cadre)}</p>
    <p class="sub">${lus} / ${total} chapitre${lus === 1 ? '' : 's'} lu${lus === 1 ? '' : 's'} · ${faites} / 3 accusations · +${ENQ_XP_CHAP} XP par chapitre</p>
    <div class="jauge"><i style="width:${Math.round((lus / total) * 100)}%"></i></div>
    <div class="row centre mt"><a class="btn" href="${signet.href}">${signet.txt}</a></div>
  </section>

  <h3 class="mt">Les six <span lang="zh-CN" class="h2-zh">六个人</span></h3>
  <p class="sub">Leur niveau ne bouge pas d’un tour à l’autre : c’est la personne qui parle comme ça, pas le livre qui monte. Les chapitres se lisent dans l’ordre, à une porte près — <b>quand quelqu’un a parlé une fois, tu peux le suivre</b> et lire ses deux autres chapitres sans attendre les autres voix. Si tu débutes, les trois chapitres du gardien se lisent donc dès le premier jour.</p>
  <div class="enq-voix">
    ${ENQ.voix.map((v) => `<article class="card enq-t">
      <p class="enq-t-tete"><b lang="zh-CN" class="hz">${esc(v.nom)}</b> ${PY(v.py)}</p>
      <p class="enq-t-qui">${esc(v.fr)} · ${v.age} ans</p>
      <p class="enq-t-ou">${esc(v.ou)}</p>
      <p class="enq-t-port">${esc(v.portrait)}</p>
      <p class="sub">${NIVEAUX[v.niveau]} · chapitres ${v.chapitres.join(', ')}</p>
      ${enqSuivre(v)}
    </article>`).join('')}
  </div>

  <div class="enq-liste">
  ${ENQ.tours.map((t) => {
    const cs = enqChapsDe(t);
    const nFaits = cs.filter(enqLu).length;
    const qui = enqQui(t.n);
    return `<h3 class="mt">${esc(t.titre)} <span lang="zh-CN" class="h2-zh">${esc(t.zh)}</span></h3>
    <p class="sub">Chapitres ${t.de} à ${t.a} · ${nFaits} / ${cs.length} lus</p>
    <p class="enq-intro">${esc(t.intro)}</p>
    <ol class="ep-liste">
      ${cs.map((c) => {
        const v = enqVoix(c.voix);
        const dedans = `<span class="ep-n">${c.n}</span>
        <span class="hist-txt">
          <b>${esc(c.titre)}</b>
          <span class="hz" lang="zh-CN">${esc(c.zh)}</span> ${PY(c.py)}
          <small class="enq-dit"><b lang="zh-CN">${esc(v.nom)}</b> — ${esc(v.fr.toLowerCase())}</small>
          <small>${esc(c.resume)}</small>
          <small class="hist-meta">${NIVEAUX[c.niveau]} · ${c.texte.length} phrases${enqLu(c) ? ' · ✅ lu' : ''}</small>
        </span>`;
        return `<li>${enqOuvrable(c)
          ? `<a class="ep-case${enqLu(c) ? ' lue' : ''}" href="#/enquete/ch/${c.n}">${dedans}</a>`
          : `<span class="ep-case fermee" aria-disabled="true" title="Il s’ouvre quand tu auras ${esc(enqCequiOuvre(c))}">${dedans}</span>`}</li>`;
      }).join('')}
    </ol>
    <section class="card mt enq-acc-case">
      <p class="ep-band">⚖ Après le chapitre ${t.a}</p>
      ${qui
        ? `<p>Tu as accusé <b>${esc(enqNom(qui))}</b>.</p><p class="sub">Une accusation donnée ne se reprend pas : le chapitre 19 te remontrera les trois.</p>`
        : enqAccusable(t)
          ? `<p>Les six ont parlé. Qui soupçonnes-tu ?</p><div class="row centre mt"><a class="btn" href="#/enquete/accuser/${t.n}">⚖ Accuser</a></div>`
          : `<p class="sub">Lis les six chapitres de ce tour, et le site te demandera qui tu soupçonnes.</p>`}
    </section>`;
  }).join('')}
  </div>

  <section class="card mt">
    <p class="ep-band">📕 Chapitre 19</p>
    <h3>${enqTroisFaites() ? esc(ENQ.aveu.titre) : 'Celui du coupable'}</h3>
    ${enqTroisFaites()
      ? `<p class="hz moyen" lang="zh-CN">${esc(ENQ.aveu.zh)}</p>${PY(ENQ.aveu.py)}
         <div class="row centre mt"><a class="btn" href="#/enquete/fin">${enqEtat().fin ? '▶ Relire le chapitre 19' : '▶ Lire le chapitre 19'}</a></div>`
      : '<p class="sub">Le coupable est l’un des six. Il parle trois fois et il se trahit une fois. Son chapitre s’ouvre quand tu as accusé trois fois — même si tu t’es trompée les trois fois.</p>'}
  </section>`;
}

/* ============ Le lecteur d'un chapitre ============ */
function enqueteChapitre(n) {
  const c = enqChap(n);
  if (!c) { location.hash = '#/enquete'; return; }
  if (!enqOuvrable(c)) {
    toast(`Le chapitre ${c.n} s’ouvre quand tu auras ${enqCequiOuvre(c)}.`);
    location.hash = '#/enquete'; return;
  }
  const v = enqVoix(c.voix);
  const t = enqTour(c.tour);
  const dico = enqDico(c);
  const etat = enqSien(c);
  // Ouvrir, c'est déjà ouvrir la suite : la question ne commande que l'XP
  if (!etat.ouvert) { etat.ouvert = true; save(); }
  const avant = enqChap(c.n - 1);
  const apres = enqChap(c.n + 1);
  const finDeTour = c.n === t.a;
  // La même personne reparle-t-elle plus loin ? C'est la porte « suivre une voix ».
  const sienApres = enqMemeVoix(c, 1);
  const vus = ENQ_CHAPS.filter((x) => x.n < c.n).reduce((t2, x) => t2 + x.mots.length, 0);
  app.innerHTML = `
  <a class="retour" href="#/enquete">← L’enquête</a>
  <section class="card hist-tete">
    <p class="ep-band">🕯 ${esc(ENQ.titre)} · chapitre ${c.n} sur ${ENQ_CHAPS.length} · ${esc(t.titre)}</p>
    <p class="enq-dit-tete"><b class="hz" lang="zh-CN">${esc(v.nom)}</b> ${PY(v.py)} <span>${esc(v.fr)}, ${v.age} ans</span></p>
    <h2>${esc(c.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(c.zh)}</p>
    ${PY(c.py)}
    <p class="sub">${NIVEAUX[c.niveau]} · ${c.texte.length} phrases · ${c.mots.length} mot${c.mots.length === 1 ? '' : 's'} nouveau${c.mots.length === 1 ? '' : 'x'}${vus ? ` · ${vus} déjà présentés` : ''}</p>
    <div class="row centre">
      <button class="btn ghost petit${S.histPy ? ' on' : ''}" id="hPy">拼 Pinyin</button>
      <button class="btn ghost petit${S.histFr ? ' on' : ''}" id="hFr">FR Traduction</button>
      <button class="btn petit" id="hTout">▶ Tout écouter</button>
    </div>
  </section>

  ${enqueteTexte(c, dico)}
  ${enqueteMots(c)}

  <section class="card mt" id="hQuestion">
    <h3>Tu as bien suivi ?</h3>
    <p>${esc(c.question.q)}</p>
    <div class="choix">${c.question.choix.map((x, i) => `<button class="btn ghost" data-choix="${i}">${esc(x)}</button>`).join('')}</div>
    <p class="hist-verdict" id="hVerdict"></p>
  </section>

  <div class="row centre mt">
    ${avant ? `<a class="btn ghost petit" href="#/enquete/ch/${avant.n}">← Chapitre ${avant.n}</a>` : ''}
    ${finDeTour
      ? (enqQui(t.n)
        ? `<a class="btn petit" href="#/enquete">Tu as accusé ${esc(enqNom(enqQui(t.n)))} · retour à la liste</a>`
        : `<a class="btn petit" href="#/enquete/accuser/${t.n}">⚖ Les six ont parlé — accuser →</a>`)
      : `<a class="btn petit" href="#/enquete/ch/${apres.n}">Chapitre ${apres.n} : ${esc(apres.titre)} →</a>`}
  </div>
  ${sienApres ? `<p class="sub centre">Ou suis la même voix : <a href="#/enquete/ch/${sienApres.n}">${esc(v.nom)} reparle au chapitre ${sienApres.n}</a>.</p>` : ''}
  ${barreMot()}`;

  enqueteBrancher(c, dico, etat);
}

/* Le texte et les mots nouveaux : le chapitre 19 s'en sert aussi, d'où les deux fonctions. */
const enqueteTexte = (c, dico) => `
  <section class="card mt hist-texte" id="hTexte">
    ${c.texte.map((ph, i) => `<div class="hist-ph" data-n="${i}">
      <button class="say hist-say" data-say="${esc(ph.hz)}" title="Écouter">🔊</button>
      <div class="hist-corps">
        <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(ph.hz, dico)}</p>
        <p class="hist-py">${PY(ph.py)}</p>
        <p class="hist-fr">${esc(ph.fr)}</p>
      </div>
    </div>`).join('')}
  </section>`;

const enqueteMots = (c) => `
  <section class="card mt">
    <h3>Les mots nouveaux</h3>
    <p class="sub">Ceux de ce chapitre. Les mots des chapitres d’avant restent cliquables dans le texte.</p>
    <div class="dico">
      ${c.mots.map(([hz, py, fr]) => `<button class="dico-case" data-mot="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}
    </div>
    <div class="row centre mt"><button class="btn ghost petit" id="hCartes">➕ Tous dans mes cartes</button></div>
  </section>`;

/* Les branchements communs au chapitre et à l'aveu : bascules, phrases dépliables, écoute,
   cartes, et la question quand il y en a une. */
function enqueteBrancher(c, dico, etat, xp = ENQ_XP_CHAP) {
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
  $('#hCartes').onclick = () => {
    const neufs = c.mots.filter((m) => !WORDS.some((w) => w.hz === m[0]));
    neufs.forEach(ajouterMesMots);
    toast(neufs.length ? `${neufs.length} mot${neufs.length > 1 ? 's' : ''} ajouté${neufs.length > 1 ? 's' : ''} à tes cartes.` : 'Ils y sont déjà tous.');
    majRail();
  };

  if (!c.question) return;
  const verdict = $('#hVerdict');
  $$('[data-choix]').forEach((b) => (b.onclick = () => {
    const bon = Number(b.dataset.choix) === c.question.bonne;
    $$('[data-choix]').forEach((x) => { x.disabled = true; x.classList.toggle('juste', Number(x.dataset.choix) === c.question.bonne); });
    b.classList.toggle('faux', !bon);
    if (bon && !etat.lu) {
      etat.lu = true; etat.date = dayKey(); save(); addXP(xp); confetti(); verifierBadges();
      verdict.innerHTML = `✅ C’est ça — chapitre ${c.n} lu ! <b>+${xp} XP</b>`;
    } else {
      verdict.textContent = bon ? '✅ C’est ça.' : '❌ Pas tout à fait — relis la phrase qui en parle.';
    }
    verdict.className = 'hist-verdict ' + (bon ? 'bon' : 'faux');
  }));
}

/* ============ L'accusation ============ */
function enqueteAccuser(n) {
  const t = enqTour(n);
  if (!t) { location.hash = '#/enquete'; return; }
  if (!enqAccusable(t)) { location.hash = '#/enquete'; return; }
  const e = enqEtat();
  const deja = enqQui(t.n);
  const cs = enqChapsDe(t);
  app.innerHTML = `
  <a class="retour" href="#/enquete">← L’enquête</a>
  <section class="card hist-tete">
    <p class="ep-band">⚖ ${esc(ENQ.titre)} · après le chapitre ${t.a}</p>
    <h2>${deja ? 'Ce que tu as répondu' : 'Qui soupçonnes-tu ?'}</h2>
    <p class="sub">${esc(t.titre)} · chapitres ${t.de} à ${t.a}</p>
    <p class="enq-intro">${deja
      ? 'Une accusation donnée ne se reprend pas. Le chapitre 19 te remontrera les trois, dans l’ordre, et à quel tour tu as changé d’avis.'
      : 'Rien à gagner, rien à perdre : personne ne te dira si c’est juste avant le dernier chapitre. « Je ne sais pas » est une réponse comme les autres, et c’est souvent la bonne au premier tour.'}</p>
  </section>

  <section class="card mt">
    <div class="enq-qui">
      ${ENQ.voix.map((v) => {
        const ses = cs.filter((c) => c.voix === v.id).map((c) => c.n).join(', ');
        return `<button class="enq-un${deja === v.id ? ' prise' : ''}${deja && deja !== v.id ? ' ecartee' : ''}" data-qui="${v.id}"${deja ? ' disabled' : ''}>
          <span class="enq-un-nom hz" lang="zh-CN">${esc(v.nom)}</span>
          <span class="enq-un-py">${PY(v.py)}</span>
          <span class="enq-un-fr">${esc(v.fr)} · ${v.age} ans · chapitre ${ses}</span>
        </button>`;
      }).join('')}
      <button class="enq-un${deja === '?' ? ' prise' : ''}${deja && deja !== '?' ? ' ecartee' : ''}" data-qui="?"${deja ? ' disabled' : ''}>
        <span class="enq-un-nom">Je ne sais pas</span>
        <span class="enq-un-fr">Personne ne se détache encore. C’est une réponse, et le site la garde.</span>
      </button>
    </div>
  </section>

  <div class="row centre mt" id="enqSuite">
    ${deja ? enqueteApres(t) : ''}
  </div>`;

  $$('[data-qui]').forEach((b) => (b.onclick = () => {
    e.qui[t.n] = b.dataset.qui;
    save(); addXP(ENQ_XP_ACCUSE); verifierBadges();
    $$('[data-qui]').forEach((x) => {
      x.disabled = true;
      x.classList.toggle('prise', x === b);
      x.classList.toggle('ecartee', x !== b);
    });
    $('#enqSuite').innerHTML = enqueteApres(t);
    toast(`C’est noté : ${enqNom(b.dataset.qui)}. +${ENQ_XP_ACCUSE} XP`);
    majRail();
  }));
}

// Ce qui suit une accusation : le tour suivant, ou le chapitre 19 quand les trois sont là
const enqueteApres = (t) => {
  const suivant = enqTour(t.n + 1);
  if (suivant) return `<a class="btn" href="#/enquete/ch/${suivant.de}">${esc(suivant.titre)} · chapitre ${suivant.de} →</a>`;
  return `<a class="btn" href="#/enquete/fin">📕 Le chapitre 19 →</a>`;
};

/* ============ Le chapitre 19, et les trois accusations rendues ============ */
function enqueteFin() {
  if (!enqTroisFaites()) { location.hash = '#/enquete'; return; }
  const a = ENQ.aveu;
  const v = enqVoix(a.voix);
  const dico = enqDico(a);
  const e = enqEtat();
  const etat = e.chaps[a.n] || (e.chaps[a.n] = {});
  if (!etat.ouvert) { etat.ouvert = true; save(); }
  const trois = ENQ.tours.map((t) => ({ t, qui: enqQui(t.n) }));
  const justes = trois.filter((x) => x.qui === ENQ.coupable).length;
  // À quel tour l'avis a changé, et vers quoi
  const virages = trois.filter((x, i) => i > 0 && x.qui !== trois[i - 1].qui);
  app.innerHTML = `
  <a class="retour" href="#/enquete">← L’enquête</a>
  <section class="card hist-tete">
    <p class="ep-band">📕 ${esc(ENQ.titre)} · chapitre 19 · le dernier</p>
    <p class="enq-dit-tete"><b class="hz" lang="zh-CN">${esc(v.nom)}</b> ${PY(v.py)} <span>${esc(v.fr)}, ${v.age} ans</span></p>
    <h2>${esc(a.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(a.zh)}</p>
    ${PY(a.py)}
    <p class="sub">${NIVEAUX[a.niveau]} · ${a.texte.length} phrases · ${a.mots.length} mots nouveaux · elle parle avec le vocabulaire des dix-huit chapitres</p>
    <div class="row centre">
      <button class="btn ghost petit${S.histPy ? ' on' : ''}" id="hPy">拼 Pinyin</button>
      <button class="btn ghost petit${S.histFr ? ' on' : ''}" id="hFr">FR Traduction</button>
      <button class="btn petit" id="hTout">▶ Tout écouter</button>
    </div>
  </section>

  ${enqueteTexte(a, dico)}
  ${enqueteMots(a)}

  <section class="card mt enq-recap">
    <h3>Tes trois réponses</h3>
    <p class="sub">Dans l’ordre où tu les as données. Elles n’ont jamais servi à rien d’autre qu’à ça.</p>
    <ol class="enq-trois">
      ${trois.map(({ t, qui }) => `<li class="${qui === ENQ.coupable ? 'juste' : ''}">
        <b>${esc(t.titre)}</b>
        <span>${esc(enqNom(qui))}</span>
        <small>${qui === ENQ.coupable ? '— c’était elle' : qui === '?' ? '— tu ne t’es pas prononcée' : '— ce n’était pas elle'}</small>
      </li>`).join('')}
    </ol>
    <p>${justes === 3
      ? 'Tu l’as dit dès le premier tour et tu ne t’en es pas écartée.'
      : justes === 0
        ? 'Tu ne l’as jamais nommée. C’est le livre qui est fait comme ça : au premier tour, elle est la seule des six qui n’a aucune raison.'
        : `Tu l’as nommée ${justes === 1 ? 'une fois' : 'deux fois'}${virages.length ? `, et tu as changé d’avis ${virages.length === 1 ? 'une fois' : 'deux fois'}` : ''}.`}</p>
  </section>

  <section class="card mt enq-indice">
    <h3>La phrase qui la trahit</h3>
    <p>${esc(ENQ.indice)}</p>
    <div class="row centre mt">
      <a class="btn ghost petit" href="#/enquete/ch/14">Relire le chapitre 14</a>
      <a class="btn ghost petit" href="#/enquete/ch/18">Relire le chapitre 18</a>
    </div>
  </section>

  <div class="row centre mt">
    <a class="btn ghost petit" href="#/enquete">← Les dix-huit chapitres</a>
    <a class="btn petit" href="#/parcours">Le parcours →</a>
  </div>
  ${barreMot()}`;

  enqueteBrancher(a, dico, etat, ENQ_XP_FIN);
  // L'aveu n'a pas de question : l'XP de fin se prend à la lecture, une seule fois
  if (!etat.lu) {
    etat.lu = true; etat.date = dayKey(); e.fin = true; save();
    addXP(ENQ_XP_FIN); confetti(); verifierBadges(); majRail();
  }
}

// Une seule route pour les quatre pages.
routes.enquete = (quoi, n) => (quoi === 'ch' ? enqueteChapitre(n)
  : quoi === 'accuser' ? enqueteAccuser(n)
    : quoi === 'fin' ? enqueteFin()
      : enqueteListe());
