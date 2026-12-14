'use strict';
/* ============ Outils ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);

/* ============ Les tons, en couleurs ============
   Chaque ton a sa couleur, partout sur le site : on finit par les reconnaître d'un coup d'œil. */
const TON_NOMS = ['', 'premier ton (plat)', 'deuxième ton (montant)', 'troisième ton (plongeant)', 'quatrième ton (tombant)', 'ton neutre'];
const SANS_ACCENT = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4', 'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4', 'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'ü1', 'ǘ': 'ü2', 'ǚ': 'ü3', 'ǜ': 'ü4' };
// Le ton d'une syllabe, lu sur son accent
function tonDe(syl) {
  for (const c of syl.toLowerCase()) if (SANS_ACCENT[c]) return +SANS_ACCENT[c][1];
  return 5;
}
// Le pinyin sans ses accents (pour la saisie au clavier et les comparaisons)
const sansAccents = (s) => [...s.toLowerCase()].map((c) => (SANS_ACCENT[c] ? SANS_ACCENT[c][0] : c)).join('').replace(/ü/g, 'v');
const FINALES_LONGUES = ['iang', 'iong', 'uang', 'ueng', 'üan', 'uai', 'uan', 'ian', 'iao', 'ing', 'ong', 'eng', 'ang', 'üe', 'ün', 'ua', 'uo', 'ui', 'un', 'ia', 'ie', 'iu', 'in', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'er', 'a', 'o', 'e', 'i', 'u', 'ü'];
const INITIALES_LISTE = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
// Découpe un pinyin en syllabes : « xièxie » → ['xiè', 'xie']. Sert à colorer les tons.
function syllabes(py) {
  const out = [];
  for (const bloc of py.split(/([\s·'’,.!?！？。，…:：\-]+)/)) {
    if (!bloc || /^[\s·'’,.!?！？。，…:：\-]+$/.test(bloc)) { if (bloc) out.push({ txt: bloc, ton: 0 }); continue; }
    let reste = bloc;
    let garde = 0;
    while (reste && garde++ < 12) {
      const nu = sansAccents(reste).replace(/v/g, 'ü');
      let ini = INITIALES_LISTE.find((i) => nu.startsWith(i)) || '';
      let fin = FINALES_LONGUES.find((f) => nu.slice(ini.length).startsWith(f));
      if (!fin && ini) { ini = ''; fin = FINALES_LONGUES.find((f) => nu.startsWith(f)); }
      const n = fin ? ini.length + fin.length : reste.length;
      const syl = reste.slice(0, n);
      out.push({ txt: syl, ton: tonDe(syl) });
      reste = reste.slice(n);
    }
  }
  return out;
}
// Le pinyin coloré par tons
const PY = (py, cls = '') => `<span class="py ${cls}">${syllabes(py).map((s) => (s.ton ? `<span class="t${s.ton}">${esc(s.txt)}</span>` : esc(s.txt))).join('')}</span>`;
// Les caractères, colorés par tons quand le découpage correspond
function HZ(hz, cls = '', py = '') {
  const chars = [...hz];
  const syl = py ? syllabes(py).filter((s) => s.ton) : [];
  const col = syl.length === chars.filter((c) => /[一-鿿]/.test(c)).length;
  let i = 0;
  const dedans = chars.map((c) => {
    if (!/[一-鿿]/.test(c)) return esc(c);
    const t = col ? syl[i++].ton : 0;
    return `<span class="hz-c${t ? ' t' + t : ''}">${esc(c)}</span>`;
  }).join('');
  return `<span class="hz ${cls}" lang="zh-CN">${dedans}</span>`;
}
const sayBtn = (t, label = '🔊') => `<button class="say" data-say="${esc(t)}" title="Écouter">${label}</button>`;

/* ============ Le vocabulaire ============ */
const WORDS = THEMES.flatMap((t) => t.words.map(([hz, py, fr]) => ({ hz, py, fr, theme: t.id })));
// Les phrases utiles et les mots des leçons rejoignent les cartes
EXPRESSIONS.forEach(([hz, py, fr]) => WORDS.push({ hz, py, fr, theme: 'expressions' }));
LECONS.forEach((l) => (l.mots || []).forEach(([hz, py, fr]) => { if (!WORDS.some((w) => w.hz === hz)) WORDS.push({ hz, py, fr, theme: 'lecons' }); }));
THEMES.push({ id: 'expressions', name: 'Phrases utiles', emoji: '💬', niveau: 2, words: EXPRESSIONS });
THEMES.push({ id: 'lecons', name: 'Mots des leçons', emoji: '📖', niveau: 2, words: LECONS.flatMap((l) => l.mots || []) });
const motDe = (hz) => WORDS.find((w) => w.hz === hz);
const themeWords = (id) => (!id || id === 'tout' ? WORDS : id === 'mesmots' ? WORDS.filter((w) => w.theme === 'mesmots') : WORDS.filter((w) => w.theme === id));
/* Les cartes ne contiennent que le vocabulaire déjà rencontré — c'est rencontres.js qui
   sait ce que le site a mis sous les yeux et quand. Le filtre est ici et pas dans
   themeWords : la page d'une leçon montre les dix mots de son thème, et le parcours
   demande 80 % d'un thème su ; ces deux-là doivent continuer de voir le thème entier. */
const cartesDe = (list) => {
  if (typeof rencontres !== 'function') return list;
  const vus = rencontres();
  return list.filter((w) => vus.has(w.hz));
};
const cartesDu = (theme) => cartesDe(themeWords(theme));

const themeName = (id) => (!id || id === 'tout' ? 'Tous les thèmes'
  : id === 'resistent' ? 'Les mots qui résistent'
    : (THEMES.find((t) => t.id === id) || { name: 'Thème' }).name);

/* Les mots qu'on rate le plus. « Mes progrès » les affichait depuis toujours, mais sans rien
   pour les travailler : on regardait la liste de ses fautes sans pouvoir s'y remettre.
   C'est une série de cartes comme une autre, sauf qu'elle ne vient d'aucun thème. */
const motsQuiResistent = (n = 12) => cartesDe(Object.keys(S.erreurs)
  .sort((a, b) => S.erreurs[b] - S.erreurs[a])
  .map(motDe)
  .filter(Boolean))
  .slice(0, n);

/* ============ Sauvegarde ============ */
const KEY = 'zhongwen-ludique-v1';
const defaults = () => ({
  xp: 0, yuan: 0, days: {}, streak: 0, lastDay: null, cards: {}, badges: [], best: { chrono: 0, memoire: 0, tons: 0, chercher: 0 },
  goal: 40, stats: { quiz: 0, q: 0, ok: 0 }, lecons: {}, jour: {}, cartesJour: null, erreurs: {}, mesMots: [], night: false, theme: 'encre',
  pinyinVu: [], clesVues: [], gramVues: [], decoVues: [], sansPinyin: false, trad: false, lastExport: null,
  sonsAvis: {}, sonsRefaitVu: {}, tracesEcrites: [], histoires: {}, roman: {}, romanOu: 0, mur: {}, murOu: 0, pluie: {}, pluieOu: 0, jours: {}, joursOu: 0, ecart: {}, ecartOu: 0, groupe: {}, groupeOu: 0, parler: {}, enquete: {}, docs: {}, annonces: {}, tonsChanges: {}, histPy: false, histFr: false, paliers: {},
  voixHumaines: true, voixRefusees: {}, hskCible: null, hskCopies: [],
  pcFaites: null, pcJour: null,   // combien d'étapes du parcours étaient acquises, et le jour où ça a bougé
  cartesRaz: 0,                   // les cartes ont-elles été remises à zéro (voir plus bas)
  gram: {},                       // les points de grammaire travaillés : { box, due, vus, ok } (exercer.js)
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = defaults(); }
S.best = Object.assign(defaults().best, S.best);
S.stats = Object.assign(defaults().stats, S.stats);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* tant pis */ } };

/* Les cartes remises à zéro, une fois, sur chaque appareil. Les boîtes contenaient le
   vocabulaire de tout le site, hôpital et marché de nuit compris, et les mots jamais vus
   repartaient dans la première boîte à chaque séance : la progression ne voulait plus rien
   dire. On repart de ce qui a été rencontré (rencontres.js). Les erreurs partent avec, sans
   quoi « les mots qui résistent » resterait une liste de mots inconnus.
   L'XP, les yuans, les badges, les leçons et les lectures ne sont pas touchés. */
if (!S.cartesRaz) { S.cards = {}; S.erreurs = {}; S.cartesRaz = 1; save(); }

// « Mes mots » : le vocabulaire qu'on ajoute soi-même
function inscrireMot([hz, py, fr]) {
  let t = THEMES.find((x) => x.id === 'mesmots');
  if (!t) { t = { id: 'mesmots', name: 'Mes mots', emoji: '⭐', niveau: 1, words: [] }; THEMES.unshift(t); }
  t.words.push([hz, py, fr]);
  WORDS.push({ hz, py, fr, theme: 'mesmots' });
}
S.mesMots.forEach(inscrireMot);
function ajouterMesMots(m) {
  if (S.mesMots.some((x) => x[0] === m[0]) || WORDS.some((w) => w.hz === m[0] && w.theme !== 'mesmots')) { toast('Ce mot est déjà dans tes cartes.'); return false; }
  S.mesMots.push(m); inscrireMot(m); save(); return true;
}
function retirerMesMots(hz) {
  S.mesMots = S.mesMots.filter((m) => m[0] !== hz);
  const i = WORDS.findIndex((w) => w.theme === 'mesmots' && w.hz === hz);
  if (i >= 0) WORDS.splice(i, 1);
  const t = THEMES.find((x) => x.id === 'mesmots');
  if (t) { t.words = t.words.filter((m) => m[0] !== hz); if (!t.words.length) THEMES.splice(THEMES.indexOf(t), 1); }
  save();
}

/* ============ Niveau, série, yuans ============ */
const level = (xp = S.xp) => Math.floor(Math.sqrt(xp / 40)) + 1;
const levelXp = (l) => 40 * (l - 1) ** 2;
const streakNow = () => (S.lastDay && daysBetween(S.lastDay, dayKey()) <= 1 ? S.streak : 0);
const mastered = (list = WORDS) => list.filter((w) => (S.cards[w.hz]?.box || 0) >= 3).length;

function addXP(n) {
  if (n <= 0) return;
  const today = dayKey();
  const avant = S.days[today] || 0, lvAvant = level();
  if (S.lastDay !== today) {
    const manques = S.lastDay ? daysBetween(S.lastDay, today) - 1 : -1;
    S.streak = manques === 0 ? S.streak + 1 : 1;
    S.lastDay = today;
  }
  S.xp += n;
  S.days[today] = avant + n;
  S.yuan += Math.max(1, Math.round(n / 5));
  if (level() > lvAvant) { S.yuan += 20; toast(`🎉 Niveau ${level()} ! +20 元`); confetti(); }
  save();
  if (avant < S.goal && S.days[today] >= S.goal) { toast('🎯 Objectif du jour atteint !'); confetti(); }
  header();
  majRail();
  verifierBadges();
}

/* ============ Badges ============ */
const BADGES = [
  { id: 'premier', em: '🌱', nom: 'Première pousse', desc: 'Gagner ses premiers 10 XP', ok: () => S.xp >= 10 },
  { id: 'cent', em: '💯', nom: 'Cent XP', desc: 'Atteindre 100 XP', ok: () => S.xp >= 100 },
  { id: 'mille', em: '🏔️', nom: 'Mille XP', desc: 'Atteindre 1000 XP', ok: () => S.xp >= 1000 },
  { id: 'serie3', em: '🔥', nom: 'Trois jours', desc: 'Trois jours d’affilée', ok: () => streakNow() >= 3 },
  { id: 'serie7', em: '🏮', nom: 'Une semaine', desc: 'Sept jours d’affilée', ok: () => streakNow() >= 7 },
  { id: 'tons', em: '🎵', nom: 'Oreille juste', desc: '10 tons reconnus de suite', ok: () => S.best.tons >= 10 },
  { id: 'cartes20', em: '🃏', nom: 'Vingt mots sus', desc: '20 mots maîtrisés', ok: () => mastered() >= 20 },
  { id: 'cartes100', em: '📚', nom: 'Cent mots sus', desc: '100 mots maîtrisés', ok: () => mastered() >= 100 },
  { id: 'lecon1', em: '📖', nom: 'Première leçon', desc: 'Finir la leçon 1', ok: () => !!S.lecons[1] },
  { id: 'lecons5', em: '🧭', nom: 'Cinq leçons', desc: 'Finir cinq leçons', ok: () => Object.keys(S.lecons).length >= 5 },
  { id: 'lecons10', em: '🎓', nom: 'Dix leçons', desc: 'Finir dix leçons', ok: () => Object.keys(S.lecons).length >= 10 },
  { id: 'lecons50', em: '🏅', nom: 'À mi-chemin', desc: 'Finir cinquante leçons', ok: () => Object.keys(S.lecons).length >= 50 },
  { id: 'lecons100', em: '🏆', nom: 'Toutes les leçons', desc: 'Finir toutes les leçons', ok: () => Object.keys(S.lecons).length >= LECONS.length },
  { id: 'cles', em: '🗝️', nom: 'Trousseau', desc: 'Voir 20 clés', ok: () => (S.clesVues || []).length >= 20 },
  { id: 'pinyin', em: '🔤', nom: 'Pinyin en main', desc: 'Parcourir toutes les initiales', ok: () => (S.pinyinVu || []).length >= INITIALES.length },
  { id: 'chrono', em: '⏱️', nom: 'Vif d’esprit', desc: '15 bonnes réponses au chrono', ok: () => S.best.chrono >= 15 },
];
function verifierBadges() {
  BADGES.forEach((b) => {
    if (!S.badges.includes(b.id) && b.ok()) { S.badges.push(b.id); save(); toast(`${b.em} Badge : ${b.nom} !`); }
  });
}

/* ============ Toast et confettis ============ */
let toastT = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('vu');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('vu'), 2600);
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const n = 26, box = document.createElement('div');
  box.className = 'confetti';
  box.innerHTML = Array.from({ length: n }, () => {
    const c = ['#d94f45', '#e8a33d', '#3f9b6d', '#3c6fd1', '#b5538f'][(Math.random() * 5) | 0];
    return `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:${c};animation-delay:${(Math.random() * .4).toFixed(2)}s"></i>`;
  }).join('');
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2400);
}

/* ============ Le son ============
   Les fichiers enregistrés (audio/sons.js) d'abord, sinon la voix chinoise du navigateur. */
const SOUNDS = window.SONS || {};
const VOIX = window.VOIX || {};
// Trois rangs pour dire un mot : la voix d'une vraie personne (Lingua Libre) quand il en
// existe une, sinon l'enregistrement de synthèse, sinon la voix du navigateur. Le drapeau 🚩
// fait descendre d'un rang : voix humaine écartée, ou son de synthèse à refaire (voir signaler.js).
const voixDe = (t) => (S.voixHumaines === false || (S.voixRefusees || {})[t] ? null : VOIX[t] || null);
function fichierSon(t) {
  const humaine = voixDe(t);
  if (humaine) return 'humain/' + humaine.fichier;
  return (S.sonsAvis || {})[t] === 'faux' ? null : SOUNDS[t] || null;
}
let player = null, finSon = null;
function stopAudio() {
  if (player) { player.pause(); player.onended = null; player.onerror = null; player = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (finSon) { finSon(); finSon = null; }
}
let voixZh = null, prevenu = false;
const chargerVoix = () => {
  const v = speechSynthesis.getVoices().filter((x) => /^(zh|cmn)/i.test(x.lang));
  voixZh = v.find((x) => /CN|Hans|Huihui|Xiaoxiao|Yunyang|Kangkang/i.test(x.name + x.lang)) || v[0] || null;
};
if ('speechSynthesis' in window) { chargerVoix(); speechSynthesis.onvoiceschanged = chargerVoix; }
// Un seul lecteur pour tout le site, débloqué au premier toucher (sinon les téléphones refusent le son)
const LECTEUR = new Audio();
LECTEUR.preload = 'auto';
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
let debloque = false;
function debloquerLecteur() {
  if (debloque) return;
  debloque = true;
  if (!LECTEUR.src || LECTEUR.paused) { LECTEUR.src = SILENCE; LECTEUR.play().catch(() => { debloque = false; }); }
  if ('speechSynthesis' in window) { try { speechSynthesis.resume(); } catch { /* rien */ } }
}
['pointerdown', 'touchend', 'keydown'].forEach((ev) => document.addEventListener(ev, debloquerLecteur, { capture: true, passive: true }));
// Lit un texte chinois. La promesse se termine à la fin de la lecture (ou si on l'interrompt).
function speak(texte, vitesse = 1) {
  stopAudio();
  return new Promise((resolve) => {
    const minuteur = setTimeout(() => fini(), 12000 / vitesse);
    function fini() { clearTimeout(minuteur); if (finSon === fini) finSon = null; resolve(); }
    finSon = fini;
    function synthese(alerter) {
      if (!('speechSynthesis' in window)) { if (alerter) toast('La synthèse vocale n’est pas disponible sur ce navigateur.'); return fini(); }
      chargerVoix();
      if (alerter && !voixZh && !prevenu) { prevenu = true; toast('Pas de voix chinoise trouvée : ouvre le site dans Microsoft Edge, ou ajoute la voix « Chinois (simplifié) » dans Windows.'); }
      const u = new SpeechSynthesisUtterance(texte);
      u.lang = 'zh-CN'; if (voixZh) u.voice = voixZh; u.rate = 0.85 * vitesse;
      u.onend = fini; u.onerror = fini;
      speechSynthesis.speak(u);
    }
    const f = fichierSon(texte);
    if (f) {
      player = LECTEUR;
      player.onended = fini;
      player.onerror = () => (navigator.onLine ? fini() : synthese(false));
      player.src = 'audio/' + f;
      player.playbackRate = vitesse; player.preservesPitch = true;
      player.play().catch(() => fini());
      return;
    }
    synthese(true);
  });
}
// Le bouton 🔊 devient 🐢 quelques secondes après l'écoute : on réécoute plus lentement
const LENT = 0.6;
function boutonLent(b, oui) {
  clearTimeout(b._lent);
  if (oui) {
    if (!b.classList.contains('say-lent')) { b.dataset.lab = b.innerHTML; b.innerHTML = b.dataset.lab.replace('🔊', '🐢') || '🐢'; }
    b.classList.add('say-lent'); b.title = 'Réécouter plus lentement';
    b._lent = setTimeout(() => boutonLent(b, false), 6000);
  } else if (b.classList.contains('say-lent')) { b.classList.remove('say-lent'); b.innerHTML = b.dataset.lab; b.title = 'Écouter'; }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-say]'); if (!b) return;
  e.stopPropagation();
  const lent = b.classList.contains('say-lent');
  if (b.classList.contains('say')) boutonLent(b, false);
  speak(b.dataset.say, lent ? LENT : 1).then(() => { if (b.isConnected && b.classList.contains('say')) boutonLent(b, true); });
}, true);

