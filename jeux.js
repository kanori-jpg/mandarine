'use strict';
/* ============ Les jeux ============ */
const JEUX = [
  { id: 'quiz', em: '❓', nom: 'Le quiz', desc: 'Dix questions, quatre réponses', color: '#3c6fd1' },
  { id: 'tons', em: '🎵', nom: 'Les tons', desc: 'Écouter et reconnaître le ton', color: '#e8a33d' },
  { id: 'memoire', em: '🀄', nom: 'Les paires', desc: 'Retrouver caractère et sens', color: '#3f9b6d' },
  { id: 'chrono', em: '⏱️', nom: 'Le chrono', desc: 'Le plus de mots en 60 secondes', color: '#d94f45' },
  { id: 'clavier', em: '⌨️', nom: 'Écrire le pinyin', desc: 'Taper la prononciation', color: '#8a63d2' },
  { id: 'jour', em: '🔎', nom: 'Le caractère caché', desc: 'Une énigme par jour · +25 XP', color: '#b5538f' },
];
function jeux() {
  app.innerHTML = `
  <h2>Jeux <span lang="zh-CN" class="h2-zh">游戏</span></h2>
  <p class="sub">Cinq façons de retourner le vocabulaire dans tous les sens, et une énigme par jour.</p>
  <div class="grille">
    ${JEUX.map((j) => `<a class="tuile" href="#/${j.id}" style="--c:${j.color}">
      <span class="tuile-em">${j.em}</span>
      <span><b>${esc(j.nom)}</b><small>${esc(j.desc)}</small>
      ${j.id === 'chrono' && S.best.chrono ? `<small class="marques"><i class="marque">record : ${S.best.chrono}</i></small>` : ''}
      ${j.id === 'tons' && S.best.tons ? `<small class="marques"><i class="marque">record : ${S.best.tons} de suite</i></small>` : ''}
      ${j.id === 'memoire' && S.best.memoire ? `<small class="marques"><i class="marque">record : ${S.best.memoire} coups</i></small>` : ''}
      ${j.id === 'jour' && S.jour[dayKey()] ? '<small class="marques"><i class="marque fini">fait aujourd’hui</i></small>' : ''}</span></a>`).join('')}
  </div>
  <section class="card mt">
    <h3>Mes statistiques</h3>
    <p class="sub">${S.stats.quiz} parties · ${S.stats.q} questions · ${S.stats.q ? Math.round((S.stats.ok / S.stats.q) * 100) : 0} % de bonnes réponses</p>
  </section>`;
}
routes.jeux = jeux;

// Quatre propositions, dont la bonne
const options = (bonne, toutes, n = 4) => shuffle([bonne, ...pick(toutes.filter((x) => x !== bonne), n - 1)]);

