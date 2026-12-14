'use strict';
/* ============ Pinyin et tons ============ */
function pinyin(partie = 'tons') {
  const onglets = [['tons', '🎵 Les tons'], ['changements', '🔄 Les tons qui changent'], ['initiales', '🅰️ Les initiales'], ['finales', '🅾️ Les finales'], ['regles', '📐 Les pièges']];
  const haut = `
  <h2>Pinyin et tons <span lang="zh-CN" class="h2-zh">拼音</span></h2>
  <p class="sub">Le pinyin écrit le chinois avec nos lettres. Il ne se lit pas comme du français : voici le mode d’emploi.</p>
  <div class="onglets">${onglets.map(([id, nom]) => `<a href="#/pinyin/${id}" class="${partie === id ? 'on' : ''}">${nom}</a>`).join('')}</div>`;

  if (partie === 'initiales' || partie === 'finales') {
    const liste = partie === 'initiales' ? INITIALES : FINALES;
    const familles = [...new Set(liste.map((x) => x[partie === 'initiales' ? 4 : 3]))];
    app.innerHTML = haut + familles.map((f) => `
      <h3 class="mt">${esc(f)}</h3>
      <div class="sons">
        ${liste.filter((x) => x[partie === 'initiales' ? 4 : 3] === f).map((x) => {
          const [lettre, pron, a, b] = partie === 'initiales' ? x : [x[0], x[1], null, x[2]];
          const ex = partie === 'initiales' ? x[3] : x[2];
          return `<button class="son-case" data-son="${esc(lettre)}" data-say="${esc(ex[0])}">
            <span class="son-l">${esc(lettre)}</span>
            <small class="son-p">${esc(pron)}</small>
            <span class="son-ex">${HZ(ex[0], '', ex[1])} ${PY(ex[1])}</span>
            <small>${esc(ex[2])}</small>
          </button>`;
        }).join('')}
      </div>`).join('')
      + (partie === 'initiales' ? `<section class="card mt"><h3>Le piège des aspirées</h3><p>Le chinois ne distingue pas « p » et « b » comme le français, mais le souffle : <b>b, d, g, j, zh, z</b> se disent sans air, <b>p, t, k, q, ch, c</b> avec un gros coup d’air. Mets ta main devant la bouche : sur 八 bā elle ne doit pas bouger, sur 爬 pá elle doit sentir le souffle.</p></section>` : '')
      + `<p class="sub mt">Touche une case pour entendre son exemple.</p>`;
    $$('[data-son]').forEach((b) => b.addEventListener('click', () => {
      if (partie === 'initiales' && !S.pinyinVu.includes(b.dataset.son)) { S.pinyinVu.push(b.dataset.son); save(); verifierBadges(); }
    }));
    return;
  }

  if (partie === 'changements') { changements(haut); return; }

  if (partie === 'regles') {
    app.innerHTML = haut + `<div class="regles">${REGLES_PINYIN.map(([titre, txt, ex]) => `
      <section class="card">
        <h3>${esc(titre)}</h3>
        <p>${esc(txt)}</p>
        <div class="row">${ex.map((e) => `<span class="puce">${esc(e)}</span>`).join('')}</div>
      </section>`).join('')}</div>`;
    return;
  }

  // Les tons
  app.innerHTML = haut + `
  <section class="card">
    <h3>Une syllabe, quatre mots</h3>
    <p>En chinois, la hauteur de la voix fait partie du mot. La syllabe « ma » dite sur quatre hauteurs donne quatre mots qui n’ont rien à voir.</p>
    <div class="tons">
      ${TONS.map(([n, nom, marque, desc, ex]) => `
        <button class="ton-case t${n}" data-say="${esc(ex[0])}">
          <span class="ton-courbe" aria-hidden="true">${['', '─', '╱', '╰╱', '╲', '·'][n]}</span>
          <span class="ton-n">${n === 5 ? 'neutre' : n + 'ᵉ ton'}</span>
          ${HZ(ex[0], 'moyen', ex[1])}
          ${PY(ex[1], 'gros')}
          <small>${esc(ex[2])}</small>
          <small class="ton-desc">${esc(desc)}</small>
        </button>`).join('')}
    </div>
    <p class="sub">Les couleurs des tons sont les mêmes partout sur le site : rouge pour le premier, orange pour le deuxième, vert pour le troisième, bleu pour le quatrième, gris pour le neutre.</p>
    <div class="row centre"><a class="btn" href="#/tons">🎵 S’entraîner à reconnaître les tons</a></div>
  </section>
  <section class="card mt">
    <h3>Les tons bougent</h3>
    <p>Un ton n’est pas toujours dit comme il est écrit. 你好 s’écrit nǐ hǎo et se dit « ní hǎo » ; 不客气 s’écrit, lui, avec son changement : bú kèqi. Six règles suffisent à tout expliquer.</p>
    <div class="row centre"><a class="btn" href="#/pinyin/changements">🔄 Les tons qui changent</a></div>
  </section>`;
}
/* ============ Les tons qui changent (变调) ============
   Six règles, leurs exemples à écouter, et un exercice. Le point qui compte, et qui manquait :
   le changement du troisième ton ne s'écrit pas, ceux de 一 et de 不 s'écrivent. */
