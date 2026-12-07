'use strict';
/* ============ À toi de parler ============
   Le moteur du récit dont on décide (le contenu est dans aventure.js).

   Trois pages, une seule route : #/parler la page de tête, #/parler/scene/7 une scène,
   #/parler/fin l'épilogue. Le rail n'a donc rien à traduire — la vue s'appelle « parler »
   dans les trois cas.

   Une scène se déroule tour par tour : on ne voit que la question posée, on répond, la
   personne en face répond à son tour, et le tour suivant apparaît. C'est volontaire :
   afficher les quatre tours d'un coup, c'est afficher les réponses avant les questions.

   Rien ne se refait et rien ne se perd : chaque réplique choisie entre au journal
   (S.parler.journal), les traits s'accumulent sans jamais s'afficher, et la fin se calcule
   à l'arrivée. Une scène déjà jouée se relit, mais ses choix sont figés — on n'y revient
   pas pour « mieux faire ».

   Les aides se retirent acte après acte (acte.aide), et le bouton 👁 de la scène les
   rouvre toutes. Ce réglage-là est gardé (S.parler.aides) : quelqu'un qui cale en juin ne
   doit pas avoir à le redemander à chaque scène. */

const AV_SCENES = AVENTURE.scenes;
const AV_FIN = Math.max(...AV_SCENES.map((s) => s.n));
const AV_XP_SCENE = 10, AV_XP_FIN = 40;

/* L'état. Tout est dans une seule clé pour ne pas essaimer dans S : où l'on en est, les
   traits, les drapeaux, le nom qu'on s'est choisi, le journal, la fin atteinte. */
function avEtat() {
  const e = S.parler || (S.parler = {});
  if (!e.traits) e.traits = {};
  if (!e.flags) e.flags = {};
  if (!e.journal) e.journal = [];
  if (!e.faites) e.faites = {};
  if (!e.n) e.n = 1;
  return e;
}
const avTrait = (k) => avEtat().traits[k] || 0;
// `si` vaut '' (toujours), 'lin' (le drapeau est posé) ou '!lin' (il ne l'est pas)
const avPasse = (si) => !si || (si[0] === '!' ? !avEtat().flags[si.slice(1)] : !!avEtat().flags[si]);
// La première version de la scène dont le `si` passe. La version `si: ''` ferme la liste :
// sans elle, un drapeau manquant laisserait un trou dans l'année.
const avScene = (n) => AV_SCENES.find((s) => String(s.n) === String(n) && avPasse(s.si));
const avActe = (sc) => AVENTURE.actes.find((a) => a.n === sc.acte);
const avFaite = (n) => !!avEtat().faites[n];
// Le nom chinois ne paraît que dans la narration française : voir l'en-tête d'aventure.js
const avTxt = (s) => String(s).replace(/\{nom\}/g, avEtat().nom || '你');

/* Le dictionnaire d'une scène : ses mots nouveaux par-dessus, et en fond ceux de toutes
   les scènes d'avant — y compris les versions qu'on n'a pas jouées. Un mot de trop ne
   gêne personne ; un mot qui manque laisse un caractère en gris pâle. */
const avDico = (sc) => dicoHistoire(
  sc.mots,
  AV_SCENES.filter((x) => x.n < sc.n).reduce((t, x) => t.concat(x.mots), []),
);

/* Les aides. L'acte donne le réglage par défaut, le bouton 👁 le lève pour de bon. */
const AV_AIDES = {
  tout: { py: true, fr: true, choixPy: true, choixFr: true },
  pinyin: { py: true, fr: false, choixPy: true, choixFr: true },
  toucher: { py: false, fr: false, choixPy: true, choixFr: true },
  hanzi: { py: false, fr: false, choixPy: false, choixFr: false },
};
const avAide = (sc) => (avEtat().aides ? AV_AIDES.tout : AV_AIDES[avActe(sc).aide] || AV_AIDES.tout);

