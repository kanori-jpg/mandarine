'use strict';
/* ============ Le lexique des lectures ============
   Le dictionnaire du site, c'est data.js : les mots rangés par thème, chacun avec sa fiche,
   ses cartes, son tracé. Mais les lectures en glosent bien d'autres — un mot présenté au
   chapitre 12 du roman, une tournure du marché de nuit, le mot que l'avocate est seule à
   dire. Ceux-là n'existaient qu'à l'endroit où ils tombaient : touchés dans la phrase, ils
   donnaient leur sens ; cherchés au dictionnaire le lendemain, ils ne donnaient rien.

   Ce fichier récolte au démarrage TOUT ce que les lectures glosent — les mots du site
   compris — et retient d'où chacun vient. D'où les deux usages :
     · un mot du vocabulaire gagne un bloc « Où tu l'as rencontré » sur sa fiche ;
     · un mot que les thèmes ignorent devient cherchable, avec sa propre fiche.
   Garder les deux dans la même table a une raison : un mot qu'on verse dans « Mes mots »
   entre dans WORDS, et il ne doit pas perdre sa provenance en changeant de camp.

   LEXIQUE        Map hz -> { hz, py, fr, lieux: [{ titre, href }] }
   lexDe(hz)      l'entrée, ou undefined
   lexHors()      les entrées que le vocabulaire du site ne contient pas
   lexChercher(q) celles d'entre elles qui répondent à une recherche
   lexProvenance(w) le bloc « Où tu l'as rencontré »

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
    ROMAN.chapitres.forEach((c) => verser(c.mots, `${ROMAN.titre} · chapitre ${c.n} — ${c.titre}`, `#/roman/${c.n}`));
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

// Où le mot a été rencontré. Un mot qui revient dans trois œuvres les montre toutes les trois.
const lexProvenance = (w) => (!w.lieux || !w.lieux.length ? '' : `
<section class="card mt">
  <h3>Où tu l’as rencontré</h3>
  <p class="sub">${w.lieux.length > 1 ? 'Ce mot revient à plusieurs endroits du site.' : 'Ce mot vient d’une lecture.'}</p>
  <div class="row">${w.lieux.map((l) => `<a class="btn ghost petit" href="${l.href}">${esc(l.titre)}</a>`).join('')}</div>
</section>`);
