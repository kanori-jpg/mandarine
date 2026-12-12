/* ============ Ce qu'on confond ============

   Le site comptait les fautes et jetait les réponses. Or c'est la réponse donnée qui porte
   l'information : répondre « vendre » pour 买, ce n'est pas que le mot est difficile, c'est
   que 买 et 卖 se ressemblent. Un compteur par mot dit « celui-là résiste » ; une paire dit
   « voilà ce qu'il faut démêler », et une confusion ne se défait qu'en travaillant les deux
   ensemble, jamais l'un après l'autre.

   La paire est rangée sans ordre (les deux hanzi triés, joints par une barre) parce que
   confondre 买 avec 卖 et 卖 avec 买 est un seul phénomène, pas deux.

   Elle s'efface comme elle s'est écrite : chaque fois que la discrimination est juste, le
   compteur descend d'un, et la paire disparaît à zéro. Ce n'est pas une liste de hontes, c'est
   une file d'attente — si elle est vide, c'est que le travail est fait.

   Ça ne marche que là où il y a un choix à faire : le quiz et le chrono. Les cartes, elles,
   s'auto-évaluent — on retourne la carte et on dit « je savais » ou « à revoir » —, donc il
   n'y a aucune mauvaise réponse à enregistrer. Le site ne peut nommer que ce qu'on lui a
   montré. */

const CONF_MAX = 6;     // paires montrées
const CONF_SERIE = 8;   // questions d'une séance

const confTable = () => (S.confusions || (S.confusions = {}));
const confCle = (a, b) => [a, b].sort().join('|');

// Le choix donné est un sens, un hanzi ou un pinyin selon la question : on cherche dans les
// trois champs plutôt que de demander à l'appelant de dire lequel.
const motParValeur = (v) => (typeof v !== 'string' ? null
  : WORDS.find((w) => w.fr === v) || WORDS.find((w) => w.hz === v) || WORDS.find((w) => w.py === v) || null);

function confNoter(hzBon, choix) {
  const autre = motParValeur(choix);
  if (!autre || !hzBon || autre.hz === hzBon || !motDe(hzBon)) return;
  const t = confTable();
  const cle = confCle(hzBon, autre.hz);
  t[cle] = (t[cle] || 0) + 1;
  save();
}

// Une discrimination réussie efface une occurrence. La paire s'en va à zéro.
function confOublier(hzA, hzB) {
  const t = confTable();
  const cle = confCle(hzA, hzB);
  if (!t[cle]) return;
  t[cle] -= 1;
  if (t[cle] <= 0) delete t[cle];
  save();
}

// On ne garde que les paires dont les deux mots existent encore et ont été rencontrées : une
// paire dont un mot n'est pas encore au programme n'a rien à dire (voir rencontres.js).
function confPaires(n = CONF_MAX) {
  const vus = typeof rencontres === 'function' ? rencontres() : null;
  return Object.entries(confTable())
    .map(([cle, fois]) => {
      const [x, y] = cle.split('|');
      return { a: motDe(x), b: motDe(y), fois };
    })
    .filter((p) => p.a && p.b && (!vus || (vus.has(p.a.hz) && vus.has(p.b.hz))))
    .sort((p, q) => q.fois - p.fois)
    .slice(0, n);
}

/* Le bloc de « Mes progrès ». Il ne paraît que s'il y a quelque chose à démêler. */
function confBloc() {
  const paires = confPaires();
  if (!paires.length) return '';
  return `
  <section class="card mt">
    <h3>Ce que tu confonds</h3>
    <p class="sub">Pas les mots qui résistent — les paires que tu prends l'une pour l'autre. Les travailler ensemble est la seule façon de les démêler.</p>
    <div class="conf-liste">
      ${paires.map((p) => `
      <div class="row entre conf-paire">
        <span>${HZ(p.a.hz, 'moyen', p.a.py)} <b>${esc(p.a.fr)}</b></span>
        <span class="sub">⇄</span>
        <span>${HZ(p.b.hz, 'moyen', p.b.py)} <b>${esc(p.b.fr)}</b></span>
      </div>`).join('')}
    </div>
    <div class="row centre"><a class="btn" href="#/confusions">Les démêler</a></div>
  </section>`;
}

