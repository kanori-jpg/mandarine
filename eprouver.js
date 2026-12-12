'use strict';
/* ============ #/eprouver — les mécanismes qui n'ont pas de symptôme ============

   Treizième règle du README : une panne qui n'a pas de symptôme ne sera pas cherchée. Le quiz
   a passé des mois à donner ses XP, afficher ses bonnes réponses et féliciter à la fin, alors
   que son seul effet durable — faire avancer les boîtes de révision — était mort. Tout ce qui
   se voyait marchait. Cette page éprouve ce qui ne se voit pas.

   Elle appelle le vrai code : `noter()`, `addXP()`, `confNoter()`, et pas des imitations. Une
   imitation ne prouve rien (règle 3), on l'a appris en mesurant une classe CSS dans un état
   que l'application ne produit jamais.

   Deux protections, de natures différentes, parce que le vrai code écrit dans la progression
   de la lectrice :

   1. **L'écriture est refusée pendant l'épreuve.** `save()` (app.js:112) est une constante
      qu'on ne peut pas remplacer, mais son seul effet extérieur est un `setItem` sur `KEY` —
      et `Storage.prototype.setItem`, lui, se remplace. On le rend dans un `finally`. Le
      `try/catch` de `save()` avale tout, donc un `setItem` refusé ne casse rien : la fonction
      repart comme si elle avait écrit. Et comme `noter()` mute `S` en mémoire *avant*
      d'appeler `save()`, on observe la vraie boîte qui bouge dans le vrai état sans que rien
      n'atteigne le disque. Refuser l'écriture vaut mieux que sauvegarder puis restaurer :
      restaurer n'est pas atomique, une écriture peut tomber entre les deux, tandis qu'ici il
      n'y a rien à restaurer.
   2. **La page refuse de tourner ailleurs que sur `127.0.0.1`.** Celle-là ne protège plus la
      progression — l'interception le fait mieux et sans dépendre de l'adresse — elle garde le
      cas que l'interception ne voit pas : une épreuve ajoutée plus tard qui écrirait par un
      autre chemin que `save()`. `127.0.0.1` et `localhost` sont deux origines, donc deux
      `localStorage` : le profil y est vide par construction. Deux protections de natures
      différentes valent mieux que deux fois la même.

   Le filtre porte sur `KEY` et pas sur tout : `parcours.js` écrit dans `sessionStorage`, qui
   partage le même `Storage.prototype`, et un blocage général le prendrait aussi.

   Et la mémoire est rendue à la fin (`S = avant`), sinon un `save()` déclenché plus tard par
   un clic figerait sur le disque l'état laissé par les épreuves.

   Le nom : `temoins.js` est pris par les six voix de 《十一楼》, et le vérifier avant d'écrire
   est la quatorzième règle. */

const EP_ORIGINE = '127.0.0.1';

function epSandbox(fn) {
  const avantTexte = localStorage.getItem(KEY);
  const avant = JSON.parse(JSON.stringify(S));
  const vrai = Storage.prototype.setItem;
  let refuses = 0;
  Storage.prototype.setItem = function (k, v) {
    if (k === KEY) { refuses += 1; return undefined; }
    return vrai.call(this, k, v);
  };
  try {
    const dits = fn();
    return { dits, refuses, intact: localStorage.getItem(KEY) === avantTexte };
  } finally {
    Storage.prototype.setItem = vrai;
    S = avant;
  }
}

/* Une épreuve : un nom, ce qu'on attend, ce qu'on obtient. On garde les deux pour que l'échec
   soit lisible sans relire le code. */
const epDit = (liste) => (nom, attendu, obtenu) => liste.push({
  nom, attendu: String(attendu), obtenu: String(obtenu), ok: String(attendu) === String(obtenu),
});

