'use strict';
/* ============ Mon parcours ============
   Le site a cent vingt-quatre leçons, vingt-quatre thèmes de cartes, cent points de
   grammaire, soixante-cinq histoires (plus les quarante-deux épisodes des sept
   feuilletons), les vingt-quatre chapitres du roman, les quinze scènes du récit dont
   on décide, les dix-huit chapitres de l'enquête, dix-sept documents et quatorze
   annonces. C'est beaucoup de portes, et la
   question « je fais quoi, là ? » revient à chaque visite. Le parcours y répond d'une
   seule façon : un chemin dans l'ordre, une étape à la fois.

   Les leçons en sont la colonne vertébrale — elles sont déjà graduées. Le reste est
   semé le long d'elles : un thème de cartes, un point de grammaire, une lecture,
   régulièrement, pour qu'on ne fasse jamais dix dialogues d'affilée.

   Rien de neuf n'est enregistré ici, sauf les contrôles : on lit la progression qui
   existe déjà (S.lecons, S.cards, S.gramVues, S.histoires, S.roman, S.parler,
   S.enquete, S.docs, S.annonces). Donc tout ce qui est fait ailleurs dans le site compte dans le parcours,
   et inversement. */

const PC_SEUIL_THEME = 0.8;  // un thème est acquis quand 80 % de ses mots ont été sus une fois
const PC_CONTENU = 10;       // étapes par palier, avant le contrôle
const PC_Q_NB = 10, PC_Q_SEUIL = 7; // le contrôle : dix questions, sept justes pour passer
const PC_ECOUTES = [5, 10, 14];     // les trois paliers d'annonces comprises

/* Semer une liste le long des leçons. Le 0.6 au lieu de 1 fait tomber le premier
   élément plus tôt : sans lui, on enchaînerait sept leçons avant de voir autre chose. */
const pcSemer = (liste, total) => liste.map((e, k) => ({
  ...e, apres: Math.min(total, Math.max(1, Math.round(((k + 0.6) * total) / liste.length))),
}));