/* La séance. Deux options seulement, les deux membres de la paire : c'est la discrimination
   qu'on travaille, pas la reconnaissance, donc tout autre leurre serait une aide. */
function confusions() {
  const paires = confPaires();
  if (!paires.length) {
    app.innerHTML = `<section class="card center">
      <p class="grand-em">🧶</p><h2>Rien à démêler</h2>
      <p class="sub">Le site note les paires que tu prends l'une pour l'autre au quiz et au chrono. Il n'en a aucune pour l'instant.</p>
      <div class="row centre"><a class="btn" href="#/progres">Mes progrès</a><a class="btn ghost" href="#/jeux">Les jeux</a></div>
    </section>`;
    return;
  }
  // On tire des questions en alternant qui est montré, pour qu'aucune paire ne se devine
  // à l'ordre : la réponse ne doit jamais être « c'est toujours la première ».
  const questions = shuffle(paires.flatMap((p) => [
    { montre: p.a, autre: p.b }, { montre: p.b, autre: p.a },
    { montre: p.a, autre: p.b }, { montre: p.b, autre: p.a },
  ])).slice(0, CONF_SERIE);
  let i = 0, bons = 0;
  const afficher = () => {
    if (i >= questions.length) {
      const reste = confPaires().length;
      app.innerHTML = `<section class="card center">
        <p class="grand-em">${bons === questions.length ? '🧵' : '🧶'}</p>
        <h2>Séance finie</h2>
        <p>${bons} / ${questions.length} du premier coup.</p>
        <p class="sub">${reste ? `${reste} paire${reste > 1 ? 's' : ''} encore à démêler.` : 'Plus aucune paire en attente.'}</p>
        <div class="row centre"><a class="btn" href="#/progres">Mes progrès</a>${reste ? '<button class="btn ghost" id="encore">Encore</button>' : ''}</div>
      </section>`;
      if ($('#encore')) $('#encore').onclick = confusions;
      addXP(bons * 3);
      majRail();
      return;
    }
    const q = questions[i];
    const opts = shuffle([q.montre, q.autre]);
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="#/progres">← Mes progrès</a>
      <span class="pastille">${i + 1} / ${questions.length}</span>
    </div>
    <section class="card quiz">
      <small class="carte-genre">Lequel des deux ?</small>
      <div class="quiz-q">${HZ(q.montre.hz, 'grand', q.montre.py)}</div>
      <div class="opts">
        ${opts.map((o, n) => `<button class="opt" data-hz="${esc(o.hz)}"><b>${n + 1}</b><span>${esc(o.fr)}</span></button>`).join('')}
      </div>
      <div class="quiz-suite" id="suite" hidden></div>
    </section>`;
    const repondre = (btn) => {
      const juste = btn.dataset.hz === q.montre.hz;
      $$('.opt').forEach((b) => {
        b.disabled = true;
        if (b.dataset.hz === q.montre.hz) b.classList.add('juste');
        else if (b === btn) b.classList.add('faux');
      });
      if (juste) { bons++; confOublier(q.montre.hz, q.autre.hz); }
      else confNoter(q.montre.hz, q.autre.fr);
      S.stats.q++; if (juste) S.stats.ok++; save();
      $('#suite').hidden = false;
      $('#suite').innerHTML = `
        <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : `✗ C'était : ${esc(q.montre.fr)}`}</p>
        <div class="row centre">${HZ(q.montre.hz, 'moyen', q.montre.py)} ${PY(q.montre.py)} <b>${esc(q.montre.fr)}</b> ${sayBtn(q.montre.hz)}</div>
        <div class="row centre">${HZ(q.autre.hz, 'moyen', q.autre.py)} ${PY(q.autre.py)} <b>${esc(q.autre.fr)}</b> ${sayBtn(q.autre.hz)}</div>
        <button class="btn" id="suivant">${i + 1 >= questions.length ? 'Voir le résultat' : 'Suivant'}</button>`;
      speak(q.montre.hz);
      $('#suivant').onclick = () => { i++; afficher(); };
      onKey((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#suivant')?.click(); } });
    };
    $$('.opt').forEach((b) => (b.onclick = () => repondre(b)));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= 2) $$('.opt')[n - 1]?.click(); });
  };
  afficher();
}
routes.confusions = confusions;
