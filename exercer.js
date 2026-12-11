'use strict';
/* ============ S'exercer : la grammaire qui se travaille ============
   Le site a cent points de grammaire, chacun avec son explication, ses trois exemples et son
   piège — et on ne pouvait rien en faire. On lisait, le site notait « point lu », et c'était
   fini : aucune question, rien qui revienne vérifier que ça tient. Le vocabulaire avait sept
   boîtes de répétition espacée ; la grammaire, une case à cocher.

   Rien de neuf n'a été écrit pour autant. Les questions se fabriquent avec ce que chaque point
   porte déjà, de trois façons, et voici ce que chacune couvre :

     · REMETTRE DANS L'ORDRE — un exemple découpé en mots et mélangé, comme l'exercice 书写 de
       la page HSK. Il faut que le découpage donne de trois à huit morceaux et que la phrase
       n'ait pas deux propositions : 93 points sur 100. Les sept qui restent sont les doubles
       connecteurs (虽然…但是, 除了…以外) — leur phrase a une virgule au milieu et se remettrait
       dans l'ordre à tâtons.
     · LE TROU — le petit mot du point retiré de sa phrase, à retrouver parmi quatre. Le mot se
       lit dans le titre du point (« 是 : être ») : 78 points. Les leurres viennent d'abord des
       points de LA MÊME FAMILLE, parce que ce sont les règles qui se disputent la même place :
       sur 我＿好。, proposer 很 contre 都 et 呢 demande la règle, proposer 很 contre 停 ne
       demande rien.
     · LE SENS — la phrase française, et le chinois à reconnaître parmi les trois exemples du
       point. Les leurres viennent du point lui-même : ils illustrent tous la même règle, donc
       il faut lire la phrase et pas deviner la règle. Les 100 points.

   Aucun point n'a moins de deux questions, et 66 peuvent en donner quatre. C'est à remesurer
   après tout ajout dans GRAMMAIRE — la mesure tient en dix lignes, elle est au README.

   S.gram[id] = { box, due, vus, ok }, les mêmes sept boîtes que les cartes. Une séance sans
   faute monte le point d'une boîte, une faute le ramène à la première. S.gramVues (« point
   lu ») ne bouge pas : c'est lui que le parcours regarde, et le défaire aurait fait reculer le
   chemin sous les pieds — la leçon de la remise à zéro des cartes.

   #/exercer/<id>  les questions d'un point
   #/exercer       les points à revoir aujourd'hui, mélangés */

const EXO_PONCT = /[，。！？、：；…]+$/;
const EXO_MAX = 4;    // questions par point
const EXO_SEANCE = 10; // questions par séance mélangée

let EXO_DICO = null;
const exoDico = () => (EXO_DICO || (EXO_DICO = dicoHistoire()));

const exoTable = () => (S.gram || (S.gram = {}));
const exoCarte = (id) => { const t = exoTable(); return (t[id] = t[id] || { box: 0, due: null, vus: 0, ok: 0 }); };
const exoEtat = (id) => exoTable()[id];
// « À revoir » ne vaut que pour un point déjà travaillé : un point jamais ouvert n'est pas en
// retard, il est devant.
const exoDu = (g) => { const c = exoEtat(g.id); return !!c && (!c.due || c.due <= dayKey()); };
const exoDus = () => GRAMMAIRE.filter(exoDu);

/* Le petit mot d'un point se lit dans son titre : « 是 : être », « 了 : c'est fait »,
   « 连…都 ». On prend toutes les suites de caractères chinois du titre. */
const exoMarques = (g) => (g.titre.match(/[一-鿿]+/g) || []);
let EXO_MARQUES = null;
const exoToutesMarques = () => {
  if (!EXO_MARQUES) { EXO_MARQUES = new Set(); GRAMMAIRE.forEach((g) => exoMarques(g).forEach((m) => EXO_MARQUES.add(m))); }
  return EXO_MARQUES;
};