function etapesParcours() {
  const lecons = LECONS.map((l) => ({
    type: 'lecon', id: l.id, em: l.emoji || '📖',
    titre: l.titre, sous: `Leçon ${l.id} · ${l.sous}`, href: `#/lecon/${l.id}`,
  }));
  const themes = THEMES.filter((t) => t.id !== 'mesmots' && t.id !== 'lecons' && t.id !== 'expressions' && t.words.length)
    .map((t) => ({ type: 'theme', id: t.id, em: t.emoji || '🃏', titre: t.name, sous: 'Vocabulaire', href: `#/cartes/${t.id}` }));
  const gram = GRAMMAIRE.map((g) => ({ type: 'grammaire', id: g.id, em: '🧩', titre: g.titre, sous: 'Grammaire', href: `#/grammaire/${g.id}` }));

  // Les lectures alternent : une histoire, un document, une histoire… et de temps en
  // temps une écoute, parce qu'on ne lit pas une annonce, on l'entend.
  const hist = HISTOIRES.map((h) => ({ type: 'histoire', id: h.id, em: h.emoji || '📚', titre: h.titre, sous: 'Histoire', href: `#/histoire/${h.id}` }));
  // Le roman se lit dans l'ordre : ses chapitres gardent le leur, et comme chaque file est
  // étalée sur toute la longueur du chemin, le chapitre 1 tombe au début et le 24 à la fin.
  const chaps = ROMAN.chapitres.map((c) => ({ type: 'chapitre', id: c.n, em: '📕', titre: c.titre, sous: `Le roman · chapitre ${c.n}`, href: `#/roman/${c.n}` }));
  // Les quinze scènes du récit interactif, dans leur ordre à elles. On ne garde qu'une
  // version par numéro : les variantes portent le même titre, et le chemin n'a pas à
  // savoir laquelle le lecteur verra.
  const scns = AVENTURE.scenes
    .filter((sc, k, t) => t.findIndex((x) => x.n === sc.n) === k)
    .map((sc) => ({ type: 'scene', id: sc.n, em: '📣', titre: sc.titre, sous: `À toi de parler · scène ${sc.n}`, href: `#/parler/scene/${sc.n}` }));
  // Les dix-huit chapitres de l'enquête, dans leur ordre à eux — qui est imposé par le
  // livre lui-même, un chapitre ne s'y ouvrant qu'une fois le précédent lu. Le chapitre 19
  // n'y est pas : il vit dans TEMOINS.aveu et ne se gagne pas en marchant.
  const tems = TEMOINS.chapitres.map((c) => ({ type: 'temoin', id: c.n, em: '🕯', titre: c.titre, sous: `L’enquête · chapitre ${c.n}`, href: `#/enquete/ch/${c.n}` }));
  const docs = DOCUMENTS.map((d) => ({ type: 'document', id: d.id, em: d.emoji || '🧾', titre: d.titre, sous: `Dans la vraie vie · ${d.genre}`, href: `#/document/${d.id}` }));
  const ecoutes = PC_ECOUTES.map((seuil, k) => ({
    type: 'ecoute', id: k + 1, seuil, em: '🔊',
    titre: `À l’oreille : ${seuil} annonces comprises`, sous: 'Écouter', href: '#/ecouter',
  }));
  // Mêler les trois files index par index les tasserait : avec 71 histoires pour 17
  // documents, le dernier document tombait aux deux cinquièmes du chemin et toute la
  // fin n'était plus que des histoires. Chaque file est donc étalée sur toute la
  // longueur — un rang entre 0 et 1 par élément, et on trie là-dessus. Les trois
  // écoutes se retrouvent au sixième, à la moitié et aux cinq sixièmes.
  const rang = (liste, k) => (k + 0.5) / liste.length;
  const etaler = (liste) => liste.map((x, k) => ({ ...x, r: rang(liste, k) }));
  const lectures = [...etaler(hist), ...etaler(chaps), ...etaler(scns), ...etaler(tems), ...etaler(docs), ...etaler(ecoutes)]
    .sort((a, b) => a.r - b.r)
    .map(({ r, ...x }) => x);

  const n = lecons.length;
  const semees = [...pcSemer(themes, n), ...pcSemer(gram, n), ...pcSemer(lectures, n)];
  const etapes = [];
  lecons.forEach((l) => {
    etapes.push(l);
    semees.filter((x) => x.apres === l.id).forEach((x) => etapes.push(x));
  });

  // Un contrôle ferme chaque palier de dix étapes : il mélange ce qu'on vient de voir.
  const avecControles = [];
  for (let k = 0; k < etapes.length; k += PC_CONTENU) {
    const num = k / PC_CONTENU + 1, contenu = etapes.slice(k, k + PC_CONTENU);
    avecControles.push(...contenu, {
      type: 'controle', id: num, contenu, em: '📝',
      titre: `Contrôle du palier ${num}`, sous: `${PC_Q_NB} questions sur ce palier`, href: `#/parcours/controle/${num}`,
    });
  }
  return avecControles;
}

// Où en est une étape : { fait, txt, pct }
function etatEtape(e) {
  if (e.type === 'lecon') { const f = !!S.lecons[e.id]; return { fait: f, txt: f ? 'leçon faite' : 'dialogue, mots et test', pct: f ? 1 : 0 }; }
  if (e.type === 'theme') {
    const ws = themeWords(e.id);
    const sus = ws.filter((w) => S.cards[w.hz] && (S.cards[w.hz].box || 0) >= 1).length;
    const but = Math.max(1, Math.ceil(ws.length * PC_SEUIL_THEME));
    return { fait: sus >= but, txt: `${Math.min(sus, but)} / ${but} mots sus`, pct: Math.min(1, sus / but) };
  }
  if (e.type === 'grammaire') { const f = S.gramVues.includes(e.id); return { fait: f, txt: f ? 'point lu' : 'à lire', pct: f ? 1 : 0 }; }
  if (e.type === 'histoire') { const f = !!(S.histoires[e.id] || {}).lu; return { fait: f, txt: f ? 'histoire lue' : 'à lire', pct: f ? 1 : 0 }; }
  if (e.type === 'chapitre') { const f = !!(S.roman[e.id] || {}).lu; return { fait: f, txt: f ? 'chapitre lu' : 'à lire', pct: f ? 1 : 0 }; }
  if (e.type === 'scene') { const f = !!((S.parler || {}).faites || {})[e.id]; return { fait: f, txt: f ? 'scène jouée' : 'à jouer', pct: f ? 1 : 0 }; }
  if (e.type === 'temoin') { const f = !!(((S.enquete || {}).chaps || {})[e.id] || {}).lu; return { fait: f, txt: f ? 'chapitre lu' : 'à lire', pct: f ? 1 : 0 }; }
  if (e.type === 'document') { const f = !!(S.docs[e.id] || {}).fait; return { fait: f, txt: f ? 'document fait' : 'à lire et à comprendre', pct: f ? 1 : 0 }; }
  if (e.type === 'ecoute') {
    const c = ANNONCES.filter((a) => (S.annonces[a.id] || {}).comprise).length;
    return { fait: c >= e.seuil, txt: `${Math.min(c, e.seuil)} / ${e.seuil} annonces`, pct: Math.min(1, c / e.seuil) };
  }
  const p = (S.paliers || {})[e.id];
  return { fait: !!(p && p.reussi), txt: p ? `meilleur score ${p.best}/${PC_Q_NB}` : `il faut ${PC_Q_SEUIL}/${PC_Q_NB}`, pct: p ? Math.min(1, p.best / PC_Q_SEUIL) : 0 };
}

