'use strict';
/* ============ Ce qui a déjà été rencontré ============
   Les cartes contenaient tout le vocabulaire du site d'un coup : mille deux cent soixante-six
   mots, dont ceux de l'hôpital et du marché de nuit, quand on en est à la troisième leçon.
   Réviser un mot qu'on n'a jamais vu, ce n'est pas réviser, c'est deviner — et la répétition
   espacée n'a plus rien à espacer : elle renvoie le mot dans la première boîte à chaque fois.

   Un mot entre donc dans les cartes le jour où le site le met sous les yeux, et pas avant.
   Quatre portes, et rien d'autre :

     · une LEÇON FAITE donne ses mots nouveaux, tout ce que son dialogue contient, et les dix
       mots de son thème que sa page montre — « ces mots reviendront dans tes cartes », dit-elle
       elle-même, et maintenant c'est vrai dans ce sens-là aussi ;
     · une LECTURE FAITE — histoire, chapitre de roman, scène, chapitre d'enquête, document —
       donne les mots qu'elle glose. Son texte, lui, n'est pas dépouillé : il est écrit avec le
       vocabulaire de ce qui précède, donc déjà rencontré ;
     · un THÈME que le parcours a ouvert donne tous ses mots. L'étape dit « fais une séance de
       cartes de ce thème » : c'est elle qui le présente, et sans cette porte elle serait
       infaisable — il lui faut 80 % du thème su, donc il faut bien que le thème existe ;
     · « MES MOTS » et tout mot qui a déjà une carte : ce qui est entré ne ressort jamais.

   Reste les PHRASES UTILES, que rien ne présente : aucune leçon ne les donne, aucune étape
   du parcours ne les ouvre, et sans une cinquième règle sept d'entre elles resteraient
   fermées pour toujours. Une phrase arrive quand on connaît tous les mots qui la composent
   — 我会说一点儿中文。le jour où 我, 会, 说, 一点儿 et 中文 sont tous rencontrés. C'est
   exactement le moment où elle sert, et avec elle plus rien du site n'est hors d'atteinte :
   les mille deux cent soixante-six mots entrent tous dans les cartes avant la fin.

   Les thèmes sont semés le long des leçons par le parcours (pcSemer), chacun après une leçon
   précise : c'est cette leçon-là qui l'ouvre. On ne regarde pas l'étape courante, qui peut
   reculer — remettre les cartes à zéro défait les étapes de thème, et un thème déjà travaillé
   se serait refermé.

   rencontres()        l'ensemble des caractères rencontrés
   rencOuvert(theme)   ce thème est-il ouvert
   rencApres(theme)    la leçon qui l'ouvre, ou 0
   cartesDe / cartesDu dans app.js : la liste des cartes, filtrée par tout ceci */

/* Bâti au premier appel et pas au chargement : les livres, les thèmes et le parcours doivent
   tous être là, et ce fichier est lu avant eux. */
let RENC_PORTES = null;
let RENC_THEMES = null;     // thème -> la leçon après laquelle le parcours l'ouvre
let RENC_COMPOSEES = null;  // les phrases utiles -> les mots qui les composent

/* Les mots du site présents dans un texte. Fenêtres de quatre caractères à un, comme le
   découpage des lectures, mais sans s'arrêter au plus long : dans 你好吗, on a bien vu 你好
   ET 吗. Les phrases utiles (我会说一点儿中文。) dépassent la fenêtre : un includes les trouve. */
function rencDansTexte(txt, courts, longs) {
  const out = [];
  const cs = [...txt];
  for (let i = 0; i < cs.length; i++) {
    for (let n = 1; n <= 4 && i + n <= cs.length; n++) {
      const bout = cs.slice(i, i + n).join('');
      if (courts.has(bout)) out.push(bout);
    }
  }
  longs.forEach((hz) => { if (txt.includes(hz)) out.push(hz); });
  return out;
}

/* Les mots du site qui composent une phrase, par le découpage des lectures : le plus long
   gagne, et on avance de sa longueur. La phrase elle-même ne compte pas comme son propre
   morceau — 我饿了。est dans le vocabulaire, et s'attendrait elle-même indéfiniment. */
function rencMorceaux(hz, courts) {
  const cs = [...hz], out = [];
  let i = 0;
  while (i < cs.length) {
    let pris = 0;
    for (let n = Math.min(4, cs.length - i); n >= 1; n--) {
      const bout = cs.slice(i, i + n).join('');
      if (bout !== hz && courts.has(bout)) { out.push(bout); pris = n; break; }
    }
    i += pris || 1;
  }
  return out;
}

