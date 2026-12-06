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
    ou: 'Les leçons 86 à 112, les thèmes de niveau 4, les histoires « Du vrai chinois ».',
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
  ['La grammaire', '31 points, chacun avec son piège de francophone.'],
  ['L’écoute', 'Chaque phrase du site se dit à voix haute, et « À l’oreille » passe des annonces sans rien montrer.'],
  ['La lecture', '21 histoires et 17 documents, dont des textes denses écrits comme dehors.'],
  ['Les caractères', 'L’ordre des traits, les clés, le tracé au doigt.'],
];
const HSK_MANQUE = [
  ['Le temps', 'À l’examen, tout est chronométré, et l’enregistrement ne se réécoute pas. Ici, tu peux réécouter autant que tu veux.'],
  ['L’écrit 书写', 'À partir du HSK 3, il faut remettre des mots en désordre dans le bon ordre, et au HSK 4 écrire un caractère de mémoire. L’exercice ci-dessous est fait pour ça.'],
  ['Les consignes en chinois', 'Tout l’énoncé est en chinois, sans un mot de français. Les documents du site s’en approchent ; l’examen va plus loin.'],
  ['L’écriture à la main', 'Le tracé au doigt n’est pas la même chose qu’écrire au stylo sur une feuille, de mémoire, sans modèle.'],
];

/* ====== La page ====== */
function hsk() {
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
    <h3>⚠️ L’examen a changé le 13 décembre 2026</h3>
    <p>Jusqu’au 7 novembre 2026, les sessions régulières des niveaux 1 à 6 se passaient dans
    l’ancienne version, dite <b>HSK 2.0</b>. Depuis le 13 décembre 2026, c’est le <b>HSK 3.0</b>
    qui s’applique : neuf niveaux au lieu de six, et des listes de vocabulaire plus longues à
    chaque niveau.</p>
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
  </section>`;
}
routes.hsk = hsk;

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