function changements(haut) {
  const etat = S.tonsChanges || (S.tonsChanges = {});
  const exemple = (e) => {
    const [hz, ecrit, dit, fr] = e;
    return `<button class="chg-ex" data-say="${esc(hz)}">
      ${HZ(hz, '', ecrit)}
      <span class="chg-py">${PY(ecrit)}${dit ? `<span class="chg-fleche">→</span>${PY(dit)}` : ''}</span>
      <small>${esc(fr)}</small>
    </button>`;
  };
  app.innerHTML = haut + `
  <p class="sub">En chinois, certains tons changent quand les mots se suivent. On appelle ça le 变调 (<i>biàndiào</i>), « le ton qui tourne ». Il y a six cas, et tu en entends déjà cinq sans le savoir.</p>
  ${CHANGEMENTS.map((c) => `<section class="card mt chg-carte">
    <h3>${esc(c.titre)}</h3>
    <p class="chg-formule">${esc(c.formule)}</p>
    <p>${esc(c.quoi)}</p>
    <div class="chg-liste">${c.exemples.map(exemple).join('')}</div>
    <p class="chg-note ${c.ecrit ? 'ecrit' : 'pas-ecrit'}">${c.ecrit ? '✍️ Ça s’écrit.' : '🗣️ Ça ne s’écrit pas.'} ${esc(c.note)}</p>
  </section>`).join('')}

  <section class="card mt">
    <h3>Ce qu’il faut retenir</h3>
    <p>Deux changements <b>s’écrivent</b> : ceux de 一 et de 不. Le pinyin du site les montre déjà — tu lis bú kèqi, yì tiān, yí ge.</p>
    <p>Les autres <b>ne s’écrivent pas</b> : le troisième ton garde sa marque même quand il se dit autrement. C’est pour ça que nǐ hǎo est écrit nǐ hǎo partout, alors que personne ne le dit comme ça.</p>
  </section>

  <section class="card mt" id="exoTons">
    <h3>À toi : comment ça se dit ?</h3>
    <p class="sub">Le pinyin est donné tel qu’il s’écrit. À toi de dire comment on le prononce.</p>
    ${EXO_TONS.map(([hz, ecrit, choix, , pourquoi], i) => `<div class="chg-q" data-q="${i}">
      <p class="chg-mot">${HZ(hz, 'moyen', ecrit)} <span class="sub">écrit ${esc(ecrit)}</span></p>
      <div class="choix">${choix.map((c, j) => `<button class="btn ghost" data-q="${i}" data-c="${j}">${esc(c)}</button>`).join('')}</div>
      <p class="chg-pourquoi" hidden>${esc(pourquoi)}</p>
    </div>`).join('')}
    <p class="hist-verdict" id="exoVerdict"></p>
  </section>`;

  // Une réponse par mot ; les XP à la fin, si tout est juste du premier coup
  const faites = {};
  const verdict = $('#exoVerdict');
  $$('#exoTons [data-c]').forEach((b) => (b.onclick = () => {
    const i = Number(b.dataset.q);
    if (i in faites) return;
    const bon = Number(b.dataset.c) === EXO_TONS[i][3];
    faites[i] = bon;
    $$(`#exoTons [data-q="${i}"][data-c]`).forEach((x) => {
      x.disabled = true;
      x.classList.toggle('juste', Number(x.dataset.c) === EXO_TONS[i][3]);
    });
    b.classList.toggle('faux', !bon);
    const q = b.closest('.chg-q');
    q.querySelector('.chg-pourquoi').hidden = false;
    speak(EXO_TONS[i][0]);
    if (Object.keys(faites).length < EXO_TONS.length) return;
    const tout = EXO_TONS.every((_, j) => faites[j]);
    if (tout && !etat.fait) {
      etat.fait = true; save(); addXP(8); confetti(); verifierBadges();
      verdict.innerHTML = '✅ Tout juste — tu as le 变调 ! <b>+8 XP</b>';
    } else {
      verdict.textContent = tout ? '✅ Tout juste.' : '❌ Pas tout : relis la règle au-dessus, puis reviens.';
    }
    verdict.className = 'hist-verdict ' + (tout ? 'bon' : 'faux');
  }));
}
routes.pinyin = pinyin;