/* ============ Minuteurs et clavier propres à chaque écran ============ */
let timers = [], keyHandler = null;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const every = (fn, ms) => timers.push(setInterval(fn, ms));
function cleanup() {
  timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
  timers = [];
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
}
const onKey = (fn) => { keyHandler = fn; document.addEventListener('keydown', fn); };

/* ============ Les cartes : répétition espacée ============ */
const BOITES = [1, 2, 4, 8, 16, 32, 64];
const cardOf = (w) => (S.cards[w.hz] = S.cards[w.hz] || { box: 0, due: null, vus: 0, ok: 0 });
const isDue = (w) => { const c = S.cards[w.hz]; return !c || !c.due || c.due <= dayKey(); };
function noter(w, bon) {
  const c = cardOf(w);
  c.vus++;
  if (bon) { c.ok++; c.box = Math.min(BOITES.length - 1, (c.box || 0) + 1); } else { c.box = 0; S.erreurs[w.hz] = (S.erreurs[w.hz] || 0) + 1; }
  c.due = addDays(BOITES[c.box]);
  save();
  addXP(bon ? 4 : 1);
}

/* ============ L'en-tête et le menu ============ */
const ACTIVITES = [
  { id: 'parcours', em: '🧭', name: 'Mon parcours', zh: '我的路', desc: 'Quoi faire, dans l’ordre', color: '#c6843a' },
  { id: 'lecons', em: '📖', name: 'Les leçons', zh: '课文', desc: 'Cent vingt-quatre dialogues, pas à pas', color: '#d94f45' },
  { id: 'histoires', em: '📚', name: 'Les histoires', zh: '故事', desc: 'Lire des textes, mot à mot', color: '#8f6b3f' },
  { id: 'roman', em: '📕', name: 'Les romans', zh: '长篇', desc: 'Cinq récits entiers, chapitre par chapitre', color: '#8c4a5a' },
  { id: 'parler', em: '📣', name: 'À toi de parler', zh: '该你说', desc: 'Un récit dont tu décides', color: '#2f7d6b' },
  { id: 'enquete', em: '🕯', name: 'L’enquête', zh: '调查', desc: 'Six voix, un immeuble, un mort', color: '#6b4f8a' },
  { id: 'documents', em: '🧾', name: 'Dans la vraie vie', zh: '生活中文', desc: 'Lire ce qu’on lit vraiment', color: '#5a7d9a' },
  { id: 'pinyin', em: '🎵', name: 'Pinyin et tons', zh: '拼音', desc: 'Lire et entendre les sons', color: '#e8a33d' },
  { id: 'caracteres', em: '字', name: 'Les caractères', zh: '汉字', desc: 'Traits, clés et ordre d’écriture', color: '#3f9b6d' },
  { id: 'grammaire', em: '🧩', name: 'Grammaire', zh: '语法', desc: 'Les règles, une par une', color: '#3c6fd1' },
  { id: 'cartes', em: '🃏', name: 'Mes cartes', zh: '卡片', desc: 'Réviser au bon moment', color: '#b5538f' },
  { id: 'dictionnaire', em: '📔', name: 'Dictionnaire', zh: '词典', desc: 'Tout le vocabulaire du site', color: '#2f8f8f' },
  { id: 'jeux', em: '🎲', name: 'Jeux', zh: '游戏', desc: 'Quiz, tons, mémoire, chrono', color: '#8a63d2' },
  { id: 'decouvrir', em: '🏮', name: 'Découvrir', zh: '文化', desc: 'La Chine et son écriture', color: '#c9752b' },
  { id: 'hsk', em: '📜', name: 'L’examen HSK', zh: '汉语水平考试', desc: 'Le niveau officiel, et où tu en es', color: '#a8452f' },
  { id: 'progres', em: '🏆', name: 'Mes progrès', zh: '进度', desc: 'Niveau, série, badges', color: '#4f8a3f' },
];
const PALETTES = [
  ['encre', 'Encre et papier', '📜'],
  ['lanterne', 'Lanternes', '🏮'],
  ['jade', 'Jade', '🟢'],
  ['nuit', 'Nuit de Shanghai', '🌃'],
  ['pivoine', 'Pivoine', '🌸'],
  // Les neuf des maquettes. « Feux sur l'eau » et « Cerisier en fleurs »
  // s'appelaient « Nuit de lanternes » et « Lanternes » : deux Lanternes dans
  // la même liste, on ne saurait plus laquelle on choisit.
  ['glycine', 'Nuit de glycine', '💜'],
  ['glycinejour', 'Jour de glycine', '💐'],
  ['prunier', 'Lune de prunier', '🌕'],
  ['feux', 'Feux sur l’eau', '🎑'],
  ['neige', 'Carnet de neige', '❄️'],
  ['cerisier', 'Cerisier en fleurs', '🌺'],
  ['brume', 'Cercle de brume', '🏔️'],
  // Les deux affiches en cursive : les seules des dix-sept dont la police
  // changeait, et que le site n'avait jamais reprises.
  ['aster', 'Aster', '🪻'],
  ['zhumo', 'Encre rouge', '🖌️'],
];
const infoPage = (id) => (id === '' ? { id: '', em: '🏠', name: 'Accueil', zh: '首页', desc: 'Le programme du jour' } : ACTIVITES.find((x) => x.id === id));
const GROUPES_RAIL = [['', 'parcours', 'lecons', 'histoires', 'roman', 'parler', 'enquete', 'documents'], ['pinyin', 'caracteres', 'grammaire'], ['cartes', 'dictionnaire', 'jeux'], ['decouvrir', 'hsk', 'progres']];
$('#nav').innerHTML = GROUPES_RAIL.map((g) => g.map(infoPage).filter(Boolean).map((a) => `<a href="#/${a.id}" class="rail-lien" aria-label="${esc(a.name)}" data-nom="${esc(a.name)}" data-zh="${esc(a.zh)}" data-desc="${esc(a.desc)}"><span class="rail-ic">${a.em}<b class="rail-badge" data-badge="${a.id}"></b></span><span class="rail-txt"><span class="rail-nom">${esc(a.name)}</span><span class="rail-zh" lang="zh-CN">${esc(a.zh)}</span></span></a>`).join('')).join('<span class="rail-sep" aria-hidden="true"></span>');

