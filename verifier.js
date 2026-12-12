/* ============ #/verifier — le contrôle des contrastes ============

   Trois jours de décembre 2026 ont sorti dix défauts de lisibilité de cette feuille de style,
   tous trouvés à la main, un par un, et la dernière erreur de mesure était de moi. Les onze
   règles du README disent comment vérifier ; cette page les exécute. Elle n'est liée de
   nulle part : c'est un outil, pas une pièce du site.

   Pourquoi dans le navigateur et pas en script. Un script Python devrait réimplémenter la
   cascade, color-mix(), l'opacité composée et l'héritage pour deviner ce qu'une règle
   produit. Il se tromperait là où nous nous sommes trompés. Ici, c'est le navigateur qui
   calcule et nous qui lisons : getComputedStyle() sur de vrais éléments, dans les vingt-huit
   combinaisons de thème et de mode.

   Les quatre règles qu'elle applique, et qui sont celles qui nous ont manqué :

   - la bonne surface est celle que l'élément touche, pas celle qu'on voit (règle 10) : on
     remonte les ancêtres jusqu'au premier fond non transparent, en composant les opacités ;
   - un état qui n'existe pas ne se mesure pas (règle 3) : chaque spécimen est écrit avec
     toutes les classes que l'application lui donne vraiment, jamais une seule ;
   - un chiffre mesuré sur un élément ne décrit que lui (règle 5) : donc on énumère les
     spécimens au lieu de conclure sur une variable ;
   - un test qui ne peut pas échouer ne prouve rien (règle 8) : d'où ESSAIS, deux spécimens
     volontairement fautifs. S'ils ne sont pas signalés, la page est cassée et le dit.

   Les écarts connus et assumés sont dans TOLERES, avec leur raison. Le contrôle ne les
   compte pas comme des fautes mais les affiche : un écart toléré doit rester visible, sinon
   il devient un oubli. */

const VERIF_SEUIL = 4.5;      // texte courant
const VERIF_SEUIL_GROS = 3;   // texte large, au sens de la norme

/* Le seuil dépend de la taille rendue, pas de notre avis : 3 contre 1 suffit à partir de
   18,66 px en gras ou 24 px en maigre, 4,5 en dessous. On le lit sur l'élément plutôt que
   de le déclarer à la main, pour que le contrôle reste juste quand la feuille change de
   corps — et pour qu'il ne crie pas sur un gros bouton doré en appliquant le seuil du
   petit texte gris. */
function verifSeuil(c) {
  const px = parseFloat(c.fontSize) || 16;
  const gras = (parseInt(c.fontWeight, 10) || 400) >= 700;
  return (px >= 24 || (gras && px >= 18.66)) ? VERIF_SEUIL_GROS : VERIF_SEUIL;
}

/* Les spécimens. `html` est posé dans une vraie carte ; chaque élément à mesurer porte
   data-v="nom". `fond` force la surface quand l'élément n'en touche aucune que le DOM
   expose (le halo d'un SVG, le pinceau sous un chiffre). */