/* ============ Les caractères ============ */
function caracteres(partie = 'traits', arg) {
  const onglets = [['traits', '✍️ Les traits'], ['ordre', '🔢 L’ordre'], ['cles', '🗝️ Les clés'], ['nombres', '🔢 Compter']];
  const haut = `
  <h2>Les caractères <span lang="zh-CN" class="h2-zh">汉字</span></h2>
  <p class="sub">Un caractère n’est pas un dessin à copier : c’est un assemblage de traits et de clés, écrit dans un ordre précis.</p>
  <div class="onglets">${onglets.map(([id, nom]) => `<a href="#/caracteres/${id}" class="${partie === id ? 'on' : ''}">${nom}</a>`).join('')}</div>`;

  if (partie === 'ordre') {
    app.innerHTML = haut + `
    <section class="card">
      <h3>Pourquoi un ordre ?</h3>
      <p>L’ordre des traits donne au caractère son équilibre, et permet de le reconnaître quand il est écrit vite. C’est aussi lui qui compte les traits, et le nombre de traits sert à chercher dans un dictionnaire.</p>
      <p class="sub">Touche un caractère pour le voir se dessiner trait par trait — puis l’écrire toi-même.</p>
      <div class="row centre">
        <input id="trCherche" lang="zh-CN" maxlength="1" size="3" placeholder="汉" aria-label="Un caractère à tracer">
        <button class="btn petit" id="trAller">✍️ Voir son tracé</button>
      </div>
      <p class="sub">Au hasard : ${['你', '好', '我', '中', '国', '学'].map((c) => `<a href="#/tracer/${encodeURIComponent(c)}" class="hz" lang="zh-CN">${c}</a>`).join(' · ')}</p>
    </section>
    <div class="regles mt">
      ${ORDRE_TRAITS.map(([regle, ex, detail], i) => `
        <section class="card ordre-case">
          <span class="ordre-n">${i + 1}</span>
          <div>
            <h3>${esc(regle)}</h3>
            <p>${esc(detail)}</p>
          </div>
          <a class="hz enorme" lang="zh-CN" href="#/tracer/${encodeURIComponent(ex)}" title="Voir le tracé">${esc(ex)}</a>
        </section>`).join('')}
    </div>`;
    const champ = $('#trCherche');
    const aller = () => {
      const c = (champ.value || '').trim().charAt(0);
      if (!/[一-鿿]/.test(c)) { toast('Écris (ou colle) un caractère chinois.'); return; }
      location.hash = `#/tracer/${encodeURIComponent(c)}`;
    };
    $('#trAller').onclick = aller;
    champ.onkeydown = (e) => { if (e.key === 'Enter') aller(); };
    return;
  }

  if (partie === 'nombres') {
    const n = (x) => ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][x];
    app.innerHTML = haut + `
    <section class="card">
      <h3>De zéro à dix</h3>
      <div class="sons">
        ${Array.from({ length: 11 }, (_, i) => {
          const w = WORDS.find((x) => x.hz === n(i));
          return `<button class="son-case" data-say="${n(i)}"><span class="hz grand" lang="zh-CN">${n(i)}</span>${w ? PY(w.py) : ''}<small>${i}</small></button>`;
        }).join('')}
      </div>
      <h3 class="mt">Au-delà : un vrai calcul</h3>
      <p>Les nombres s’assemblent comme une opération. Onze, c’est « dix-un ». Vingt, c’est « deux-dix ». Vingt-cinq, c’est « deux-dix-cinq ».</p>
      <div class="sons">
        ${[['十一', 'shíyī', '11'], ['十五', 'shíwǔ', '15'], ['二十', 'èrshí', '20'], ['二十五', 'èrshíwǔ', '25'], ['五十', 'wǔshí', '50'], ['九十九', 'jiǔshíjiǔ', '99'], ['一百', 'yìbǎi', '100'], ['一百零八', 'yìbǎi líng bā', '108'], ['一千', 'yìqiān', '1 000'], ['一万', 'yíwàn', '10 000']].map(([hz, py, fr]) =>
          `<button class="son-case" data-say="${hz}">${HZ(hz, 'moyen', py)}${PY(py)}<small>${fr}</small></button>`).join('')}
      </div>
      <p class="sub mt">Les Chinois comptent par tranches de quatre chiffres : 10 000 a son propre mot, 万 wàn, et un million se dit « cent 万 ».</p>
    </section>
    <section class="card mt">
      <h3>Les classificateurs</h3>
      <p>On ne compte jamais un nom directement : il faut un mot de mesure entre le nombre et le nom, comme « deux tranches de pain » en français.</p>
      <table class="tableau">
        <tr><th>Classificateur</th><th>Pour quoi</th><th>Exemple</th></tr>
        ${CLASSIFICATEURS.map(([cl, py, emploi, ex]) => `<tr>
          <td><button class="conj-c" data-say="${esc(cl)}"><span class="hz" lang="zh-CN">${esc(cl)}</span> ${PY(py)}</button></td>
          <td>${esc(emploi)}</td>
          <td><button class="conj-c" data-say="${esc(ex[0])}">${HZ(ex[0], '', ex[1])} ${PY(ex[1])}<small>${esc(ex[2])}</small></button></td>
        </tr>`).join('')}
      </table>
    </section>`;
    return;
  }

  if (partie === 'cles') {
    if (arg) {
      const k = CLES.find((x) => x[0] === arg);
      if (k) {
        if (!S.clesVues.includes(k[0])) { S.clesVues.push(k[0]); save(); addXP(2); verifierBadges(); }
        const morceaux = [k[0], k[1]].filter(Boolean);
        // Pas seulement les mots où la clé est un caractère entier : aussi ceux où elle est
        // cachée dedans — 氵 dans 河, 海, 法 (voir composants.js et tracer.js).
        const tous = motsAvecMorceau(morceaux);
        const entiers = tous.filter((w) => [...w.hz].some((c) => morceaux.includes(c)));
        const caches = tous.filter((w) => !entiers.includes(w));
        const dedans = entiers.concat(caches).slice(0, 18);
        app.innerHTML = `<a class="retour" href="#/caracteres/cles">← Les clés</a>
        <section class="card fiche">
          <span class="hz enorme" lang="zh-CN">${esc(k[0])}</span>
          ${k[1] ? `<p class="sub">À gauche ou en haut d’un caractère : <span class="hz moyen" lang="zh-CN">${esc(k[1])}</span></p>` : ''}
          <h2>${esc(k[2])}</h2>
          <p>${esc(k[4])}</p>
          <div class="row centre">${sayBtn(k[3][0], '🔊 ' + k[3][0])}<a class="btn ghost petit" href="#/tracer/${encodeURIComponent(k[0])}">✍️ Son tracé</a></div>
          <p class="sub">Exemple : ${HZ(k[3][0], '', k[3][1])} ${PY(k[3][1])} — ${esc(k[3][2])}</p>
        </section>
        ${dedans.length ? `<section class="card mt">
          <h3>Mots du site où on la retrouve</h3>
          <p class="sub">${tous.length} mot${tous.length > 1 ? 's' : ''} en tout${caches.length ? ` — dont ${caches.length} où elle est cachée à l’intérieur d’un caractère` : ''}.</p>
          <div class="dico">${dedans.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">${HZ(w.hz, '', w.py)}${PY(w.py)}<b>${esc(w.fr)}</b></a>`).join('')}</div>
        </section>` : ''}`;
        return;
      }
    }
    app.innerHTML = haut + `
    <section class="card">
      <h3>L’alphabet caché</h3>
      <p>Une partie du caractère suggère le sens (la clé), l’autre souvent le son. 妈 mā, c’est la femme 女 pour le sens et le cheval 马 pour le son. Reconnaître les clés, c’est pouvoir deviner un caractère inconnu — et le chercher dans un dictionnaire.</p>
      <p class="sub">${S.clesVues.length} / ${CLES.length} clés ouvertes · +2 XP par nouvelle clé</p>
      <div class="jauge"><i style="width:${Math.round((S.clesVues.length / CLES.length) * 100)}%"></i></div>
    </section>
    <div class="cles mt">
      ${CLES.map((k) => `<a class="cle-case${S.clesVues.includes(k[0]) ? ' vue' : ''}" href="#/caracteres/cles/${encodeURIComponent(k[0])}">
        <span class="hz grand" lang="zh-CN">${esc(k[0])}</span>
        ${k[1] ? `<small class="cle-var" lang="zh-CN">${esc(k[1])}</small>` : ''}
        <b>${esc(k[2])}</b>
      </a>`).join('')}
    </div>`;
    return;
  }

  // Les traits
  app.innerHTML = haut + `
  <section class="card">
    <h3>Les huit traits de base</h3>
    <p>Tous les caractères, sans exception, s’écrivent avec ces quelques gestes. Chacun a un nom et un sens de tracé.</p>
    <div class="traits">
      ${TRAITS.map(([t, zh, py, fr, geste]) => `
        <div class="trait-case">
          <span class="hz enorme" lang="zh-CN">${esc(t)}</span>
          <b>${esc(fr)}</b>
          <button class="conj-c" data-say="${esc(zh)}"><span class="hz" lang="zh-CN">${esc(zh)}</span> ${PY(py)}</button>
          <small>${esc(geste)}</small>
        </div>`).join('')}
    </div>
  </section>
  <section class="card mt">
    <h3>Comment s’y prendre</h3>
    <p>Un caractère s’écrit dans un carré imaginaire : tous font la même taille, qu’ils aient deux traits ou vingt. On garde la main souple, on va de haut en bas et de gauche à droite, sans revenir en arrière.</p>
    <p class="sub">Les sept règles d’ordre sont dans l’onglet suivant : elles suffisent à écrire presque tous les caractères correctement.</p>
    <div class="row centre"><a class="btn" href="#/caracteres/ordre">Voir l’ordre des traits</a></div>
  </section>`;
}
routes.caracteres = caracteres;