function exoQuestions(g) {
  const dico = exoDico();
  const exs = (g.ex || []).filter((e) => Array.isArray(e) && e[0] && e[2]);
  const ordres = [], autres = [];

  exs.forEach((e) => {
    const hz = e[0].replace(EXO_PONCT, '');
    if (/[，：]/.test(hz)) return;   // deux propositions : l'ordre se trouverait à tâtons
    const bouts = decouper(hz, dico).map((m) => m.t);
    if (bouts.length < 3 || bouts.length > 8) return;
    ordres.push({ genre: 'ordre', titre: 'Remets la phrase dans l’ordre', fr: e[2], hz, py: e[1], bouts });
  });

  // On essaie tous les couples (exemple, petit mot) dans un ordre au hasard et on garde le
  // premier qui a de quoi faire quatre cases : prendre un couple au hasard et abandonner s'il
  // ne donne rien ferait disparaître la question une fois sur deux sur les points qui n'ont
  // qu'un couple possible.
  const couples = shuffle(exs.flatMap((e) => exoMarques(g).filter((m) => e[0].includes(m)).map((m) => [e, m])));
  for (const [e, bonne] of couples) {
    const taille = [...bonne].length;
    /* Les leurres viennent d'abord de la MÊME FAMILLE de points : ce sont les règles qui se
       disputent la même place, et donc les seules tentantes. Sur 我＿法国人。, un leurre tiré
       au hasard du site donne 又 ou 停, que personne n'hésite à écarter ; 很 est la vraie
       faute, celle que le piège du point annonce. On complète ailleurs s'il en manque. */
    const choisir = (liste) => [...new Set(liste)].filter((m) => m !== bonne && [...m].length === taille && !e[0].includes(m));
    const famille = choisir(GRAMMAIRE.filter((x) => x.groupe === g.groupe && x.id !== g.id).flatMap(exoMarques));
    let leurres = pick(famille, 3);
    if (leurres.length < 3) leurres = leurres.concat(pick(choisir([...exoToutesMarques()]).filter((m) => !leurres.includes(m)), 3 - leurres.length));
    if (leurres.length < 2) continue;
    // Le trou est un trait, pas un ＿ pleine chasse : .hz .trou (style.css) le remonte à
    // mi-hauteur et lui donne un em par caractère manquant, donc la phrase garde sa chasse.
    const coupe = e[0].indexOf(bonne);
    autres.push({
      genre: 'trou', titre: 'Quel mot manque ?', fr: e[2], py: e[1], entier: e[0], hz: e[0],
      avant: e[0].slice(0, coupe), apres: e[0].slice(coupe + bonne.length), creux: taille,
      bonne, opts: shuffle([bonne, ...leurres]),
    });
    break;
  }

  if (exs.length >= 3) {
    const e = pick(exs, 1)[0];
    const leurres = exs.filter((x) => x[0] !== e[0]).slice(0, 2).map((x) => x[0]);
    autres.push({ genre: 'sens', titre: 'Laquelle dit ça ?', fr: e[2], py: e[1], entier: e[0], bonne: e[0], opts: shuffle([e[0], ...leurres]) });
  }

  return shuffle([...pick(ordres, 2), ...autres]).slice(0, EXO_MAX);
}

