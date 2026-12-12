'use strict';
/* ============ Le tracé des caractères ============
   Chaque caractère est dessiné trait par trait, dans l'ordre d'écriture, puis on peut l'écrire
   soi-même au doigt ou à la souris : le site compare le geste à la ligne médiane du trait.

   Les tracés sont dans traces.js (fabriqué par outils/traces.py, 1 Mo) : il arrive en
   arrière-plan grâce au <link rel="prefetch"> de index.html et n'est lu qu'ici, à la demande.

   Repère : les données vont de 0 à 256, l'axe Y à l'envers — d'où le transform
   « scale(1,-1) translate(0,-225) » autour des chemins. À l'écran, y vaut donc 225 − y. */

const TRACE_BASE = 225;
let numeroTrace = 0, tracesPromesse = null;

function chargerTraces() {
  if (window.TRACES) return Promise.resolve(true);
  if (!tracesPromesse) {
    const lien = document.querySelector('link[rel="prefetch"][href^="traces.js"]');
    tracesPromesse = new Promise((fini) => {
      const s = document.createElement('script');
      s.src = lien ? lien.getAttribute('href') : 'traces.js';
      s.onload = () => fini(true);
      s.onerror = () => fini(false);
      document.head.appendChild(s);
    });
  }
  return tracesPromesse;
}
const traceDe = (hz) => (window.TRACES || {})[hz] || null;

/* ============ De quoi un caractère est fait (composants.js) ============ */
const COMPO = window.COMPO || {};
const SIGNES = '⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻？';
// Les morceaux visibles d'un caractère, sans les signes qui disent comment ils sont placés
const piecesDe = (hz) => [...((COMPO[hz] || {}).d || '')].filter((c) => !SIGNES.includes(c) && c !== hz);

// Tous les morceaux, y compris ceux des morceaux : c'est ainsi que 清 contient 氵, via 青
const _pieces = {};
function toutesPieces(hz) {
  if (_pieces[hz]) return _pieces[hz];
  const vues = new Set(), file = piecesDe(hz);
  while (file.length) {
    const p = file.shift();
    if (vues.has(p)) continue;
    vues.add(p);
    piecesDe(p).forEach((x) => file.push(x));
  }
  _pieces[hz] = vues;
  return vues;
}
// Ce caractère contient-il l'un de ces morceaux (la clé, ou sa forme réduite) ?
const contientMorceau = (hz, morceaux) => morceaux.some((m) => hz === m || toutesPieces(hz).has(m));
// Les mots du site écrits avec un caractère qui contient ce morceau
const motsAvecMorceau = (morceaux) => WORDS.filter((w) => [...w.hz].some((c) => contientMorceau(c, morceaux)));
const nomDeCle = (c) => { const k = CLES.find((x) => x[0] === c || x[1] === c); return k ? k[2] : ''; };

const FORMATIONS = {
  picto: 'Pictogramme : le caractère dessine la chose elle-même.',
  ideog: 'Idéogramme : le sens naît de la rencontre des parties.',
  phono: 'Idéophonogramme : une partie donne le sens, l’autre le son — c’est le cas de la plupart des caractères.',
};

function blocComposition(hz) {
  const c = COMPO[hz];
  const pieces = piecesDe(hz);
  if (!c || !pieces.length) return '';
  const piece = (p) => `<a class="piece" href="#/tracer/${encodeURIComponent(p)}" lang="zh-CN" title="${esc(nomDeCle(p) || 'Voir son tracé')}">${esc(p)}</a>${nomDeCle(p) ? `<small>${esc(nomDeCle(p))}</small>` : ''}`;
  const role = c.t === 'phono' && c.s && c.p
    ? `<p>Le sens vient de <b lang="zh-CN">${esc(c.s)}</b>${nomDeCle(c.s) ? ` (${esc(nomDeCle(c.s))})` : ''}, le son de <b lang="zh-CN">${esc(c.p)}</b>.</p>`
    : '';
  return `<section class="card mt">
    <h3>De quoi il est fait</h3>
    <div class="pieces">${pieces.map(piece).join('<span class="plus">+</span>')}</div>
    ${role}
    ${c.t && FORMATIONS[c.t] ? `<p class="sub">${FORMATIONS[c.t]}</p>` : ''}
    ${c.r && !pieces.includes(c.r) ? `<p class="sub">Sa clé : <b lang="zh-CN">${esc(c.r)}</b>${nomDeCle(c.r) ? ` — ${esc(nomDeCle(c.r))}` : ''}</p>` : ''}
  </section>`;
}
// À l'écran : l'axe Y des données est à l'envers
const aEcran = (med) => med.map(([x, y]) => [x, TRACE_BASE - y]);