// La bulle d'aide à côté du menu
(function bulleRail() {
  const bulle = $('#railBulle');
  const montrer = (l) => {
    if (matchMedia('(max-width: 900px)').matches) return;
    bulle.innerHTML = `<b>${esc(l.dataset.nom)}</b>${l.dataset.zh ? `<span class="hz" lang="zh-CN">${esc(l.dataset.zh)}</span>` : ''}<small>${esc(l.dataset.desc || '')}</small>`;
    const r = l.getBoundingClientRect();
    bulle.hidden = false;
    bulle.style.top = `${Math.max(8, Math.min(innerHeight - bulle.offsetHeight - 8, r.top + r.height / 2 - bulle.offsetHeight / 2))}px`;
    bulle.style.left = `${r.right + 14}px`;
  };
  const cacher = () => { bulle.hidden = true; };
  const brancher = (l) => { l.addEventListener('mouseenter', () => montrer(l)); l.addEventListener('focus', () => montrer(l)); l.addEventListener('mouseleave', cacher); l.addEventListener('blur', cacher); };
  $$('#nav a, #railMoi, #railPalette, .rail-logo').forEach(brancher);
  window.addEventListener('hashchange', cacher);
  const logo = $('.rail-logo');
  logo.dataset.nom = 'Zhongwen'; logo.dataset.zh = '中文'; logo.dataset.desc = 'Le chinois, un caractère après l’autre';
  $('#railPalette').dataset.nom = 'Thème'; $('#railPalette').dataset.desc = 'Changer les couleurs du site';
  $('#railMoi').dataset.nom = 'Mes progrès'; $('#railMoi').dataset.zh = '进度';
  // La palette
  const boite = $('#railThemes'), bouton = $('#railPalette');
  boite.innerHTML = PALETTES.map(([id, nom, em]) => `<button type="button" data-theme="${id}">${em} ${esc(nom)}</button>`).join('')
    + `<button type="button" id="btnNuit">🌙 Mode nuit</button>`;
  const fermer = () => { boite.hidden = true; bouton.setAttribute('aria-expanded', 'false'); };
  bouton.onclick = (e) => { e.stopPropagation(); boite.hidden = !boite.hidden; bouton.setAttribute('aria-expanded', String(!boite.hidden)); cacher(); };
  boite.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'btnNuit') { S.night = !S.night; } else { S.theme = b.dataset.theme; }
    save(); appliquerTheme(); fermer();
  };
  document.addEventListener('click', (e) => { if (!boite.hidden && !boite.contains(e.target) && e.target !== bouton) fermer(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermer(); });
})();
function appliquerTheme() {
  document.documentElement.dataset.theme = S.theme || 'encre';
  document.documentElement.dataset.nuit = S.night ? 'oui' : 'non';
  // Chaque thème a sa peinture. decor.js est chargé avant app.js, mais on teste
  // quand même : la coquille doit tenir debout si ce fichier manque.
  if (typeof dessinerDecor === 'function') dessinerDecor();
  $('#btnNuit').textContent = S.night ? '☀️ Mode jour' : '🌙 Mode nuit';
  $$('#railThemes [data-theme]').forEach((b) => b.classList.toggle('on', b.dataset.theme === (S.theme || 'encre')));
}

