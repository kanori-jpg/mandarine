'use strict';
/* ============ À l'oreille ============
   La page « Chercher » donne un document à balayer des yeux. Celle-ci ne donne rien à voir :
   un lieu, un haut-parleur, et une annonce qui passe. Le chinois n'apparaît qu'une fois la
   réponse donnée — avant, il n'y a que l'oreille.

   On peut réécouter autant qu'on veut, et plus lentement : ce n'est pas un piège de vitesse.
   Mais on ne répond qu'une fois, parce qu'une annonce de gare ne se répète pas pour vous.

   Le contenu est dans annonces.js. */

const ECOUTE_TOUR = 6; // le nombre d'annonces dans une manche
const annonceComprise = (a) => !!(S.annonces[a.id] || {}).comprise;

let ecManche = null, ecPas = 0, ecJustes = 0, ecEcoutes = 0, ecRepondu = false;

// On tire d'abord parmi celles qu'on n'a pas encore comprises : inutile de réentendre
// six fois celle qu'on connaît par cœur.
function tirerEcoute() {
  const neuves = ANNONCES.filter((a) => !annonceComprise(a));
  const fond = neuves.length >= ECOUTE_TOUR ? neuves : ANNONCES;
  return pick(fond, Math.min(ECOUTE_TOUR, fond.length));
}

function ecouterPage() {
  ecManche = null;
  const comprises = ANNONCES.filter(annonceComprise).length;
  app.innerHTML = `
  <a class="retour" href="#/documents">← Dans la vraie vie</a>
  <h2>À l’oreille <span lang="zh-CN" class="h2-zh">听一听</span></h2>
  <p class="sub">Un haut-parleur de gare ne montre rien et ne se répète pas. Ici non plus : une annonce passe, et il faut en retenir ce qui vous concerne — une porte, une heure, un code.</p>
  <section class="card">
    <p class="sub">${comprises} / ${ANNONCES.length} annonce${comprises > 1 ? 's' : ''} comprise${comprises > 1 ? 's' : ''} · +3 XP chacune</p>
    <div class="jauge"><i style="width:${Math.round((comprises / ANNONCES.length) * 100)}%"></i></div>
  </section>
  <section class="card mt centre">
    <p class="ec-grand">🔊</p>
    <p>${ECOUTE_TOUR} annonces. Pour chacune : le lieu où vous êtes, le son, et une question.</p>
    <p class="sub">Réécoutez autant que vous voulez, et plus lentement si besoin — mais on ne répond qu’une fois. Le chinois ne s’affiche qu’après.</p>
    <div class="row centre mt"><button class="btn" id="ecGo">▶ Commencer</button></div>
  </section>`;
  $('#ecGo').onclick = lancerEcoute;
}
routes.ecouter = ecouterPage;

function lancerEcoute() {
  ecManche = tirerEcoute();
  ecPas = 0; ecJustes = 0; ecEcoutes = 0;
  poserEcoute();
}

function poserEcoute() {
  const a = ecManche[ecPas];
  ecRepondu = false;
  // tant qu'on n'a pas répondu, la bulle « 🚩 Mal prononcé ? » dirait le texte tout haut
  window.sansBulleSon = true;
  app.innerHTML = `
  <p class="ec-compte">Annonce ${ecPas + 1} sur ${ecManche.length}</p>
  <section class="card centre ec-scene">
    <p class="ec-lieu"><span class="ec-em">${a.emoji}</span> ${esc(a.lieu)}</p>
    <div class="ec-ondes" id="ecOndes" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="row centre ec-boutons">
      <button class="btn" id="ecJouer">▶ Écouter l’annonce</button>
      <button class="btn ghost petit" id="ecLent">🐢 Plus lentement</button>
    </div>
    <p class="sub" id="ecCompteur"></p>
  </section>
  <section class="card mt">
    <p class="doc-q">${esc(a.q)}</p>
    <div class="choix">${a.choix.map((c, i) => `<button class="btn ghost" data-ec="${i}">${esc(c)}</button>`).join('')}</div>
  </section>
  <div id="ecApres"></div>
  ${barreMot()}`;

  const compteur = $('#ecCompteur');
  const ondes = $('#ecOndes');
  const jouer = (vitesse) => {
    ecEcoutes += 1;
    compteur.textContent = ecEcoutes === 1 ? '1 écoute' : `${ecEcoutes} écoutes`;
    ondes.classList.add('en-cours');
    $('#ecJouer').textContent = '↻ Réécouter';
    speak(a.hz, vitesse).then(() => ondes.classList.remove('en-cours'));
  };
  $('#ecJouer').onclick = () => jouer(1);
  $('#ecLent').onclick = () => jouer(LENT);
  jouer(1); // la première écoute part toute seule, comme une annonce qu'on n'a pas demandée

  $$('[data-ec]').forEach((b) => (b.onclick = () => {
    if (ecRepondu) return;
    ecRepondu = true;
    const bon = Number(b.dataset.ec) === a.bonne;
    $$('[data-ec]').forEach((x) => {
      x.disabled = true;
      x.classList.toggle('juste', Number(x.dataset.ec) === a.bonne);
    });
    b.classList.toggle('faux', !bon);
    if (bon) {
      ecJustes += 1;
      const etat = S.annonces[a.id] || (S.annonces[a.id] = {});
      if (!etat.comprise) { etat.comprise = true; etat.date = dayKey(); }
      addXP(3); save(); majRail();
    }
    montrerAnnonce(a, bon);
  }));
}