/* ============ Dessiner ============ */
const ligneDe = (med) => (med.length > 1
  ? 'M ' + med.map((p) => p.join(' ')).join(' L ')
  : `M ${med[0][0]} ${med[0][1]} L ${med[0][0] + 0.6} ${med[0][1]}`);

function svgTrace(hz, { grille = true, numeros = true, classe = '' } = {}) {
  const d = traceDe(hz);
  if (!d) return '<p class="sub">Le tracé de ce caractère n’est pas dans le site.</p>';
  const uid = 'tr' + (++numeroTrace);
  return `<svg class="trace ${classe}" viewBox="0 0 256 256" role="img" aria-label="Tracé de ${esc(hz)}">
    ${grille ? `<g class="trace-grille">
      <rect x="3" y="3" width="250" height="250" rx="6"/>
      <line x1="3" y1="128" x2="253" y2="128"/><line x1="128" y1="3" x2="128" y2="253"/>
      <line x1="3" y1="3" x2="253" y2="253"/><line x1="253" y1="3" x2="3" y2="253"/>
    </g>` : ''}
    <defs>${d.s.map((p, i) => `<clipPath id="${uid}-${i}"><path d="${p}"/></clipPath>`).join('')}</defs>
    <g transform="scale(1,-1) translate(0,-${TRACE_BASE})">
      <g class="trace-guide">${d.s.map((p) => `<path d="${p}"/>`).join('')}</g>
      ${d.m.map((med, i) => `<g clip-path="url(#${uid}-${i})"><path class="pinceau" data-n="${i}" d="${ligneDe(med)}"/></g>`).join('')}
    </g>
    <g class="trace-encre"></g>
    ${numeros ? `<g class="trace-nums">${d.m.map((med, i) => {
      const [x, y] = aEcran(med)[0];
      return `<text x="${x}" y="${y + 4}" data-n="${i}">${i + 1}</text>`;
    }).join('')}</g>` : ''}
  </svg>`;
}

/* ============ Animer ============ */
function etatTrait(p, fait) {
  const L = p.getTotalLength();
  p.style.strokeDasharray = `${L} ${L}`;
  p.style.strokeDashoffset = fait ? 0 : L;
  // Un trait « vide » laisse quand même un rond, à cause des bouts arrondis : on le cache.
  p.style.visibility = fait ? 'visible' : 'hidden';
  p.classList.toggle('fait', !!fait);
}
function poserTraits(svg, jusque = -1) {
  svg.querySelectorAll('.pinceau').forEach((p, i) => etatTrait(p, i <= jusque));
  // Trois états, et c'est voulu : fait à l'encre, le prochain en gris franc, les autres
  // fantômes. Le numéro dont on a besoin est celui du trait qu'on s'apprête à tirer ; les
  // suivants n'ont à dire que « pas encore ».
  svg.querySelectorAll('.trace-nums text').forEach((t, i) => {
    t.classList.toggle('fait', i <= jusque);
    t.classList.toggle('suivant', i === jusque + 1);
  });
}
// Certains navigateurs embarqués ne déclenchent jamais requestAnimationFrame : on prend
// le premier des deux qui répond, l'image ou le minuteur.
function prochaineImage(fn) {
  let fait = false;
  const une = () => { if (!fait) { fait = true; fn(performance.now()); } };
  requestAnimationFrame(une);
  setTimeout(une, 24);
}

