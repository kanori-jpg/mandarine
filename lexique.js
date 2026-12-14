'use strict';
/* ============ Le lexique des lectures ============
   Le dictionnaire du site, c'est data.js : les mots rangés par thème, chacun avec sa fiche,
   ses cartes, son tracé. Mais les lectures en glosent bien d'autres — un mot présenté au
   chapitre 12 du roman, une tournure du marché de nuit, le mot que l'avocate est seule à
   dire. Ceux-là n'existaient qu'à l'endroit où ils tombaient : touchés dans la phrase, ils
   donnaient leur sens ; cherchés au dictionnaire le lendemain, ils ne donnaient rien.

   Ce fichier récolte au démarrage TOUT ce que les lectures glosent — les mots du site
   compris — et retient d'où chacun vient. D'où les deux usages :
     · un mot du vocabulaire gagne un bloc « Où il t'a été expliqué » sur sa fiche ;
     · un mot que les thèmes ignorent devient cherchable, avec sa propre fiche.
   Garder les deux dans la même table a une raison : un mot qu'on verse dans « Mes mots »
   entre dans WORDS, et il ne doit pas perdre sa provenance en changeant de camp.

   LEXIQUE        Map hz -> { hz, py, fr, lieux: [{ titre, href }] }
   lexDe(hz)      l'entrée, ou undefined
   lexHors()      les entrées que le vocabulaire du site ne contient pas
   lexChercher(q) celles d'entre elles qui répondent à une recherche
   lexProvenance(w, sauf) le bloc « Où il t'a été expliqué », moins les liens déjà dits

   Deux endroits sont nommés sans être montrés : le dernier chapitre de l'enquête et les
   quatre fins de « À toi de parler ». Leurs mots sont cherchables comme les autres, mais le
   lien ramène à la page de tête de l'œuvre — un dictionnaire n'a pas à vendre la mèche. */

const LEXIQUE = (() => {
  const carte = new Map();

  // Le premier qui glose un mot donne son sens : c'est là qu'il a été rencontré d'abord.
  // Les suivants n'ajoutent que leur nom à la liste des endroits.
  const verser = (mots, titre, href) => {
    (mots || []).forEach((m) => {
      if (!Array.isArray(m)) return;
      const [hz, py, fr] = m;
      if (!hz || !py || !fr) return;
      let e = carte.get(hz);
      if (!e) { e = { hz, py, fr, lieux: [] }; carte.set(hz, e); }
      if (!e.lieux.some((l) => l.href === href)) e.lieux.push({ titre, href });
    });
  };

  if (typeof LECONS !== 'undefined') {
    LECONS.forEach((l) => verser(l.mots, `Leçon ${l.id} · ${l.titre}`, `#/lecon/${l.id}`));
  }
  if (typeof HISTOIRES !== 'undefined') {
    const serieDe = (id) => (typeof FEUILLETONS !== 'undefined' ? FEUILLETONS.find((f) => f.id === id) : null);
    HISTOIRES.forEach((h) => {
      const s = h.serie && serieDe(h.serie);
      verser(h.mots, s ? `${s.titre} · épisode ${h.ep} — ${h.titre}` : `Histoire ${h.id} · ${h.titre}`, `#/histoire/${h.id}`);
    });
  }
  if (typeof ROMAN !== 'undefined') {
    ROMAN.chapitres.forEach((c) => verser(c.mots, `${ROMAN.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/sud/${c.n}`));
  }
  if (typeof MUR !== 'undefined') {
    MUR.chapitres.forEach((c) => verser(c.mots, `${MUR.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/mur/${c.n}`));
  }
  if (typeof PLUIE !== 'undefined') {
    PLUIE.chapitres.forEach((c) => verser(c.mots, `${PLUIE.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/pluie/${c.n}`));
  }
  if (typeof JOURS !== 'undefined') {
    JOURS.chapitres.forEach((c) => verser(c.mots, `${JOURS.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/jours/${c.n}`));
  }
  if (typeof ECART !== 'undefined') {
    ECART.chapitres.forEach((c) => verser(c.mots, `${ECART.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/ecart/${c.n}`));
  }
  if (typeof GROUPE !== 'undefined') {
    GROUPE.chapitres.forEach((c) => verser(c.mots, `${GROUPE.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/groupe/${c.n}`));
  }
  if (typeof AVENTURE !== 'undefined') {
    AVENTURE.scenes.forEach((s) => verser(s.mots, `${AVENTURE.titre} · scène ${s.n} — ${s.titre}`, `#/parler/scene/${s.n}`));
    (AVENTURE.fins || []).forEach((f) => verser(f.mots, `${AVENTURE.titre} · l’une des quatre fins`, '#/parler'));
  }
  if (typeof TEMOINS !== 'undefined') {
    TEMOINS.chapitres.forEach((c) => verser(c.mots, `${TEMOINS.titre} · chapitre ${c.n} — ${c.titre}`, `#/enquete/ch/${c.n}`));
    if (TEMOINS.aveu) verser(TEMOINS.aveu.mots, `${TEMOINS.titre} · le dernier chapitre`, '#/enquete');
  }
  if (typeof DOCUMENTS !== 'undefined') {
    DOCUMENTS.forEach((d) => verser(d.mots, `Dans la vraie vie · ${d.titre}`, `#/document/${d.id}`));
  }

  return carte;
})();