/* ============ Le quiz ============ */
function quiz(quoi) {
  const lecon = /^lecon-(\d+)$/.exec(quoi || '');
  const l = lecon && LECONS.find((x) => x.id === +lecon[1]);
  let liste, titre, phrases = [];
  if (l) {
    const mots = (l.mots || []).map(([hz, py, fr]) => ({ hz, py, fr, theme: l.theme }));
    liste = [...mots, ...themeWords(l.theme)].filter((w, i, t) => t.findIndex((x) => x.hz === w.hz) === i);
    phrases = l.dialogue.map(([, hz, py, fr]) => ({ hz, py, fr }));
    titre = `Leçon ${l.id} · ${l.titre}`;
  } else {
    liste = quoi ? themeWords(quoi) : WORDS;
    titre = quoi ? themeName(quoi) : 'Tout le vocabulaire';
  }
  if (liste.length < 5) { toast('Pas assez de mots pour un quiz ici.'); location.hash = '#/jeux'; return; }
  const total = l ? 8 : 10;
  const pose = [];
  // Les questions : mélange de reconnaissance, de production, d'écoute et de lecture du pinyin
  const genres = ['hz-fr', 'fr-hz', 'ecoute', 'hz-py'];
  const tirage = shuffle(liste).slice(0, total);
  tirage.forEach((w, i) => {
    const genre = phrases.length && i === total - 1 ? 'phrase' : genres[i % genres.length];
    if (genre === 'phrase') {
      const p = pick(phrases, 1)[0];
      pose.push({ type: 'Comprendre', q: `${HZ(p.hz, 'moyen', p.py)}<p class="sub">Que veut dire cette phrase ?</p>`, say: p.hz, bonne: p.fr, opts: options(p.fr, phrases.map((x) => x.fr)) });
    } else if (genre === 'fr-hz') {
      pose.push({ type: 'Dire', q: `<p class="carte-q">${esc(w.fr)}</p><p class="sub">Comment l’écrit-on ?</p>`, say: w.hz, bonne: w.hz, opts: options(w.hz, liste.map((x) => x.hz)), chinois: true, mot: w });
    } else if (genre === 'ecoute') {
      pose.push({ type: 'Écouter', q: `<button class="btn gold gros" data-say="${esc(w.hz)}">🔊</button><p class="sub">Écoute et choisis le sens</p>`, say: w.hz, bonne: w.fr, opts: options(w.fr, liste.map((x) => x.fr)), auto: true, mot: w });
    } else if (genre === 'hz-py') {
      pose.push({ type: 'Lire', q: `${HZ(w.hz, 'grand')}<p class="sub">Quel est son pinyin ?</p>`, say: w.hz, bonne: w.py, opts: options(w.py, liste.map((x) => x.py)), py: true, mot: w });
    } else {
      pose.push({ type: 'Reconnaître', q: `${HZ(w.hz, 'grand')}<p class="sub">Que veut-il dire ?</p>`, say: w.hz, bonne: w.fr, opts: options(w.fr, liste.map((x) => x.fr)), mot: w });
    }
    pose[pose.length - 1].mot = w;
  });

  let i = 0, bons = 0;
  const afficher = () => {
    if (i >= pose.length) {
      const pct = Math.round((bons / pose.length) * 100);
      S.stats.quiz++; save();
      if (l && pct >= 60 && !S.lecons[l.id]) { S.lecons[l.id] = { fait: dayKey(), score: pct }; save(); addXP(20); toast('📖 Leçon terminée ! +20 XP'); confetti(); }
      app.innerHTML = `<section class="card center">
        <p class="grand-em">${pct === 100 ? '🏮' : pct >= 60 ? '🌸' : '🌱'}</p>
        <h2>${bons} / ${pose.length}</h2>
        <p>${pct === 100 ? 'Sans faute !' : pct >= 60 ? 'C’est acquis.' : 'À revoir tranquillement.'}</p>
        ${l ? `<p class="sub">${S.lecons[l.id] ? 'Leçon validée.' : 'Il faut 60 % pour valider la leçon.'}</p>` : ''}
        <div class="row centre">
          <button class="btn" id="encore">Encore</button>
          ${l ? `<a class="btn ghost" href="#/lecon/${l.id}">Revoir la leçon</a>${S.lecons[l.id] && l.id < LECONS.length ? `<a class="btn ghost" href="#/lecon/${l.id + 1}">Leçon ${l.id + 1} →</a>` : ''}` : '<a class="btn ghost" href="#/jeux">Les jeux</a>'}
        </div>
      </section>`;
      $('#encore').onclick = () => quiz(quoi);
      verifierBadges();
      return;
    }
    const q = pose[i];
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="${l ? `#/lecon/${l.id}` : '#/jeux'}">← ${l ? 'La leçon' : 'Les jeux'}</a>
      <span class="pastille">${i + 1} / ${pose.length} · ${bons} ✓</span>
    </div>
    <p class="sub center">${esc(titre)}</p>
    <div class="jauge fine"><i style="width:${Math.round((i / pose.length) * 100)}%"></i></div>
    <section class="card quiz">
      <small class="carte-genre">${q.type}</small>
      <div class="quiz-q">${q.q}</div>
      <div class="opts">
        ${q.opts.map((o, n) => `<button class="opt" data-o="${esc(o)}"><b>${n + 1}</b><span class="${q.chinois ? 'hz moyen' : q.py ? 'py' : ''}" ${q.chinois ? 'lang="zh-CN"' : ''}>${q.py ? PY(o) : esc(o)}</span></button>`).join('')}
      </div>
      <div class="quiz-suite" id="suite" hidden></div>
    </section>`;
    if (q.auto) later(() => speak(q.say), 300);
    const repondre = (btn) => {
      const choix = btn.dataset.o;
      const juste = choix === q.bonne;
      $$('.opt').forEach((b) => {
        b.disabled = true;
        if (b.dataset.o === q.bonne) b.classList.add('juste');
        else if (b === btn) b.classList.add('faux');
      });
      S.stats.q++; if (juste) S.stats.ok++;
      if (q.mot) noter(q.mot, juste); else addXP(juste ? 3 : 1);
      // La réponse donnée dit ce qu'on confond, pas seulement qu'on s'est trompé.
      if (!juste && q.mot && typeof confNoter === 'function') confNoter(q.mot.hz, choix);
      if (juste) bons++;
      const w = q.mot;
      $('#suite').hidden = false;
      $('#suite').innerHTML = `
        <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : `✗ C’était : ${esc(q.bonne)}`}</p>
        ${w ? `<div class="row centre">${HZ(w.hz, 'moyen', w.py)} ${PY(w.py)} <b>${esc(w.fr)}</b> ${sayBtn(w.hz)}</div>` : `<div class="row centre">${sayBtn(q.say, '🔊 Réécouter')}</div>`}
        <button class="btn" id="suivant">${i + 1 >= pose.length ? 'Voir le résultat' : 'Suivant'}</button>`;
      if (!juste) speak(q.say);
      $('#suivant').onclick = () => { i++; afficher(); };
      onKey((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#suivant')?.click(); } });
    };
    $$('.opt').forEach((b) => (b.onclick = () => repondre(b)));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= q.opts.length) $$('.opt')[n - 1]?.click(); });
  };
  afficher();
}
routes.quiz = quiz;

/* ============ Les tons ============ */
function tons() {
  // Des mots d'une seule syllabe : le ton ne prête pas à confusion
  const simples = WORDS.filter((w) => [...w.hz].length === 1 && syllabes(w.py).filter((s) => s.ton).length === 1 && tonDe(w.py) < 5);
  let serie = 0, record = S.best.tons || 0, w = null;
  const tirer = () => {
    w = pick(simples, 1)[0];
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="#/jeux">← Les jeux</a>
      <span class="pastille">${serie} de suite · record ${record}</span>
    </div>
    <section class="card center">
      <h2>Quel ton entends-tu ?</h2>
      <button class="btn gold gros" data-say="${esc(w.hz)}" id="ecouter">🔊</button>
      <p class="sub">Touche le haut-parleur pour réécouter.</p>
      <div class="tons-choix">
        ${[1, 2, 3, 4].map((n) => `<button class="ton-btn t${n}" data-t="${n}">
          <span class="ton-courbe">${['', '─', '╱', '╰╱', '╲'][n]}</span>
          <b>${n}${n === 1 ? 'ᵉʳ' : 'ᵉ'} ton</b>
          <small>${['', 'plat et haut', 'montant', 'plongeant', 'tombant'][n]}</small>
        </button>`).join('')}
      </div>
      <div id="suite" hidden></div>
    </section>`;
    later(() => speak(w.hz), 300);
    $$('[data-t]').forEach((b) => (b.onclick = () => repondre(+b.dataset.t, b)));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= 4) $$('[data-t]')[n - 1]?.click(); });
  };
  const repondre = (choix, btn) => {
    const bon = tonDe(w.py);
    const juste = choix === bon;
    $$('[data-t]').forEach((b) => { b.disabled = true; if (+b.dataset.t === bon) b.classList.add('juste'); else if (b === btn) b.classList.add('faux'); });
    serie = juste ? serie + 1 : 0;
    if (serie > record) { record = serie; S.best.tons = record; save(); verifierBadges(); }
    addXP(juste ? 2 : 1);
    S.stats.q++; if (juste) S.stats.ok++; save();
    $('#suite').hidden = false;
    $('#suite').innerHTML = `
      <p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : `✗ C’était le ${bon}${bon === 1 ? 'ᵉʳ' : 'ᵉ'} ton`}</p>
      <div class="row centre">${HZ(w.hz, 'grand', w.py)} ${PY(w.py, 'gros')} <b>${esc(w.fr)}</b> ${sayBtn(w.hz)}</div>
      <button class="btn" id="suivant">Un autre</button>`;
    $('#suivant').onclick = tirer;
    onKey((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tirer(); } });
  };
  tirer();
}
routes.tons = tons;