function tracerUn(p, lent, apres) {
  const L = p.getTotalLength();
  const duree = Math.min(1700, Math.max(280, 280 + L * (lent ? 8 : 3.4)));
  const debut = performance.now();
  p.style.visibility = 'visible';
  p.classList.add('fait');
  const pas = (t) => {
    if (!p.isConnected) return;            // la page a changé : on s'arrête là
    const k = Math.min(1, (t - debut) / duree);
    p.style.strokeDashoffset = L * (1 - k);
    if (k < 1) prochaineImage(pas); else apres && apres();
  };
  prochaineImage(pas);
}
function animerTrace(svg, { lent = false, depuis = 0, jusque = null, fini = null } = {}) {
  const traits = [...svg.querySelectorAll('.pinceau')];
  if (!traits.length) return;
  const nums = [...svg.querySelectorAll('.trace-nums text')];
  const dernier = jusque === null ? traits.length - 1 : jusque;
  poserTraits(svg, depuis - 1);
  let i = depuis;
  const suivant = () => {
    if (!svg.isConnected) return;
    if (i > dernier) { fini && fini(); return; }
    if (nums[i]) { nums[i].classList.add('fait'); nums[i].classList.remove('suivant'); }
    if (nums[i + 1]) nums[i + 1].classList.add('suivant');
    tracerUn(traits[i], lent, () => { i += 1; timers.push(setTimeout(suivant, lent ? 300 : 150)); });
  };
  suivant();
}

/* ============ Juger un trait écrit à la main ============ */
const longueurDe = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);

function reechantillonner(pts, n) {
  const total = longueurDe(pts);
  if (total === 0) return Array.from({ length: n }, () => pts[0]);
  const sortie = [pts[0]];
  let i = 1, reste = total / (n - 1), [px, py] = pts[0];
  while (sortie.length < n && i < pts.length) {
    const [qx, qy] = pts[i];
    const d = Math.hypot(qx - px, qy - py);
    if (d >= reste && d > 0) {
      const k = reste / d;
      px += (qx - px) * k; py += (qy - py) * k;
      sortie.push([px, py]);
      reste = total / (n - 1);
    } else { reste -= d; [px, py] = [qx, qy]; i += 1; }
  }
  while (sortie.length < n) sortie.push(pts[pts.length - 1]);
  return sortie;
}
const ecartMoyen = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;

/* Renvoie 'ok', ou le genre d'erreur — c'est ce qui fait le conseil affiché. */
function juger(trace, med) {
  if (trace.length < 2) return 'court';
  const lm = longueurDe(med), lt = longueurDe(trace);
  const depart = Math.hypot(trace[0][0] - med[0][0], trace[0][1] - med[0][1]);
  if (lm < 26) return depart < 48 && lt < 120 ? 'ok' : (depart >= 48 ? 'endroit' : 'forme');
  if (lt < lm * 0.4) return 'court';
  if (lt > lm * 3) return 'long';
  const a = reechantillonner(trace, 16), b = reechantillonner(med, 16);
  const avant = ecartMoyen(a, b), arriere = ecartMoyen(a, [...b].reverse());
  if (arriere + 6 < avant) return 'sens';
  if (depart > 64) return 'endroit';
  return avant <= 34 ? 'ok' : 'forme';
}
const CONSEILS = {
  court: 'Le trait est trop court — va jusqu’au bout.',
  long: 'Le trait dépasse — arrête-toi là où il se termine.',
  sens: 'Bon trait, mais à l’envers : on écrit de haut en bas et de gauche à droite.',
  endroit: 'Ce n’est pas là que ce trait commence.',
  forme: 'Presque : suis mieux la forme du trait.',
};

/* ============ La page du tracé ============ */
function tracer(hz) {
  hz = (hz || '').charAt(0);
  if (!hz) { location.hash = '#/caracteres'; return; }
  app.innerHTML = '<p class="sub centre">Chargement des tracés…</p>';
  chargerTraces().then((ok) => {
    if (!location.hash.startsWith('#/tracer')) return;    // on est déjà reparti ailleurs
    if (!ok) { app.innerHTML = '<p class="sub centre">Les tracés n’ont pas pu être chargés. Réessaie quand tu auras du réseau.</p>'; return; }
    pageTrace(hz);
  });
}
routes.tracer = tracer;