const VERIF_PIECES = [
  { nom: 'le texte courant', html: '<p data-v="corps">texte</p><p class="sub" data-v="sub">texte secondaire</p>' },
  { nom: 'sur le fond de la page', hors: true, html: '<p class="sub" data-v="sub sur --bg">texte secondaire</p>' },
  { nom: 'sur le fond secondaire', html: '<div class="btn ghost"><span class="sub" data-v="sub sur --bg2">texte secondaire</span></div>' },
  { nom: 'les pastilles d’une tuile', html: '<span class="marques"><i class="marque" data-v="marque neutre">+2</i><i class="marque revoir" data-v="marque revoir">4 à revoir</i><i class="marque neuf" data-v="marque neuf">3 neufs</i><i class="marque fini" data-v="marque fini">terminé</i></span>' },
  { nom: 'une réponse jugée', html: '<button class="opt juste"><span data-v="opt juste">juste</span></button><button class="opt faux"><span data-v="opt faux">faux</span></button>' },
  { nom: 'les tuiles du dictionnaire', html: '<a class="dico-case"><span class="hz" data-v="dico ordinaire">我</span><small class="dico-theme" data-v="dico, nom du thème">pronoms</small></a><a class="dico-case su"><span class="hz" data-v="dico su">我</span><small class="dico-theme" data-v="dico su, nom du thème">pronoms</small></a><a class="dico-case vu"><span class="hz" data-v="dico vu">我</span></a>' },
  { nom: 'les boutons', html: '<button class="btn" data-v="btn">agir</button><button class="btn ghost" data-v="btn ghost">agir</button><button class="btn gold" data-v="btn gold">agir</button><button class="btn green" data-v="btn green">agir</button><button class="btn red" data-v="btn red">agir</button>' },
  { nom: 'les étiquettes', html: '<span class="pastille" data-v="pastille">3 / 10</span> <small class="carte-genre" data-v="carte-genre">Reconnaître</small> <button class="say" data-v="say">说</button>' },
  { nom: 'le rappel de sauvegarde', carte: 'card center rappel-sauve', html: '<h3 data-v="rappel-sauve, titre">titre</h3><p class="sub" data-v="rappel-sauve, texte">texte secondaire</p>' },
  { nom: 'une paire du memo', html: '<div class="memo-case vue paire"><span class="memo-face" data-v="memo, paire trouvée">sens</span></div>' },
  // Les chiffres du tracé : leur surface n'est pas dans le DOM. Le chiffre d'un trait fait est
  // posé sur son propre pinceau et c'est son halo de 3 px en --card qui le tient ; celui d'un
  // trait à venir tombe sur la grille nue, --bg2.
  { nom: 'les numéros de traits', html: '<span data-v="numéro fait" data-fond="--card" style="color:var(--encre)">3</span><span data-v="numéro suivant" data-fond="--bg2" style="color:var(--muted)">4</span>' },
];

/* Connus, mesurés, assumés : nommés ici pour qu'ils restent visibles sans faire échouer le
   contrôle. La clé est le data-v, la valeur la raison. */
const VERIF_TOLERES = {
  'pastille du rail': 'blanc sur --red : 4,07. Changer le rouge d’alerte touche tout le site.',
  'numéro fait': 'contre son halo, 4,42 sur aster en jour — 0,08 sous le seuil, sur un thème dont la douceur est le propos.',
  'dico su, nom du thème': '4,23 sur brume et 4,40 sur aster, deux combinaisons sur 28. C’est une étiquette de catégorie : lui donner l’encre pleine la mettrait au niveau du mot, qui est ce qu’on vient lire.',
};

/* Deux fautes volontaires : si le contrôle ne les voit pas, c'est lui qui est faux. */
const VERIF_ESSAIS = [
  { nom: 'essai : gris très pâle', couleur: '#cfcfcf' },
  { nom: 'essai : fond sur fond', couleur: 'var(--card)' },
];