function header() {
  $('#hStreak').textContent = `🔥 ${streakNow()}`;
  $('#hXp').textContent = `⭐ ${S.xp}`;
  $('#hYuan').innerHTML = `<span lang="zh-CN">元</span> ${S.yuan}`;
  $('#hLvl').textContent = `Niv. ${level()}`;
}
function majRail() {
  const lv = level(), de = levelXp(lv), a = levelXp(lv + 1);
  const pct = Math.max(0, Math.min(100, Math.round(((S.xp - de) / (a - de)) * 100)));
  const moi = $('#railMoi');
  moi.style.setProperty('--p', pct);
  moi.innerHTML = `<span class="rail-avatar">🙂</span><b class="rail-niveau">${lv}</b>`;
  moi.dataset.desc = `Niveau ${lv} · ${pct} % vers le niveau ${lv + 1} · 🔥 ${streakNow()} jour${streakNow() > 1 ? 's' : ''}`;
  const aRevoir = WORDS.filter((w) => S.cards[w.hz] && isDue(w)).length;
  $$('[data-badge="cartes"]').forEach((b) => { b.textContent = aRevoir > 99 ? '99+' : aRevoir || ''; });
  const gramDus = typeof exoDus === 'function' ? exoDus().length : 0;
  $$('[data-badge="grammaire"]').forEach((b) => { b.textContent = gramDus > 99 ? '99+' : gramDus || ''; });
  const leconFaite = LECONS.every((l) => S.lecons[l.id]);
  $$('[data-badge="lecons"]').forEach((b) => { b.classList.toggle('point', !leconFaite); b.textContent = ''; });
}