// Ce qu'on n'avait pas le droit de voir : le texte, son pinyin, sa traduction, ses mots.
function montrerAnnonce(a, bon) {
  window.sansBulleSon = false;
  const dico = dicoHistoire(a.mots);
  const dernier = ecPas + 1 >= ecManche.length;
  $('#ecApres').innerHTML = `
  <p class="hist-verdict centre ${bon ? 'bon' : 'faux'}">${bon ? '✅ C’est ça. <b>+3 XP</b>' : '❌ Pas celle-là — réécoute-la, elle le disait.'}</p>
  <section class="card mt hist-texte ec-texte">
    <div class="hist-ph">
      <button class="say hist-say" data-say="${esc(a.hz)}" title="Réécouter">🔊</button>
      <div class="hist-corps">
        <p class="hz hist-hz" lang="zh-CN">${phraseEnMots(a.hz, dico)}</p>
        <p class="hist-py">${PY(a.py)}</p>
        <p class="hist-fr">${esc(a.fr)}</p>
      </div>
    </div>
    <p class="doc-note">💡 ${esc(a.note)}</p>
  </section>
  <section class="card mt">
    <h3>${a.mots.length > 1 ? 'Les mots' : 'Le mot'} de l’annonce</h3>
    <div class="dico">
      ${a.mots.map(([hz, py, fr]) => `<button class="dico-case" data-mot="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}
    </div>
  </section>
  <div class="row centre mt">
    <button class="btn" id="ecSuite">${dernier ? 'Voir le résultat' : 'Annonce suivante →'}</button>
  </div>`;
  dicoCourant = dico;
  $('#ecSuite').onclick = () => { ecPas += 1; if (dernier) finEcoute(); else poserEcoute(); };
  $('#ecApres').scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function finEcoute() {
  const toutes = ecJustes === ecManche.length;
  if (toutes) { addXP(6); save(); confetti(); verifierBadges(); }
  const comprises = ANNONCES.filter(annonceComprise).length;
  app.innerHTML = `
  <a class="retour" href="#/documents">← Dans la vraie vie</a>
  <section class="card centre">
    <p class="ec-grand">${toutes ? '👂' : '🔊'}</p>
    <h2>${ecJustes} sur ${ecManche.length}</h2>
    <p class="sub">${ecEcoutes} écoute${ecEcoutes > 1 ? 's' : ''} en tout${toutes ? ' · la manche entière' : ''}</p>
    ${toutes ? '<p><b>+6 XP</b> de plus</p>' : ''}
    <p class="sub">${comprises} / ${ANNONCES.length} annonces comprises</p>
    <div class="jauge"><i style="width:${Math.round((comprises / ANNONCES.length) * 100)}%"></i></div>
    <div class="row centre mt">
      <button class="btn" id="ecEncore">↻ Encore</button>
      <a class="btn ghost" href="#/documents">Les documents</a>
    </div>
  </section>
  <p class="sub centre mt">Le nombre d’écoutes est la vraie mesure : il baisse tout seul, avec les semaines.</p>`;
  $('#ecEncore').onclick = lancerEcoute;
}