function pageTrace(hz) {
  const d = traceDe(hz);
  const mot = WORDS.find((w) => w.hz === hz);
  const cle = CLES.find((k) => k[0] === hz || k[1] === hz);
  const dedans = WORDS.filter((w) => w.hz !== hz && w.hz.includes(hz)).slice(0, 8);
  const retour = mot ? `#/dictionnaire/${encodeURIComponent(hz)}` : '#/caracteres/ordre';
  app.innerHTML = `
  <a class="retour" href="${retour}">← ${mot ? 'Sa fiche' : 'Les caractères'}</a>
  <section class="card fiche">
    <h2><span class="hz" lang="zh-CN">${esc(hz)}</span></h2>
    ${mot ? `${PY(mot.py, 'gros')}<p class="sub">${esc(mot.fr)}</p>` : cle ? `<p class="sub">Clé : ${esc(cle[2])}</p>` : ''}
    <div class="trace-boite">${d ? svgTrace(hz) : '<p class="sub">Pas de tracé pour ce caractère.</p>'}</div>
    ${d ? `
    <p class="trace-etat" id="trEtat">${d.s.length} trait${d.s.length > 1 ? 's' : ''}</p>
    <div class="row centre">
      <button class="btn petit" id="trRejouer">▶ Revoir</button>
      <button class="btn ghost petit" id="trLent">🐢 Lentement</button>
      <button class="btn ghost petit" id="trPrec">◀</button>
      <button class="btn ghost petit" id="trSuiv">▶ Trait par trait</button>
    </div>
    <div class="row centre mt">
      <button class="btn gold" id="trEcrire">✍️ À toi d’écrire</button>
      ${mot ? sayBtn(hz, '🔊 Écouter') : ''}
    </div>` : ''}
  </section>
  ${blocComposition(hz)}
  ${cle ? `<section class="card mt"><h3>C’est une clé</h3><p>${esc(cle[4])}</p>
    <p class="sub"><a href="#/caracteres/cles/${encodeURIComponent(cle[0])}">Voir sa fiche →</a></p></section>` : ''}
  ${dedans.length ? `<section class="card mt"><h3>Des mots qui le contiennent</h3>
    <div class="dico">${dedans.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">${HZ(w.hz, '', w.py)}${PY(w.py)}<b>${esc(w.fr)}</b></a>`).join('')}</div></section>` : ''}
  <p class="sub centre mt">De haut en bas, de gauche à droite — <a href="#/caracteres/ordre">les sept règles d’ordre</a>.</p>`;
  if (!d) return;

  const svg = $('.trace');
  const etat = $('#trEtat');
  let pas = -1;    // le dernier trait montré, en mode « trait par trait »
  const direPas = () => { etat.textContent = pas < 0 ? `${d.s.length} trait${d.s.length > 1 ? 's' : ''}` : `Trait ${pas + 1} sur ${d.s.length}`; };

  animerTrace(svg, { fini: () => { pas = d.s.length - 1; direPas(); } });
  $('#trRejouer').onclick = () => { pas = -1; direPas(); animerTrace(svg, { fini: () => { pas = d.s.length - 1; direPas(); } }); };
  $('#trLent').onclick = () => { pas = -1; direPas(); animerTrace(svg, { lent: true, fini: () => { pas = d.s.length - 1; direPas(); } }); };
  $('#trSuiv').onclick = () => {
    if (pas >= d.s.length - 1) { pas = -1; poserTraits(svg, -1); direPas(); return; }
    pas += 1; poserTraits(svg, pas - 1); direPas();
    animerTrace(svg, { depuis: pas, jusque: pas });
  };
  $('#trPrec').onclick = () => { pas = Math.max(-1, pas - 1); poserTraits(svg, pas); direPas(); };
  $('#trEcrire').onclick = () => ecrireTrace(hz);
}

/* ============ Écrire le caractère soi-même ============ */
function ecrireTrace(hz) {
  const d = traceDe(hz);
  const mot = WORDS.find((w) => w.hz === hz);
  const medians = d.m.map(aEcran);
  app.innerHTML = `
  <a class="retour" href="#/tracer/${encodeURIComponent(hz)}">← Le tracé</a>
  <section class="card fiche">
    <h2>Écris <span class="hz" lang="zh-CN">${esc(hz)}</span></h2>
    <p class="sub">${mot ? esc(mot.fr) + ' · ' : ''}${d.s.length} trait${d.s.length > 1 ? 's' : ''} · suis l’ordre d’écriture</p>
    <div class="trace-boite ecrire">${svgTrace(hz, { numeros: false, classe: 'a-ecrire' })}</div>
    <p class="trace-etat" id="trEtat">Trait 1 sur ${d.s.length}</p>
    <p class="trace-conseil" id="trConseil">Dessine le premier trait avec le doigt ou la souris.</p>
    <div class="row centre">
      <button class="btn ghost petit" id="trAide">💡 Montre-moi</button>
      <button class="btn ghost petit" id="trRecommencer">↺ Recommencer</button>
    </div>
  </section>`;

  const svg = $('.trace'), encre = svg.querySelector('.trace-encre');
  const etat = $('#trEtat'), conseil = $('#trConseil');
  let n = 0, rates = 0, points = null, crayon = null;
  poserTraits(svg, -1);

  const point = (e) => {
    const r = svg.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 256, ((e.clientY - r.top) / r.height) * 256];
  };
  const majEtat = () => { etat.textContent = n < d.s.length ? `Trait ${n + 1} sur ${d.s.length}` : 'Terminé !'; };

  const commencer = (e) => {
    if (n >= d.s.length) return;
    e.preventDefault();
    points = [point(e)];
    crayon = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    crayon.setAttribute('class', 'encre');
    encre.appendChild(crayon);
    try { svg.setPointerCapture(e.pointerId); } catch { /* le doigt suffit */ }
  };
  const suivre = (e) => {
    if (!points) return;
    e.preventDefault();
    points.push(point(e));
    crayon.setAttribute('d', ligneDe(points));
  };
  const lacher = () => {
    if (!points) return;
    const trace = points, verdict = juger(trace, medians[n]);
    points = null;
    const effacer = () => { if (crayon) { crayon.remove(); crayon = null; } };
    if (verdict === 'ok') {
      effacer();
      rates = 0;
      etatTrait(svg.querySelectorAll('.pinceau')[n], true);
      n += 1;
      majEtat();
      if (n >= d.s.length) return finir();
      conseil.textContent = ['Oui !', 'Bien.', 'C’est ça.', 'Parfait.'][n % 4] + ' Au suivant.';
      conseil.className = 'trace-conseil bon';
      return;
    }
    crayon.classList.add('faux');
    timers.push(setTimeout(effacer, 450));
    rates += 1;
    conseil.className = 'trace-conseil faux';
    conseil.textContent = CONSEILS[verdict] || CONSEILS.forme;
    if (rates >= 3) { conseil.textContent = 'Regarde bien celui-ci…'; montrer(); rates = 0; }
  };
  const montrer = () => {
    const p = svg.querySelectorAll('.pinceau')[n];
    if (!p) return;
    etatTrait(p, false);
    tracerUn(p, true, () => timers.push(setTimeout(() => { if (p.isConnected && n < d.s.length) etatTrait(p, false); }, 700)));
  };
  const finir = () => {
    conseil.className = 'trace-conseil bon';
    const premier = !S.tracesEcrites.includes(hz);
    if (premier) { S.tracesEcrites.push(hz); save(); addXP(3); confetti(); }
    conseil.innerHTML = premier
      ? `🎉 Tu l’as écrit en entier ! <b>+3 XP</b>`
      : '🎉 Tu l’as écrit en entier !';
    $('#trAide').hidden = true;
    $('#trRecommencer').textContent = '↺ Encore';
    verifierBadges();
  };

  svg.addEventListener('pointerdown', commencer);
  svg.addEventListener('pointermove', suivre);
  svg.addEventListener('pointerup', lacher);
  svg.addEventListener('pointercancel', lacher);
  $('#trAide').onclick = montrer;
  $('#trRecommencer').onclick = () => ecrireTrace(hz);
}