const vLum = (c) => {
  const m = (c.match(/[\d.]+/g) || ['0', '0', '0']).slice(0, 3).map(Number);
  const [r, g, b] = (m.every((v) => v <= 1) && /srgb|color\(/.test(c) ? m.map((v) => v * 255) : m)
    .map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const vNombres = (c) => (c.match(/[\d.]+/g) || ['0', '0', '0']).slice(0, 3).map(Number).map((v, i, t) => (t.every((x) => x <= 1) && /srgb|color\(/.test(c) ? v * 255 : v));
const vMelange = (av, ar, a) => { const x = vNombres(av), y = vNombres(ar); return `rgb(${x.map((v, i) => v * a + y[i] * (1 - a)).join(',')})`; };
const vContraste = (a, b) => { const l1 = vLum(a), l2 = vLum(b); return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100; };
const vOpaque = (c) => !!c && c !== 'transparent' && !/rgba\([^)]*,\s*0\s*\)/.test(c);

/* La règle 10, en code : la surface d'un élément est le premier fond non transparent
   au-dessus de lui, et chaque opacité rencontrée en chemin le mélange à ce qu'il y a
   derrière. */
function verifFond(el) {
  const force = el.dataset.fond;
  // On passe par un élément réel plutôt que de lire la variable : getPropertyValue rend la
  // chaîne écrite dans la feuille, « #1c2029 » ou « color-mix(…) », que notre lecteur de
  // couleurs ne sait pas interpréter — il rendait NaN. Le navigateur, lui, sait.
  if (force) {
    const t = document.createElement('span');
    t.style.backgroundColor = `var(${force})`;
    document.body.appendChild(t);
    const c = getComputedStyle(t).backgroundColor;
    t.remove();
    return c;
  }
  // On part de l'élément lui-même et pas de son parent : un bouton porte son propre fond,
   // et c'est ce fond que son texte touche. Premier faux positif du contrôle, trouvé par le
   // contrôle : il annonçait 1,00 pour .btn en comparant du blanc à la carte derrière le
   // bouton. L'erreur de la règle 11, commise dans l'outil qui sert à l'éviter.
  let n = el, derriere = null;
  while (n) {
    const c = getComputedStyle(n);
    if (vOpaque(c.backgroundColor)) { derriere = c.backgroundColor; break; }
    n = n.parentElement;
  }
  if (!derriere) derriere = getComputedStyle(document.body).backgroundColor;
  return derriere;
}
/* L'opacité de l'élément lui-même est composée dans verifMesurer(). Celle d'un ancêtre
   intermédiaire ne l'est pas : aucun spécimen n'en a, et la deviner sans le dire serait
   pire que de l'ignorer en l'écrivant. Si tu ajoutes un spécimen posé dans un conteneur
   translucide, donne-lui data-fond. */

function verifMesurer() {
  const t0 = S.theme, n0 = S.night;
  const hote = document.createElement('div');
  hote.style.cssText = 'position:fixed;left:-9999px;top:0;width:520px';
  hote.innerHTML = VERIF_PIECES.map((p) => (p.hors
    ? `<div data-piece="${esc(p.nom)}">${p.html}</div>`
    : `<div class="${p.carte || 'card'}" data-piece="${esc(p.nom)}">${p.html}</div>`)).join('')
    + `<div class="card">${VERIF_ESSAIS.map((e) => `<p data-v="${esc(e.nom)}" style="color:${e.couleur}">essai</p>`).join('')}</div>`
    + '<div class="card"><span class="rail-icone"><i class="rail-badge" data-v="pastille du rail">3</i></span></div>';
  document.body.appendChild(hote);
  const cibles = [...hote.querySelectorAll('[data-v]')];
  const lignes = {};
  for (const nuit of [false, true]) {
    S.night = nuit;
    for (const [id, nom] of PALETTES) {
      S.theme = id; appliquerTheme();
      cibles.forEach((el) => {
        const c = getComputedStyle(el);
        const fond = verifFond(el);
        const encre = +c.opacity < 1 ? vMelange(c.color, fond, +c.opacity) : c.color;
        const v = vContraste(encre, fond);
        const k = el.dataset.v;
        (lignes[k] = lignes[k] || []).push({ ou: `${nuit ? 'nuit' : 'jour'} · ${nom}`, v, seuil: verifSeuil(c) });
      });
    }
  }
  S.theme = t0; S.night = n0; appliquerTheme();
  hote.remove();
  return lignes;
}

function verifier() {
  const lignes = verifMesurer();
  const noms = Object.keys(lignes);
  const combinaisons = lignes[noms[0]] ? lignes[noms[0]].length : 0;
  const bilan = noms.map((nom) => {
    const l = lignes[nom];
    const rates = l.filter((x) => x.v < x.seuil).sort((a, b) => a.v - b.v);
    return { nom, seuil: l[0].seuil, pire: Math.min(...l.map((x) => x.v)), meilleur: Math.max(...l.map((x) => x.v)), rates };
  });
  const essais = bilan.filter((b) => b.nom.startsWith('essai'));
  const vrais = bilan.filter((b) => !b.nom.startsWith('essai'));
  const fautes = vrais.filter((b) => b.rates.length && !VERIF_TOLERES[b.nom]);
  const toleres = vrais.filter((b) => VERIF_TOLERES[b.nom]);
  const temoinOk = essais.every((b) => b.rates.length);

  app.innerHTML = `
  <div class="row entre"><a class="retour" href="#/progres">← Mes progrès</a><span class="pastille">${vrais.length} × ${combinaisons}</span></div>
  <section class="card">
    <h1>Le contrôle des contrastes</h1>
    <p class="sub">${vrais.length} spécimens × ${combinaisons} combinaisons de thème et de mode = <b>${vrais.length * combinaisons} mesures</b>. Seuil 4,5 pour le texte courant et 3 pour le texte large, pris sur la taille rendue. Page non liée : un outil, pas une pièce du site. Les onze règles qui la gouvernent sont au README.</p>
    ${!temoinOk ? '<p class="mauvais"><b>Le contrôle est faux :</b> ses propres fautes volontaires ne sont pas signalées. Ne pas se fier à ce qui suit.</p>' : ''}
    <p class="${fautes.length ? 'mauvais' : 'bon'}"><b>${fautes.length ? `${fautes.length} spécimen${fautes.length > 1 ? 's' : ''} sous le seuil` : 'Aucun spécimen sous le seuil'}</b>${fautes.length ? '' : `, hors ${toleres.length} écart${toleres.length > 1 ? 's' : ''} connu${toleres.length > 1 ? 's' : ''} ci-dessous.`}</p>
  </section>

  ${fautes.length ? `<section class="card mt">
    <h3>À corriger</h3>
    ${fautes.map((b) => `<p><b>${esc(b.nom)}</b> — ${b.pire} au pire, sur ${b.rates.length} combinaison${b.rates.length > 1 ? 's' : ''}<br><small class="sub">${b.rates.slice(0, 6).map((x) => `${esc(x.ou)} ${x.v}`).join(' · ')}${b.rates.length > 6 ? ' …' : ''}</small></p>`).join('')}
  </section>` : ''}

  <section class="card mt">
    <h3>Connus et assumés</h3>
    ${toleres.map((b) => `<p><b>${esc(b.nom)}</b> — ${b.pire} au pire sur ${b.rates.length} combinaison${b.rates.length > 1 ? 's' : ''}<br><small class="sub">${esc(VERIF_TOLERES[b.nom])}</small></p>`).join('') || '<p class="sub">Aucun.</p>'}
  </section>

  <section class="card mt">
    <h3>Tout le relevé</h3>
    <p class="sub">Du plus serré au plus large. Le pire cas de chaque spécimen, sur les ${combinaisons} combinaisons.</p>
    <table class="verif-table">
      <tr><th>spécimen</th><th>au pire</th><th>au mieux</th></tr>
      ${''}
      ${vrais.sort((a, b) => a.pire - b.pire).map((b) => `<tr><td>${esc(b.nom)}</td><td class="${b.pire < b.seuil ? 'mauvais' : ''}">${b.pire}</td><td>${b.meilleur}</td></tr>`).join('')}
    </table>
  </section>

  <section class="card mt">
    <h3>Les deux fautes volontaires</h3>
    <p class="sub">Elles doivent être signalées, sinon le contrôle ne prouve rien (règle 8).</p>
    ${essais.map((b) => `<p class="${b.rates.length ? 'bon' : 'mauvais'}">${b.rates.length ? '✓' : '✗'} ${esc(b.nom)} — ${b.pire} au pire, ${b.rates.length} combinaison${b.rates.length > 1 ? 's' : ''} signalée${b.rates.length > 1 ? 's' : ''}</p>`).join('')}
  </section>`;
}
routes.verifier = verifier;