/* ============ Les leçons ============ */
function lecons() {
  const faites = Object.keys(S.lecons).length;
  app.innerHTML = `
  <h2>Les leçons <span lang="zh-CN" class="h2-zh">课文</span></h2>
  <p class="sub">Cent vingt-quatre dialogues du quotidien : du bonjour au « à la prochaine », puis les désaccords, puis ce qu’on se dit à propos de ceux qui ne sont pas là. Chacun apporte des mots, un point de grammaire et un petit test.</p>
  <section class="card">
    <div class="row entre"><b>${faites} / ${LECONS.length} leçons terminées</b></div>
    <div class="jauge"><i style="width:${Math.round((faites / LECONS.length) * 100)}%"></i></div>
  </section>
  <div class="lecons mt">
    ${LECONS.map((l) => {
      const ouverte = l.id === 1 || S.lecons[l.id - 1] || S.lecons[l.id];
      return `<a class="lecon-case${S.lecons[l.id] ? ' faite' : ''}${ouverte ? '' : ' fermee'}" href="${ouverte ? `#/lecon/${l.id}` : '#'}">
        <span class="lecon-n">${l.id}</span>
        <span class="lecon-em">${l.emoji}</span>
        <span class="lecon-txt"><b lang="zh-CN">${esc(l.titre)}</b><small>${esc(l.sous)}</small></span>
        <span class="lecon-etat">${S.lecons[l.id] ? '✓' : ouverte ? '→' : '🔒'}</span>
      </a>`;
    }).join('')}
  </div>
  <p class="sub mt">Une leçon s’ouvre quand la précédente est terminée.</p>`;
}
routes.lecons = lecons;

function lecon(id) {
  const l = LECONS.find((x) => x.id === +id);
  if (!l) { location.hash = '#/lecons'; return; }
  const mots = (l.mots || []).map(([hz, py, fr]) => ({ hz, py, fr }));
  const duTheme = themeWords(l.theme).slice(0, 10);
  app.innerHTML = `
  <a class="retour" href="#/lecons">← Les leçons</a>
  <section class="card lecon-tete">
    <span class="lecon-em gros">${l.emoji}</span>
    <div>
      <small>Leçon ${l.id}</small>
      <h2 lang="zh-CN">${esc(l.titre)}</h2>
      <p class="sub">${esc(l.sous)}</p>
    </div>
    <button class="btn ghost petit" id="togglePy">${S.sansPinyin ? 'Montrer le pinyin' : 'Cacher le pinyin'}</button>
  </section>

  <section class="card mt">
    <div class="row entre"><h3>Le dialogue</h3><button class="btn ghost petit" id="toutLire">🔊 Tout écouter</button></div>
    <div class="dialogue">
      ${l.dialogue.map(([qui, hz, py, fr], i) => `
        <div class="dlg ${qui === 'A' ? 'a' : 'b'}" data-i="${i}">
          <span class="dlg-qui">${qui}</span>
          <div class="dlg-bulle">
            <button class="dlg-say" data-say="${esc(hz)}" title="Écouter">${HZ(hz, 'moyen', py)}</button>
            <small class="dlg-py${S.sansPinyin ? ' cache' : ''}">${PY(py)}</small>
            <small class="dlg-fr">${esc(fr)}</small>
          </div>
        </div>`).join('')}
    </div>
    ${l.note ? `<p class="note">💡 ${esc(l.note)}</p>` : ''}
  </section>

  ${mots.length ? `<section class="card mt">
    <h3>Mots nouveaux</h3>
    <div class="dico">${mots.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">${HZ(w.hz, '', w.py)}${PY(w.py)}<b>${esc(w.fr)}</b></a>`).join('')}</div>
  </section>` : ''}

  <section class="card mt">
    <h3>Le vocabulaire du thème</h3>
    <p class="sub">${esc(themeName(l.theme))} — ces mots reviendront dans tes cartes.</p>
    <div class="dico">${duTheme.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">${HZ(w.hz, '', w.py)}${PY(w.py)}<b>${esc(w.fr)}</b></a>`).join('')}</div>
  </section>

  <section class="card mt">
    <h3>Le point de grammaire</h3>
    <div class="row">${(l.points || []).map((p) => { const g = GRAMMAIRE.find((x) => x.id === p); return g ? `<a class="btn ghost petit" href="#/grammaire/${g.id}">🧩 ${esc(g.titre)}</a>` : ''; }).join('')}</div>
    ${(l.points || []).map((p) => { const g = GRAMMAIRE.find((x) => x.id === p); return g ? `<div class="gram-apercu"><b>${esc(g.titre)}</b><p>${esc(g.resume)}</p>${g.ex.slice(0, 2).map((e) => `<button class="conj-c" data-say="${esc(e[0])}">${HZ(e[0], '', e[1])} ${PY(e[1])}<small>${esc(e[2])}</small></button>`).join('')}</div>` : ''; }).join('')}
  </section>

  <section class="card mt center">
    <h3>Prêt pour le test ?</h3>
    <p class="sub">Huit questions sur le dialogue et les mots de la leçon.</p>
    <a class="btn" href="#/quiz/lecon-${l.id}">${S.lecons[l.id] ? 'Refaire le test' : 'Faire le test'}</a>
    ${l.id < LECONS.length && S.lecons[l.id] ? `<a class="btn ghost" href="#/lecon/${l.id + 1}">Leçon suivante →</a>` : ''}
  </section>`;
  $('#togglePy').onclick = () => { S.sansPinyin = !S.sansPinyin; save(); lecon(id); };
  $('#toutLire').onclick = async () => {
    for (const [, hz] of l.dialogue) {
      const el = $(`.dlg [data-say="${hz.replace(/"/g, '\\"')}"]`);
      if (el) el.closest('.dlg')?.classList.add('lu');
      await speak(hz);
      if (el) el.closest('.dlg')?.classList.remove('lu');
    }
  };
}
routes.lecon = lecon;