function etatParcours() {
  const etapes = etapesParcours().map((e) => ({ ...e, ...etatEtape(e) }));
  const i = etapes.findIndex((e) => !e.fait);
  const faites = etapes.filter((e) => e.fait).length;
  /* Le jour où le compte a bougé. C'est ce qui permet au programme du jour de cocher « Mon
     parcours » : une étape acquise aujourd'hui, et la case se coche. La toute première fois
     on ne note que le compte, sans la date — sinon un profil déjà bien avancé verrait sa
     case cochée le jour de l'ouverture sans avoir rien fait. Le bandeau rappelle cette
     fonction toutes les secondes et demie : la date est posée presque tout de suite,
     même si on ne repasse pas par l'accueil. */
  if (S.pcFaites == null) { S.pcFaites = faites; save(); }
  else if (faites > S.pcFaites) { S.pcFaites = faites; S.pcJour = dayKey(); save(); }
  return { etapes, courante: i < 0 ? etapes.length : i, faites };
}

/* ============ La page ============ */
const PC_PALIER = PC_CONTENU + 1; // dix étapes et son contrôle

function parcours(sous, n) {
  if (sous === 'controle') return controlePalier(+n);
  const { etapes, courante, faites } = etatParcours();
  const e = etapes[courante];
  const ligne = (x, k) => {
    const ouverte = x.fait || k <= courante;
    const cls = x.fait ? 'fait' : k === courante ? 'courante' : 'fermee';
    const dedans = `<span class="pc-num">${x.fait ? '✓' : k === courante ? '▶' : k + 1}</span>
      <span class="pc-em">${x.em}</span>
      <span class="pc-txt"><small>${esc(x.sous)}</small><b>${esc(x.titre)}</b>${!x.fait && x.pct > 0 ? `<span class="pc-barre"><i style="width:${Math.round(x.pct * 100)}%"></i></span>` : ''}</span>
      <span class="pc-etat">${x.fait ? '' : ouverte ? esc(x.txt) : '🔒'}</span>`;
    return ouverte ? `<a class="pc-etape ${cls}" href="${x.href}">${dedans}</a>` : `<div class="pc-etape ${cls}" aria-disabled="true">${dedans}</div>`;
  };
  const debuts = [];
  for (let k = 0; k < etapes.length; k += PC_PALIER) debuts.push(k);

  app.innerHTML = `
  <section class="card pc-tete">
    <span class="hz pc-tete-hz" lang="zh-CN">我的路</span>
    <h2>Mon parcours</h2>
    <p class="sub">Un chemin dans l’ordre, pour ne plus avoir à choisir : une leçon, puis un thème de cartes, un point de grammaire, une lecture… Chaque étape s’ouvre quand la précédente est acquise, et tout ce que tu fais ailleurs dans le site compte ici.</p>
    <div class="pc-total"><span class="pc-barre grande"><i style="width:${(faites / etapes.length) * 100}%"></i></span><small>${faites} / ${etapes.length} étapes</small></div>
    ${e ? `<a class="pc-suite" href="${e.href}">
        <span class="pc-em">${e.em}</span>
        <span class="pc-suite-txt"><small>Étape ${courante + 1} · ${esc(e.sous)}</small><b>${esc(e.titre)}</b><span>${esc(e.txt)}${e.type === 'theme' ? ' — fais une séance de cartes de ce thème' : ''}</span></span>
        <span class="btn">Continuer →</span></a>`
      : '<p class="pc-bravo">🎉 Tu as fini le parcours en entier. 恭喜 !</p>'}
  </section>
  ${debuts.map((k) => {
    const bout = etapes.slice(k, k + PC_PALIER);
    const fini = bout.every((x) => x.fait), ici = courante >= k && courante < k + PC_PALIER;
    return `<details class="pc-palier${fini ? ' fini' : ''}"${ici ? ' open' : ''}>
      <summary><b>Palier ${k / PC_PALIER + 1}</b><small>${fini ? '✓ terminé' : `${bout.filter((x) => x.fait).length} / ${bout.length}`}</small></summary>
      <div class="pc-liste">${bout.map((x, j) => ligne(x, k + j)).join('')}</div></details>`;
  }).join('')}
  <p class="sub centre mt">Un thème est acquis quand ${Math.round(PC_SEUIL_THEME * 100)} % de ses mots ont été sus au moins une fois dans les cartes. Chaque palier se ferme par un contrôle de ${PC_Q_NB} questions : il en faut ${PC_Q_SEUIL} justes.</p>`;

  const ouvert = courante >= PC_PALIER && $('.pc-palier[open]');
  if (ouvert) later(() => ouvert.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
}
routes.parcours = parcours;

/* ============ Le contrôle de fin de palier ============
   Dix questions tirées de ce que le palier contenait : les mots de ses thèmes et de
   ses leçons, une phrase de chaque point de grammaire, une réplique de ses lectures.
   S.paliers[n] = { best, reussi, date }. La première réussite vaut 20 元 et 30 XP. */

const pcUnique = (arr, cle) => { const vus = new Set(); return arr.filter((x) => { const k = cle(x); if (vus.has(k)) return false; vus.add(k); return true; }); };

// Les mots d'une étape, sous la forme { hz, py, fr }
function pcMots(e) {
  if (e.type === 'theme') return themeWords(e.id);
  const src = e.type === 'lecon' ? LECONS.find((l) => l.id === e.id)
    : e.type === 'histoire' ? HISTOIRES.find((h) => h.id === e.id)
      : e.type === 'chapitre' ? ROMAN.chapitres.find((c) => c.n === e.id)
        : e.type === 'scene' ? AVENTURE.scenes.find((sc) => sc.n === e.id)
          : e.type === 'temoin' ? TEMOINS.chapitres.find((c) => c.n === e.id)
            : e.type === 'document' ? DOCUMENTS.find((d) => d.id === e.id) : null;
  return ((src || {}).mots || []).map(([hz, py, fr]) => ({ hz, py, fr }));
}

// Les phrases d'une lecture, sous la même forme
function pcPhrases(e) {
  if (e.type === 'histoire') return ((HISTOIRES.find((h) => h.id === e.id) || {}).texte || []).filter((l) => l.hz && l.fr);
  if (e.type === 'chapitre') return ((ROMAN.chapitres.find((c) => c.n === e.id) || {}).texte || []).filter((l) => l.hz && l.fr);
  // Pour une scène : ce que les gens te disent — la question du tour, et les réponses
  // que chacune de tes répliques leur arrache. Jamais tes répliques à toi : la question
  // demande ce qu'une phrase veut dire, pas ce que le lecteur a choisi de dire.
  if (e.type === 'scene') {
    const sc = AVENTURE.scenes.find((x) => x.n === e.id) || {};
    return (sc.tours || []).flatMap((t) => [t, ...(t.choix || []).map((c) => c.rep)])
      .filter((l) => l && l.hz && l.fr);
  }
  if (e.type === 'temoin') return ((TEMOINS.chapitres.find((c) => c.n === e.id) || {}).texte || []).filter((l) => l.hz && l.fr);
  if (e.type === 'document') return ((DOCUMENTS.find((d) => d.id === e.id) || {}).blocs || []).filter((b) => b.hz && b.fr);
  if (e.type === 'lecon') return ((LECONS.find((l) => l.id === e.id) || {}).dialogue || []).map(([, hz, py, fr]) => ({ hz, py, fr }));
  return [];
}

function questionsPalier(contenu) {
  const q = [];
  // La grammaire : un exemple de la leçon, à retrouver en chinois
  const gram = contenu.filter((e) => e.type === 'grammaire').map((e) => GRAMMAIRE.find((g) => g.id === e.id)).filter((g) => g && (g.ex || []).length);
  const tousEx = GRAMMAIRE.flatMap((g) => g.ex || []);
  pick(gram, 2).forEach((g) => {
    const [hz, , fr] = g.ex[(Math.random() * g.ex.length) | 0];
    const faux = pick(pcUnique(tousEx.filter((x) => x[0] !== hz), (x) => x[0]), 3).map((x) => x[0]);
    q.push({ cat: `🧩 ${g.titre}`, q: `Comment dit-on « ${esc(fr)} » ?`, ok: hz, opts: [hz, ...faux], hz: true, pourquoi: esc(g.resume || ''), dire: hz });
  });
  // Les lectures : que veut dire cette phrase ?
  pick(contenu.filter((e) => e.type === 'histoire' || e.type === 'chapitre' || e.type === 'scene' || e.type === 'temoin' || e.type === 'document'), 2).forEach((e) => {
    const lignes = pcUnique(pcPhrases(e), (l) => l.fr);
    if (lignes.length < 4) return;
    const l = lignes[(Math.random() * lignes.length) | 0];
    q.push({
      cat: `${e.em} ${e.titre}`, q: `Que veut dire cette phrase ?<br>${HZ(l.hz, '', l.py)} ${sayBtn(l.hz)}`,
      ok: l.fr, opts: [l.fr, ...pick(lignes.filter((x) => x !== l), 3).map((x) => x.fr)], pourquoi: l.py ? PY(l.py) : '', dire: null,
    });
  });
  // Les mots : ceux du palier d'abord, complétés par ceux qu'on a déjà sus
  let mots = pcUnique(contenu.flatMap(pcMots), (w) => w.fr);
  if (mots.length < 8) mots = pcUnique([...mots, ...WORDS.filter((w) => S.cards[w.hz])], (w) => w.fr);
  if (mots.length < 8) mots = pcUnique([...mots, ...WORDS.slice(0, 60)], (w) => w.fr);
  const faux = (w, cle) => pick(pcUnique(mots.filter((x) => x[cle] !== w[cle] && x.fr !== w.fr), (x) => x[cle]), 3).map((x) => x[cle]);
  pick(mots, PC_Q_NB - q.length).forEach((w, i) => {
    const sorte = i % 3;
    if (sorte === 1) q.push({ cat: '🃏 Vocabulaire', q: `Comment dit-on « ${esc(w.fr)} » ?`, ok: w.hz, opts: [w.hz, ...faux(w, 'hz')], hz: true, pourquoi: PY(w.py), dire: w.hz });
    else if (sorte === 2) q.push({ cat: '👂 Écoute', q: `Écoute, puis choisis le sens : ${sayBtn(w.hz, '🔊 Réécouter')}`, ok: w.fr, opts: [w.fr, ...faux(w, 'fr')], pourquoi: `${HZ(w.hz, '', w.py)} ${PY(w.py)}`, auto: w.hz });
    else q.push({ cat: '🃏 Vocabulaire', q: `Que veut dire ${HZ(w.hz, '', w.py)} ${sayBtn(w.hz)} ?`, ok: w.fr, opts: [w.fr, ...faux(w, 'fr')], pourquoi: PY(w.py), dire: null });
  });
  return shuffle(q).slice(0, PC_Q_NB);
}

function controlePalier(n) {
  const e = etapesParcours().find((x) => x.type === 'controle' && x.id === n);
  if (!e) { location.hash = '#/parcours'; return; }
  const file = questionsPalier(e.contenu);
  let i = 0, bonnes = 0;
  const ratees = [];
  const sansBouton = (h) => h.replace(/<button[^>]*>[\s\S]*?<\/button>/g, '');

  const montrer = () => {
    if (i >= file.length) return finir();
    const q = file[i], opts = shuffle(q.opts.slice(0, 4));
    app.innerHTML = `
    <a class="retour" href="#/parcours">← Mon parcours</a>
    <p class="ec-compte">📝 Contrôle du palier ${n} · ${i + 1} sur ${file.length}</p>
    <div class="jauge"><i style="width:${(i / file.length) * 100}%"></i></div>
    <section class="card mt">
      <p class="sub">${esc(q.cat)}</p>
      <p class="doc-q">${q.q}</p>
      <div class="choix">${opts.map((o, j) => `<button class="btn ghost${q.hz ? ' pc-opt-hz' : ''}" data-pc="${j}"${q.hz ? ' lang="zh-CN"' : ''}>${esc(o)}</button>`).join('')}</div>
      <p class="centre mt" id="pcFb"></p>
      <div class="row centre" id="pcSuite"></div>
    </section>`;
    if (q.auto) later(() => speak(q.auto), 300);
    let bloque = false;
    $$('[data-pc]').forEach((b) => (b.onclick = () => {
      if (bloque) return;
      bloque = true;
      const juste = opts[+b.dataset.pc] === q.ok;
      $$('[data-pc]').forEach((x, k) => {
        x.disabled = true;
        if (opts[k] === q.ok) x.classList.add('juste');
        else if (x === b) x.classList.add('faux');
      });
      S.stats.q += 1;
      if (juste) { S.stats.ok += 1; bonnes += 1; } else ratees.push(q);
      save();
      $('#pcFb').innerHTML = `${juste ? '✅ C’est ça.' : `❌ La bonne réponse : <b>${esc(q.ok)}</b>`} ${q.pourquoi || ''}`;
      if (q.dire) speak(q.dire);
      $('#pcSuite').innerHTML = `<button class="btn" id="pcContin">${i + 1 >= file.length ? 'Voir le résultat' : 'Continuer →'}</button>`;
      $('#pcContin').onclick = () => { i += 1; montrer(); };
    }));
  };

  const finir = () => {
    if (!S.paliers) S.paliers = {};
    const avant = S.paliers[n], reussi = bonnes >= PC_Q_SEUIL, premiere = reussi && !(avant && avant.reussi);
    S.paliers[n] = { best: Math.max(bonnes, avant ? avant.best : 0), reussi: reussi || !!(avant && avant.reussi), date: dayKey() };
    S.stats.quiz += 1;
    if (premiere) S.yuan += 20;
    save(); addXP(bonnes * 3 + (premiere ? 30 : 0)); verifierBadges(); header(); majRail();
    if (reussi) confetti();
    const { etapes, courante } = etatParcours();
    const suite = etapes[courante];
    app.innerHTML = `
    <section class="card centre">
      <p class="ec-grand">${reussi ? '🎓' : '💪'}</p>
      <h2>${reussi ? `Palier ${n} réussi` : 'Pas encore'}</h2>
      <p class="score">${bonnes} / ${file.length}</p>
      <p class="sub">${reussi
        ? `${premiere ? '<b>+20 元 et +30 XP</b> de bonus. ' : ''}Le palier suivant est ouvert.`
        : `Il faut ${PC_Q_SEUIL} bonnes réponses. Revois les étapes du palier, puis retente quand tu veux — le contrôle ne se perd pas.`}</p>
      ${ratees.length ? `<div class="pc-ratees"><b>À revoir</b>${ratees.map((q) => `<div class="pc-ratee"><small>${esc(q.cat)}</small><span>${sansBouton(q.auto ? `Écoute : ${esc(q.auto)}` : q.q)}</span><span>→ ${esc(q.ok)}</span></div>`).join('')}</div>` : ''}
      <div class="row centre mt">
        ${reussi && suite ? `<a class="btn" href="${suite.href}">Étape suivante →</a>` : ''}
        <button class="btn ghost" id="pcRefaire">${reussi ? '↻ Refaire' : '↻ Réessayer'}</button>
        <a class="btn ghost" href="#/parcours">Mon parcours</a>
      </div>
    </section>`;
    $('#pcRefaire').onclick = () => controlePalier(n);
  };

  montrer();
}

/* ============ Le bandeau qui suit l'étape ============
   Quand on part du parcours vers une étape, un bandeau reste en bas : il dit où en est
   l'étape, et dès qu'elle est acquise il propose la suivante. Sans lui, on ouvre une
   leçon depuis le parcours et on ne sait plus qu'on y était. */
const PC_SUIVI = 'zhongwen-parcours-suivi';
const pcHref = (h) => (h || '').replace(/^.*#/, '#');

document.addEventListener('click', (ev) => {
  const a = ev.target.closest && ev.target.closest('a[href^="#/"]');
  if (!a) return;
  const href = pcHref(a.getAttribute('href'));
  if (href.startsWith('#/parcours')) return;
  const { etapes, courante } = etatParcours();
  const i = etapes.findIndex((x, k) => x.href === href && (k === courante || !x.fait));
  try { if (i >= 0) sessionStorage.setItem(PC_SUIVI, String(i)); } catch { /* tant pis */ }
}, true);

function bandeauParcours() {
  let b = document.getElementById('pcBandeau');
  const enlever = () => { if (b) b.remove(); document.body.classList.remove('avec-pc-bandeau'); };
  let i = null;
  try { i = sessionStorage.getItem(PC_SUIVI); } catch { i = null; }
  const ici = location.hash.replace(/^#\/?/, '');
  if (i === null || ici === '' || ici.startsWith('parcours')) return enlever();
  const etapes = etapesParcours(), e = etapes[+i];
  if (!e) return enlever();
  const st = etatEtape(e);
  if (!st.fait && !location.hash.startsWith(e.href)) return enlever();
  let ferme = null;
  try { ferme = sessionStorage.getItem(`${PC_SUIVI}-ferme`); } catch { ferme = null; }
  if (ferme === `${i}-${st.fait}`) return enlever();
  if (!b) { b = document.createElement('div'); b.id = 'pcBandeau'; b.className = 'pc-bandeau'; document.body.appendChild(b); }
  const k = etapes.findIndex((x, j) => j > +i && !etatEtape(x).fait);
  const suite = etapes[k];
  const dedans = st.fait
    ? `<span class="pc-b-ok">✓</span><span class="pc-b-txt"><b>Étape acquise : ${esc(e.titre)}</b>${suite ? `<small>Ensuite : ${suite.em} ${esc(suite.titre)}</small>` : '<small>Tu as fini le parcours !</small>'}</span>${suite ? `<a class="btn pc-b-go" href="${suite.href}" data-pcgo="${k}">Continuer →</a>` : '<a class="btn pc-b-go" href="#/parcours">Mon parcours</a>'}`
    : `<span class="pc-b-em">🧭</span><span class="pc-b-txt"><b>Mon parcours · ${esc(e.titre)}</b><small>${esc(st.txt)}</small></span><a class="pc-b-lien" href="#/parcours">Voir le parcours</a>`;
  const html = `${dedans}<button type="button" class="pc-b-x" aria-label="Fermer" title="Fermer">✕</button>`;
  if (b.dataset.html !== html) { b.innerHTML = html; b.dataset.html = html; b.classList.toggle('fait', st.fait); }
  document.body.classList.add('avec-pc-bandeau');
  b.querySelector('.pc-b-x').onclick = () => {
    try { sessionStorage.setItem(`${PC_SUIVI}-ferme`, `${i}-${st.fait}`); } catch { /* tant pis */ }
    enlever();
  };
  const go = b.querySelector('[data-pcgo]');
  if (go) go.onclick = () => { try { sessionStorage.setItem(PC_SUIVI, go.dataset.pcgo); } catch { /* tant pis */ } };
}
window.addEventListener('hashchange', () => setTimeout(bandeauParcours, 60));
setInterval(() => { if (!document.hidden) bandeauParcours(); }, 1500);
setTimeout(bandeauParcours, 300);

// Si on arrive directement sur #/parcours, le routeur a déjà tourné avant ce fichier.
if (/^#\/parcours/.test(location.hash) && typeof route === 'function') route();