const lexDe = (hz) => LEXIQUE.get(hz);

/* Ce que le vocabulaire du site ne contient pas. On refait le compte à chaque appel plutôt
   que de le figer : « Mes mots » grossit en cours de route, et un mot qu'on vient d'y verser
   doit sortir de cette liste tout de suite, sans attendre un rechargement. */
function lexHors() {
  const duSite = new Set(WORDS.map((w) => w.hz));
  const out = [];
  LEXIQUE.forEach((e) => { if (!duSite.has(e.hz)) out.push(e); });
  return out;
}

/* La même recherche que le dictionnaire : caractères, pinyin avec ou sans accents, français.
   Les plus courts d'abord — chercher « shi » doit donner 事 avant 实在不好意思. */
function lexChercher(q) {
  const s = (q || '').trim().toLowerCase();
  if (!s) return [];
  const sa = sansAccents(s);
  return lexHors()
    .filter((e) => e.hz.includes(s) || sansAccents(e.py).includes(sa) || e.fr.toLowerCase().includes(s))
    .sort((a, b) => [...a.hz].length - [...b.hz].length || a.hz.localeCompare(b.hz));
}

/* Où le mot a été expliqué, c'est-à-dire donné comme mot nouveau avec son sens. Un mot qui
   est présenté dans trois œuvres les montre toutes les trois.

   « sauf » tient les liens qu'une autre carte de la fiche dit déjà. La fiche porte juste en
   dessous « On le rencontre dans », qui liste les leçons où le mot paraît — et quand la
   provenance EST une leçon, les deux cartes donnaient le même lien avec le même libellé :
   sur 早起, deux fois la leçon 80 l'une sous l'autre, et le lecteur obligé de comparer les
   deux lignes pour voir qu'elles ne disent rien de plus. Les deux cartes restent séparées,
   elles ne disent pas la même chose — expliqué n'est pas rencontré — mais ce qui est déjà
   dit une fois ne se redit pas. */
const lexProvenance = (w, sauf) => {
  const lieux = (w.lieux || []).filter((l) => !sauf || !sauf.has(l.href));
  if (!lieux.length) return '';
  return `
<section class="card mt">
  <h3>Où il t’a été expliqué</h3>
  <p class="sub">${lieux.length > 1 ? 'Ce mot est présenté à plusieurs endroits du site.' : 'C’est là qu’il est donné comme mot nouveau, avec son sens.'}</p>
  <div class="row">${lieux.map((l) => `<a class="btn ghost petit" href="${l.href}">${esc(l.titre)}</a>`).join('')}</div>
</section>`;
};