/* ============ Les paires ============ */
function memoire() {
  const mots = pick(WORDS.filter((w) => [...w.hz].length <= 3), 6);
  const cases = shuffle([...mots.map((w) => ({ w, face: 'hz' })), ...mots.map((w) => ({ w, face: 'fr' }))]);
  let ouvertes = [], trouvees = 0, coups = 0;
  const dessiner = () => {
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="#/jeux">← Les jeux</a>
      <span class="pastille">${coups} coup${coups > 1 ? 's' : ''}${S.best.memoire ? ` · record ${S.best.memoire}` : ''}</span>
    </div>
    <p class="sub center">Associe chaque caractère à son sens.</p>
    <div class="memo">
      ${cases.map((c, i) => `<button class="memo-case" data-i="${i}">
        <span class="memo-dos">中</span>
        <span class="memo-face">${c.face === 'hz' ? HZ(c.w.hz, 'moyen', c.w.py) : `<b>${esc(c.w.fr)}</b>`}</span>
      </button>`).join('')}
    </div>`;
    $$('.memo-case').forEach((b) => (b.onclick = () => retourner(+b.dataset.i, b)));
  };
  const retourner = (i, b) => {
    if (b.classList.contains('vue') || ouvertes.length >= 2) return;
    b.classList.add('vue');
    ouvertes.push({ i, b });
    if (cases[i].face === 'hz') speak(cases[i].w.hz);
    if (ouvertes.length < 2) return;
    coups++;
    const [a, c] = ouvertes;
    if (cases[a.i].w === cases[c.i].w && a.i !== c.i) {
      a.b.classList.add('paire'); c.b.classList.add('paire');
      ouvertes = []; trouvees++;
      addXP(3);
      if (trouvees === 6) {
        if (!S.best.memoire || coups < S.best.memoire) { S.best.memoire = coups; save(); toast('🏆 Nouveau record !'); }
        later(() => {
          app.innerHTML = `<section class="card center"><p class="grand-em">🀄</p><h2>Toutes les paires !</h2><p>En ${coups} coups.</p>
          <div class="row centre"><button class="btn" id="encore">Encore</button><a class="btn ghost" href="#/jeux">Les jeux</a></div></section>`;
          $('#encore').onclick = memoire;
          confetti();
        }, 600);
      }
    } else {
      later(() => { a.b.classList.remove('vue'); c.b.classList.remove('vue'); ouvertes = []; $('.pastille').textContent = `${coups} coups`; }, 900);
    }
  };
  dessiner();
}
routes.memoire = memoire;

/* ============ Le chrono ============ */
function chrono() {
  let reste = 60, score = 0, w = null, fini = false;
  const tirer = () => {
    w = pick(WORDS, 1)[0];
    const opts = options(w.fr, WORDS.map((x) => x.fr));
    $('#zone').innerHTML = `
      ${HZ(w.hz, 'grand', S.sansPinyin ? '' : w.py)}
      ${S.sansPinyin ? '' : PY(w.py)}
      <div class="opts">${opts.map((o, n) => `<button class="opt" data-o="${esc(o)}"><b>${n + 1}</b><span>${esc(o)}</span></button>`).join('')}</div>`;
    $$('.opt').forEach((b) => (b.onclick = () => {
      const juste = b.dataset.o === w.fr;
      b.classList.add(juste ? 'juste' : 'faux');
      if (juste) { score++; addXP(1); } else {
        S.erreurs[w.hz] = (S.erreurs[w.hz] || 0) + 1; reste = Math.max(1, reste - 3);
        if (typeof confNoter === 'function') confNoter(w.hz, b.dataset.o);
      }
      S.stats.q++; if (juste) S.stats.ok++;
      $('#score').textContent = `${score} ✓`;
      later(tirer, juste ? 120 : 500);
    }));
    onKey((e) => { const n = +e.key; if (n >= 1 && n <= 4) $$('.opt')[n - 1]?.click(); });
  };
  app.innerHTML = `
  <div class="row entre">
    <a class="retour" href="#/jeux">← Les jeux</a>
    <span class="pastille" id="score">0 ✓</span>
  </div>
  <section class="card center">
    <div class="chrono-barre"><i id="barre" style="width:100%"></i></div>
    <p class="sub"><b id="minuteur">60</b> secondes · une erreur coûte 3 secondes${S.best.chrono ? ` · record ${S.best.chrono}` : ''}</p>
    <div id="zone"></div>
  </section>`;
  tirer();
  every(() => {
    if (fini) return;
    reste--;
    $('#minuteur').textContent = reste;
    $('#barre').style.width = `${(reste / 60) * 100}%`;
    if (reste <= 0) {
      fini = true; cleanup();
      S.stats.quiz++;
      if (score > (S.best.chrono || 0)) { S.best.chrono = score; toast('🏆 Nouveau record !'); confetti(); }
      save(); verifierBadges();
      app.innerHTML = `<section class="card center"><p class="grand-em">⏱️</p><h2>${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''}</h2>
      <p class="sub">Record : ${S.best.chrono}</p>
      <div class="row centre"><button class="btn" id="encore">Encore</button><a class="btn ghost" href="#/jeux">Les jeux</a></div></section>`;
      $('#encore').onclick = chrono;
    }
  }, 1000);
}
routes.chrono = chrono;

/* ============ Écrire le pinyin ============ */
function clavier() {
  const liste = WORDS.filter((w) => [...w.hz].length <= 3);
  let i = 0, bons = 0, w = null;
  const total = 10;
  const tirer = () => {
    if (i >= total) {
      app.innerHTML = `<section class="card center"><p class="grand-em">⌨️</p><h2>${bons} / ${total}</h2>
      <div class="row centre"><button class="btn" id="encore">Encore</button><a class="btn ghost" href="#/jeux">Les jeux</a></div></section>`;
      $('#encore').onclick = clavier;
      S.stats.quiz++; save();
      return;
    }
    w = pick(liste, 1)[0];
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="#/jeux">← Les jeux</a>
      <span class="pastille">${i + 1} / ${total} · ${bons} ✓</span>
    </div>
    <section class="card center">
      <small class="carte-genre">Écrire le pinyin</small>
      ${HZ(w.hz, 'enorme')}
      <p class="sub">${esc(w.fr)}</p>
      <p>Tape le pinyin, sans les accents de ton (« nihao » pour 你好).</p>
      <div class="row centre">
        <input id="saisie" class="saisie" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="pinyin…">
        <button class="btn" id="valider">Valider</button>
      </div>
      <div id="suite" hidden></div>
    </section>`;
    const champ = $('#saisie');
    champ.focus();
    const valider = () => {
      const mis = sansAccents(champ.value.trim()).replace(/[\s'’-]/g, '');
      const attendu = sansAccents(w.py).replace(/[\s'’-]/g, '');
      const juste = mis === attendu;
      if (juste) bons++;
      S.stats.q++; if (juste) S.stats.ok++;
      noter(w, juste);
      champ.disabled = true;
      $('#valider').disabled = true;
      $('#suite').hidden = false;
      $('#suite').innerHTML = `<p class="${juste ? 'bon' : 'mauvais'}">${juste ? '✓ Juste !' : '✗ Presque…'}</p>
        <div class="row centre">${PY(w.py, 'gros')} ${sayBtn(w.hz)}</div>
        <button class="btn" id="suivant">${i + 1 >= total ? 'Voir le résultat' : 'Suivant'}</button>`;
      speak(w.hz);
      $('#suivant').onclick = () => { i++; tirer(); };
      onKey((e) => { if (e.key === 'Enter') { e.preventDefault(); $('#suivant')?.click(); } });
    };
    $('#valider').onclick = valider;
    champ.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); valider(); } };
  };
  tirer();
}
routes.clavier = clavier;

/* ============ Le caractère caché ============ */
function jour() {
  const auj = dayKey();
  const graine = [...auj].reduce((a, c) => a + c.charCodeAt(0), 0);
  const simples = WORDS.filter((w) => [...w.hz].length === 1);
  const w = simples[graine % simples.length];
  const fait = S.jour[auj];
  const indices = [
    `Il se prononce sur le ${tonDe(w.py)}${tonDe(w.py) === 1 ? 'ᵉʳ' : 'ᵉ'} ton.`,
    `Il appartient au thème « ${themeName(w.theme)} ».`,
    `Son pinyin commence par « ${sansAccents(w.py)[0]} ».`,
  ];
  let vus = fait ? 3 : 0;
  const opts = (() => {
    const autres = pick(simples.filter((x) => x !== w), 7);
    return shuffle([w, ...autres]);
  })();
  const dessiner = (termine) => {
    app.innerHTML = `
    <a class="retour" href="#/jeux">← Les jeux</a>
    <section class="card center">
      <small class="carte-genre">Le caractère caché · ${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</small>
      <p class="grand-em">🔎</p>
      <h2>${esc(w.fr)}</h2>
      <p class="sub">Lequel de ces caractères veut dire cela ?</p>
      <div class="indices">
        ${indices.map((t, n) => `<div class="indice${n < vus ? ' vu' : ''}">${n < vus ? esc(t) : `<button class="btn ghost petit" data-indice="${n}">Indice ${n + 1} (−5 XP)</button>`}</div>`).join('')}
      </div>
      <div class="opts huit">
        ${opts.map((o) => `<button class="opt hz-opt${termine ? ' fini' : ''}" data-o="${esc(o.hz)}" ${termine ? 'disabled' : ''}><span class="hz grand" lang="zh-CN">${esc(o.hz)}</span></button>`).join('')}
      </div>
      <div id="suite" ${termine ? '' : 'hidden'}>
        ${termine ? `<div class="row centre">${HZ(w.hz, 'grand', w.py)} ${PY(w.py, 'gros')} <b>${esc(w.fr)}</b> ${sayBtn(w.hz)}</div>
        <p class="sub">${fait ? `Trouvé aujourd’hui${fait.coups ? ` en ${fait.coups} essai${fait.coups > 1 ? 's' : ''}` : ''}.` : ''}</p>
        <a class="btn" href="#/jeux">Les jeux</a>` : ''}
      </div>
    </section>`;
    $$('[data-indice]').forEach((b) => (b.onclick = () => { vus = Math.max(vus, +b.dataset.indice + 1); addXP(0); S.xp = Math.max(0, S.xp - 5); save(); header(); dessiner(false); }));
    if (termine) return;
    let essais = 0;
    $$('.hz-opt').forEach((b) => (b.onclick = () => {
      essais++;
      if (b.dataset.o === w.hz) {
        S.jour[auj] = { hz: w.hz, coups: essais }; save();
        addXP(25);
        confetti();
        noter(w, essais === 1);
        dessiner(true);
      } else {
        b.classList.add('faux'); b.disabled = true;
      }
    }));
  };
  dessiner(!!fait);
}
routes.jour = jour;