/* ============ La page de tête ============ */
function parlerAccueil() {
  const e = avEtat();
  const faites = Object.keys(e.faites).length;
  const fini = !!e.fin;
  const fin = fini && AVENTURE.fins.find((f) => f.id === e.fin);
  // Les quinze scènes jouées mais la fin pas encore lue : c'est là qu'il faut aller
  const auBout = Object.keys(e.faites).length >= AV_FIN;
  const ou = Math.min(e.n, AV_FIN);
  const sc = avScene(ou);
  app.innerHTML = `
  <h2>À toi de parler <span lang="zh-CN" class="h2-zh">该你说</span></h2>
  <p class="sub">Un récit dont tu décides. À chaque tour quelqu’un te parle, et tu choisis ta réplique parmi trois — celle que tu prends, la personne en face y répond vraiment. Rien ne se refait, rien ne se perd : ce que tu dis en septembre se paie en juin.</p>

  <section class="card roman-tete">
    <h3>${esc(AVENTURE.titre)}</h3>
    <p class="hz moyen" lang="zh-CN">${esc(AVENTURE.zh)}</p>
    ${PY(AVENTURE.py)}
    <p class="roman-resume">${esc(AVENTURE.resume)}</p>
    <p class="sub">${faites} / ${AV_FIN} scène${faites === 1 ? '' : 's'} jouée${faites === 1 ? '' : 's'}${e.nom ? ` · on t’appelle ${esc(e.nom)}` : ''} · +${AV_XP_SCENE} XP par scène</p>
    <div class="jauge"><i style="width:${Math.round((faites / AV_FIN) * 100)}%"></i></div>
    <div class="row centre mt">
      ${fini ? `<a class="btn" href="#/parler/fin">📖 Relire ta fin</a>`
        : auBout ? `<a class="btn" href="#/parler/fin">▶ Juin · la fin de ton année</a>`
          : `<a class="btn" href="#/parler/scene/${ou}">${faites ? `▶ Continuer — ${esc(avActe(sc).sous)}, scène ${ou}` : '▶ Commencer en septembre'}</a>`}
    </div>
  </section>

  ${fini ? `<section class="card mt">
    <p class="ep-band">Ta fin</p>
    <h3>${esc(fin.titre)}</h3>
    <p class="hz moyen" lang="zh-CN">${esc(fin.zh)}</p>
    ${PY(fin.py)}
    <p class="sub">Il y en a quatre. Elles ne dépendent pas d’un bon ou d’un mauvais choix, mais de tout ce que tu as dit depuis septembre.</p>
  </section>` : ''}

  <h3 class="mt">L’année</h3>
  <p class="sub">Les cinq actes, et ce que le site t’affiche dans chacun.</p>
  ${AVENTURE.actes.map((a) => {
    const scs = AV_SCENES.filter((s) => s.acte === a.n);
    const ns = [...new Set(scs.map((s) => s.n))];
    const lus = ns.filter(avFaite).length;
    return `<section class="card mt">
      <p class="ep-band">${esc(a.sous)} <span lang="zh-CN">${esc(a.zh)}</span> · ${NIVEAUX[a.niveau]}</p>
      <h3>${esc(a.titre)}</h3>
      <p>${esc(a.intro)}</p>
      <p class="sub">${lus} / ${ns.length} scènes · ${ns.map((n) => {
        const s = avScene(n) || scs.find((x) => x.n === n);
        return avFaite(n) ? `<a href="#/parler/scene/${n}">${esc(s.titre)}</a>` : (n === e.n && !fini ? `<b>${esc(s.titre)}</b>` : '·····');
      }).join(' · ')}</p>
    </section>`;
  }).join('')}

  ${e.journal.length ? `<section class="card mt">
    <h3>Ton année, dans tes phrases</h3>
    <p class="sub">Tout ce que tu as choisi de dire, dans l’ordre. C’est le seul résumé de ton histoire qui existe.</p>
    <div class="hist-texte" id="avJournal">
      ${e.journal.map((j) => `<div class="hist-ph ouverte">
        <button class="say hist-say" data-say="${esc(j.hz)}" title="Écouter">🔊</button>
        <div class="hist-corps">
          <p class="hz hist-hz" lang="zh-CN">${esc(j.hz)}</p>
          <p class="hist-fr">${esc(j.fr)}</p>
        </div>
      </div>`).join('')}
    </div>
  </section>` : ''}

  ${faites ? `<div class="row centre mt"><button class="btn ghost petit" id="avRaz">↺ Tout recommencer</button></div>
  <p class="sub centre">Une autre année, d’autres phrases, peut-être une autre fin.</p>` : ''}`;

  const raz = $('#avRaz');
  if (raz) raz.onclick = () => {
    if (!confirm('Tout effacer et recommencer en septembre ? Ton journal et ta fin seront perdus.')) return;
    S.parler = {}; save(); route();
  };
}