/* ============ Le routeur ============ */
const routes = {};
function route() {
  cleanup();
  stopAudio();
  const [vue = '', ...args] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  // Le voile du décor s'ouvre sur l'accueil et nulle part ailleurs : c'est là que
  // la peinture du thème se regarde ; sur une page de leçon elle gênerait.
  document.documentElement.dataset.vue = routes[vue] ? vue : '';
  (routes[vue] || accueil)(...args);
  const actif = ['quiz', 'tons', 'memoire', 'chrono', 'clavier', 'jour'].includes(vue) ? 'jeux' : ['lecon'].includes(vue) ? 'lecons' : vue === 'tracer' ? 'caracteres' : vue === 'histoire' ? 'histoires' : vue === 'document' ? 'documents' : vue;
  $$('#nav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#/' + actif));
  // Sur téléphone le rail n'est plus une colonne mais une bande qui défile, et on n'en voit
  // que trois liens sur quatorze : on amène celui de la page où l'on est sous les yeux,
  // sinon rien ne dit où l'on se trouve — ni qu'il y a d'autres pages à côté.
  const ici = $('#nav a.on');
  if (ici) ici.scrollIntoView({
    block: 'nearest', inline: 'center',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  header(); majRail();
}
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });

/* ============ L'accueil ============ */
function accueil() {
  const auj = dayKey();
  const todayXp = S.days[auj] || 0, pct = Math.min(100, Math.round((todayXp / S.goal) * 100));
  const due = WORDS.filter((x) => S.cards[x.hz] && isDue(x)).length;
  const nouveaux = cartesDe(WORDS).filter((x) => !S.cards[x.hz]).length;
  const h = new Date().getHours();
  const salut = h < 11 ? ['早上好', 'zǎoshang hǎo', 'Bonjour'] : h < 14 ? ['中午好', 'zhōngwǔ hǎo', 'Bon midi'] : h < 18 ? ['下午好', 'xiàwǔ hǎo', 'Bon après-midi'] : h < 23 ? ['晚上好', 'wǎnshang hǎo', 'Bonsoir'] : ['晚安', 'wǎn’ān', 'Bonne nuit'];
  const jour = Math.floor(Date.now() / 864e5);
  const mot = WORDS[jour % WORDS.length];
  const poeme = POEMES[jour % POEMES.length];
  const prochaine = LECONS.find((l) => !S.lecons[l.id]) || LECONS[LECONS.length - 1];
  const dateFr = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  /* Le parcours est la seule chose du site qui sache où on en est dans les lectures — les
     histoires, le roman, les scènes, l'enquête, les documents. Sans lui, le programme du jour
     ne menait qu'aux leçons, aux cartes et aux jeux, et les cinq grandes œuvres n'avaient
     aucune raison de revenir d'elles-mêmes. */
  const pc = typeof etatParcours === 'function' ? etatParcours() : null;
  const etape = pc && pc.etapes[pc.courante];
  const taches = [
    { ok: !!S.lecons[prochaine.id], em: prochaine.emoji, nom: `Leçon ${prochaine.id} · ${prochaine.titre}`, sous: prochaine.sous, href: `#/lecon/${prochaine.id}` },
    { ok: S.cartesJour === auj, em: '🃏', nom: 'Mes cartes du jour', sous: due ? `${due} carte${due > 1 ? 's' : ''} à revoir` : nouveaux ? `${nouveaux} mots jamais vus` : 'tout est à jour', href: '#/cartes/tout' },
    // Au tout début, l'étape du parcours EST la prochaine leçon : inutile de la demander deux fois.
    ...(etape && etape.href !== `#/lecon/${prochaine.id}` ? [{ ok: S.pcJour === auj, em: '🧭', nom: `Mon parcours · ${etape.titre}`, sous: `Étape ${pc.courante + 1} sur ${pc.etapes.length} · ${etape.sous}`, href: etape.href }] : []),
    { ok: !!S.jour[auj], em: '🔎', nom: 'Le caractère caché', sous: '+25 XP une fois par jour', href: '#/jour' },
    { ok: todayXp >= S.goal, em: '⭐', nom: `Objectif : ${S.goal} XP`, sous: `${todayXp} XP gagnés aujourd’hui`, href: '#/progres' },
  ];
  const faites = taches.filter((t) => t.ok).length;
  const GROUPES = [
    ['Apprendre', ['parcours', 'lecons', 'histoires', 'roman', 'parler', 'enquete', 'documents', 'pinyin', 'caracteres', 'grammaire']],
    ['S’entraîner', ['cartes', 'jeux', 'dictionnaire']],
    ['Mon espace', ['decouvrir', 'hsk', 'progres']],
  ];
  const tuile = (id) => { const a = ACTIVITES.find((x) => x.id === id); return a ? `<a class="tuile" href="#/${a.id}" style="--c:${a.color}"><span class="tuile-em">${a.em}</span><span><b>${a.name}</b><small>${esc(a.desc)}</small></span></a>` : ''; };
  // Le dicton du thème : chaque maquette portait le sien, et c'est lui autant que
  // l'image qui donne son ton à l'écran. Si decor.js manque, on s'en passe.
  const peint = (typeof DECORS === 'object' && DECORS[S.theme || 'encre']) || null;
  app.innerHTML = `
  <header class="sceau">
    <div class="sceau-dragon" aria-hidden="true">${dragon()}</div>
    ${peint ? `<p class="sceau-dicton" lang="zh-CN" title="${esc(peint.sens)}">${peint.dicton}</p>` : ''}
    <h1 class="sceau-titre"><span lang="zh-CN">中文</span> <em>!</em></h1>
    <p class="sceau-rom">zhongwen</p>
    <div class="sceau-trait" aria-hidden="true"></div>
    <p class="sceau-salut">${HZ(salut[0], '', salut[1])} · ${PY(salut[1])} — ${salut[2]}</p>
    <small class="sceau-date">${dateFr} · 🔥 ${streakNow()} jour${streakNow() > 1 ? 's' : ''} d’affilée</small>
    ${(() => {
      // Une fois les cartes revues et la leçon faite, le bouton menait aux jeux. Il mène
      // maintenant là où on s'est arrêté : c'est le parcours qui sait.
      const [href, txt] = due ? ['#/cartes/tout', `Réviser mes cartes (${due})`]
        : !S.lecons[prochaine.id] ? [`#/lecon/${prochaine.id}`, `Commencer la leçon ${prochaine.id}`]
          : etape ? [etape.href, `Reprendre : ${etape.titre}`]
            : ['#/jeux', 'Jouer un peu'];
      return `<a class="btn" href="${href}">${esc(txt)}</a>`;
    })()}
  </header>

  <section class="card mot-jour mt">
    <p class="mot-jour-etiq">Le mot du jour <span lang="zh-CN">今日</span></p>
    <div class="mot-jour-corps">
      ${HZ(mot.hz, 'grand', mot.py)}
      <span class="mot-jour-sens">${PY(mot.py)}<b>${esc(mot.fr)}</b></span>
      ${sayBtn(mot.hz, '🔊 Écouter')}
    </div>
  </section>

  ${typeof hskRappel === 'function' ? hskRappel() : ''}

  <section class="card mt">
    <div class="row entre">
      <h2>Le programme du jour</h2>
      <span class="pastille">${faites}/${taches.length}</span>
    </div>
    <div class="jauge"><i style="width:${pct}%"></i></div>
    <p class="sub">${todayXp} / ${S.goal} XP aujourd’hui</p>
    <div class="taches">
      ${taches.map((t) => `<a class="tache${t.ok ? ' faite' : ''}" href="${t.href}"><span class="t-em">${t.em}</span><span class="t-txt"><b>${esc(t.nom)}</b><small>${esc(t.sous)}</small></span><span class="t-ok">${t.ok ? '✓' : '→'}</span></a>`).join('')}
    </div>
  </section>

  ${typeof rappelSauvegarde === 'function' ? rappelSauvegarde() : ''}

  ${GROUPES.map(([nom, ids]) => `<h2 class="mt">${nom}</h2><div class="grille">${ids.map(tuile).join('')}</div>`).join('')}

  <section class="card mt poeme">
    <small class="poeme-chapeau">Le poème du jour</small>
    <h3>${HZ(poeme.hz, '', poeme.py)} <i>${esc(poeme.fr)}</i></h3>
    <p class="poeme-qui">${HZ(poeme.quiHz, '', poeme.quiPy)} ${PY(poeme.quiPy)} · ${esc(poeme.quand)}</p>
    <div class="poeme-vers">
      ${poeme.vers.map(([hz, py, fr]) => `<button class="poeme-v" data-say="${esc(hz)}">
        ${HZ(hz, 'moyen', py)}
        ${PY(py)}
        <small>${esc(fr)}</small>
      </button>`).join('')}
    </div>
    <p class="sub">${esc(poeme.note)}</p>
  </section>

  <section class="card mt center">
    <p class="sub">« ${CHENGYU[5][2] } » — ${esc(CHENGYU[5][3])}</p>
    ${HZ(CHENGYU[5][0], 'moyen', CHENGYU[5][1])} ${PY(CHENGYU[5][1])}
  </section>`;

  // Le seul bouton de l'accueil : tout le reste est fait de liens.
  if (typeof brancherRappelSauve === 'function') brancherRappelSauve();
}
routes[''] = accueil;

/* ============ Les cartes ============ */
function cartes(theme) {
  if (!theme) return listeThemes();
  // Les mots qui résistent ne forment pas un thème : on les révise tels quels, sans
  // attendre qu'ils soient dus. Ils le sont déjà — c'est tout leur problème.
  if (theme === 'resistent') {
    const rates = motsQuiResistent();
    if (!rates.length) { location.hash = '#/progres'; return; }
    return serieCartes(theme, shuffle(rates));
  }
  const tous = cartesDu(theme);
  if (!tous.length) { location.hash = '#/cartes'; return; }
  const dus = tous.filter(isDue);
  if (!dus.length) {
    app.innerHTML = `<a class="retour" href="#/cartes">← Les thèmes</a>
    <section class="card center">
      <h2>${esc(themeName(theme))}</h2>
      <p class="grand-em">🌿</p>
      <p>Rien à revoir ici pour aujourd’hui. Les cartes reviennent d’elles-mêmes au bon moment.</p>
      <p class="sub">${mastered(tous)} / ${tous.length} mots maîtrisés</p>
      <div class="row centre">
        <a class="btn ghost" href="#/cartes">Choisir un autre thème</a>
        <button class="btn" id="quandMeme">Réviser quand même</button>
      </div>
    </section>`;
    $('#quandMeme').onclick = () => serieCartes(theme, shuffle(tous).slice(0, 12));
    return;
  }
  serieCartes(theme, shuffle(dus).slice(0, 12));
}
routes.cartes = cartes;

function listeThemes() {
  const pool = cartesDe(WORDS), total = pool.length, sus = mastered(pool);
  app.innerHTML = `
  <h2>Mes cartes <span lang="zh-CN" class="h2-zh">卡片</span></h2>
  <p class="sub">Chaque mot revu au bon moment : un jour, deux jours, quatre jours… jusqu’à ce qu’il tienne tout seul.</p>
  <section class="card">
    <div class="row entre"><b>${sus} / ${total} mot${total > 1 ? 's' : ''} maîtrisé${total > 1 ? 's' : ''}</b>${total ? `<a class="btn" href="#/cartes/tout">Tout réviser</a>` : ''}</div>
    <div class="jauge"><i style="width:${Math.round((sus / Math.max(1, total)) * 100)}%"></i></div>
    <p class="sub">${total ? `${total} mot${total > 1 ? 's' : ''} rencontré${total > 1 ? 's' : ''} sur les ${WORDS.length} du site.` : 'Rien encore.'} Un mot n’entre ici que le jour où une leçon, une lecture ou le parcours te l’a montré — on ne révise pas un mot qu’on n’a jamais vu.</p>
  </section>
  ${total ? '' : `<section class="card mt center">
    <p class="grand-em">🌱</p>
    <p>Tes cartes sont vides, et c’est normal : elles se remplissent toutes seules.</p>
    <p class="sub">Fais la première leçon — ses mots, les phrases de son dialogue et les dix mots de son thème arrivent ici le soir même.</p>
    <div class="row centre"><a class="btn" href="#/parcours">🧭 Mon parcours</a><a class="btn ghost" href="#/lecons">📖 Les leçons</a></div>
  </section>`}
  <div class="grille mt">
    ${THEMES.map((t) => {
      const ws = cartesDu(t.id), m = mastered(ws), d = ws.filter((w) => S.cards[w.hz] && isDue(w)).length, nv = ws.filter((w) => !S.cards[w.hz]).length;
      const fonds = themeWords(t.id).length, aVenir = fonds - ws.length;
      // Un thème fermé reste visible : rien n'est perdu, c'est seulement que le site ne l'a
      // pas encore présenté. Il dit la leçon qui l'ouvrira plutôt que de disparaître.
      if (!ws.length) {
        const apres = typeof rencApres === 'function' ? rencApres(t.id) : 0;
        return `<div class="tuile fermee" aria-disabled="true">
        <span class="tuile-em">${t.emoji}</span>
        <span><b>${esc(t.name)}</b><small>${fonds} mots${apres ? ` · s’ouvre à la leçon ${apres}` : ' · pas encore rencontrés'}</small>
        <span class="marques"><i class="marque">🔒 pas encore</i></span></span></div>`;
      }
      return `<a class="tuile" href="#/cartes/${t.id}" style="--c:${t.id === 'mesmots' ? '#e8a33d' : '#3c6fd1'}">
        <span class="tuile-em">${t.emoji}</span>
        <span><b>${esc(t.name)}</b><small>${ws.length} mot${ws.length > 1 ? 's' : ''} · ${m} sus</small>
        <span class="marques">${d ? `<i class="marque revoir">${d} à revoir</i>` : ''}${nv ? `<i class="marque neuf">${nv} neuf${nv > 1 ? 's' : ''}</i>` : ''}${m === ws.length ? '<i class="marque fini">terminé</i>' : ''}${aVenir > 0 ? `<i class="marque">+${aVenir} à venir</i>` : ''}</span></span></a>`;
    }).join('')}
  </div>
  <section class="card mt">
    <h3>Ajouter un mot à moi</h3>
    <p class="sub">Un mot entendu ailleurs ? Mets-le ici : il entrera dans tes révisions.</p>
    <div class="row">
      <input id="mmHz" placeholder="汉字" lang="zh-CN" size="8">
      <input id="mmPy" placeholder="pinyin (hàn zì)" size="14">
      <input id="mmFr" placeholder="français" size="14">
      <button class="btn" id="mmAdd">Ajouter</button>
    </div>
    ${S.mesMots.length ? `<ul class="mes-mots">${S.mesMots.map(([hz, py, fr]) => `<li>${HZ(hz, '', py)} ${PY(py)} — ${esc(fr)} <button class="lien-x" data-oubli="${esc(hz)}" title="Retirer">✕</button></li>`).join('')}</ul>` : ''}
  </section>
  ${Object.keys(S.cards).length ? `<div class="row centre mt"><button class="btn ghost petit" id="cartesRaz">↺ Remettre mes cartes à zéro</button></div>
  <p class="sub centre">Toutes les boîtes reviennent à la première. Les mots, eux, restent là.</p>` : ''}`;
  $('#mmAdd').onclick = () => {
    const hz = $('#mmHz').value.trim(), py = $('#mmPy').value.trim(), fr = $('#mmFr').value.trim();
    if (!hz || !fr) { toast('Il manque le caractère ou le sens.'); return; }
    if (ajouterMesMots([hz, py, fr])) { toast('Mot ajouté à tes cartes.'); listeThemes(); }
  };
  $$('[data-oubli]').forEach((b) => (b.onclick = () => { retirerMesMots(b.dataset.oubli); listeThemes(); }));
  const raz = $('#cartesRaz');
  if (raz) raz.onclick = () => {
    if (!confirm('Remettre toutes les cartes dans la première boîte ? Les mots rencontrés restent, mais ce qui était su est à revoir. Ton XP, tes yuans et tes leçons ne bougent pas.')) return;
    S.cards = {}; S.erreurs = {}; save(); majRail(); listeThemes();
    toast('Les cartes repartent de zéro.');
  };
}

function serieCartes(theme, liste) {
  let i = 0, bons = 0;
  const genres = ['hz-fr', 'fr-hz', 'ecoute', 'hz-py'];
  // Les mots qui résistent ne viennent pas des thèmes : on repart d'où on est venu.
  const [dOu, nomDOu] = theme === 'resistent' ? ['#/progres', 'Mes progrès'] : ['#/cartes', 'Les thèmes'];
  const afficher = () => {
    if (i >= liste.length) {
      S.cartesJour = dayKey(); save();
      app.innerHTML = `<section class="card center">
        <p class="grand-em">${bons === liste.length ? '🏮' : '🌱'}</p>
        <h2>Série terminée</h2>
        <p>${bons} / ${liste.length} du premier coup.</p>
        <div class="row centre"><a class="btn" href="${dOu}">${nomDOu}</a><button class="btn ghost" id="encore">Encore une série</button></div>
      </section>`;
      $('#encore').onclick = () => cartes(theme);
      verifierBadges();
      return;
    }
    const w = liste[i];
    const genre = genres[(i + liste.length) % genres.length];
    const c = cardOf(w);
    const trad = S.trad && TRAD[w.hz] ? `<small class="trad">traditionnel : <span lang="zh-TW">${esc(TRAD[w.hz])}</span></small>` : '';
    const question = genre === 'fr-hz' ? `<p class="carte-q">${esc(w.fr)}</p><p class="sub">Comment le dit-on ?</p>`
      : genre === 'ecoute' ? `<button class="btn gold gros" data-say="${esc(w.hz)}">🔊</button><p class="sub">Écoute, puis retourne la carte</p>`
      : genre === 'hz-py' ? `${HZ(w.hz, 'grand')}<p class="sub">Quel est son pinyin ?</p>`
      : `${HZ(w.hz, 'grand')}<p class="sub">Que veut-il dire ?</p>`;
    app.innerHTML = `
    <div class="row entre">
      <a class="retour" href="${dOu}">← ${nomDOu}</a>
      <span class="pastille">${i + 1} / ${liste.length}</span>
    </div>
    <section class="card carte">
      <small class="carte-genre">${genre === 'ecoute' ? 'À l’oreille' : genre === 'fr-hz' ? 'Du français au chinois' : genre === 'hz-py' ? 'Lire le pinyin' : 'Reconnaître'}</small>
      <div class="carte-face">${question}</div>
      <div class="carte-dos" id="dos" hidden>
        ${HZ(w.hz, 'grand', w.py)}
        ${PY(w.py, 'gros')}
        <b class="carte-fr">${esc(w.fr)}</b>
        ${trad}
        <div class="row centre">${sayBtn(w.hz, '🔊 Écouter')}<a class="btn ghost petit" href="#/dictionnaire/${encodeURIComponent(w.hz)}">Sa fiche</a></div>
      </div>
      <div class="row centre mt" id="actions">
        <button class="btn" id="retourner">Retourner la carte</button>
      </div>
      <small class="carte-boite">boîte ${(c.box || 0) + 1} / ${BOITES.length} · revue dans ${BOITES[c.box || 0]} jour${BOITES[c.box || 0] > 1 ? 's' : ''} si c’est juste</small>
    </section>`;
    if (genre === 'ecoute') later(() => speak(w.hz), 350);
    const retourner = () => {
      $('#dos').hidden = false;
      $('#actions').innerHTML = `<button class="btn red" id="rate">À revoir</button><button class="btn green" id="su">Je savais</button>`;
      $('#rate').onclick = () => { noter(w, false); i++; afficher(); };
      $('#su').onclick = () => { noter(w, true); bons++; i++; afficher(); };
      onKey((e) => { if (e.key === '1') $('#rate')?.click(); if (e.key === '2' || e.key === 'Enter') $('#su')?.click(); });
    };
    $('#retourner').onclick = retourner;
    onKey((e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); retourner(); } });
  };
  afficher();
}

/* ============ Le dictionnaire ============ */
function dictionnaire(cherche = '') {
  // Un mot du site, sinon un mot rencontré dans une lecture. Quand il est les deux, la fiche
  // du vocabulaire gagne en plus les endroits où la lecture l'a présenté (lexique.js).
  const base = cherche && motDe(cherche);
  const lex = cherche && typeof lexDe === 'function' ? lexDe(cherche) : null;
  const fiche = base ? (lex ? Object.assign({}, base, { lieux: lex.lieux }) : base) : lex;
  if (fiche) return ficheMot(fiche);
  const q = (cherche || '').toLowerCase();
  const filtre = (w) => !q || w.hz.includes(q) || sansAccents(w.py).includes(sansAccents(q)) || w.fr.toLowerCase().includes(q);
  const trouves = WORDS.filter(filtre);
  // Les mots que seules les lectures glosent. On ne les déroule qu'à la recherche : la page
  // reste le vocabulaire du site, et la recherche, elle, va chercher partout.
  const lus = q && typeof lexChercher === 'function' ? lexChercher(q) : [];
  const horsSite = typeof lexHors === 'function' ? lexHors().length : 0;
  app.innerHTML = `
  <h2>Dictionnaire <span lang="zh-CN" class="h2-zh">词典</span></h2>
  <p class="sub">${WORDS.length} mots et phrases, et ${horsSite} de plus rencontrés dans les lectures.
  Cherche en français, en pinyin (avec ou sans accents) ou en caractères : les deux répondent.</p>
  <div class="row">
    <input id="dicoQ" placeholder="Chercher…" value="${esc(cherche || '')}" size="24">
    <label class="coche"><input type="checkbox" id="dicoTrad" ${S.trad ? 'checked' : ''}> Montrer le traditionnel</label>
  </div>
  <p class="sub mt">${trouves.length} résultat${trouves.length > 1 ? 's' : ''}</p>
  <div class="dico">
    ${trouves.map((w) => {
      const c = S.cards[w.hz], box = c ? c.box || 0 : -1;
      const etat = box < 0 ? '' : box >= 3 ? 'su' : 'vu';
      return `<a class="dico-case ${etat}" href="#/dictionnaire/${encodeURIComponent(w.hz)}">
        ${HZ(w.hz, '', w.py)}
        ${PY(w.py)}
        <b>${esc(w.fr)}</b>
        ${S.trad && TRAD[w.hz] ? `<small class="trad" lang="zh-TW">${esc(TRAD[w.hz])}</small>` : ''}
        <small class="dico-theme">${esc(themeName(w.theme))}</small>
      </a>`;
    }).join('') || (lus.length ? '' : '<p>Aucun mot ne correspond.</p>')}
  </div>
  ${lus.length ? `
  <h3 class="mt">Rencontrés dans les lectures</h3>
  <p class="sub">${lus.length} mot${lus.length > 1 ? 's' : ''} qui ${lus.length > 1 ? 'ne sont' : 'n’est'} pas dans les thèmes :
  ${lus.length > 1 ? 'ils viennent' : 'il vient'} d’une histoire, d’un chapitre, d’une scène ou d’un document.</p>
  <div class="dico">
    ${lus.map((w) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(w.hz)}">
      ${HZ(w.hz, '', w.py)}
      ${PY(w.py)}
      <b>${esc(w.fr)}</b>
      ${S.trad && TRAD[w.hz] ? `<small class="trad" lang="zh-TW">${esc(TRAD[w.hz])}</small>` : ''}
      <small class="dico-theme">${esc(w.lieux[0].titre)}</small>
    </a>`).join('')}
  </div>` : ''}`;
  const q2 = $('#dicoQ');
  q2.oninput = () => { clearTimeout(q2._t); q2._t = setTimeout(() => { const v = q2.value; dictionnaire(v); $('#dicoQ').focus(); }, 250); };
  $('#dicoTrad').onchange = (e) => { S.trad = e.target.checked; save(); dictionnaire(cherche); };
}
routes.dictionnaire = dictionnaire;

