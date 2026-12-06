'use strict';
/* ============ L'examen HSK ============
   Ce que c'est, où en est le site, et ce qu'il ne t'apprendra pas.

   Deux règles tenues dans tout ce fichier :
   — les chiffres officiels sont écrits en dur dans HSK_NIVEAUX, avec leur source et
     leur date, parce qu'ils ne se devinent pas ;
   — tout ce qui parle du site ou de toi se calcule (WORDS, LECONS, S.cards), pour que
     la page ne mente jamais d'un chiffre qu'on aurait oublié de mettre à jour.

   Le dernier bloc est un exercice que le site n'avait pas : 书写, remettre une phrase
   dans l'ordre. C'est la première partie de l'écrit à partir du HSK 3, et c'est
   précisément ce qu'on ne sait pas faire quand on a seulement appris des mots. */

/* Les niveaux. Il y a deux examens, et c'est tout le problème du moment :
   — HSK 2.0, celui de toutes les sessions régulières jusqu'au 7 novembre 2026 ;
   — HSK 3.0, celui des sessions à partir du 13 décembre 2026.
   mots20 : vocabulaire cumulé du programme 2.0.
   mots30 / hanzi30 : vocabulaire et caractères cumulés de la norme GF 0025-2021.
   Le format d'épreuve donné ici (items, minutes, parties, note) est celui du 2.0 :
   celui du 3.0 n'est pas encore documenté de façon fiable, et la page le dit. */
const HSK_NIVEAUX = [
  {
    n: 1, mots20: 150, mots30: 500, hanzi30: 300,
    items: 40, min: 40, sur: 200, recu: 120, parties: '听力 20 · 阅读 20',
    peut: 'Saluer, se présenter, compter, dire l’heure et une date, demander un prix.',
    ou: 'Les leçons 1 à 20 du site, et les thèmes de niveau 1.',
  },
  {
    n: 2, mots20: 300, mots30: 1272, hanzi30: 600,
    items: 60, min: 55, sur: 200, recu: 120, parties: '听力 35 · 阅读 25',
    peut: 'Parler de sa journée, commander, demander son chemin, dire ce qu’on aime.',
    ou: 'Les leçons 21 à 50, les thèmes de niveau 2, les histoires « Ça avance ».',
  },
  {
    n: 3, mots20: 600, mots30: 2245, hanzi30: 900,
    items: 80, min: 90, sur: 300, recu: 180, parties: '听力 40 · 阅读 30 · 书写 10',
    peut: 'Se débrouiller en voyage et au travail, raconter au passé, comparer, expliquer.',
    ou: 'Les leçons 51 à 85, les histoires « Plus costaud », la plupart des documents.',
  },
  {
    n: 4, mots20: 1200, mots30: 3245, hanzi30: 1200,
    items: 100, min: 105, sur: 300, recu: 180, parties: '听力 45 · 阅读 40 · 书写 15',
    peut: 'Discuter d’un sujet un peu abstrait, donner son avis, nuancer, défendre une idée.',
    ou: 'Les leçons 86 à 124, les thèmes de niveau 4, les histoires « Du vrai chinois ».',
  },
  {
    n: 5, mots20: 2500, mots30: 4316, hanzi30: 1500,
    items: 100, min: 125, sur: 300, recu: 180, parties: '听力 45 · 阅读 45 · 书写 10',
    peut: 'Lire un journal, suivre un film, faire un exposé un peu long.',
    ou: 'Au-delà de ce site : il faudra des textes longs et de la lecture suivie.',
  },
  {
    n: 6, mots20: 5000, mots30: 5456, hanzi30: 1800,
    items: 101, min: 140, sur: 300, recu: 180, parties: '听力 50 · 阅读 50 · 书写 1',
    peut: 'Comprendre sans effort ce qu’on lit et ce qu’on entend, s’exprimer avec aisance.',
    ou: 'Au-delà de ce site.',
  },
];

// Ce que le site sait faire, et ce que l'examen demande en plus. La deuxième liste est
// la plus utile des deux : c'est elle qui dit où tu seras surprise le jour de l'épreuve.
const HSK_COUVRE = [
  ['Le vocabulaire', 'Les cartes, le dictionnaire, les thèmes. C’est la partie la mieux servie.'],
  ['La grammaire', `${GRAMMAIRE.length} points, chacun avec son piège de francophone.`],
  ['L’écoute', 'Chaque phrase du site se dit à voix haute, et « À l’oreille » passe des annonces sans rien montrer.'],
  ['La lecture', `${HISTOIRES.length} histoires et ${DOCUMENTS.length} documents, dont des textes denses écrits comme dehors.`],
  ['Les caractères', 'L’ordre des traits, les clés, le tracé au doigt.'],
];
const HSK_MANQUE = [
  ['Le temps', 'À l’examen, tout est chronométré, et l’enregistrement ne se réécoute pas. Ici, tu peux réécouter autant que tu veux.'],
  ['L’écrit 书写', 'À partir du HSK 3, il faut remettre des mots en désordre dans le bon ordre, et au HSK 4 écrire un caractère de mémoire. L’exercice ci-dessous est fait pour ça.'],
  ['Les consignes en chinois', 'Tout l’énoncé est en chinois, sans un mot de français. Les documents du site s’en approchent ; l’examen va plus loin.'],
  ['L’écriture à la main', 'Le tracé au doigt n’est pas la même chose qu’écrire au stylo sur une feuille, de mémoire, sans modèle.'],
];

/* Le jour où l'examen change de version. L'encadré en parlait au passé bien avant que la
   date arrive : pendant des semaines la page a annoncé comme fait accompli ce qui n'avait
   pas encore eu lieu. Il se lit donc maintenant dans l'horloge, et la page dit « ce sera »
   avant le 13 décembre 2026, « c'est » après. La date d'aujourd'hui se passe en argument
   pour qu'on puisse vérifier les deux côtés sans toucher à l'horloge de la machine. */
const HSK_BASCULE = new Date(2026, 11, 13);   // 13 décembre 2026
function hskBascule(auj = new Date()) {
  const jour = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate());
  const jours = Math.round((HSK_BASCULE - jour) / 864e5);
  const quand = jours === 1 ? 'demain' : `dans ${jours} jours`;   // à 0 jour, c'est déjà la branche passée
  return {
    passee: jours <= 0,
    titre: `⚠️ L’examen ${jours <= 0 ? 'a changé' : 'change'} le 13 décembre 2026`,
    phrase: jours <= 0
      ? 'Depuis le 13 décembre 2026, c’est le <b>HSK 3.0</b> qui s’applique'
      : `Le 13 décembre 2026, ${quand}, ce sera le <b>HSK 3.0</b>`,
  };
}