/* ============ Grammaire ============ */

/* Les points rangés par famille, dans l'ordre de GRAM_GROUPES. Ce qui n'entre dans
   aucune famille connue n'est pas perdu : ça finit sous « Le reste », pour qu'un point
   ajouté sans champ groupe se voie au lieu de disparaître de la page. */
function famillesGrammaire() {
  const fams = GRAM_GROUPES
    .map(([id, nom, sous]) => [nom, sous, GRAMMAIRE.filter((g) => g.groupe === id)])
    .filter(([, , pts]) => pts.length);
  const connus = new Set(GRAM_GROUPES.map(([id]) => id));
  const restants = GRAMMAIRE.filter((g) => !connus.has(g.groupe));
  if (restants.length) fams.push(['Le reste', 'Pas encore rangés dans une famille.', restants]);
  return fams;
}

function grammaire(id) {
  if (id) {
    const g = GRAMMAIRE.find((x) => x.id === id);
    if (g) {
      if (!S.gramVues.includes(g.id)) { S.gramVues.push(g.id); save(); addXP(3); }
      const i = GRAMMAIRE.indexOf(g);
      app.innerHTML = `
      <a class="retour" href="#/grammaire">← La grammaire</a>
      <section class="card">
        <small>Point ${i + 1} / ${GRAMMAIRE.length}${(GRAM_GROUPES.find(([q]) => q === g.groupe) || [])[1] ? ` · ${esc(GRAM_GROUPES.find(([q]) => q === g.groupe)[1])}` : ''}</small>
        <h2>${esc(g.titre)}</h2>
        <p class="resume">${esc(g.resume)}</p>
        <p>${esc(g.texte)}</p>
        <div class="exemples">
          ${g.ex.map((e) => `<button class="ex-case" data-say="${esc(e[0])}">${HZ(e[0], 'moyen', e[1])}${PY(e[1])}<small>${esc(e[2])}</small></button>`).join('')}
        </div>
        ${g.piege ? `<p class="note attention">⚠️ ${esc(g.piege)}</p>` : ''}
      </section>
      ${typeof exoBloc === 'function' ? exoBloc(g) : ''}
      <div class="row entre mt">
        ${i > 0 ? `<a class="btn ghost" href="#/grammaire/${GRAMMAIRE[i - 1].id}">← ${esc(GRAMMAIRE[i - 1].titre)}</a>` : '<span></span>'}
        ${i < GRAMMAIRE.length - 1 ? `<a class="btn" href="#/grammaire/${GRAMMAIRE[i + 1].id}">${esc(GRAMMAIRE[i + 1].titre)} →</a>` : '<span></span>'}
      </div>`;
      return;
    }
  }
  app.innerHTML = `
  <h2>Grammaire <span lang="zh-CN" class="h2-zh">语法</span></h2>
  <p class="sub">Le chinois ne conjugue pas, ne décline pas, n’accorde rien. Sa grammaire tient en quelques règles de place et une poignée de petits mots.</p>
  <section class="card">
    <p class="sub">${S.gramVues.length} / ${GRAMMAIRE.length} points lus · +3 XP par point</p>
    <div class="jauge"><i style="width:${Math.round((S.gramVues.length / GRAMMAIRE.length) * 100)}%"></i></div>
  </section>
  ${typeof exoEntete === 'function' ? exoEntete() : ''}
  <div class="gram-liste mt">
    ${famillesGrammaire().map(([nom, sous, pts]) => `
      <h3 class="mt">${esc(nom)} <small>${pts.filter((g) => S.gramVues.includes(g.id)).length} / ${pts.length}</small></h3>
      <p class="sub">${esc(sous)}</p>
      ${pts.map((g) => `<a class="gram-case${S.gramVues.includes(g.id) ? ' vue' : ''}" href="#/grammaire/${g.id}">
        <span class="gram-n">${GRAMMAIRE.indexOf(g) + 1}</span>
        <span><b>${esc(g.titre)}</b><small>${esc(g.resume)}</small></span>
        <span class="gram-fl">→</span>
      </a>`).join('')}`).join('')}
  </div>`;
}
routes.grammaire = grammaire;