/* ============ La séance ============ */
function serieExo(points, retour, nomRetour) {
  const pose = shuffle(points.flatMap((g) => exoQuestions(g).map((q) => Object.assign({ g }, q)))).slice(0, points.length > 1 ? EXO_SEANCE : EXO_MAX);
  if (!pose.length) { toast('Rien à demander sur ce point.'); location.hash = retour; return; }
  const fautes = {};
  let i = 0, bons = 0;

  const finir = () => {
    // Un point n'est monté d'une boîte que si sa séance est sans faute. Les points qu'on n'a
    // pas eu le temps de voir (la séance est plafonnée) ne sont pas notés.
    const vus = [...new Set(pose.map((q) => q.g.id))];
    vus.forEach((id) => {
      const c = exoCarte(id);
      c.vus++;
      if (fautes[id]) { c.box = 0; } else { c.ok++; c.box = Math.min(BOITES.length - 1, (c.box || 0) + 1); }
      c.due = addDays(BOITES[c.box]);
    });
    save(); majRail();
    addXP(bons * 4);
    if (bons === pose.length) confetti();
    const quand = vus.map((id) => BOITES[exoCarte(id).box]);
    const dans = Math.min(...quand);
    app.innerHTML = `<section class="card center">
      <p class="grand-em">${bons === pose.length ? '🏮' : bons >= pose.length - 1 ? '🌸' : '🌱'}</p>
      <h2>${bons} / ${pose.length}</h2>
      <p class="sub">${bons === pose.length
        ? `Sans faute — ${vus.length > 1 ? 'ces points reviennent' : 'ce point revient'} dans ${dans} jour${dans > 1 ? 's' : ''}.`
        : `${vus.length > 1 ? 'Les points ratés reviennent' : 'Ce point revient'} demain : c’est à ça que servent les boîtes.`}</p>
      <div class="row centre">
        <button class="btn" id="encore">Encore</button>
        <a class="btn ghost" href="${retour}">${esc(nomRetour)}</a>
      </div>
    </section>`;
    $('#encore').onclick = () => serieExo(points, retour, nomRetour);
  };

  const suivant = () => { i++; afficher(); };

  const juger = (juste, q) => {
    if (juste) bons++; else fautes[q.g.id] = true;
    S.stats.q++; if (juste) S.stats.ok++;
    const suite = $('#suite');
    suite.hidden = false;
    suite.innerHTML = `
      <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : `✗ C’était : <b lang="zh-CN">${esc(q.bonne || q.hz)}</b>`}</p>
      <div class="row centre">${HZ(q.entier || q.hz, 'moyen', q.py)} ${sayBtn(q.entier || q.hz)}</div>
      <p class="sub">${PY(q.py)} — ${esc(q.fr)}</p>
      <p class="note"><b>${esc(q.g.titre)}</b> — ${esc(q.g.resume)}</p>
      ${!juste && q.g.piege ? `<p class="note attention">⚠️ ${esc(q.g.piege)}</p>` : ''}
      <button class="btn" id="suivant">${i + 1 >= pose.length ? 'Voir le résultat' : 'Suivant'}</button>`;
    if (!juste) speak(q.entier || q.hz);
    $('#suivant').onclick = suivant;
    onKey((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#suivant')?.click(); } });
  };

  const afficher = () => {
    if (i >= pose.length) return finir();
    const q = pose[i];
    const tete = `
    <div class="row entre">
      <a class="retour" href="${retour}">← ${esc(nomRetour)}</a>
      <span class="pastille">${i + 1} / ${pose.length} · ${bons} ✓</span>
    </div>
    <div class="jauge fine"><i style="width:${Math.round((i / pose.length) * 100)}%"></i></div>`;

    if (q.genre === 'ordre') {
      let melange = shuffle(q.bouts.map((t, n) => ({ t, n })));
      if (melange.every((m, n) => m.n === n)) melange = melange.reverse();
      const choisis = [];
      app.innerHTML = `${tete}
      <section class="card">
        <small class="carte-genre">${esc(q.titre)}</small>
        <p class="carte-q">${esc(q.fr)}</p>
        <div class="ordre-ligne" id="exoLigne"></div>
        <div class="ordre-bouts" id="exoBouts"></div>
        <button class="btn" id="exoOk" disabled>Vérifier</button>
        <div class="quiz-suite" id="suite" hidden></div>
      </section>`;
      const dessiner = () => {
        $('#exoLigne').innerHTML = choisis.length
          ? choisis.map((c, n) => `<button class="ordre-bout pris" data-pris="${n}" lang="zh-CN">${esc(c.t)}</button>`).join('')
          : '<span class="sub">Touche les mots dans l’ordre.</span>';
        $('#exoBouts').innerHTML = melange.map((m, n) => `<button class="ordre-bout" data-bout="${n}" ${choisis.includes(m) ? 'hidden' : ''} lang="zh-CN">${esc(m.t)}</button>`).join('');
        $('#exoOk').disabled = choisis.length !== q.bouts.length;
        $$('[data-bout]').forEach((b) => (b.onclick = () => { choisis.push(melange[+b.dataset.bout]); dessiner(); }));
        $$('[data-pris]').forEach((b) => (b.onclick = () => { choisis.splice(+b.dataset.pris, 1); dessiner(); }));
      };
      dessiner();
      $('#exoOk').onclick = () => {
        $('#exoOk').disabled = true;
        $$('.ordre-bout').forEach((b) => (b.disabled = true));
        juger(choisis.map((c) => c.t).join('') === q.bouts.join(''), q);
      };
      return;
    }

    const question = q.genre === 'trou'
      ? `<p class="carte-q"><span class="hz moyen" lang="zh-CN">${esc(q.avant)}<span class="trou" style="--n:${q.creux}"></span>${esc(q.apres)}</span></p><p class="sub">${esc(q.fr)}</p>`
      : `<p class="carte-q">${esc(q.fr)}</p>`;
    app.innerHTML = `${tete}
    <section class="card quiz">
      <small class="carte-genre">${esc(q.titre)}</small>
      ${question}
      <div class="opts">
        ${q.opts.map((o, n) => `<button class="opt hz-opt" data-o="${esc(o)}"><b>${n + 1}</b><span class="hz moyen" lang="zh-CN">${esc(o)}</span></button>`).join('')}
      </div>
      <div class="quiz-suite" id="suite" hidden></div>
    </section>`;
    $$('.opt').forEach((b) => (b.onclick = () => {
      const juste = b.dataset.o === q.bonne;
      $$('.opt').forEach((x) => { x.disabled = true; if (x.dataset.o === q.bonne) x.classList.add('juste'); else if (x === b) x.classList.add('faux'); });
      juger(juste, q);
    }));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= q.opts.length) $$('.opt')[n - 1]?.click(); });
  };

  afficher();
}