// Qui a enregistré ce mot, quand c'est une vraie personne : son nom et sa licence vont avec le son
function creditVoix(hz) {
  const v = voixDe(hz);
  return v ? `<p class="credit-voix">🎙️ Dit par <a href="${esc(v.source)}" target="_blank" rel="noopener">${esc(v.auteur)}</a> · ${esc(v.licence)}</p>` : '';
}

/* La fiche d'un mot. Elle sert à deux sortes de mots : ceux du vocabulaire du site, qui ont
   un thème et des voisins, et ceux que seules les lectures glosent (lexique.js), qui ont à la
   place l'endroit où on les a rencontrés. Un mot de lecture n'a pas encore de carte : le
   bouton l'inscrit dans « Mes mots », et à partir de là c'est un mot comme un autre. */
function ficheMot(w) {
  const lu = !!w.lieux && !motDe(w.hz);   // un mot de lecture, pas encore dans le vocabulaire
  const c = S.cards[w.hz];
  const chars = [...w.hz].filter((x) => /[一-鿿]/.test(x));
  const cles = chars.map((ch) => CLES.find((k) => k[0] === ch || (k[3] && k[3][0] === ch))).filter(Boolean);
  const voisins = lu ? [] : WORDS.filter((x) => x.hz !== w.hz && x.theme === w.theme).slice(0, 8);
  const dansLecons = LECONS.filter((l) => l.dialogue.some((d) => d[1].includes(w.hz)) || (l.mots || []).some((m) => m[0] === w.hz));
  app.innerHTML = `
  <a class="retour" href="#/dictionnaire">← Le dictionnaire</a>
  <section class="card fiche">
    ${HZ(w.hz, 'enorme', w.py)}
    ${PY(w.py, 'gros')}
    <h2>${esc(w.fr)}</h2>
    <div class="row centre">${sayBtn(w.hz, '🔊 Écouter')}<button class="btn ghost petit" id="ficheCarte">${lu ? '➕ Mettre dans mes cartes' : c ? 'Revoir maintenant' : 'Mettre dans mes cartes'}</button></div>
    <p class="sub">${lu ? 'Mot d’une lecture' : esc(themeName(w.theme))}${TRAD[w.hz] ? ` · traditionnel : <span lang="zh-TW">${esc(TRAD[w.hz])}</span>` : ''}</p>
    ${creditVoix(w.hz)}
    ${c ? `<p class="sub">Vue ${c.vus} fois · boîte ${(c.box || 0) + 1}/${BOITES.length}${c.due ? ` · prochaine revue le ${c.due}` : ''}</p>` : ''}
  </section>
  <section class="card mt">
    <h3>Caractère par caractère</h3>
    <div class="chars">
      ${chars.map((ch, n) => {
        const syl = syllabes(w.py).filter((s) => s.ton)[n];
        return `<button class="char-case" data-say="${esc(ch)}"><span class="hz grand${syl ? ' t' + syl.ton : ''}" lang="zh-CN">${esc(ch)}</span>${syl ? PY(syl.txt) : ''}</button>`;
      }).join('')}
    </div>
    <div class="row centre">${chars.map((ch) => `<a class="btn ghost petit" href="#/tracer/${encodeURIComponent(ch)}">✍️ Tracer <span lang="zh-CN">${esc(ch)}</span></a>`).join('')}</div>
    ${cles.length ? `<p class="sub">Clés repérées : ${cles.map((k) => `<b lang="zh-CN">${esc(k[0])}</b> (${esc(k[2])})`).join(' · ')}</p>` : ''}
  </section>
  ${w.lieux && typeof lexProvenance === 'function' ? lexProvenance(w, new Set(dansLecons.map((l) => `#/lecon/${l.id}`))) : ''}
  ${dansLecons.length ? `<section class="card mt"><h3>On le rencontre dans</h3><div class="row">${dansLecons.map((l) => `<a class="btn ghost petit" href="#/lecon/${l.id}">${l.emoji} Leçon ${l.id} · ${esc(l.titre)}</a>`).join('')}</div></section>` : ''}
  ${voisins.length ? `<section class="card mt"><h3>Dans le même thème</h3><div class="dico">${voisins.map((v) => `<a class="dico-case" href="#/dictionnaire/${encodeURIComponent(v.hz)}">${HZ(v.hz, '', v.py)}${PY(v.py)}<b>${esc(v.fr)}</b></a>`).join('')}</div></section>` : ''}`;
  $('#ficheCarte').onclick = () => {
    // Un mot de lecture entre d'abord dans « Mes mots » : sans ça sa carte n'appartiendrait
    // à aucun thème, et ni les révisions ni le compte des mots sus ne la verraient.
    if (lu && !ajouterMesMots([w.hz, w.py, w.fr])) return;
    cardOf(w); S.cards[w.hz].due = dayKey(); save();
    toast('Ce mot est dans tes cartes du jour.'); majRail();
    if (lu) dictionnaire(w.hz);
  };
}

/* ============ Départ ============
   On attend que toutes les pages (pages.js, jeux.js) aient inscrit leurs routes. */
/* Le dragon est dessiné une seule fois, dans le <template> de la coquille. On le recopie
   dans la bannière de l'accueil. Il n'est plus en fantôme derrière les pages : depuis que
   chaque thème a sa peinture (decor.js), il s'y battait avec les montagnes. */
const dragon = () => $('#tplDragon').innerHTML;

function demarrer() {
  appliquerTheme(); header(); majRail(); route();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
else demarrer();