function rencBatir() {
  const courts = new Set(), longs = [];
  WORDS.forEach((w) => ([...w.hz].length <= 4 ? courts.add(w.hz) : longs.push(w.hz)));
  const portes = [];
  const porte = (fait, mots) => portes.push({ fait, mots });
  const glose = (mots) => (mots || []).filter((m) => Array.isArray(m) && m[0]).map((m) => m[0]);

  LECONS.forEach((l) => porte(() => !!S.lecons[l.id], [
    ...glose(l.mots),
    ...rencDansTexte(l.dialogue.map((d) => d[1]).join(' '), courts, longs),
    ...themeWords(l.theme).slice(0, 10).map((w) => w.hz),
  ]));

  if (typeof HISTOIRES !== 'undefined') {
    HISTOIRES.forEach((h) => porte(() => !!(S.histoires[h.id] || {}).lu, glose(h.mots)));
  }
  if (typeof LIVRES !== 'undefined') {
    LIVRES.forEach((L) => L.data.chapitres.forEach((c) => porte(() => !!((S[L.cle] || {})[c.n] || {}).lu, glose(c.mots))));
  }
  if (typeof AVENTURE !== 'undefined') {
    AVENTURE.scenes.forEach((sc) => porte(() => !!((S.parler || {}).faites || {})[sc.n], glose(sc.mots)));
    // Les quatre fins ne se jouent qu'au bout des quinze scènes.
    const bout = typeof AV_FIN !== 'undefined' ? AV_FIN : 15;
    const auBout = () => Object.keys((S.parler || {}).faites || {}).length >= bout;
    (AVENTURE.fins || []).forEach((f) => porte(auBout, glose(f.mots)));
  }
  if (typeof TEMOINS !== 'undefined') {
    TEMOINS.chapitres.forEach((c) => porte(() => !!(((S.enquete || {}).chaps || {})[c.n] || {}).lu, glose(c.mots)));
    if (TEMOINS.aveu) porte(() => !!(S.enquete || {}).fin, glose(TEMOINS.aveu.mots));
  }
  if (typeof DOCUMENTS !== 'undefined') {
    DOCUMENTS.forEach((d) => porte(() => !!(S.docs[d.id] || {}).fait, glose(d.mots)));
  }

  // Les thèmes, à la place où le parcours les sème.
  RENC_THEMES = new Map();
  if (typeof etapesParcours === 'function') {
    etapesParcours().forEach((e) => { if (e.type === 'theme' && !RENC_THEMES.has(e.id)) RENC_THEMES.set(e.id, e.apres || 0); });
  }
  THEMES.forEach((t) => {
    const apres = RENC_THEMES.get(t.id);
    if (apres) porte(() => !!S.lecons[apres], themeWords(t.id).map((w) => w.hz));
  });

  // Les phrases utiles, et tout ce qui est trop long pour une leçon : elles s'ouvrent sur
  // leurs morceaux, pas sur une porte. Celles qu'on ne sait pas découper sont laissées
  // tranquilles — mieux vaut une phrase qui attend qu'une phrase qui arrive sans raison.
  RENC_COMPOSEES = WORDS
    .filter((w) => [...w.hz].length > 4 || w.theme === 'expressions')
    .map((w) => ({ hz: w.hz, morceaux: rencMorceaux(w.hz, courts) }))
    .filter((p) => p.morceaux.length);

  return portes;
}

function rencontres() {
  if (!RENC_PORTES) RENC_PORTES = rencBatir();
  const vus = new Set(Object.keys(S.cards));
  S.mesMots.forEach((m) => vus.add(m[0]));
  RENC_PORTES.forEach((p) => { if (p.fait()) p.mots.forEach((hz) => vus.add(hz)); });
  RENC_COMPOSEES.forEach((p) => { if (p.morceaux.every((hz) => vus.has(hz))) vus.add(p.hz); });
  return vus;
}

/* « Mes mots » n'a pas d'étape : il est ouvert dès qu'on y met quelque chose. Les mots des
   leçons et les phrases utiles non plus : ils s'ouvrent mot par mot, au fil des dialogues. */
const rencApres = (theme) => {
  if (!RENC_PORTES) RENC_PORTES = rencBatir();
  return RENC_THEMES.get(theme) || 0;
};
const rencOuvert = (theme) => { const a = rencApres(theme); return !a || !!S.lecons[a]; };