/* ============ Ce que la page de grammaire affiche ============
   Les deux blocs vivent ici et pas dans pages.js : la page de grammaire n'a pas à savoir ce
   qu'est une boîte ni quand un point revient. */

// Au bas d'un point : son état et le bouton.
function exoBloc(g) {
  const c = exoEtat(g.id);
  const du = c && (!c.due || c.due <= dayKey());
  return `
  <section class="card mt center">
    <h3>S’exercer</h3>
    <p class="sub">${c
      ? `Travaillé ${c.vus} fois · boîte ${(c.box || 0) + 1} / ${BOITES.length}${c.due ? ` · ${du ? 'à revoir aujourd’hui' : `revient le ${esc(c.due)}`}` : ''}`
      : 'Deux à quatre questions faites avec les phrases de ce point : remettre dans l’ordre, retrouver le mot qui manque, reconnaître le sens.'}</p>
    <a class="btn" href="#/exercer/${g.id}">${c ? (du ? 'Revoir ce point' : 'Refaire quand même') : 'Commencer'}</a>
  </section>`;
}

// En tête de la liste des cent points.
function exoEntete() {
  const dus = exoDus().length, faits = Object.keys(exoTable()).length;
  if (!faits) {
    return `<section class="card mt">
      <p class="sub">🧩 <b>La grammaire se travaille aussi.</b> Au bas de chaque point, « S’exercer » pose deux à quatre questions faites avec ses propres phrases — et le point revient ensuite au bon moment, comme une carte.</p>
    </section>`;
  }
  return `<section class="card mt"><div class="row entre">
    <b>${dus ? `${dus} point${dus > 1 ? 's' : ''} à revoir` : `${faits} point${faits > 1 ? 's' : ''} travaillé${faits > 1 ? 's' : ''}`}</b>
    <a class="btn${dus ? '' : ' ghost'}" href="#/exercer">${dus ? 'Réviser maintenant' : 'Où j’en suis'}</a>
  </div></section>`;
}

/* ============ La page ============ */
function exercer(id) {
  if (id) {
    const g = GRAMMAIRE.find((x) => x.id === id);
    if (!g) { location.hash = '#/grammaire'; return; }
    return serieExo([g], `#/grammaire/${g.id}`, 'Le point');
  }
  const dus = exoDus();
  if (dus.length) return serieExo(pick(dus, 3), '#/grammaire', 'La grammaire');

  const travailles = Object.keys(exoTable()).length;
  const prochain = GRAMMAIRE.filter((x) => exoEtat(x.id))
    .map((x) => exoEtat(x.id).due).filter(Boolean).sort()[0];
  app.innerHTML = `
  <a class="retour" href="#/grammaire">← La grammaire</a>
  <section class="card center">
    <p class="grand-em">🧩</p>
    <h2>Rien à revoir aujourd’hui</h2>
    <p class="sub">${travailles
      ? `${travailles} point${travailles > 1 ? 's' : ''} travaillé${travailles > 1 ? 's' : ''}${prochain ? ` · le prochain revient le ${esc(prochain)}` : ''}.`
      : 'Ouvre un point de grammaire : le bouton « S’exercer » est au bas de sa page.'}</p>
    <div class="row centre"><a class="btn" href="#/grammaire">Les cent points</a></div>
  </section>`;
}
routes.exercer = exercer;