/* ====== La page ====== */
function hsk() {
  const bascule = hskBascule();
  const total = WORDS.length;
  const vus = Object.keys(S.cards).length;
  const sus = mastered();
  const lecons = Object.keys(S.lecons).length;

  // Le niveau que le vocabulaire du site permet d'atteindre, et celui où tu en es
  const atteint = (n) => HSK_NIVEAUX.filter((h) => h.mots20 <= n).pop();
  const duSite = atteint(total);
  const deToi = atteint(sus);

  const barre = (fait, sur) => `<div class="jauge fine"><i style="width:${Math.min(100, Math.round((fait / sur) * 100))}%"></i></div>`;

  app.innerHTML = `
  <h2>L’examen HSK <span lang="zh-CN" class="h2-zh">汉语水平考试</span></h2>
  <p class="sub">Le diplôme officiel de chinois, celui que demandent les universités chinoises et
  que reconnaissent les employeurs. Il se passe sur papier ou sur ordinateur, dans un centre agréé,
  et il n’y a rien à écrire d’autre que du chinois.</p>

  <section class="card hsk-alerte">
    <h3>${bascule.titre}</h3>
    <p>Jusqu’au 7 novembre 2026, les sessions régulières des niveaux 1 à 6 se passaient dans
    l’ancienne version, dite <b>HSK 2.0</b>. ${bascule.phrase} : neuf niveaux au lieu de six,
    et des listes de vocabulaire plus longues à chaque niveau.</p>
    <p class="sub">Les chiffres du 3.0 qui circulent ne concordent pas tous : ceux donnés ici sont
    ceux de la norme publiée (GF 0025-2021), mais le programme d’examen de novembre 2025 annonce
    des seuils plus bas. Avant de t’inscrire, la seule source qui fasse foi est
    <b>chinesetest.cn</b> et la confirmation écrite de ton centre d’examen.</p>
  </section>

  <section class="card mt">
    <h3>Où tu en es</h3>
    <p class="sub">Ces nombres comparent <b>le vocabulaire de ce site</b> aux seuils du HSK. Ce ne
    sont pas les listes officielles, que seul le CTI publie : c’est un ordre de grandeur, pas une
    équivalence.</p>
    <div class="hsk-etat">
      <div><b>${sus}</b><small>mots que tu sais</small>${barre(sus, 1200)}<small class="sub">sur les ${HSK_NIVEAUX[3].mots20} du HSK 4 (2.0)</small></div>
      <div><b>${vus}</b><small>mots rencontrés</small>${barre(vus, total)}<small class="sub">sur les ${total} du site</small></div>
      <div><b>${lecons}</b><small>leçons faites</small>${barre(lecons, LECONS.length)}<small class="sub">sur ${LECONS.length}</small></div>
    </div>
    <p class="mt">${sus >= 50
      ? `Avec ${sus} mots sûrs, tu es dans le territoire du <b>HSK ${deToi ? deToi.n : 1}</b>.`
      : 'Commence par les cartes : c’est le nombre de mots sûrs qui décide du niveau, pas le nombre de leçons ouvertes.'}
    Le site, lui, contient de quoi tenir le <b>HSK ${duSite ? duSite.n : 1}</b> : ${total} mots,
    ${LECONS.length} leçons, ${GRAMMAIRE.length} points de grammaire.</p>
  </section>

  ${hskBlocCible()}
  ${hskBlocCopies()}

  <section class="card mt">
    <h3>Les six niveaux</h3>
    <p class="sub">La colonne de gauche est l’ancien programme, celle de droite la norme de 2021.
    Le format d’épreuve donné est celui de l’ancienne version — c’est le seul qui soit documenté
    précisément pour l’instant.</p>
    <div class="hsk-niveaux">
      ${HSK_NIVEAUX.map((h) => `
        <details class="hsk-niv${duSite && h.n === duSite.n ? ' ici' : ''}">
          <summary>
            <span class="hsk-n">HSK ${h.n}</span>
            <span class="hsk-mots">${h.mots20} mots <small>(2.0)</small> · ${h.mots30} mots, ${h.hanzi30} caractères <small>(3.0)</small></span>
            <span class="hsk-peut">${esc(h.peut)}</span>
          </summary>
          <div class="hsk-detail">
            <p><b>L’épreuve (2.0)</b> : ${h.items} questions en ${h.min} minutes — ${h.parties}.
            Noté sur ${h.sur}, reçu à ${h.recu}.</p>
            <p class="sub">Dans le site : ${esc(h.ou)}</p>
          </div>
        </details>`).join('')}
    </div>
  </section>

  <section class="card mt">
    <h3>Comment se passe l’épreuve</h3>
    <p>Tout est en chinois, consignes comprises. L’<b>écoute</b> (听力) passe une seule fois : pas
    de retour en arrière, et les questions défilent au rythme de l’enregistrement. La
    <b>lecture</b> (阅读) est la partie où l’on gère son temps soi-même. L’<b>écrit</b> (书写),
    à partir du HSK 3, demande de remettre des mots dans l’ordre et, au HSK 4, d’écrire un
    caractère de mémoire à partir du pinyin.</p>
    <p>On est reçu à <b>60 %</b> — 120 sur 200 aux niveaux 1 et 2, 180 sur 300 à partir du
    niveau 3. Il n’y a pas de note minimale par partie : seul le total compte, donc une bonne
    lecture rattrape une écoute moyenne.</p>
    <p class="sub">Le résultat sort environ un mois après, sur chinesetest.cn, avec le détail par
    partie. Le certificat n’expire pas, mais beaucoup d’universités ne l’acceptent que s’il a
    moins de deux ans.</p>
  </section>

  <section class="card mt">
    <h3>Ce que ce site te donne</h3>
    <ul class="hsk-liste">
      ${HSK_COUVRE.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d)}</li>`).join('')}
    </ul>
    <h3 class="mt">Ce qu’il ne te donne pas</h3>
    <ul class="hsk-liste manque">
      ${HSK_MANQUE.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d)}</li>`).join('')}
    </ul>
  </section>

  <section class="card mt center">
    <h3>L’écrit 书写 : remets la phrase dans l’ordre</h3>
    <p class="sub">Dix phrases du site, découpées en mots et mélangées — l’exercice exact de la
    première partie de l’écrit, à partir du HSK 3. Chronométré, comme là-bas.</p>
    ${S.best && S.best.hsk ? `<p class="sub">Ton record : <b>${S.best.hsk}</b> / 10</p>` : ''}
    <a class="btn" href="#/ordre">Commencer</a>
  </section>

  <section class="card mt center">
    <h3>Un blanc d’épreuve</h3>
    <p class="sub">Les trois épreuves d’affilée, chronométrées, l’écoute qui ne passe qu’une fois
    et une note sur ${HSK_NIVEAUX[2].sur} avec la barre de reçu à ${HSK_NIVEAUX[2].recu}. Raccourci,
    mais tenu comme là-bas.</p>
    <div class="row centre">
      <a class="btn" href="#/blanc">Passer un blanc</a>
      <a class="btn ghost" href="#/entrainement">S’entraîner, une épreuve à la fois</a>
    </div>
  </section>`;
  hskBrancherCible();
}
routes.hsk = hsk;

/* ====== Viser une date ====== */

// La matière d'un niveau, du point de vue de la révision : les mots des thèmes jusqu'à
// ce niveau, et les leçons jusqu'au rang prévu. C'est la même découpe que le blanc, pour
// que la page et l'examen blanc parlent du même ensemble.
function hskCibleEtat(niv) {
  const nivTheme = {};
  THEMES.forEach((t) => { nivTheme[t.id] = t.niveau || 2; });
  const mots = WORDS.filter((w) => (nivTheme[w.theme] || 2) <= niv);
  const lecons = LECONS.filter((l) => l.id <= HSK_BLANC[niv].lecon);
  return {
    mots: mots.length, sus: mastered(mots),
    lecons: lecons.length, faites: lecons.filter((l) => S.lecons[l.id]).length,
  };
}

// Les jours travaillés sur les quatorze derniers : la seule mesure honnête du rythme que
// le site ait. On ne garde pas l'historique des mots sus, donc on ne prétend pas le savoir.
function hskJoursActifs(n = 14) {
  let k = 0;
  for (let j = 0; j < n; j++) {
    const d = new Date(); d.setDate(d.getDate() - j);
    if (S.days[dayKey(d)]) k++;
  }
  return k;
}