/* ============ Le rappel de sauvegarde ============
   Toute la progression tient dans le localStorage d'un seul navigateur : pas de compte, pas
   de serveur, rien qui sorte d'ici. C'est ce qui rend le site sûr, et c'est aussi ce qui le
   rend fragile — vider les données du navigateur, changer de téléphone, et quatre mois de
   travail n'existent plus. Le remède existait déjà (« 💾 Enregistrer un fichier », sur Mes
   progrès) et la date du dernier enregistrement était même gardée dans `S.lastExport`… sans
   que rien ne s'en serve. On ne sauvegarde pas une chose à laquelle on ne pense pas.

   D'où ce rappel, à l'accueil, sous le programme du jour. Il ne paraît que quand il a lieu
   d'être — jamais enregistré, ou plus de quinze jours — et il dit ce qu'il y a à perdre en
   chiffres plutôt qu'en principe. Le bouton enregistre sur place : y aller en deux pages,
   c'est déjà une occasion de remettre à demain.

   Il n'est pas refermable, et c'est voulu : il disparaît en enregistrant, ce qui prend deux
   secondes, et revient quinze jours plus tard. Une croix n'aurait fait que déplacer l'oubli. */

const SAUVE_JOURS = 15;

/* L'enregistrement, sorti de la page « Mes progrès » pour que le rappel s'en serve aussi.
   Le fichier est fabriqué et téléchargé par le navigateur : il ne part nulle part. */