function epCourir() {
  return epSandbox(() => {
    const l = [];
    const dit = epDit(l);
    const mot = WORDS.find((w) => [...w.hz].length <= 2) || WORDS[0];

    /* 1. La boîte avance, et la date suit la boîte. C'est le mécanisme que le quiz ne
          déclenchait pas : tout le site en dépend et rien ne le montre. */
    S.cards[mot.hz] = { box: 0, due: null, vus: 0, ok: 0 };
    const xp0 = S.xp;
    noter(mot, true);
    dit('une bonne réponse fait monter la boîte d’un cran', 1, S.cards[mot.hz].box);
    dit('la carte n’est plus due aujourd’hui', false, isDue(mot));
    dit('et elle revient dans BOITES[1] jours', addDays(BOITES[1]), S.cards[mot.hz].due);
    dit('une bonne réponse donne 4 XP', xp0 + 4, S.xp);

    /* 2. Une faute remet à zéro et se compte. Deux effets, aucun visible. */
    S.cards[mot.hz] = { box: 4, due: '2030-01-01', vus: 9, ok: 7 };
    S.erreurs = S.erreurs || {};
    const fautes0 = S.erreurs[mot.hz] || 0;
    const xp1 = S.xp;
    noter(mot, false);
    dit('une faute remet la boîte à zéro', 0, S.cards[mot.hz].box);
    /* Première épreuve écrite trop vite : j'attendais une carte redevenue due *le jour même*.
       Faux, et c'est le code qui a raison — `noter()` pose toujours `addDays(BOITES[c.box])`,
       donc une faute la ramène demain, pas tout de suite. L'épreuve juste n'est pas « elle
       est due » mais « le délai suit la boîte », ce que personne n'avait écrit nulle part. */
    dit('une faute la ramène dans BOITES[0] jour', addDays(BOITES[0]), S.cards[mot.hz].due);
    dit('la faute est comptée dans S.erreurs', fautes0 + 1, S.erreurs[mot.hz]);
    dit('une faute donne 1 XP', xp1 + 1, S.xp);

    /* 3. Un mot jamais vu est dû : sinon une carte neuve n'apparaîtrait jamais. */
    const neuf = WORDS.find((w) => !S.cards[w.hz]);
    dit('un mot jamais vu est dû', true, neuf ? isDue(neuf) : true);

    /* 4. Les paires confondues s'écrivent et s'effacent (confusions.js). */
    if (typeof confNoter === 'function') {
      const deux = WORDS.filter((w) => w.fr && w.hz !== mot.hz).slice(0, 2);
      S.confusions = {};
      confNoter(deux[0].hz, deux[1].fr);
      dit('une confusion s’enregistre', 1, Object.keys(S.confusions).length);
      confNoter(deux[0].hz, deux[1].fr);
      dit('la même confusion s’accumule', 2, Object.values(S.confusions)[0]);
      confOublier(deux[0].hz, deux[1].hz);
      confOublier(deux[0].hz, deux[1].hz);
      dit('deux discriminations justes l’effacent', 0, Object.keys(S.confusions).length);
    }

    /* 5. Le filtre des rencontres : aucune carte ne sort du lot des mots rencontrés. Panne
          muette par excellence — si le filtre s'ouvrait, on verrait seulement un peu plus de
          vocabulaire, ce qui ressemble à une richesse. */
    if (typeof rencontres === 'function' && typeof cartesDe === 'function') {
      const vus = rencontres();
      const dedans = (hz) => (vus instanceof Set ? vus.has(hz) : !!(vus && vus[hz]));
      dit('aucune carte hors des mots rencontrés', 0, cartesDe(WORDS).filter((w) => !dedans(w.hz)).length);
    }

    /* 6. La série : nulle quand le dernier jour travaillé n'est ni aujourd'hui ni hier. */
    S.lastDay = '2020-01-01'; S.streak = 7;
    dit('une série interrompue retombe à zéro', 0, streakNow());
    S.lastDay = dayKey();
    dit('une série du jour se lit', 7, streakNow());

    /* 7. L'épreuve sur l'épreuve (règle 8). On appelle save() pour de vrai : il doit avoir
          été refusé. Et la dernière doit échouer — une page d'épreuves dont aucune ne peut
          échouer ne prouve rien. */
    save();
    dit('essai : cette épreuve doit échouer', 'échec attendu', 'échec obtenu');
    return l;
  });
}

function eprouver() {
  if (location.hostname !== EP_ORIGINE) {
    app.innerHTML = `<section class="card">
      <h1>Les épreuves ne tournent pas ici</h1>
      <p>Cette page appelle le vrai code du site — <code>noter()</code>, <code>addXP()</code> — pour éprouver des mécanismes dont la panne ne se voit pas. Elle ne tourne donc que sur un profil d’essai.</p>
      <p class="sub">Ouvre le site sur <b>http://${EP_ORIGINE}:8098/#/eprouver</b> plutôt que sur <code>${esc(location.hostname || 'cette adresse')}</code>. Deux adresses sont deux origines, donc deux mémoires : la progression n’y est pas, et il n’y a rien à abîmer.</p>
      <p class="sub">L’écriture est de toute façon refusée pendant l’épreuve. Ce refus-ci garde le cas que l’autre ne verrait pas : une épreuve ajoutée plus tard qui écrirait par un autre chemin.</p>
      <div class="row centre"><a class="btn ghost" href="#/verifier">Le contrôle des contrastes</a></div>
    </section>`;
    return;
  }
  const r = epCourir();
  const l = r.dits;
  const essais = l.filter((x) => x.nom.startsWith('essai'));
  const vrais = l.filter((x) => !x.nom.startsWith('essai'));
  const rates = vrais.filter((x) => !x.ok);
  const temoinOk = essais.length > 0 && essais.every((x) => !x.ok);
  app.innerHTML = `
  <div class="row entre"><a class="retour" href="#/verifier">← Les contrastes</a><span class="pastille">${vrais.length} épreuves</span></div>
  <section class="card">
    <h1>Les mécanismes muets</h1>
    <p class="sub">Ce que le site fait et qui ne se voit pas : les boîtes de révision, les XP, les fautes comptées, les confusions, le filtre des rencontres, la série. Le vrai code est appelé ; l’écriture dans la progression est refusée pendant ce temps.</p>
    ${!temoinOk ? '<p class="mauvais"><b>L’épreuve est fausse :</b> son essai volontairement fautif est passé. Ne pas se fier à ce qui suit.</p>' : ''}
    ${!r.intact ? '<p class="mauvais"><b>Une écriture est passée :</b> la progression enregistrée a changé pendant l’épreuve. À corriger avant tout le reste.</p>' : ''}
    <p class="${rates.length ? 'mauvais' : 'bon'}"><b>${rates.length ? `${rates.length} épreuve${rates.length > 1 ? 's' : ''} en échec` : `Les ${vrais.length} épreuves passent`}</b></p>
    <p class="sub">${r.refuses} écriture${r.refuses > 1 ? 's' : ''} refusée${r.refuses > 1 ? 's' : ''}${r.intact ? ', et la progression enregistrée est intacte' : ''}. Mémoire rendue à la fin.</p>
  </section>

  <section class="card mt">
    <h3>Le relevé</h3>
    ${l.map((x) => {
      const essai = x.nom.startsWith('essai');
      const bon = essai ? !x.ok : x.ok;
      return `<p class="${bon ? 'bon' : 'mauvais'}">${bon ? '✓' : '✗'} ${esc(x.nom)}${bon && !essai ? '' : `<br><small class="sub">attendu ${esc(x.attendu)} · obtenu ${esc(x.obtenu)}</small>`}</p>`;
    }).join('')}
  </section>`;
}
routes.eprouver = eprouver;