function hskBlocCible() {
  const c = S.hskCible;
  if (!c || !HSK_BLANC[c.niv]) {
    return `
    <section class="card mt">
      <h3>Viser une date</h3>
      <p class="sub">Dis quand tu passes l’examen et à quel niveau : la page calcule ce qu’il reste
      à savoir et à quel rythme. Les sessions ont lieu une fois par mois environ — la date exacte
      et l’inscription sont sur chinesetest.cn.</p>
      <div class="hsk-cible-form">
        <label>Niveau
          <select id="cibleNiv">${[1, 2, 3, 4].map((n) => `<option value="${n}">HSK ${n}</option>`).join('')}</select>
        </label>
        <label>Date de l’examen
          <input type="date" id="cibleDate" min="${dayKey()}">
        </label>
        <button class="btn" id="cibleOk">Fixer l’objectif</button>
      </div>
    </section>`;
  }

  const e = hskCibleEtat(c.niv);
  const jours = Math.max(0, Math.round((new Date(c.date + 'T12:00:00') - new Date()) / 86400000));
  const resteMots = Math.max(0, e.mots - e.sus);
  const resteLecons = Math.max(0, e.lecons - e.faites);
  const parJour = jours ? Math.ceil(resteMots / jours) : resteMots;
  const actifs = hskJoursActifs();
  const passe = jours === 0;

  return `
  <section class="card mt hsk-cible">
    <div class="row entre">
      <h3>HSK ${c.niv} — ${passe ? 'c’est aujourd’hui' : `dans ${jours} jour${jours > 1 ? 's' : ''}`}</h3>
      <button class="btn ghost petit" id="cibleEnlever">Changer</button>
    </div>
    <p class="sub">Examen le ${new Date(c.date + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.</p>
    <div class="hsk-etat mt">
      <div><b>${resteMots}</b><small>mots pas encore sûrs</small><div class="jauge fine"><i style="width:${Math.round((e.sus / e.mots) * 100)}%"></i></div><small class="sub">${e.sus} sur ${e.mots}</small></div>
      <div><b>${resteLecons}</b><small>leçons à faire</small><div class="jauge fine"><i style="width:${Math.round((e.faites / e.lecons) * 100)}%"></i></div><small class="sub">${e.faites} sur ${e.lecons}</small></div>
      <div><b>${passe ? '—' : parJour}</b><small>mots par jour</small><small class="sub">pour y être</small></div>
    </div>
    <p class="mt">${passe
      ? 'Bonne chance. Pense à ta pièce d’identité et à arriver en avance : on ne rentre pas après le début de l’écoute.'
      : parJour <= 5
        ? `Le rythme est tenable : ${parJour} mot${parJour > 1 ? 's' : ''} par jour. Tu as travaillé ${actifs} jour${actifs > 1 ? 's' : ''} sur les quatorze derniers.`
        : parJour <= 15
          ? `${parJour} mots par jour, c’est soutenu mais faisable. Tu as travaillé ${actifs} jour${actifs > 1 ? 's' : ''} sur les quatorze derniers — c’est ce chiffre-là qui décide, pas la bonne volonté.`
          : `${parJour} mots par jour, c’est beaucoup. Soit tu vises le niveau en dessous, soit tu repousses la date : mieux vaut un HSK ${Math.max(1, c.niv - 1)} obtenu qu’un HSK ${c.niv} manqué.`}</p>
    <div class="row mt">
      <a class="btn" href="#/cartes">Réviser maintenant</a>
      <a class="btn ghost" href="#/blanc/${c.niv}">Passer un blanc HSK ${c.niv}</a>
    </div>
  </section>`;
}

function hskBrancherCible() {
  const ok = $('#cibleOk');
  if (ok) {
    ok.onclick = () => {
      const d = $('#cibleDate').value;
      if (!d) { toast('Choisis d’abord une date.'); return; }
      S.hskCible = { niv: +$('#cibleNiv').value, date: d };
      save();
      hsk();
    };
  }
  const x = $('#cibleEnlever');
  if (x) x.onclick = () => { S.hskCible = null; save(); hsk(); };
}

/* ====== 书写 : remettre la phrase dans l'ordre ====== */

// Les phrases viennent des dialogues et des histoires, et sont découpées par le même
// découpage que la lecture (lire.js) : on ne fabrique pas d'autres mots que ceux que le
// site sait déjà gloser. On ne garde que les phrases de quatre à huit morceaux — en
// dessous il n'y a rien à remettre dans l'ordre, au-dessus c'est du jeu de patience.
const HSK_PONCT = /[，。！？、：；…]+$/;
function hskPhrases() {
  const dico = dicoHistoire();
  const brutes = [
    ...LECONS.flatMap((l) => l.dialogue.map(([, hz, py, fr]) => ({ hz, py, fr }))),
    ...HISTOIRES.flatMap((h) => h.texte.map(({ hz, py, fr }) => ({ hz, py, fr }))),
  ];
  const vues = new Set();
  const bonnes = [];
  brutes.forEach((p) => {
    const hz = p.hz.replace(HSK_PONCT, '');
    // Une phrase à deux propositions (une virgule au milieu) se remet dans l'ordre à
    // tâtons : on les laisse de côté.
    if (/[，：]/.test(hz) || vues.has(hz)) return;
    const bouts = decouper(hz, dico).map((m) => m.t);
    if (bouts.length < 4 || bouts.length > 8) return;
    vues.add(hz);
    bonnes.push({ hz, bouts, py: p.py, fr: p.fr });
  });
  return bonnes;
}