/* ============ Une scène ============ */
let avTourN = 0;

function parlerScene(n) {
  const sc = avScene(n);
  const e = avEtat();
  if (!sc || n > e.n) { location.hash = '#/parler'; return; }
  const dico = avDico(sc);
  const acte = avActe(sc);
  const rejoue = avFaite(sc.n);
  avTourN = 0;
  app.innerHTML = `
  <a class="retour" href="#/parler">← À toi de parler</a>
  <section class="card hist-tete">
    <p class="ep-band">📣 ${esc(AVENTURE.titre)} · ${esc(acte.sous)} ${esc(acte.zh)} · scène ${sc.n} sur ${AV_FIN}</p>
    <h2>${esc(sc.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(sc.zh)}</p>
    ${PY(sc.py)}
    <p class="sub">${NIVEAUX[acte.niveau]} · ${esc(sc.lieu)}${rejoue ? ' · déjà jouée' : ''}</p>
    ${acte.aide === 'tout' && !e.aides ? '' : `<div class="row centre">
      <button class="btn ghost petit" id="avAides"></button>
    </div>`}
    <p class="sub" id="avIntro"></p>
  </section>

  <section class="card mt"><p class="parl-recit">${esc(avTxt(sc.ouverture))}</p></section>

  <div class="hist-texte" id="avFil"></div>
  ${barreMot()}`;

  dicoCourant = dico;
  const fil = $('#avFil');

  // Les aides se posent sur le fil, jamais en reconstruisant la page : rejouer la scène
  // en plein milieu recompterait les traits et doublerait le journal.
  function majAides() {
    const a = avAide(sc);
    fil.classList.toggle('sans-py', !a.py);
    fil.classList.toggle('sans-fr', !a.fr);
    fil.classList.toggle('sans-cpy', !a.choixPy);
    fil.classList.toggle('sans-cfr', !a.choixFr);
    $('#avIntro').textContent = e.aides
      ? 'Pinyin et traduction affichés partout, quel que soit l’acte.'
      : acte.intro;
    const b = $('#avAides');
    if (!b) return;
    b.classList.toggle('on', !!e.aides);
    b.textContent = e.aides ? '👁 Cacher les aides' : '👁 Montrer les aides';
  }
  if ($('#avAides')) $('#avAides').onclick = () => { e.aides = !e.aides; save(); majAides(); };
  majAides();

  // Une phrase du récit : le haut-parleur, les hanzi mot à mot, le pinyin, le français.
  // Toucher la phrase ailleurs que sur un mot l'ouvre, comme dans les histoires.
  const phrase = (qui, l, ouverte) => `<div class="hist-ph${ouverte ? ' ouverte' : ''}">
    <button class="say hist-say" data-say="${esc(l.hz)}" title="Écouter">🔊</button>
    <div class="hist-corps">
      ${qui ? `<p class="parl-qui">${esc(qui)}</p>` : ''}
      <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(l.hz, dico)}</p>
      <p class="hist-py">${PY(l.py)}</p>
      <p class="hist-fr">${esc(l.fr)}</p>
    </div>
  </div>`;

  const recit = (t) => `<p class="parl-recit">${esc(avTxt(t))}</p>`;

  function poserTour() {
    const t = sc.tours[avTourN];
    if (!t) return finirScene();
    const bloc = document.createElement('section');
    bloc.className = 'card mt parl-tour';
    bloc.innerHTML = `
      ${phrase(`${t.qui} · ${t.zh}`, t)}
      <p class="sub mt">À toi.</p>
      <div class="choix parl-choix" id="avChoix">
        ${t.choix.map((c, i) => `<button class="btn ghost parl-rep" data-c="${i}">
          <span class="hz parl-rep-hz" lang="zh-CN">${esc(c.hz)}</span>
          <span class="parl-rep-py">${PY(c.py)}</span>
          <span class="parl-rep-fr">${esc(c.fr)}</span>
        </button>`).join('')}
      </div>`;
    fil.appendChild(bloc);
    bloc.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    $$('#avChoix [data-c]').forEach((b) => (b.onclick = () => choisir(t, Number(b.dataset.c), bloc)));
  }

  function choisir(t, i, bloc) {
    const c = t.choix[i];
    // Les trois réponses restent visibles — on doit pouvoir relire ce qu'on n'a pas dit —
    // mais seule celle qu'on a prise reste allumée.
    bloc.querySelectorAll('[data-c]').forEach((b) => {
      b.disabled = true;
      b.classList.toggle('prise', Number(b.dataset.c) === i);
      b.classList.toggle('ecartee', Number(b.dataset.c) !== i);
    });
    if (!avFaite(sc.n)) {
      Object.entries(c.effets || {}).forEach(([k, v]) => { e.traits[k] = (e.traits[k] || 0) + v; });
      Object.entries(c.pose || {}).forEach(([k, v]) => { e.flags[k] = v; });
      if (c.nom) e.nom = c.nom;
      e.journal.push({ n: sc.n, hz: c.hz, fr: c.fr });
      save();
    }
    const suite = document.createElement('div');
    suite.innerHTML = `${phrase(`${t.qui} · ${t.zh}`, c.rep)}${c.suite ? recit(c.suite) : ''}`;
    bloc.appendChild(suite);
    avTourN += 1;
    timers.push(setTimeout(poserTour, 450));
  }

  function finirScene() {
    const premiere = !avFaite(sc.n);
    const apres = sc.n + 1;
    const bout = document.createElement('section');
    bout.className = 'card mt';
    /* Les mots de la scène d'un coup dans les cartes. Les histoires, le roman, les documents
       et l'enquête l'offraient depuis le début ; ici il manquait, et le vocabulaire d'une
       scène ne se ramassait qu'un mot à la fois dans la barre du bas. C'est à la fin qu'il a
       sa place : avant, la scène n'a pas encore dit la moitié de ce qu'elle apporte. */
    const neufs = (sc.mots || []).filter((m) => !WORDS.some((w) => w.hz === m[0]));
    bout.innerHTML = `${recit(sc.cloture)}
      <div class="row centre mt">
        ${apres > AV_FIN
          ? `<a class="btn" href="#/parler/fin" id="avSuite">Juin · la fin de ton année →</a>`
          : `<a class="btn" href="#/parler/scene/${apres}" id="avSuite">Scène ${apres} : ${esc((avScene(apres) || {}).titre || '')} →</a>`}
        ${neufs.length ? `<button class="btn ghost" id="avCartes">➕ Ses ${neufs.length} mots dans mes cartes</button>` : ''}
      </div>`;
    fil.appendChild(bout);
    const bCartes = bout.querySelector('#avCartes');
    if (bCartes) bCartes.onclick = () => {
      const pris = neufs.filter(ajouterMesMots).length;
      toast(pris ? `${pris} mot${pris > 1 ? 's' : ''} ajouté${pris > 1 ? 's' : ''} à tes cartes.` : 'Ils y sont déjà tous.');
      bCartes.disabled = true;
      majRail();
    };
    bout.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (premiere) {
      e.faites[sc.n] = true;
      e.n = Math.max(e.n, Math.min(apres, AV_FIN + 1));
      save(); addXP(AV_XP_SCENE); verifierBadges(); majRail();
      toast(`Scène ${sc.n} jouée. +${AV_XP_SCENE} XP`);
    }
  }

  poserTour();
}