function enregistrerFichier() {
  S.lastExport = Date.now(); save();
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `zhongwen-${dayKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Fichier enregistré.');
}

const sauveJours = () => (S.lastExport ? Math.floor((Date.now() - S.lastExport) / 864e5) : null);
// Rien à rappeler tant qu'il n'y a rien à perdre : un profil tout neuf n'est pas en danger.
const sauveAPerdre = () => S.xp >= 40 || Object.keys(S.lecons).length > 0;
const sauveDue = () => { if (!sauveAPerdre()) return false; const j = sauveJours(); return j === null || j >= SAUVE_JOURS; };

// Ce qu'il y a à perdre, en chiffres. « Ta progression » ne dit rien ; « 391 XP, 12 leçons,
// 207 cartes » se regarde deux fois.
function sauveTresor() {
  const b = [];
  if (S.xp) b.push(`${S.xp} XP`);
  const nl = Object.keys(S.lecons).length; if (nl) b.push(`${nl} leçon${nl > 1 ? 's' : ''}`);
  const nc = Object.keys(S.cards).length; if (nc) b.push(`${nc} carte${nc > 1 ? 's' : ''}`);
  const ng = Object.keys(S.gram || {}).length; if (ng) b.push(`${ng} point${ng > 1 ? 's' : ''} de grammaire`);
  const ns = S.streak && streakNow(); if (ns) b.push(`${ns} jour${ns > 1 ? 's' : ''} d’affilée`);
  return b.join(' · ');
}

function rappelSauvegarde() {
  if (!sauveDue()) return '';
  const j = sauveJours();
  const tresor = sauveTresor();
  return `
  <section class="card mt center rappel-sauve">
    <p class="grand-em">💾</p>
    <h3>${j === null ? 'Ta progression n’a jamais été enregistrée' : `Ta dernière sauvegarde a ${j} jours`}</h3>
    <p class="sub">Tout est gardé dans ce navigateur, et nulle part ailleurs : pas de compte, rien sur un serveur. Vider les données du navigateur ou changer d’appareil, et c’est perdu.</p>
    ${tresor ? `<p><b>${esc(tresor)}</b></p>` : ''}
    <div class="row centre"><button class="btn" id="rappelSauve">💾 Enregistrer un fichier</button></div>
    <p class="sub">Le fichier reste sur ton appareil. Pour le remettre : <a href="#/progres">Mes progrès → Restaurer</a>.</p>
  </section>`;
}

function brancherRappelSauve() {
  const b = $('#rappelSauve');
  if (b) b.onclick = () => { enregistrerFichier(); accueil(); };
}

/* ============ Découvrir ============ */
function decouvrir(id) {
  if (id) {
    const d = DECOUVRIR.find((x) => x.id === id);
    if (d) {
      if (!S.decoVues.includes(d.id)) { S.decoVues.push(d.id); save(); addXP(3); }
      app.innerHTML = `
      <a class="retour" href="#/decouvrir">← Découvrir</a>
      <section class="card">
        <p class="grand-em">${d.emoji}</p>
        <h2>${esc(d.titre)}</h2>
        <p class="texte">${esc(d.texte)}</p>
        <div class="dico">${(d.mots || []).map(([hz, py, fr]) => `<button class="dico-case" data-say="${esc(hz)}">${HZ(hz, '', py)}${PY(py)}<b>${esc(fr)}</b></button>`).join('')}</div>
      </section>`;
      return;
    }
  }
  app.innerHTML = `
  <h2>Découvrir <span lang="zh-CN" class="h2-zh">文化</span></h2>
  <p class="sub">Dix curiosités pour comprendre comment cette langue fonctionne, et le pays qui la parle.</p>
  <div class="grille">
    ${DECOUVRIR.map((d) => `<a class="tuile${S.decoVues.includes(d.id) ? ' vue' : ''}" href="#/decouvrir/${d.id}" style="--c:#c9752b">
      <span class="tuile-em">${d.emoji}</span>
      <span><b>${esc(d.titre)}</b><small>${esc(d.texte.slice(0, 70))}…</small></span></a>`).join('')}
  </div>
  <section class="card mt">
    <h3>Expressions à quatre caractères <span lang="zh-CN">成语</span></h3>
    <p class="sub">Des proverbes figés en quatre syllabes, que tout le monde connaît et place dans la conversation.</p>
    <div class="chengyu">
      ${CHENGYU.map(([hz, py, mot, sens]) => `<button class="chy-case" data-say="${esc(hz)}">
        ${HZ(hz, 'moyen', py)}
        ${PY(py)}
        <small class="chy-mot">« ${esc(mot)} »</small>
        <b>${esc(sens)}</b>
      </button>`).join('')}
    </div>
  </section>`;
}
routes.decouvrir = decouvrir;

/* ============ Mes progrès ============ */
function progres() {
  const lv = level(), de = levelXp(lv), a = levelXp(lv + 1);
  const pct = Math.round(((S.xp - de) / (a - de)) * 100);
  const jours = Array.from({ length: 7 }, (_, i) => { const k = addDays(i - 6); return [k, S.days[k] || 0]; });
  const maxJ = Math.max(S.goal, ...jours.map((j) => j[1]));
  const sus = mastered(), vus = Object.keys(S.cards).length;
  const erreurs = motsQuiResistent(8);
  app.innerHTML = `
  <h2>Mes progrès <span lang="zh-CN" class="h2-zh">进度</span></h2>
  <section class="card progres-tete">
    <div class="anneau" style="--p:${pct}"><span>${lv}</span></div>
    <div>
      <h3>Niveau ${lv}</h3>
      <p class="sub">${S.xp} XP · ${a - S.xp} XP avant le niveau ${lv + 1}</p>
      <div class="row"><span class="pastille">🔥 ${streakNow()} jour${streakNow() > 1 ? 's' : ''}</span><span class="pastille"><span lang="zh-CN">元</span> ${S.yuan}</span><span class="pastille">🃏 ${sus} mots sus</span></div>
    </div>
  </section>

  <section class="card mt">
    <h3>Ces sept jours</h3>
    <div class="histo">
      ${jours.map(([k, v]) => `<div class="histo-col" title="${k} : ${v} XP">
        <i style="height:${Math.max(3, Math.round((v / maxJ) * 100))}%" class="${v >= S.goal ? 'atteint' : ''}"></i>
        <small>${new Date(k + 'T00:00').toLocaleDateString('fr-FR', { weekday: 'narrow' })}</small>
      </div>`).join('')}
    </div>
    <div class="row">
      <label>Objectif quotidien : <input type="number" id="objectif" value="${S.goal}" min="10" max="300" step="10" size="4"> XP</label>
    </div>
  </section>

  <section class="card mt">
    <h3>Le vocabulaire</h3>
    <p class="sub">${vus} mot${vus > 1 ? 's' : ''} commencé${vus > 1 ? 's' : ''}, ${sus} maîtrisé${sus > 1 ? 's' : ''}, sur les ${cartesDe(WORDS).length} que ton parcours t’a fait rencontrer${WORDS.length > cartesDe(WORDS).length ? ` — le site en a ${WORDS.length} en tout, les autres viendront` : ''}.</p>
    <div class="themes-barres">
      ${THEMES.filter((t) => cartesDu(t.id).length).map((t) => { const ws = cartesDu(t.id), m = mastered(ws); return `<a class="tb" href="#/cartes/${t.id}"><span>${t.emoji} ${esc(t.name)}</span><span class="tb-j"><i style="width:${Math.round((m / Math.max(1, ws.length)) * 100)}%"></i></span><small>${m}/${ws.length}</small></a>`; }).join('')}
    </div>
  </section>

  ${erreurs.length ? `<section class="card mt">
    <div class="row entre">
      <h3>Les mots qui résistent</h3>
      <a class="btn" href="#/cartes/resistent">Les réviser</a>
    </div>
    <p class="sub">Ceux que tu rates le plus, tous thèmes mêlés. Une série les reprend d’affilée, sans attendre qu’ils soient dus.</p>
    <div class="dico">${erreurs.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">${HZ(w.hz, '', w.py)}${PY(w.py)}<b>${esc(w.fr)}</b><small>${S.erreurs[w.hz]} erreur${S.erreurs[w.hz] > 1 ? 's' : ''}</small></a>`).join('')}</div>
  </section>` : ''}

  ${typeof confBloc === 'function' ? confBloc() : ''}

  <section class="card mt">
    <h3>Mes badges <small class="sub">${S.badges.length} / ${BADGES.length}</small></h3>
    <div class="badges">
      ${BADGES.map((b) => `<div class="badge${S.badges.includes(b.id) ? ' eu' : ''}" title="${esc(b.desc)}"><span>${b.em}</span><b>${esc(b.nom)}</b><small>${esc(b.desc)}</small></div>`).join('')}
    </div>
  </section>

  <section class="card mt">
    <h3>Mes réglages</h3>
    <label class="coche"><input type="checkbox" id="optPy" ${S.sansPinyin ? 'checked' : ''}> Cacher le pinyin dans les dialogues</label>
    <label class="coche"><input type="checkbox" id="optTrad" ${S.trad ? 'checked' : ''}> Montrer les caractères traditionnels</label>
    <h3 class="mt">Les sons</h3>
    <p class="sub">Un mot mal prononcé ? Touche 🚩 dans la bulle qui suit l’écoute. Tu y choisis aussi d’entendre, ou non, les voix de vraies personnes.</p>
    <div class="row"><a class="btn ghost" href="#/sons">🔊 Les sons signalés</a></div>
    <h3 class="mt">Ma progression</h3>
    <p class="sub">Tout est gardé dans ce navigateur. Enregistre un fichier de temps en temps : c’est ta seule sauvegarde.</p>
    <div class="row">
      <button class="btn" id="exporter">💾 Enregistrer un fichier</button>
      <button class="btn ghost" id="importer">📂 Restaurer un fichier</button>
      <button class="btn red" id="remise">Tout remettre à zéro</button>
      <input type="file" id="fichier" accept=".json" hidden>
    </div>
    ${S.lastExport
      ? `<p class="sub">Dernière sauvegarde : ${new Date(S.lastExport).toLocaleString('fr-FR')}${sauveJours() ? ` — il y a ${sauveJours()} jour${sauveJours() > 1 ? 's' : ''}` : ' — aujourd’hui'}</p>`
      : '<p class="sub">Jamais enregistrée.</p>'}
    <h3 class="mt">☁️ Entre mes appareils</h3>
    <div id="syncCarte"></div>
  </section>
  <p class="sub center mt"><a href="#/credits">Crédits et mentions</a></p>`;

  $('#objectif').onchange = (e) => { S.goal = Math.max(10, Math.min(300, +e.target.value || 40)); save(); toast('Objectif mis à jour.'); };
  $('#optPy').onchange = (e) => { S.sansPinyin = e.target.checked; save(); };
  $('#optTrad').onchange = (e) => { S.trad = e.target.checked; save(); };
  $('#exporter').onclick = () => { enregistrerFichier(); progres(); };
  $('#importer').onclick = () => $('#fichier').click();
  $('#fichier').onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d || typeof d !== 'object' || d.xp === undefined) throw new Error('fichier');
        S = Object.assign(defaults(), d);
        S.remiseAZero = Date.now(); // la progression restaurée fait foi : la synchronisation ne ramène pas l'ancienne (synchro.js)
        save();
        toast('Progression restaurée.');
        location.reload();
      } catch { toast('Ce fichier n’est pas une sauvegarde de Zhongwen.'); }
    };
    r.readAsText(f);
  };
  $('#remise').onclick = () => {
    if (!confirm('Tout remettre à zéro : XP, série, cartes, badges et mots ajoutés. C’est sans retour. Continuer ?')) return;
    S = defaults(); S.remiseAZero = Date.now(); save(); location.reload();
  };
}
routes.progres = progres;