function hskOrdre() {
  const toutes = hskPhrases();
  if (toutes.length < 10) { toast('Pas assez de phrases pour l’exercice.'); location.hash = '#/hsk'; return; }
  const pose = shuffle(toutes).slice(0, 10);
  const depart = Date.now();
  let i = 0, bons = 0;

  // Le chronomètre tourne pour de bon. Il s'arrête tout seul quand on quitte la page :
  // l'élément a disparu du DOM, et l'intervalle se coupe là-dessus.
  const horloge = setInterval(() => {
    const el = $('#ordreTemps');
    if (!el) { clearInterval(horloge); return; }
    const sec = Math.round((Date.now() - depart) / 1000);
    el.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  }, 1000);

  const afficher = () => {
    if (i >= pose.length) {
      const sec = Math.round((Date.now() - depart) / 1000);
      const mn = Math.floor(sec / 60);
      S.best = S.best || {};
      const record = bons > (S.best.hsk || 0);
      if (record) S.best.hsk = bons;
      save();
      addXP(bons * 4);
      if (bons >= 8) confetti();
      app.innerHTML = `<section class="card center">
        <p class="grand-em">${bons === 10 ? '🏮' : bons >= 7 ? '🌸' : '🌱'}</p>
        <h2>${bons} / ${pose.length}</h2>
        <p>en ${mn ? `${mn} min ` : ''}${sec % 60} s${record ? ' — nouveau record' : ''}</p>
        <p class="sub">${bons >= 7
          ? 'C’est le niveau qu’il faut : à l’examen, cette partie se joue vite et rapporte gros.'
          : 'L’ordre des mots est ce qui se travaille le plus vite. Reviens-y demain.'}</p>
        <div class="row centre">
          <button class="btn" id="encore">Encore</button>
          <a class="btn ghost" href="#/hsk">L’examen HSK</a>
        </div>
      </section>`;
      $('#encore').onclick = () => hskOrdre();
      return;
    }

    const p = pose[i];
    // L'ordre mélangé ne doit pas tomber juste du premier coup
    let melange = shuffle(p.bouts.map((t, n) => ({ t, n })));
    if (melange.every((m, n) => m.n === n)) melange = melange.reverse();
    const choisis = [];

    const dessiner = () => {
      $('#ordreLigne').innerHTML = choisis.length
        ? choisis.map((c, n) => `<button class="ordre-bout pris" data-pris="${n}" lang="zh-CN">${esc(c.t)}</button>`).join('')
        : '<span class="sub">Touche les mots dans l’ordre.</span>';
      $('#ordreBouts').innerHTML = melange.map((m, n) => `<button class="ordre-bout" data-bout="${n}" ${choisis.includes(m) ? 'hidden' : ''} lang="zh-CN">${esc(m.t)}</button>`).join('');
      $('#ordreOk').disabled = choisis.length !== p.bouts.length;
      $$('[data-bout]').forEach((b) => (b.onclick = () => { choisis.push(melange[+b.dataset.bout]); dessiner(); }));
      $$('[data-pris]').forEach((b) => (b.onclick = () => { choisis.splice(+b.dataset.pris, 1); dessiner(); }));
    };

    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="#/hsk">← L’examen HSK</a>
      <span class="pastille">${i + 1} / ${pose.length} · ${bons} ✓ · ⏱ <b id="ordreTemps">${(() => { const t = Math.round((Date.now() - depart) / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; })()}</b></span>
    </div>
    <div class="jauge fine"><i style="width:${Math.round((i / pose.length) * 100)}%"></i></div>
    <section class="card">
      <small class="carte-genre">书写 · remettre dans l’ordre</small>
      <p class="carte-q">${esc(p.fr)}</p>
      <div class="ordre-ligne" id="ordreLigne"></div>
      <div class="ordre-bouts" id="ordreBouts"></div>
      <button class="btn" id="ordreOk" disabled>Vérifier</button>
      <div class="quiz-suite" id="suite" hidden></div>
    </section>`;
    dessiner();

    $('#ordreOk').onclick = () => {
      const juste = choisis.map((c) => c.t).join('') === p.hz;
      if (juste) bons++;
      $$('.ordre-bout').forEach((b) => (b.disabled = true));
      $('#ordreOk').hidden = true;
      $('#suite').hidden = false;
      $('#suite').innerHTML = `
        <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : '✗ Pas tout à fait.'}</p>
        <div class="center">${HZ(p.hz, 'moyen', p.py)}<p>${PY(p.py)}</p><p class="sub">${esc(p.fr)}</p>${sayBtn(p.hz)}</div>
        <button class="btn" id="suivant">${i + 1 >= pose.length ? 'Voir le résultat' : 'Suivant'}</button>`;
      if (!juste) speak(p.hz);
      $('#suivant').onclick = () => { i++; afficher(); };
      onKey((e) => { if (e.key === 'Enter') { e.preventDefault(); $('#suivant')?.click(); } });
    };
  };
  afficher();
}
routes.ordre = hskOrdre;

/* ============ Le blanc d'épreuve ============
   Un examen pour de faux, mais tenu comme le vrai : un chronomètre qui tourne,
   l'écoute qui ne passe qu'une fois, aucun retour en arrière, et une note sur 300
   avec la barre de reçu à 180. C'est raccourci — trente questions au lieu de
   quatre-vingts — mais les proportions entre les trois épreuves sont celles du HSK,
   et la note veut donc dire quelque chose.

   Aux niveaux 1 et 2 il n'y a pas d'épreuve d'écrit : c'est le vrai examen qui est
   ainsi, et la note y est sur 200. */
const HSK_BLANC = {
  1: { min: 15, sur: 200, recu: 120, lecon: 20, parts: [['听力', 'Écoute', 16], ['阅读', 'Lecture', 14]] },
  2: { min: 20, sur: 200, recu: 120, lecon: 50, parts: [['听力', 'Écoute', 16], ['阅读', 'Lecture', 14]] },
  3: { min: 30, sur: 300, recu: 180, lecon: 85, parts: [['听力', 'Écoute', 12], ['阅读', 'Lecture', 11], ['书写', 'Écrit', 7]] },
  4: { min: 35, sur: 300, recu: 180, lecon: 124, parts: [['听力', 'Écoute', 12], ['阅读', 'Lecture', 11], ['书写', 'Écrit', 7]] },
};

// La matière du niveau demandé : les mots des thèmes jusqu'à ce niveau, les phrases des
// leçons jusqu'au rang prévu, et les histoires de ce niveau ou en dessous.
function hskMatiere(niv) {
  const nivTheme = {};
  THEMES.forEach((t) => { nivTheme[t.id] = t.niveau || 2; });
  const mots = WORDS.filter((w) => (nivTheme[w.theme] || 2) <= niv && w.hz.length <= 3);
  const lim = HSK_BLANC[niv].lecon;
  const phrases = [
    ...LECONS.filter((l) => l.id <= lim).flatMap((l) => l.dialogue.map(([, hz, py, fr]) => ({ hz, py, fr }))),
    ...HISTOIRES.filter((h) => (h.niveau || 1) <= niv).flatMap((h) => h.texte.map((p) => ({ ...p }))),
  ].filter((p) => p.hz.length >= 5 && p.hz.length <= 22);
  // Des échanges de deux répliques : la question-réponse est la brique de l'épreuve
  // d'écoute. On ne prend que les paires A→B d'une même leçon.
  const echanges = [];
  LECONS.filter((l) => l.id <= lim).forEach((l) => {
    for (let k = 0; k + 1 < l.dialogue.length; k += 2) {
      const [, hzA, pyA, frA] = l.dialogue[k];
      const [, hzB, pyB, frB] = l.dialogue[k + 1];
      if (hzA.length <= 24 && hzB.length <= 24) echanges.push({ hzA, pyA, frA, hzB, pyB, frB });
    }
  });
  // Des suites de trois phrases qui se tiennent : seules les histoires en donnent
  const suites = [];
  HISTOIRES.filter((h) => (h.niveau || 1) <= niv && h.texte.length >= 4).forEach((h) => {
    for (let k = 0; k + 3 <= h.texte.length; k += 3) suites.push(h.texte.slice(k, k + 3));
  });
  return { mots, phrases, suites, echanges };
}

// Une phrase dont on peut retirer un mot : il faut que le découpage en trouve un d'au
// moins deux caractères, et qu'on ait de quoi proposer trois autres mots de même taille.
function hskATrou(phrases, mots, dico) {
  for (const p of shuffle(phrases)) {
    const bouts = decouper(p.hz.replace(HSK_PONCT, ''), dico).map((m) => m.t);
    const cible = shuffle(bouts.filter((t) => t.length >= 2 && mots.some((m) => m.hz === t)))[0];
    if (!cible) continue;
    const leurres = pick(mots.filter((m) => m.hz.length === cible.length && m.hz !== cible).map((m) => m.hz), 3);
    if (leurres.length < 3) continue;
    return { hz: p.hz.replace(cible, '＿＿'), bonne: cible, opts: shuffle([cible, ...leurres]), py: p.py, fr: p.fr, entier: p.hz };
  }
  return null;
}

function hskBlancQuestions(niv) {
  const { mots, phrases, suites, echanges } = hskMatiere(niv);
  const dico = dicoHistoire();
  const ordres = hskPhrases().filter((p) => p.bouts.length <= (niv <= 2 ? 6 : 8));
  const q = [];
  const sensDe = (bonne, source) => shuffle([bonne, ...pick(source.map((x) => x.fr).filter((f) => f !== bonne), 3)]);
  const parts = HSK_BLANC[niv].parts;

  /* 听力 — l'enregistrement part tout seul et ne se rejoue pas */
  const nEcoute = parts[0][2];
  const pEc = shuffle(phrases).slice(0, nEcoute);
  const mEc = shuffle(mots).slice(0, nEcoute);
  const eEc = shuffle(echanges);
  // Les annonces sont denses et ne s'adressent à personne : on ne les sert qu'à partir
  // du HSK 3, là où l'épreuve en met vraiment.
  const aEc = niv >= 3 ? shuffle(ANNONCES) : [];
  // Cinq sortes aux niveaux 3 et 4, trois en dessous — faute d'annonces à y mettre.
  const sortes = aEc.length ? 5 : 4;
  for (let k = 0; k < nEcoute; k++) {
    const genre = k % sortes;
    if (genre === 3 && eEc.length) {
      const e = eEc[k % eEc.length];
      q.push({ sec: 0, kind: 'choix', type: '听力 · un échange', consigne: 'Écoute l’échange, puis choisis ce que répond la deuxième personne.',
        say: e.hzA, say2: e.hzB, auto: true, muet: true,
        opts: shuffle([e.frB, ...pick(echanges.map((x) => x.frB).filter((f) => f !== e.frB), 3)]), bonne: e.frB,
        corrige: `${e.hzA} / ${e.hzB} — ${e.frB}` });
      continue;
    }
    if (genre === 4 && aEc.length) {
      const an = aEc[k % aEc.length];
      q.push({ sec: 0, kind: 'choix', type: '听力 · une annonce', consigne: `${an.lieu}. Écoute, puis réponds.`,
        say: an.hz, auto: true, muet: true, ecrit: an.q,
        opts: shuffle([...an.choix]), bonne: an.choix[an.bonne],
        corrige: `${an.hz} — ${an.fr}` });
      continue;
    }
    if (genre === 0) {
      const p = pEc[k];
      q.push({ sec: 0, kind: 'choix', type: '听力 · comprendre une phrase', consigne: 'Écoute, puis choisis ce qui a été dit.',
        say: p.hz, auto: true, muet: true, opts: sensDe(p.fr, phrases), bonne: p.fr, corrige: `${p.hz} — ${p.fr}` });
    } else if (genre === 1) {
      const w = mEc[k];
      q.push({ sec: 0, kind: 'choix', type: '听力 · un mot', consigne: 'Écoute le mot, puis choisis son sens.',
        say: w.hz, auto: true, muet: true, opts: sensDe(w.fr, mots), bonne: w.fr, mot: w, corrige: `${w.hz} ${w.py} — ${w.fr}` });
    } else {
      const p = pEc[k];
      const vrai = Math.random() < 0.5;
      const dit = vrai ? p.fr : pick(phrases.map((x) => x.fr).filter((f) => f !== p.fr), 1)[0];
      q.push({ sec: 0, kind: 'choix', type: '听力 · 判断对错', consigne: 'Écoute, puis dis si la phrase écrite correspond.',
        say: p.hz, auto: true, muet: true, ecrit: dit, opts: ['对 — oui, c’est ça', '错 — non'], bonne: vrai ? '对 — oui, c’est ça' : '错 — non',
        corrige: `${p.hz} — ${p.fr}` });
    }
  }

  /* 阅读 — rien ne se dit à voix haute, et il n'y a pas de traduction */
  const nLire = parts[1][2];
  const pLi = shuffle(phrases).slice(0, nLire);
  for (let k = 0; k < nLire; k++) {
    const genre = k % 3;
    if (genre === 0) {
      const t = hskATrou(phrases, mots, dico);
      if (t) {
        q.push({ sec: 1, kind: 'choix', type: '阅读 · 选词填空', consigne: 'Choisis le mot qui manque.',
          hz: t.hz, opts: t.opts, bonne: t.bonne, chinois: true, mot: mots.find((m) => m.hz === t.bonne), corrige: `${t.entier} — ${t.fr}` });
        continue;
      }
    }
    if (genre === 2 && suites.length) {
      const s = pick(suites, 1)[0];
      q.push({ sec: 1, kind: 'ordre', type: '阅读 · 排列顺序', consigne: 'Remets les trois phrases dans l’ordre du texte.',
        bouts: s.map((x) => x.hz), bonne: s.map((x) => x.hz).join(''), phrases: true,
        corrige: s.map((x) => x.fr).join(' ') });
      continue;
    }
    const p = pLi[k];
    q.push({ sec: 1, kind: 'choix', type: '阅读 · comprendre', consigne: 'Lis la phrase, puis choisis ce qu’elle veut dire.',
      hz: p.hz, opts: sensDe(p.fr, phrases), bonne: p.fr, corrige: `${p.hz} — ${p.fr}` });
  }

  /* 书写 — seulement à partir du HSK 3 */
  if (parts[2]) {
    const nEcrire = parts[2][2];
    const ord = shuffle(ordres).slice(0, nEcrire);
    for (let k = 0; k < nEcrire; k++) {
      if (k < nEcrire - 2 && ord[k]) {
        const p = ord[k];
        q.push({ sec: 2, kind: 'ordre', type: '书写 · 完成句子', consigne: 'Remets les mots dans l’ordre.',
          bouts: p.bouts, bonne: p.hz, indice: p.fr, corrige: `${p.hz} — ${p.fr}` });
      } else {
        // 选字填空 : un caractère manque, le pinyin le dit — c'est l'adaptation de
        // l'épreuve où l'on écrit le caractère de mémoire, qu'un clavier ne permet pas.
        // Pas de mot redoublé : dans 爸爸, le caractère caché se lit dans celui qui reste.
        const w = shuffle(mots.filter((m) => m.hz.length >= 2 && new Set(m.hz).size === m.hz.length))[0];
        const pos = Math.floor(Math.random() * w.hz.length);
        const bonne = w.hz[pos];
        // Les leurres ne sont pas pris au hasard : on cherche d'abord des caractères qui
        // partagent une partie avec le bon (tracer.js sait de quoi ils sont faits). C'est
        // le piège du vrai examen — 照 contre 熟, pas 照 contre 足.
        const tous = [...new Set(mots.flatMap((m) => m.hz.split('')))].filter((c) => c !== bonne);
        const parties = piecesDe(bonne);
        const proches = parties.length ? tous.filter((c) => piecesDe(c).some((x) => parties.includes(x))) : [];
        const leurres = pick(proches, 2);
        const autres = [...leurres, ...pick(tous.filter((c) => !leurres.includes(c)), 3 - leurres.length)];
        q.push({ sec: 2, kind: 'choix', type: '书写 · 选字填空', consigne: 'Quel caractère manque ?',
          hz: w.hz.slice(0, pos) + '＿' + w.hz.slice(pos + 1), sous: `${w.py} — ${w.fr}`,
          opts: shuffle([bonne, ...autres]), bonne, chinois: true, mot: w, corrige: `${w.hz} ${w.py} — ${w.fr}` });
      }
    }
  }
  return q;
}

/* ====== Le choix du niveau, puis la copie ====== */
function hskBlanc(niv) {
  if (!HSK_BLANC[niv]) {
    app.innerHTML = `
    <a class="retour" href="#/hsk">← L’examen HSK</a>
    <h2>Un blanc d’épreuve <span lang="zh-CN" class="h2-zh">模拟考试</span></h2>
    <p class="sub">Trente questions au lieu de quatre-vingts, mais les mêmes proportions entre les
    épreuves, le même chronomètre et la même barre de reçu. Choisis ton niveau — le site a de quoi
    tenir jusqu’au HSK 4.</p>
    <div class="grille mt">
      ${[1, 2, 3, 4].map((n) => { const b = HSK_BLANC[n]; return `
        <a class="tuile" href="#/blanc/${n}" style="--c:#a8452f">
          <span class="tuile-em">${n}</span>
          <span><b>HSK ${n}</b>
          <small>${b.parts.map((p) => `${p[0]} ${p[2]}`).join(' · ')}<br>${b.min} minutes · reçu à ${b.recu}/${b.sur}</small>
          ${S.best && S.best['blanc' + n] ? `<small class="marques"><i class="marque">meilleure note : ${S.best['blanc' + n]}/${b.sur}</i></small>` : ''}</span>
        </a>`; }).join('')}
    </div>
    <section class="card mt">
      <h3>Les règles, les mêmes que là-bas</h3>
      <ul class="hsk-liste manque">
        <li><b>L’écoute ne passe qu’une fois.</b> Pas de bouton pour réécouter : c’est ce qui surprend le plus.</li>
        <li><b>Pas de retour en arrière.</b> Une question répondue est répondue.</li>
        <li><b>Le chronomètre tourne.</b> À zéro, la copie est ramassée et ce qui reste compte faux.</li>
        <li><b>Aucune traduction en lecture.</b> L’épreuve 阅读 ne donne pas le français : ici non plus.</li>
      </ul>
      <p class="sub mt">Une différence assumée : à l’épreuve d’écrit du vrai HSK 4, on écrit le
      caractère à la main. Ici on le choisit parmi quatre — un clavier ne permet pas l’autre.</p>
    </section>`;
    return;
  }

  const reg = HSK_BLANC[niv];
  const q = hskBlancQuestions(niv);
  let i = 0;
  const donnees = [];
  const fin = Date.now() + reg.min * 60000;
  let horloge = null;

  const resultat = (ramassee) => {
    if (horloge) clearInterval(horloge);
    const notes = reg.parts.map((p, n) => {
      const dans = q.filter((x) => x.sec === n);
      const ok = donnees.filter((d) => d.sec === n && d.juste).length;
      return { nom: p[0], fr: p[1], ok, sur: dans.length, note: Math.round((ok / dans.length) * 100) };
    });
    const total = notes.reduce((a, b) => a + b.note, 0);
    const recu = total >= reg.recu;
    S.best = S.best || {};
    const record = total > (S.best['blanc' + niv] || 0);
    if (record) S.best['blanc' + niv] = total;
    S.stats.q += donnees.length;
    S.stats.ok += donnees.filter((d) => d.juste).length;
    // On garde les douze dernières copies : de quoi voir une pente, pas de quoi
    // alourdir la sauvegarde.
    S.hskCopies = [...(S.hskCopies || []), { d: dayKey(), niv, notes: notes.map((n) => n.note), total, sur: reg.sur }].slice(-12);
    save();
    addXP(Math.round(total / 10));
    if (recu) confetti();
    const rates = donnees.filter((d) => !d.juste);
    // Les questions qui portaient sur un mot : ce sont les seules qu'une carte peut
    // rattraper. Une phrase mal comprise ne se range pas dans une boîte.
    const ratesMots = [...new Map(rates.filter((d) => d.mot).map((d) => [d.mot.hz, d.mot])).values()];
    app.innerHTML = `
    <section class="card center">
      <p class="grand-em">${recu ? '🏮' : '🌱'}</p>
      <h2>${total} / ${reg.sur}</h2>
      <p class="${recu ? 'bon' : 'mauvais'}">${recu ? `Reçu — il fallait ${reg.recu}.` : `Pas encore : il faut ${reg.recu}.`}</p>
      ${ramassee ? '<p class="sub">Le temps est écoulé : la copie a été ramassée.</p>' : ''}
      ${record ? '<p class="sub">Nouvelle meilleure note.</p>' : ''}
      <div class="hsk-notes">
        ${notes.map((n) => `<div><b>${n.note}</b><small lang="zh-CN">${n.nom}</small><small class="sub">${n.ok}/${n.sur} · ${esc(n.fr)}</small></div>`).join('')}
      </div>
      <p class="sub mt">Au HSK, aucune épreuve n’a de note minimale à elle seule : seul le total
      compte. Une bonne lecture rattrape une écoute moyenne.</p>
      <div class="row centre mt">
        <button class="btn" id="encore">Refaire un blanc</button>
        <a class="btn ghost" href="#/hsk">L’examen HSK</a>
      </div>
    </section>
    ${rates.length ? `<section class="card mt">
      <h3>Ce qui est tombé à côté</h3>
      ${ratesMots.length ? `<p class="sub">${ratesMots.length} de ces questions portaient sur un mot
      précis. Tu peux les remettre dans tes cartes : ils reviendront demain.</p>
      <button class="btn" id="rejouer">Remettre ${ratesMots.length} mot${ratesMots.length > 1 ? 's' : ''} dans mes cartes</button>` : ''}
      <div class="pc-ratees">
        ${rates.map((d) => `<div class="pc-ratee">
          <small>${esc(d.type)}</small>
          <span>${esc(d.corrige)}</span>
          ${d.donne ? `<span class="sub">ta réponse : ${esc(d.donne)}</span>` : '<span class="sub">sans réponse</span>'}
        </div>`).join('')}
      </div>
    </section>` : ''}`;
    $('#encore').onclick = () => hskBlanc(niv);
    const rej = $('#rejouer');
    if (rej) rej.onclick = () => {
      // due: null, donc à revoir dès maintenant ; la boîte repart de zéro.
      ratesMots.forEach((w) => { const c = cardOf(w); c.box = 0; c.due = null; });
      save();
      rej.disabled = true;
      rej.textContent = `${ratesMots.length} mot${ratesMots.length > 1 ? 's' : ''} dans tes cartes`;
      toast('🃏 À revoir dès maintenant.');
    };
    verifierBadges();
  };

  const tete = () => {
    const p = q[i];
    const reste = Math.max(0, Math.round((fin - Date.now()) / 1000));
    const part = reg.parts[p.sec];
    return `
    <div class="hsk-barre">
      <span class="pastille" lang="zh-CN">${part[0]} <b>${esc(part[1])}</b></span>
      <span class="pastille">${i + 1} / ${q.length}</span>
      <span class="pastille chrono" id="blancTemps">⏱ ${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}</span>
    </div>
    <div class="jauge fine"><i style="width:${Math.round((i / q.length) * 100)}%"></i></div>`;
  };

  const noterQ = (p, juste, donne) => {
    donnees.push({ sec: p.sec, juste, donne, type: p.type, corrige: p.corrige, mot: p.mot });
  };
  const suivant = () => { i++; afficher(); };

  const afficher = () => {
    if (i >= q.length) { resultat(false); return; }
    const p = q[i];

    if (p.kind === 'ordre') {
      let melange = shuffle(p.bouts.map((t, n) => ({ t, n })));
      if (melange.every((m, n) => m.n === n)) melange = melange.reverse();
      const choisis = [];
      app.innerHTML = `${tete()}
      <section class="card">
        <small class="carte-genre">${esc(p.type)}</small>
        <p class="sub">${esc(p.consigne)}</p>
        ${p.indice ? `<p class="carte-q">${esc(p.indice)}</p>` : ''}
        <div class="ordre-ligne${p.phrases ? ' phrases' : ''}" id="ordreLigne"></div>
        <div class="ordre-bouts${p.phrases ? ' phrases' : ''}" id="ordreBouts"></div>
        <button class="btn" id="ordreOk" disabled>Valider</button>
      </section>`;
      const dessiner = () => {
        $('#ordreLigne').innerHTML = choisis.length
          ? choisis.map((c, n) => `<button class="ordre-bout pris" data-pris="${n}" lang="zh-CN">${esc(c.t)}</button>`).join('')
          : `<span class="sub">Touche ${p.phrases ? 'les phrases' : 'les mots'} dans l’ordre.</span>`;
        $('#ordreBouts').innerHTML = melange.map((m, n) => `<button class="ordre-bout" data-bout="${n}" ${choisis.includes(m) ? 'hidden' : ''} lang="zh-CN">${esc(m.t)}</button>`).join('');
        $('#ordreOk').disabled = choisis.length !== p.bouts.length;
        $$('[data-bout]').forEach((b) => (b.onclick = () => { choisis.push(melange[+b.dataset.bout]); dessiner(); }));
        $$('[data-pris]').forEach((b) => (b.onclick = () => { choisis.splice(+b.dataset.pris, 1); dessiner(); }));
      };
      dessiner();
      $('#ordreOk').onclick = () => {
        const donne = choisis.map((c) => c.t).join('');
        noterQ(p, donne === p.bonne, donne);
        suivant();
      };
      return;
    }

    app.innerHTML = `${tete()}
    <section class="card quiz">
      <small class="carte-genre">${esc(p.type)}</small>
      <p class="sub">${esc(p.consigne)}</p>
      ${p.muet ? '<p class="hsk-haut-parleur">🔊</p>' : ''}
      ${p.hz ? `<div class="center">${HZ(p.hz, 'moyen')}</div>` : ''}
      ${p.sous ? `<p class="sub center">${esc(p.sous)}</p>` : ''}
      ${p.ecrit ? `<p class="carte-q">${esc(p.ecrit)}</p>` : ''}
      <div class="opts">
        ${p.opts.map((o, n) => `<button class="opt" data-o="${esc(o)}"><b>${n + 1}</b><span class="${p.chinois ? 'hz moyen' : ''}" ${p.chinois ? 'lang="zh-CN"' : ''}>${esc(o)}</span></button>`).join('')}
      </div>
    </section>`;
    if (p.auto) later(() => (p.say2 ? speak(p.say).then(() => speak(p.say2)) : speak(p.say)), 400);
    $$('.opt').forEach((b) => (b.onclick = () => {
      noterQ(p, b.dataset.o === p.bonne, b.dataset.o);
      suivant();
    }));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= p.opts.length) $$('.opt')[n - 1]?.click(); });
  };

  // L'écran d'avant : on ne lance pas un chronomètre dans le dos de quelqu'un.
  app.innerHTML = `
  <a class="retour" href="#/blanc">← Les niveaux</a>
  <section class="card center">
    <p class="grand-em">📝</p>
    <h2>Blanc d’épreuve — HSK ${niv}</h2>
    <p>${q.length} questions · ${reg.min} minutes · reçu à ${reg.recu} sur ${reg.sur}</p>
    <p class="sub">${reg.parts.map((p) => `${p[0]} ${p[1].toLowerCase()} : ${p[2]}`).join(' · ')}</p>
    <p class="sub mt">L’écoute ne passe qu’une fois, on ne revient pas en arrière, et le
    chronomètre part dès que tu touches le bouton.</p>
    <button class="btn" id="partir">Commencer</button>
  </section>`;
  $('#partir').onclick = () => {
    horloge = setInterval(() => {
      const el = $('#blancTemps');
      if (!el) { clearInterval(horloge); return; }
      const reste = Math.round((fin - Date.now()) / 1000);
      if (reste <= 0) { clearInterval(horloge); resultat(true); return; }
      el.textContent = `⏱ ${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}`;
      el.classList.toggle('presse', reste <= 60);
    }, 1000);
    afficher();
  };
}
routes.blanc = hskBlanc;


/* ====== Les copies d'avant ====== */

// Où aller travailler quand une épreuve coince. Ce sont les pages du site qui font le
// plus pour chacune — pas un lien de politesse.
const HSK_OU = {
  '听力': ['s’entraîner à l’écoute', '#/entrainement/ecoute', 'dix questions d’écoute seulement, corrigées au fur et à mesure'],
  '阅读': ['s’entraîner à la lecture', '#/entrainement/lecture', 'dix questions de lecture seulement, corrigées au fur et à mesure'],
  '书写': ['s’entraîner à l’écrit', '#/entrainement/ecrit', 'dix questions d’écrit seulement, corrigées au fur et à mesure'],
};

function hskBlocCopies() {
  const copies = S.hskCopies || [];
  if (!copies.length) return '';

  const dernier = copies[copies.length - 1];
  const memeNiv = copies.filter((c) => c.niv === dernier.niv);
  // La moyenne par épreuve ne se calcule que sur un même niveau : mélanger un blanc
  // de HSK 1 et un de HSK 4 ne dirait rien de la faiblesse.
  const moyennes = dernier.notes.map((_, k) => Math.round(memeNiv.reduce((a, c) => a + (c.notes[k] || 0), 0) / memeNiv.length));
  const noms = HSK_BLANC[dernier.niv].parts.map((p) => p[0]);
  const faible = noms[moyennes.indexOf(Math.min(...moyennes))];
  const ou = HSK_OU[faible];

  // Un graphique à barres, une par copie, avec la barre de reçu en pointillé.
  // La boîte est large de 600 quel que soit le nombre de copies : le dessin remplit
  // alors la carte au lieu de se tasser au milieu, et les barres s'écartent toutes
  // seules quand il y en a peu.
  const H = 120, L = 600;
  const pas = L / copies.length;
  const larg = Math.min(46, pas * 0.5);
  const barres = copies.map((c, k) => {
    const x = Math.round(k * pas + (pas - larg) / 2);
    const h = Math.round((c.total / c.sur) * (H - 18));
    const passe = c.total >= HSK_BLANC[c.niv].recu;
    return `<g>
      <rect x="${x}" y="${H - 18 - h}" width="${larg}" height="${h}" rx="4" fill="${passe ? 'var(--green)' : 'var(--accent)'}" opacity="${k === copies.length - 1 ? 1 : .55}"></rect>
      <text x="${x + larg / 2}" y="${H - 18 - h - 4}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".75">${c.total}</text>
      <text x="${x + larg / 2}" y="${H - 5}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".55">HSK ${c.niv}</text>
    </g>`;
  }).join('');
  // La barre de reçu se trace en pourcentage, pas en points : les copies affichées
  // peuvent être de niveaux différents (sur 200 ou sur 300), et le trait doit valoir
  // pour toutes. On est reçu à 60 % partout.
  const yRecu = H - 18 - Math.round(0.6 * (H - 18));

  return `
  <section class="card mt">
    <div class="row entre">
      <h3>Tes blancs</h3>
      <span class="pastille">${copies.length} copie${copies.length > 1 ? 's' : ''}</span>
    </div>
    <div class="hsk-courbe">
      <svg viewBox="0 0 ${L} ${H}" role="img" aria-label="Les notes de tes blancs d’épreuve">
        <line x1="0" y1="${yRecu}" x2="${L}" y2="${yRecu}" stroke="currentColor" stroke-dasharray="4 4" opacity=".45"></line>
        <text x="2" y="${yRecu - 4}" font-size="10" fill="currentColor" opacity=".6">reçu : 60 %</text>
        ${barres}
      </svg>
    </div>
    <p class="sub">Le chiffre sous chaque barre est le niveau passé. La dernière : <b>${dernier.total}/${dernier.sur}</b> au HSK ${dernier.niv}, le ${new Date(dernier.d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}.</p>
    <div class="hsk-notes">
      ${moyennes.map((m, k) => `<div><b>${m}</b><small lang="zh-CN">${noms[k]}</small><small class="sub">moyenne</small></div>`).join('')}
    </div>
    <p class="mt">Sur ${memeNiv.length} blanc${memeNiv.length > 1 ? 's' : ''} de HSK ${dernier.niv}, c’est
    <b lang="zh-CN">${faible}</b> qui tient le moins. ${ou ? `Va travailler là : <a href="${ou[1]}">${esc(ou[0])}</a> — ${esc(ou[2])}.` : ''}</p>
  </section>`;
}

/* ====== Le rappel à l'accueil ====== */
// Appelé par accueil() dans app.js, qui ne sait pas si ce fichier est chargé : il teste
// l'existence de la fonction avant de l'appeler.
function hskRappel() {
  const c = S.hskCible;
  if (!c || !HSK_BLANC[c.niv]) return '';
  const jours = Math.max(0, Math.round((new Date(c.date + 'T12:00:00') - new Date()) / 86400000));
  const e = hskCibleEtat(c.niv);
  const reste = Math.max(0, e.mots - e.sus);
  const parJour = jours ? Math.ceil(reste / jours) : reste;
  return `
  <a class="card mt hsk-rappel" href="#/hsk">
    <span class="hsk-r-em">📜</span>
    <span class="hsk-r-txt">
      <b>HSK ${c.niv} — ${jours ? `dans ${jours} jour${jours > 1 ? 's' : ''}` : 'c’est aujourd’hui'}</b>
      <small>${jours ? `${reste} mots à savoir, soit ${parJour} par jour` : 'pièce d’identité, et en avance : on ne rentre pas après le début de l’écoute'}</small>
    </span>
    <span class="hsk-r-fleche">→</span>
  </a>`;
}


/* ====== L'entraînement par épreuve ====== */
// Le blanc ne corrige rien avant la fin : c'est un examen. L'entraînement fait le
// contraire — dix questions d'une seule épreuve, la réponse tout de suite, et la phrase
// chinoise sous les yeux. C'est là qu'on apprend ; le blanc, lui, mesure.
const HSK_EPREUVES = {
  ecoute: { sec: 0, nom: '听力', fr: 'L’écoute', desc: 'Un mot, une phrase, un échange, une annonce — et rien d’écrit.' },
  lecture: { sec: 1, nom: '阅读', fr: 'La lecture', desc: 'Le mot qui manque, le sens d’une phrase, trois phrases à remettre dans l’ordre.' },
  ecrit: { sec: 2, nom: '书写', fr: 'L’écrit', desc: 'Remettre les mots dans l’ordre, retrouver le caractère qui manque.' },
};

function hskEntrainement(quoi) {
  const e = HSK_EPREUVES[quoi];
  if (!e) {
    app.innerHTML = `
    <a class="retour" href="#/hsk">← L’examen HSK</a>
    <h2>S’entraîner, une épreuve à la fois</h2>
    <p class="sub">Dix questions d’une seule épreuve, corrigées au fur et à mesure. Pas de
    chronomètre : ici on apprend, c’est le blanc qui mesure.</p>
    <div class="grille mt">
      ${Object.entries(HSK_EPREUVES).map(([cle, x]) => `
        <a class="tuile" href="#/entrainement/${cle}" style="--c:#a8452f">
          <span class="tuile-em" lang="zh-CN">${x.nom}</span>
          <span><b>${esc(x.fr)}</b><small>${esc(x.desc)}</small></span>
        </a>`).join('')}
    </div>`;
    return;
  }

  // Le niveau : celui que tu vises, sinon celui que le site permet de tenir.
  const niv = (S.hskCible && S.hskCible.niv) || 3;
  // Une seule fournée ne donne pas dix questions d'une même épreuve : on en tire
  // plusieurs et on garde ce qui va, sans jamais poser deux fois la même.
  const vues = new Set();
  const pose = [];
  for (let n = 0; n < 8 && pose.length < 10; n++) {
    hskBlancQuestions(niv).filter((q) => q.sec === e.sec).forEach((q) => {
      const cle = q.corrige + '|' + q.type;
      if (pose.length < 10 && !vues.has(cle)) { vues.add(cle); pose.push(q); }
    });
  }
  if (!pose.length) { toast('Pas de questions pour cette épreuve à ce niveau.'); location.hash = '#/entrainement'; return; }

  let i = 0, bons = 0;

  const afficher = () => {
    if (i >= pose.length) {
      addXP(bons * 3);
      S.stats.q += pose.length; S.stats.ok += bons; save();
      if (bons >= pose.length - 1) confetti();
      app.innerHTML = `<section class="card center">
        <p class="grand-em">${bons === pose.length ? '🏮' : bons >= pose.length * 0.7 ? '🌸' : '🌱'}</p>
        <h2>${bons} / ${pose.length}</h2>
        <p class="sub">${esc(e.fr)} — ${bons >= pose.length * 0.7
          ? 'au-dessus de la barre de reçu, qui est à 60 %.'
          : 'en dessous des 60 % qu’il faut à l’examen. Refais-en une série.'}</p>
        <div class="row centre">
          <button class="btn" id="encore">Encore dix</button>
          <a class="btn ghost" href="#/entrainement">Une autre épreuve</a>
        </div>
      </section>`;
      $('#encore').onclick = () => hskEntrainement(quoi);
      return;
    }

    const p = pose[i];
    const entete = `
    <div class="hsk-barre">
      <a class="retour" href="#/entrainement">← Les épreuves</a>
      <span class="pastille" lang="zh-CN">${e.nom} <b>HSK ${niv}</b></span>
      <span class="pastille">${i + 1} / ${pose.length} · ${bons} ✓</span>
    </div>
    <div class="jauge fine"><i style="width:${Math.round((i / pose.length) * 100)}%"></i></div>`;

    const corriger = (juste, donne) => {
      if (juste) bons++;
      $('#suite').hidden = false;
      $('#suite').innerHTML = `
        <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : '✗ Pas tout à fait.'}</p>
        <p class="center">${esc(p.corrige)}</p>
        ${p.say || p.hz ? `<div class="row centre">${sayBtn(p.say || p.hz, '🔊 Réécouter')}</div>` : ''}
        <button class="btn" id="suivant">${i + 1 >= pose.length ? 'Voir le résultat' : 'Suivant'}</button>`;
      $('#suivant').onclick = () => { i++; afficher(); };
      onKey((ev) => { if (ev.key === 'Enter') { ev.preventDefault(); $('#suivant')?.click(); } });
    };

    if (p.kind === 'ordre') {
      let melange = shuffle(p.bouts.map((t, n) => ({ t, n })));
      if (melange.every((m, n) => m.n === n)) melange = melange.reverse();
      const choisis = [];
      app.innerHTML = `${entete}
      <section class="card">
        <small class="carte-genre">${esc(p.type)}</small>
        <p class="sub">${esc(p.consigne)}</p>
        ${p.indice ? `<p class="carte-q">${esc(p.indice)}</p>` : ''}
        <div class="ordre-ligne${p.phrases ? ' phrases' : ''}" id="ordreLigne"></div>
        <div class="ordre-bouts${p.phrases ? ' phrases' : ''}" id="ordreBouts"></div>
        <button class="btn" id="ordreOk" disabled>Vérifier</button>
        <div class="quiz-suite" id="suite" hidden></div>
      </section>`;
      const dessiner = () => {
        $('#ordreLigne').innerHTML = choisis.length
          ? choisis.map((c, n) => `<button class="ordre-bout pris" data-pris="${n}" lang="zh-CN">${esc(c.t)}</button>`).join('')
          : `<span class="sub">Touche ${p.phrases ? 'les phrases' : 'les mots'} dans l’ordre.</span>`;
        $('#ordreBouts').innerHTML = melange.map((m, n) => `<button class="ordre-bout" data-bout="${n}" ${choisis.includes(m) ? 'hidden' : ''} lang="zh-CN">${esc(m.t)}</button>`).join('');
        $('#ordreOk').disabled = choisis.length !== p.bouts.length;
        $$('[data-bout]').forEach((b) => (b.onclick = () => { choisis.push(melange[+b.dataset.bout]); dessiner(); }));
        $$('[data-pris]').forEach((b) => (b.onclick = () => { choisis.splice(+b.dataset.pris, 1); dessiner(); }));
      };
      dessiner();
      $('#ordreOk').onclick = () => {
        const donne = choisis.map((c) => c.t).join('');
        $$('.ordre-bout').forEach((b) => (b.disabled = true));
        $('#ordreOk').hidden = true;
        corriger(donne === p.bonne, donne);
      };
      return;
    }

    app.innerHTML = `${entete}
    <section class="card quiz">
      <small class="carte-genre">${esc(p.type)}</small>
      <p class="sub">${esc(p.consigne)}</p>
      ${p.muet ? '<p class="hsk-haut-parleur">🔊</p>' : ''}
      ${p.hz ? `<div class="center">${HZ(p.hz, 'moyen')}</div>` : ''}
      ${p.sous ? `<p class="sub center">${esc(p.sous)}</p>` : ''}
      ${p.ecrit ? `<p class="carte-q">${esc(p.ecrit)}</p>` : ''}
      <div class="opts">
        ${p.opts.map((o, n) => `<button class="opt" data-o="${esc(o)}"><b>${n + 1}</b><span class="${p.chinois ? 'hz moyen' : ''}" ${p.chinois ? 'lang="zh-CN"' : ''}>${esc(o)}</span></button>`).join('')}
      </div>
      <div class="quiz-suite" id="suite" hidden></div>
    </section>`;
    if (p.auto) later(() => (p.say2 ? speak(p.say).then(() => speak(p.say2)) : speak(p.say)), 400);
    $$('.opt').forEach((b) => (b.onclick = () => {
      const juste = b.dataset.o === p.bonne;
      $$('.opt').forEach((x) => {
        x.disabled = true;
        if (x.dataset.o === p.bonne) x.classList.add('juste');
        else if (x === b) x.classList.add('faux');
      });
      if (p.mot) noter(p.mot, juste);
      corriger(juste, b.dataset.o);
    }));
    onKey((ev) => { const n = +ev.key; if (n >= 1 && n <= p.opts.length) $$('.opt')[n - 1]?.click(); });
  };

  afficher();
}
routes.entrainement = hskEntrainement;