/* ============ La fin ============
   Deux axes : rester ou partir, seul ou entouré. La dernière scène fait basculer le
   premier de trois points d'un coup, le second s'est joué depuis septembre. Le seuil
   d'« entouré » n'est pas zéro : il faut avoir été plus ouvert que renfermé, pas
   seulement une fois. */
function avFinDe() {
  const reste = avTrait('reste') > avTrait('part');
  // 16, parce que c'est le milieu de ce qu'on peut vraiment atteindre : en cherchant
  // toujours la reponse la plus chaleureuse on finit a +49, en les fuyant toutes a -17.
  // Au hasard les quatre fins se partagent 34 / 34 / 14 / 16 ; voulues, elles tombent juste.
  const entoure = avTrait('ouvert') - avTrait('seul') >= 16;
  const clef = `${reste ? 'reste' : 'part'}+${entoure ? 'ouvert' : 'seul'}`;
  return AVENTURE.fins.find((f) => f.quand === clef) || AVENTURE.fins[AVENTURE.fins.length - 1];
}

function parlerFin() {
  const e = avEtat();
  if (Object.keys(e.faites).length < AV_FIN) { location.hash = '#/parler'; return; }
  const f = e.fin ? (AVENTURE.fins.find((x) => x.id === e.fin) || avFinDe()) : avFinDe();
  const premiere = !e.fin;
  const dico = dicoHistoire(f.mots, AV_SCENES.reduce((t, x) => t.concat(x.mots), []));
  app.innerHTML = `
  <a class="retour" href="#/parler">← À toi de parler</a>
  <section class="card hist-tete">
    <p class="ep-band">📣 ${esc(AVENTURE.titre)} · juin · la fin de ton année</p>
    <h2>${esc(f.titre)}</h2>
    <p class="hz moyen" lang="zh-CN">${esc(f.zh)}</p>
    ${PY(f.py)}
  </section>
  <section class="card mt">
    ${avTxt(f.texte).split('\n\n').map((p) => `<p class="parl-recit">${esc(p)}</p>`).join('')}
  </section>
  <section class="card mt hist-texte">
    <div class="hist-ph ouverte">
      <button class="say hist-say" data-say="${esc(f.derniere.hz)}" title="Écouter">🔊</button>
      <div class="hist-corps">
        <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(f.derniere.hz, dico)}</p>
        <p class="hist-py">${PY(f.derniere.py)}</p>
        <p class="hist-fr">${esc(f.derniere.fr)}</p>
      </div>
    </div>
  </section>
  ${(AVENTURE.cartes || []).filter((c) => avPasse(c.si)).length ? `
  <section class="card mt">
    <h3>Et aussi</h3>
    ${(AVENTURE.cartes || []).filter((c) => avPasse(c.si))
      .map((c) => `<p class="parl-carte">${esc(avTxt(c.texte))}</p>`).join('')}
  </section>` : ''}
  <section class="card mt">
    <h3>Il y en a trois autres</h3>
    <p>Aucune n’est la bonne. Elles tiennent à deux choses que le site n’a jamais affichées : si tu as fini par vouloir rester, et si tu as laissé les gens entrer. Rien de ce que tu as dit n’était une faute — mais rien n’était sans suite non plus.</p>
    <div class="row centre mt"><a class="btn ghost petit" href="#/parler">↺ Revoir ton année</a></div>
  </section>
  ${barreMot()}`;
  dicoCourant = dico;
  if (premiere) {
    e.fin = f.id; save(); addXP(AV_XP_FIN); confetti(); verifierBadges(); majRail();
    toast(`Tu es arrivé au bout de l’année. +${AV_XP_FIN} XP`);
  }
}

// Une seule route pour les trois pages : #/parler, #/parler/scene/7, #/parler/fin.
routes.parler = (quoi, n) => (quoi === 'scene' ? parlerScene(n) : quoi === 'fin' ? parlerFin() : parlerAccueil());