/* ============ Crédits ============ */
function credits() {
  // Un locuteur, ses mots et sa licence : les licences CC demandent que ce soit dit quelque part
  const voix = Object.values(window.VOIX || {});
  const parLocuteur = {};
  voix.forEach((v) => {
    const cle = v.auteur + ' · ' + v.licence;
    (parLocuteur[cle] = parLocuteur[cle] || { auteur: v.auteur, licence: v.licence, source: v.source, n: 0 }).n += 1;
  });
  const locuteurs = Object.values(parLocuteur).sort((a, b) => b.n - a.n);
  app.innerHTML = `
  <h2>Crédits <span lang="zh-CN" class="h2-zh">鸣谢</span></h2>
  <section class="card">
    <h3>Le site</h3>
    <p>Zhongwen ! est un site d’apprentissage du chinois mandarin écrit à la main, sans cadre ni bibliothèque : du HTML, du CSS et du JavaScript. Tout tient dans ce dossier et fonctionne hors connexion.</p>
    <p class="sub">Même famille que « Ivrit ! », le site d’hébreu.</p>
  </section>
  <section class="card mt">
    <h3>Les sons de synthèse</h3>
    <p>Les mots, les phrases et les dialogues sont enregistrés un par un avec les voix neuronales chinoises de Microsoft (<code>edge-tts</code>), voix <i>Xiaoxiao</i>, lues à 90 % de la vitesse normale. Les fichiers sont dans <code>audio/</code> et l’appareil les garde dès la première écoute : ils fonctionnent ensuite sans connexion.</p>
    <p class="sub">Si un enregistrement manque, c’est la voix chinoise du navigateur qui prend le relais. Le bouton 🐢 qui apparaît après l’écoute rejoue le son plus lentement, sans changer la hauteur de la voix.</p>
  </section>
  <section class="card mt">
    <h3>La langue</h3>
    <p>Le mandarin enseigné ici est celui de la Chine continentale : caractères simplifiés et transcription pinyin. Les formes traditionnelles sont indiquées quand elles diffèrent.</p>
    <p>Le vocabulaire suit de près les premiers niveaux du HSK, l’examen officiel de chinois.</p>
  </section>
  ${voix.length ? `<section class="card mt">
    <h3>Les voix de vraies personnes</h3>
    <p>${voix.length} mots du site sont dits par un locuteur de <a href="https://lingualibre.org/" target="_blank" rel="noopener">Lingua Libre</a>, le projet d’enregistrement de Wikimédia. Quand une telle voix existe, c’est elle qu’on entend ; sinon, c’est la synthèse.</p>
    <ul class="locuteurs">
      ${locuteurs.map((l) => `<li><a href="${esc(l.source)}" target="_blank" rel="noopener">${esc(l.auteur)}</a> — ${l.n} mot${l.n > 1 ? 's' : ''} · ${esc(l.licence)}</li>`).join('')}
    </ul>
    <p class="sub">Les enregistrements sont repris tels quels, convertis en MP3 et débarrassés du silence du début et de la fin ; ils restent sous leur licence d’origine. Le détail est dans <code>LICENCES.md</code>.</p>
    <p class="sub">Un mot mal dit ? Le drapeau 🚩 écarte cette voix-là et rend la main à la synthèse.</p>
  </section>` : ''}
  <section class="card mt">
    <h3>Les tracés</h3>
    <p>Le dessin trait par trait de chaque caractère vient de <b>Make Me a Hanzi</b>, qui l’a extrait des polices calligraphiques <b>Arphic</b> (<i>AR PL UMing</i> et <i>AR PL KaitiM</i>), distribuées sous licence publique Arphic et LGPL.</p>
    <p class="sub">Seuls les caractères du site sont repris, redessinés dans un carré de 256 unités. Le détail est dans <code>LICENCES.md</code>.</p>
  </section>
  <section class="card mt">
    <h3>Les polices</h3>
    <p>Noto Sans SC et Noto Serif SC (Google Fonts, licence SIL Open Font) pour les caractères, Nunito pour le français.</p>
  </section>
  <p class="sub center mt"><a href="#/progres">← Mes progrès</a></p>`;
}
routes.credits = credits;
