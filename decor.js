/* =============================================================================
   Le décor : la peinture de chaque thème.

   Les dix-sept maquettes (maquettes.html) ne changeaient pas que les couleurs :
   chacune portait son image — la porte ronde et la glycine, la baie aux
   lanternes, le pont dans la neige. Le site n'en avait transposé que les
   palettes, et gardait un seul paysage gris recoloré pour tout le monde.
   Ce fichier rend aux thèmes leur image.

   Deux choses à savoir avant de toucher à quoi que ce soit :

   1. Les scènes sont dessinées POUR LA FORME DE LA FENÊTRE. Les maquettes
      étaient des écrans de téléphone, 300 × 640. Étirer ce cadre sur un écran
      large ovalise la lune et écrase les pavillons. Alors on garde la hauteur
      de référence (640) et on recalcule la largeur : W = 640 × largeur/hauteur
      de la fenêtre. Les montagnes s'étalent, la lune reste ronde. Tout ce qui
      est horizontal se place en fraction de W, jamais en pixels.

   2. Les couleurs viennent des variables CSS du thème (--d-ciel, --d-loin…),
      pas du code. Une même composition sert donc à plusieurs thèmes sans
      jurer, et le mode nuit la reteint sans qu'on y pense.
   ============================================================================= */

const DECOR_H = 640; // la hauteur de référence des maquettes, qu'on ne change pas

/* ====== Les pièces qu'on redessine (reprises des maquettes) ====== */

// Un tirage au sort toujours identique : la même graine donne la même montagne.
const dMk = (s) => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;

// Une crête : n sommets tirés au sort, d'un bord à l'autre du cadre.
function dCrete(y, h, n, graine, W) {
  const r = dMk(graine), p = [];
  for (let i = 0; i <= n; i++) p.push([-20 + ((W + 40) / n) * i, y + h - (0.28 + 0.72 * r()) * h]);
  let d = `M ${p[0][0].toFixed(0)} ${y + h + 80} L ${p[0][0].toFixed(0)} ${p[0][1].toFixed(0)}`;
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i];
    d += ` Q ${((x0 + x1) / 2).toFixed(0)} ${(Math.min(y0, y1) - 7).toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}`;
  }
  return d + ` L ${p[n][0].toFixed(0)} ${y + h + 80} Z`;
}
const dMonts = (y, h, n, g, c, o, W) => `<path d="${dCrete(y, h, n, g, W)}" fill="${c}" opacity="${o}"/>`;

// Cinq pétales ronds : une fleur de prunier ou de cerisier, jamais une étoile.
function dFleur(cx, cy, r, c, o) {
  let s = `<g opacity="${o == null ? 1 : o}">`;
  for (let k = 0; k < 5; k++) {
    const a = (k * 72 - 90) * Math.PI / 180;
    s += `<circle cx="${(cx + Math.cos(a) * r * 0.6).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.6).toFixed(1)}" r="${(r * 0.52).toFixed(1)}" fill="${c}"/>`;
  }
  return s + `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r * 0.25).toFixed(1)}" fill="rgba(255,255,255,.45)"/></g>`;
}

// Une branche qui part d'un coin, avec ses fleurs.
function dBranche(x, y, rot, sc, bois, c, n, graine) {
  const r = dMk(graine);
  let s = `<g transform="translate(${x.toFixed(0)},${y}) rotate(${rot}) scale(${sc})">`;
  s += `<path d="M0 0 Q 60 -14 120 -6 Q 160 0 200 -22" stroke="${bois}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M44 -8 Q 70 -34 96 -46" stroke="${bois}" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M104 -4 Q 120 16 150 24" stroke="${bois}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const t = r(), br = r();
    const px = 10 + t * 190, py = (br < 0.33 ? -8 - t * 40 : br < 0.66 ? -10 + t * 8 : 2 + t * 26);
    s += dFleur(px, py, 4 + r() * 3.4, c, 0.75 + r() * 0.25);
  }
  return s + '</g>';
}

// Un pavillon : deux toits à auvents relevés, un corps, un socle.
function dPavillon(x, y, sc, c, o) {
  return `<g transform="translate(${x.toFixed(0)},${y}) scale(${sc})" fill="${c}" opacity="${o == null ? 1 : o}">
    <path d="M0 -36 L-20 -21 Q-26 -18 -31 -23 Q-25 -14 -18 -14 L18 -14 Q25 -14 31 -23 Q26 -18 20 -21 Z"/>
    <rect x="-9" y="-14" width="18" height="9"/>
    <path d="M0 -9 L-28 6 Q-35 9 -41 3 Q-34 13 -26 13 L26 13 Q34 13 41 3 Q35 9 28 6 Z"/>
    <rect x="-17" y="13" width="34" height="12"/>
    <rect x="-21" y="25" width="42" height="3.5"/>
  </g>`;
}

// Une lanterne au bout de son fil, avec son gland.
function dLanterne(x, y, sc, c, dedans) {
  return `<g transform="translate(${x.toFixed(0)},${y}) scale(${sc})">
    <line x1="0" y1="-46" x2="0" y2="-15" stroke="${c}" stroke-width="1"/>
    <rect x="-8" y="-15" width="16" height="3.4" fill="${c}"/>
    <path d="M-10 -11 h20 v18 h-20 z" fill="${dedans}" stroke="${c}" stroke-width="1.3"/>
    <line x1="-10" y1="-2" x2="10" y2="-2" stroke="${c}" stroke-width=".7" opacity=".6"/>
    <rect x="-8" y="7" width="16" height="3.4" fill="${c}"/>
    <path d="M0 11 v9" stroke="${c}" stroke-width="1.4"/>
  </g>`;
}

// Une grappe de glycine.
function dGrappe(x, y, sc, c) {
  let s = `<g transform="translate(${x.toFixed(0)},${y}) scale(${sc})" fill="${c}">`;
  for (let i = 0; i < 11; i++) {
    const t = i / 10, dx = (i % 2 ? 4 : -4) * (1 - t);
    s += `<circle cx="${dx.toFixed(1)}" cy="${(i * 6.4).toFixed(1)}" r="${(5.2 - t * 3.4).toFixed(1)}" opacity="${(0.85 - t * 0.35).toFixed(2)}"/>`;
  }
  return s + '</g>';
}

// Un cachet rouge, comme la signature d'un peintre.
const dCachet = (x, y, s, c, t) =>
  `<g transform="translate(${x.toFixed(0)},${y})"><rect width="${s}" height="${s}" rx="2" fill="${c}"/>` +
  `<text x="${s / 2}" y="${s / 2 + 1}" text-anchor="middle" dominant-baseline="central" font-size="${(s * 0.5).toFixed(0)}" fill="var(--d-ciel)" font-family="var(--han-titre)">${t}</text></g>`;

// De la poussière lumineuse : pétales, flocons, étincelles.
function dPoussiere(n, graine, c, rmax, zone) {
  const r = dMk(graine);
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${(zone[0] + r() * zone[2]).toFixed(0)}" cy="${(zone[1] + r() * zone[3]).toFixed(0)}" r="${(0.7 + r() * rmax).toFixed(1)}" fill="${c}" opacity="${(0.25 + r() * 0.55).toFixed(2)}"/>`;
  }
  return s;
}

// L'eau : des traits qui ondulent, de plus en plus pâles.
const dOndes = (y, n, W, c) => Array.from({ length: n }, (_, i) => {
  const l = W * 0.3, x = W * 0.08 + i * (W * 0.06);
  return `<path d="M${x.toFixed(0)} ${y + i * 18} q ${(l / 2).toFixed(0)} -4 ${l.toFixed(0)} 0 t ${l.toFixed(0)} 0 t ${l.toFixed(0)} 0" stroke="${c}" stroke-width="1" fill="none" opacity="${(0.5 - i * 0.09).toFixed(2)}"/>`;
}).join('');

/* ====== Les huit compositions ======
   Chacune prend la largeur du cadre et rend du SVG. Les couleurs sont les
   variables du thème : la même scène tient dans une nuit violette comme dans
   un papier crème. */

const COMPOSITIONS = {

  /* La porte ronde : un paysage enfermé dans un cercle, de la glycine aux deux
     coins. C'était la première maquette, la plus ornée, et celle qu'on voulait
     vraiment voir sur l'accueil. */
  rond(W) {
    const C = W / 2, r = Math.min(W * 0.33, 205), cy = 268;
    return `
    <defs>
      <radialGradient id="d-halo" cx="50%" cy="40%" r="62%">
        <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="100%" stop-color="var(--d-ciel)"/>
      </radialGradient>
      <linearGradient id="d-ciel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--d-lune)" stop-opacity=".5"/>
        <stop offset="40%" stop-color="var(--d-loin)"/>
        <stop offset="100%" stop-color="var(--d-ciel)"/>
      </linearGradient>
      <clipPath id="d-rond"><circle cx="${C}" cy="${cy}" r="${r}"/></clipPath>
    </defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-halo)"/>
    <g clip-path="url(#d-rond)">
      <rect x="${C - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="url(#d-ciel)"/>
      <circle cx="${(C + r * 0.46).toFixed(0)}" cy="${(cy - r * 0.5).toFixed(0)}" r="${(r * 0.23).toFixed(0)}" fill="var(--d-lune)" opacity=".95"/>
      <circle cx="${(C + r * 0.37).toFixed(0)}" cy="${(cy - r * 0.56).toFixed(0)}" r="${(r * 0.21).toFixed(0)}" fill="var(--d-loin)" opacity=".92"/>
      ${dMonts(cy - 26, 56, 5, 7, 'var(--d-loin)', 1, W)}
      ${dMonts(cy + 4, 48, 4, 31, 'var(--d-pres)', 1, W)}
      ${dPavillon(C - r * 0.33, cy + 24, 0.5 + r / 420, 'var(--d-trait)', 0.9)}
      <rect x="0" y="${cy + 32}" width="${W}" height="${r}" fill="var(--d-eau)"/>
      <ellipse cx="${(C + r * 0.46).toFixed(0)}" cy="${cy + 50}" rx="${(r * 0.16).toFixed(0)}" ry="3" fill="var(--d-lune)" opacity=".3"/>
    </g>
    <circle cx="${C}" cy="${cy}" r="${r}" fill="none" stroke="var(--d-fleur)" stroke-width="1" opacity=".5"/>
    <circle cx="${C}" cy="${cy}" r="${r + 9}" fill="none" stroke="var(--d-fleur)" stroke-width=".5" opacity=".22"/>
    ${dGrappe(26, 24, 1.1, 'var(--d-fleur)')}${dGrappe(44, 12, .9, 'var(--d-pres)')}${dGrappe(62, 32, .7, 'var(--d-fleur)')}
    ${dGrappe(W - 26, 18, 1.1, 'var(--d-fleur)')}${dGrappe(W - 44, 34, .8, 'var(--d-pres)')}${dGrappe(W - 62, 14, .6, 'var(--d-fleur)')}
    ${dFleur(W * 0.14, 392, 7, 'var(--d-fleur)', .8)}${dFleur(W * 0.86, 372, 6, 'var(--d-fleur)', .75)}
    ${dPoussiere(Math.round(W / 14), 5, 'var(--d-lune)', 1.3, [20, 60, W - 40, 420])}`;
  },

  /* Les monts dans l'encre : trois crêtes, une pagode sur la rive, deux barques
     et le reflet. C'est le paysage que le site portait déjà, mais peint aux
     couleurs du thème au lieu d'un seul gris. */
  monts(W) {
    const C = W / 2;
    return `
    <rect width="${W}" height="${DECOR_H}" fill="var(--d-ciel)"/>
    <circle cx="${(W * 0.34).toFixed(0)}" cy="176" r="${Math.min(W * 0.12, 54).toFixed(0)}" fill="var(--d-fleur)" opacity=".7"/>
    ${dMonts(140, 118, 4, 61, 'var(--d-loin)', .6, W)}
    ${dMonts(206, 82, 5, 71, 'var(--d-pres)', .55, W)}
    ${dPavillon(C, 236, .6, 'var(--d-trait)', .8)}
    ${dPavillon(W * 0.18, 214, .3, 'var(--d-loin)', .5)}
    <rect y="262" width="${W}" height="110" fill="var(--d-eau)" opacity=".75"/>
    <g transform="translate(0,560) scale(1,-.34)" opacity=".16">${dMonts(208, 78, 5, 71, 'var(--d-pres)', 1, W)}</g>
    ${dOndes(278, 3, W, 'var(--d-loin)')}
    <g fill="var(--d-trait)" opacity=".55">
      <path d="M${(W * 0.3).toFixed(0)} 300 q 14 8 34 8 t 34 -8 q -16 4 -34 4 t -34 -4z"/>
      <path d="M${(W * 0.66).toFixed(0)} 312 q 10 6 24 6 t 24 -6 q -12 3 -24 3 t -24 -3z"/>
    </g>
    ${dBranche(-16, 76, 8, 1.1, 'var(--d-trait)', 'var(--d-fleur)', 24, 83)}
    ${dBranche(W, 330, 198, .9, 'var(--d-trait)', 'var(--d-fleur)', 18, 97)}
    <path d="M-10 404 Q ${(W * 0.2).toFixed(0)} 388 ${(W * 0.42).toFixed(0)} 410 Q ${(W * 0.62).toFixed(0)} 430 ${W + 10} 414 L${W + 10} 480 L-10 480 Z" fill="var(--d-pres)" opacity=".85"/>
    ${dCachet(W - 52, 448, 20, 'var(--d-fleur)', '梅')}`;
  },

  /* La grosse lune et l'avant-toit : nuit bleue, un toit qui entre par le coin,
     un prunier blanc des deux côtés. */
  lune(W) {
    const lx = W * 0.68;
    return `
    <defs><radialGradient id="d-l" cx="68%" cy="26%" r="52%">
      <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="100%" stop-color="var(--d-ciel)"/>
    </radialGradient></defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-l)"/>
    <circle cx="${lx.toFixed(0)}" cy="168" r="78" fill="var(--d-lune)" opacity=".2"/>
    <circle cx="${lx.toFixed(0)}" cy="168" r="54" fill="var(--d-lune)" opacity=".96"/>
    <circle cx="${(lx - 18).toFixed(0)}" cy="152" r="8" fill="var(--d-loin)" opacity=".4"/>
    <circle cx="${(lx + 16).toFixed(0)}" cy="186" r="11" fill="var(--d-loin)" opacity=".34"/>
    <path d="M-10 32 L${(W * 0.4).toFixed(0)} 96 L${(W * 0.4).toFixed(0)} 112 L-10 56 Z" fill="var(--d-trait)"/>
    <path d="M-10 60 L${(W * 0.37).toFixed(0)} 118 Q ${(W * 0.41).toFixed(0)} 124 ${(W * 0.37).toFixed(0)} 128 L-10 80 Z" fill="var(--d-trait)"/>
    <rect x="6" y="104" width="54" height="86" fill="var(--d-trait)" opacity=".9"/>
    ${[0, 1, 2].map((i) => `<line x1="${14 + i * 16}" y1="108" x2="${14 + i * 16}" y2="186" stroke="var(--d-loin)" stroke-width="1.4"/>`).join('')}
    ${dMonts(372, 82, 6, 13, 'var(--d-pres)', .9, W)}
    ${dOndes(468, 3, W, 'var(--d-loin)')}
    ${dBranche(-16, 470, -22, 1.02, 'var(--d-loin)', 'var(--d-fleur)', 24, 8)}
    ${dBranche(W + 16, 300, 196, .7, 'var(--d-loin)', 'var(--d-fleur)', 14, 21)}
    ${dPoussiere(Math.round(W / 12), 36, 'var(--d-lune)', 1.1, [0, 40, W, 360])}`;
  },

  /* La baie aux lanternes : la lune pâle, les barques, et des lanternes
     suspendues au-dessus de l'eau. La plus chaleureuse des maquettes. */
  baie(W) {
    const C = W / 2;
    return `
    <defs><linearGradient id="d-c" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="60%" stop-color="var(--d-ciel)"/>
      <stop offset="100%" stop-color="var(--d-ciel)"/>
    </linearGradient></defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-c)"/>
    <circle cx="${(W * 0.59).toFixed(0)}" cy="162" r="60" fill="var(--d-lune)" opacity=".12"/>
    <circle cx="${(W * 0.59).toFixed(0)}" cy="162" r="34" fill="var(--d-lune)" opacity=".85"/>
    ${dMonts(176, 54, 6, 17, 'var(--d-pres)', .95, W)}
    ${dPoussiere(Math.round(W / 7), 12, 'var(--d-fleur)', 1.1, [12, 196, W - 24, 36])}
    <rect y="232" width="${W}" height="150" fill="var(--d-eau)"/>
    ${dOndes(246, 4, W, 'var(--d-loin)')}
    <ellipse cx="${C}" cy="268" rx="26" ry="4" fill="var(--d-lune)" opacity=".24"/>
    ${dPavillon(C, 268, .46, 'var(--d-trait)', .96)}
    <path d="M${(C - 42).toFixed(0)} 272 Q ${C} 262 ${(C + 42).toFixed(0)} 272 Q ${(C + 38).toFixed(0)} 282 ${C} 284 Q ${(C - 38).toFixed(0)} 282 ${(C - 42).toFixed(0)} 272 Z" fill="var(--d-trait)"/>
    <path d="M${(W * 0.2).toFixed(0)} 300 q 24 -6 48 0 q -4 8 -24 9 q -20 -1 -24 -9 z" fill="var(--d-trait)" opacity=".8"/>
    <path d="M${(W * 0.68).toFixed(0)} 294 q 22 -5 44 0 q -4 7 -22 8 q -18 -1 -22 -8 z" fill="var(--d-trait)" opacity=".8"/>
    ${dLanterne(W * 0.17, 92, .9, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dLanterne(W * 0.31, 54, .7, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dLanterne(W * 0.82, 80, .84, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dLanterne(W * 0.71, 48, .62, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dBranche(-14, 62, 10, .9, 'var(--d-trait)', 'var(--d-fleur)', 18, 6)}
    ${dBranche(W + 14, 190, 186, .8, 'var(--d-trait)', 'var(--d-fleur)', 16, 29)}
    ${dPoussiere(Math.round(W / 14), 2, 'var(--d-lune)', 1.3, [20, 40, W - 40, 300])}`;
  },

  /* Le val de brume : une gorge, une cascade, deux pagodes perdues dedans,
     et des nappes de brouillard qui glissent en travers. */
  val(W) {
    const C = W / 2, b = Math.max(W * 0.1, 40);
    return `
    <defs><linearGradient id="d-v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="48%" stop-color="var(--d-ciel)"/>
      <stop offset="100%" stop-color="var(--d-pres)"/>
    </linearGradient></defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-v)"/>
    <path d="M-10 120 Q ${(b * 1.3).toFixed(0)} 160 ${b.toFixed(0)} 280 L${b.toFixed(0)} 640 L-10 640 Z" fill="var(--d-trait)"/>
    <path d="M${(W + 10).toFixed(0)} 100 Q ${(W - b * 1.6).toFixed(0)} 150 ${(W - b).toFixed(0)} 300 L${(W - b).toFixed(0)} 640 L${(W + 10).toFixed(0)} 640 Z" fill="var(--d-trait)"/>
    <path d="M${(b * 0.6).toFixed(0)} 180 Q ${(b * 2).toFixed(0)} 210 ${(b * 1.8).toFixed(0)} 330 L${(b * 1.8).toFixed(0)} 640 L${(b * 0.6).toFixed(0)} 640 Z" fill="var(--d-pres)" opacity=".85"/>
    <path d="M${(W - b * 0.6).toFixed(0)} 160 Q ${(W - b * 2.2).toFixed(0)} 200 ${(W - b * 1.9).toFixed(0)} 340 L${(W - b * 1.9).toFixed(0)} 640 L${(W - b * 0.6).toFixed(0)} 640 Z" fill="var(--d-pres)" opacity=".85"/>
    <path d="M${(C - 10).toFixed(0)} 196 Q ${(C - 13).toFixed(0)} 250 ${(C - 16).toFixed(0)} 300 L${(C + 10).toFixed(0)} 300 Q ${(C + 6).toFixed(0)} 250 ${(C + 3).toFixed(0)} 196 Z" fill="var(--d-lune)" opacity=".34"/>
    <ellipse cx="${(C - 3).toFixed(0)}" cy="300" rx="30" ry="9" fill="var(--d-lune)" opacity=".26"/>
    ${dPavillon(b * 2.4, 184, .36, 'var(--d-trait)', .95)}${dPavillon(W - b * 2, 212, .3, 'var(--d-trait)', .9)}
    ${[150, 196, 244, 300].map((y, i) => `<ellipse cx="${(W * (0.3 + i * 0.12)).toFixed(0)}" cy="${y}" rx="${(W * 0.3 - i * 24).toFixed(0)}" ry="${13 - i}" fill="var(--d-lune)" opacity="${(.18 - i * .025).toFixed(2)}"/>`).join('')}
    <path d="M${(C - 40).toFixed(0)} 330 Q ${C} 322 ${(C + 40).toFixed(0)} 330 L${(C + 50).toFixed(0)} 410 L${(C - 50).toFixed(0)} 410 Z" fill="var(--d-trait)" opacity=".7"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => dFleur(b * 0.5 + (i % 2) * 18 + i * 4, 300 + i * 30, 5 + (i % 3), 'var(--d-fleur)', .7)).join('')}
    ${[0, 1, 2, 3, 4].map((i) => dFleur(W - b * 0.6 - (i % 2) * 16, 268 + i * 34, 5 + (i % 2) * 2, 'var(--d-fleur)', .62)).join('')}
    ${dPoussiere(Math.round(W / 18), 15, 'var(--d-lune)', 1.2, [40, 140, W - 80, 260])}`;
  },

  /* Le jour de glycine : la treille, la balustrade blanche, tout en haut et
     tout en clair. C'est la seule composition qui occupe le haut du cadre. */
  treille(W) {
    const n = Math.max(6, Math.round(W / 19));
    return `
    <rect width="${W}" height="${DECOR_H}" fill="var(--d-ciel)"/>
    <path d="M-10 -10 L${(W * 0.46).toFixed(0)} -10 Q ${(W * 0.4).toFixed(0)} 30 ${(W * 0.23).toFixed(0)} 44 L-10 58 Z" fill="var(--d-loin)" opacity=".55"/>
    <path d="M-10 40 L${(W * 0.32).toFixed(0)} 26 Q ${(W * 0.28).toFixed(0)} 56 ${(W * 0.13).toFixed(0)} 66 L-10 76 Z" fill="var(--d-pres)" opacity=".45"/>
    ${Array.from({ length: n }, (_, i) => dGrappe(10 + i * (W / n), -6 + (i % 4) * 16, .7 + (i % 3) * .2, i % 2 ? 'var(--d-fleur)' : 'var(--d-pres)')).join('')}
    <path d="M${(W * 0.15).toFixed(0)} 272 Q ${(W * 0.18).toFixed(0)} 220 ${(W * 0.25).toFixed(0)} 182" stroke="var(--d-trait)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M${(W * 0.19).toFixed(0)} 224 Q ${(W * 0.32).toFixed(0)} 206 ${(W * 0.47).toFixed(0)} 206" stroke="var(--d-trait)" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${dGrappe(W * 0.32, 208, .8, 'var(--d-pres)')}${dGrappe(W * 0.41, 210, .6, 'var(--d-fleur)')}
    <rect y="272" width="${W}" height="5" fill="var(--d-lune)"/>
    <rect y="294" width="${W}" height="4" fill="var(--d-lune)"/>
    ${Array.from({ length: Math.round(W / 24) }, (_, i) => `<rect x="${4 + i * 24}" y="277" width="5" height="17" fill="var(--d-lune)"/>`).join('')}
    <rect y="298" width="${W}" height="48" fill="var(--d-loin)" opacity=".6"/>
    ${dPoussiere(Math.round(W / 10), 6, 'var(--d-pres)', 2, [0, 90, W, 260])}
    ${Array.from({ length: Math.round(W / 42) }, (_, i) => dFleur(18 + i * 42, 200 + (i % 3) * 36, 4 + (i % 2) * 2, 'var(--d-fleur)', .55)).join('')}`;
  },

  /* Le pont dans la neige : deux crêtes pâles, un pont en dos d'âne, sa
     rambarde, et il neige. Le plus calme — il laisse toute la place au texte. */
  pont(W) {
    const a = W * 0.1, b = W * 0.9, n = 9;
    const creux = [0, 14, 24, 30, 32, 30, 24, 14, 0];
    return `
    <defs><linearGradient id="d-s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="55%" stop-color="var(--d-ciel)"/>
      <stop offset="100%" stop-color="var(--d-lune)"/>
    </linearGradient></defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-s)"/>
    ${dMonts(120, 120, 4, 33, 'var(--d-loin)', .55, W)}
    ${dMonts(190, 86, 5, 51, 'var(--d-pres)', .42, W)}
    ${dPavillon(W * 0.79, 236, .46, 'var(--d-trait)', .55)}
    <path d="M${a.toFixed(0)} 300 Q ${(W / 2).toFixed(0)} 240 ${b.toFixed(0)} 300" stroke="var(--d-lune)" stroke-width="9" fill="none"/>
    <path d="M${a.toFixed(0)} 300 Q ${(W / 2).toFixed(0)} 240 ${b.toFixed(0)} 300" stroke="var(--d-pres)" stroke-width="2" fill="none" opacity=".7"/>
    ${Array.from({ length: n }, (_, i) => {
      const x = a + 12 + i * ((b - a - 24) / (n - 1));
      return `<line x1="${x.toFixed(0)}" y1="${296 - creux[i]}" x2="${x.toFixed(0)}" y2="${286 - creux[i]}" stroke="var(--d-lune)" stroke-width="3"/>`;
    }).join('')}
    <rect y="302" width="${W}" height="90" fill="var(--d-eau)" opacity=".7"/>
    ${dBranche(-10, 420, -16, .98, 'var(--d-trait)', 'var(--d-lune)', 22, 27)}
    ${dBranche(W + 10, 110, 200, .66, 'var(--d-trait)', 'var(--d-lune)', 12, 41)}
    ${dPoussiere(Math.round(W / 5), 24, 'var(--d-lune)', 1.5, [0, 0, W, 470])}`;
  },

  /* L'aplat et la branche : pas de dégradé, pas de paysage — un fond uni, une
     branche d'encre en travers du haut, deux lanternes, et des pétales qui
     tombent. La plus légère, et la plus franche. */
  branche(W) {
    const r1 = dMk(200), r2 = dMk(400);
    return `
    <rect width="${W}" height="${DECOR_H}" fill="var(--d-ciel)"/>
    <path d="M-10 44 Q ${(W * 0.24).toFixed(0)} 72 ${(W / 2).toFixed(0)} 70 Q ${(W * 0.76).toFixed(0)} 68 ${(W + 10).toFixed(0)} 36" stroke="var(--d-trait)" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${(W * 0.23).toFixed(0)} 70 Q ${(W * 0.32).toFixed(0)} 104 ${(W * 0.43).toFixed(0)} 118" stroke="var(--d-trait)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${(W * 0.66).toFixed(0)} 66 Q ${(W * 0.73).toFixed(0)} 96 ${(W * 0.83).toFixed(0)} 104" stroke="var(--d-trait)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: Math.round(W / 11) }, () => dFleur(6 + r1() * (W - 12), 30 + r1() * 96, 5 + r1() * 4, 'var(--d-fleur)', .85)).join('')}
    ${dLanterne(W * 0.25, 180, 1.5, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dLanterne(W * 0.65, 244, 1.2, 'var(--d-trait)', 'var(--d-fleur)')}
    ${dMonts(392, 70, 6, 113, 'var(--d-pres)', .5, W)}
    ${Array.from({ length: Math.round(W / 18) }, () => {
      const x = (10 + r2() * (W - 20)).toFixed(0), y = (150 + r2() * 300).toFixed(0);
      return `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" transform="rotate(${(r2() * 90).toFixed(0)} ${x} ${y})" fill="var(--d-fleur)" opacity="${(.4 + r2() * .4).toFixed(2)}"/>`;
    }).join('')}
    ${dCachet(26, 448, 20, 'var(--d-fleur)', '春')}`;
  },

  /* L'affiche-typographie : un aplat lilas, quelques lunes pâles, une branche
     et deux cachets rouges. Presque pas d'image — c'est le titre qui porte tout,
     et c'est pour ça que celle-ci était en cursive. */
  aster(W) {
    const C = W / 2;
    return `
    <defs><linearGradient id="d-a" x1="0" y1="0" x2=".4" y2="1">
      <stop offset="0%" stop-color="var(--d-loin)"/><stop offset="52%" stop-color="var(--d-ciel)"/>
      <stop offset="100%" stop-color="var(--d-pres)"/></linearGradient></defs>
    <rect width="${W}" height="${DECOR_H}" fill="url(#d-a)"/>
    ${[[.13, 90, 70], [.73, 60, 86], [.40, 200, 96], [.83, 300, 70], [.10, 330, 80]]
      .map(([fx, y, r]) => `<circle cx="${(W * fx).toFixed(0)}" cy="${y}" r="${r}" fill="var(--d-fleur)" opacity=".2"/>`).join('')}
    ${dBranche(-20, 150, 6, 1.18, 'var(--d-eau)', 'var(--d-fleur)', 26, 19)}
    ${dBranche(W + 20, 436, 186, .92, 'var(--d-eau)', 'var(--d-fleur)', 18, 23)}
    <path d="M${(C - 6).toFixed(0)} 212 L${(C - 6).toFixed(0)} 264 M${(C - 6).toFixed(0)} 212 L${(C + 46).toFixed(0)} 212
             M${(C + 6).toFixed(0)} 212 L${(C + 6).toFixed(0)} 264 M${(C - 6).toFixed(0)} 252 L${(C + 46).toFixed(0)} 252"
          stroke="var(--d-lune)" stroke-width="2" fill="none" opacity=".55"/>
    ${dPoussiere(Math.round(W / 11), 18, 'var(--d-lune)', 1.4, [0, 40, W, 320])}
    <rect x="${(W * .085).toFixed(0)}" y="140" width="1" height="300" fill="var(--d-lune)" opacity=".3"/>
    <rect x="${(W * .915).toFixed(0)}" y="110" width="1" height="300" fill="var(--d-lune)" opacity=".3"/>
    ${dCachet(W * .105, 198, 20, 'var(--d-sceau, var(--d-fleur))', '紫')}
    ${dCachet(W * .105, 226, 20, 'var(--d-sceau, var(--d-fleur))', '苑')}`;
  },

  /* Du mouvement : une coulée rouge, un trait noir, des éclaboussures. Le seul
     décor du lot qui ne représente rien — c'est le geste du pinceau, pas un
     paysage. Les épaisseurs suivent la largeur du cadre, sinon un trait de 26
     prévu pour un téléphone n'est plus qu'un fil sur un écran d'ordinateur. */
  pinceau(W) {
    const u = (f) => (W * f).toFixed(0);
    const ep = (f, mini, maxi) => Math.min(maxi, Math.max(mini, W * f)).toFixed(0);
    const r = dMk(600);
    return `
    <rect width="${W}" height="${DECOR_H}" fill="var(--d-ciel)"/>
    <path d="M${u(.74)} -20 Q ${u(.50)} 60 ${u(.70)} 134 Q ${u(.89)} 200 ${u(.61)} 274 Q ${u(.39)} 330 ${u(.59)} 410"
      stroke="var(--d-pres)" stroke-width="${ep(.05, 22, 72)}" fill="none" opacity=".5" stroke-linecap="round"/>
    <path d="M${u(.78)} 6 Q ${u(.59)} 72 ${u(.74)} 138 Q ${u(.90)} 198 ${u(.66)} 264"
      stroke="var(--d-loin)" stroke-width="${ep(.021, 9, 30)}" fill="none" opacity=".45" stroke-linecap="round"/>
    <path d="M${u(.19)} 30 Q ${u(.37)} 126 ${u(.21)} 222 Q ${u(.08)} 304 ${u(.31)} 390"
      stroke="var(--d-trait)" stroke-width="${ep(.035, 16, 50)}" fill="none" opacity=".66" stroke-linecap="round"/>
    <path d="M${u(.26)} 96 Q ${u(.14)} 162 ${u(.29)} 232"
      stroke="var(--d-trait)" stroke-width="${ep(.014, 6, 20)}" fill="none" opacity=".44" stroke-linecap="round"/>
    ${Array.from({ length: Math.round(W / 11) }, (_, i) =>
      `<circle cx="${(W * .06 + r() * W * .86).toFixed(0)}" cy="${(40 + r() * 390).toFixed(0)}" r="${(1 + r() * 4.4).toFixed(1)}" fill="${i % 3 ? 'var(--d-pres)' : 'var(--d-trait)'}" opacity="${(.3 + r() * .4).toFixed(2)}"/>`).join('')}
    ${dCachet(W * .105, 232, 22, 'var(--d-sceau, var(--d-fleur))', '朱')}
    ${dCachet(W * .105, 264, 22, 'var(--d-sceau, var(--d-fleur))', '墨')}`;
  },
};

/* ====== Qui porte quoi ======
   Le dicton est celui que la maquette portait. Il s'affiche au-dessus du titre
   sur l'accueil : c'est lui qui donne son ton à l'écran, pas seulement l'image. */
const DECORS = {
  encre: { scene: 'monts', dicton: '笔 走 龙 蛇', sens: 'le pinceau court comme un dragon', cols: [['温故知新', 'revoir l’ancien, apprendre le neuf'], ['水滴石穿', 'la goutte perce la pierre']] },
  lanterne: { scene: 'baie', dicton: '灯 火 可 亲', sens: 'la lumière des lampes est amicale', cols: [['其乐融融', 'on y est bien, tous ensemble'], ['温故知新', 'revoir l’ancien, apprendre le neuf']] },
  jade: { scene: 'val', dicton: '云 深 不 知 处', sens: 'les nuages sont épais, on ne sait plus où', cols: [['行云流水', 'comme le nuage passe et l’eau court'], ['云深不知处', 'les nuages sont épais, on ne sait plus où']] },
  nuit: { scene: 'lune', dicton: '月 白 风 清', sens: 'lune claire, vent pur', cols: [['更深人静', 'la nuit avance, tout se tait'], ['夜以继日', 'la nuit prend la suite du jour']] },
  pivoine: { scene: 'branche', dicton: '心 旷 神 怡', sens: 'le cœur au large, l’esprit content', cols: [['姹紫嫣红', 'pourpres éclatants, rouges ravissants'], ['花好月圆', 'les fleurs sont belles, la lune est pleine']] },
  glycine: { scene: 'rond', dicton: '千 里 之 行', sens: 'mille lieues commencent sous un pas', cols: [['温故知新', 'revoir l’ancien, apprendre le neuf'], ['水滴石穿', 'la goutte perce la pierre']] },
  glycinejour: { scene: 'treille', dicton: '春 暖 花 开', sens: 'le printemps tiédit, les fleurs s’ouvrent', cols: [['春华秋实', 'fleurs au printemps, fruits à l’automne'], ['日就月将', 'un peu chaque jour, un peu chaque mois']] },
  prunier: { scene: 'lune', dicton: '月 明 星 稀', sens: 'lune pleine, étoiles rares', cols: [['披星戴月', 'on part sous les étoiles, on rentre sous la lune'], ['不积跬步', 'sans petits pas, pas de mille lieues']] },
  feux: { scene: 'baie', dicton: '灯 火 阑 珊', sens: 'là où les lumières s’espacent', cols: [['火树银花', 'arbres de feu, fleurs d’argent'], ['灯火可亲', 'la lumière des lampes est amicale']] },
  neige: { scene: 'pont', dicton: '瑞 雪 兆 丰 年', sens: 'neige de bon augure, année de récolte', cols: [['踏雪寻梅', 'marcher dans la neige chercher les pruniers en fleur'], ['冰雪聪明', 'vif comme glace et neige']] },
  cerisier: { scene: 'branche', dicton: '花 好 月 圆', sens: 'les fleurs sont belles, la lune est pleine', cols: [['暗香疏影', 'parfum caché, ombres clairsemées'], ['一枝独秀', 'une seule branche en fleur']] },
  brume: { scene: 'rond', dicton: '高 山 流 水', sens: 'haute montagne, eau qui court', cols: [['山高水长', 'la montagne est haute, la rivière est longue'], ['行云流水', 'comme le nuage passe et l’eau court']] },
  aster: { scene: 'aster', dicton: '花 好 月 圆', sens: 'les fleurs sont belles, la lune est pleine', cols: [['一念花开', 'une seule pensée, et la fleur s’ouvre'], ['风花雪月', 'vent, fleurs, neige et lune']] },
  zhumo: { scene: 'pinceau', dicton: '笔 走 龙 蛇', sens: 'le pinceau court comme un dragon', cols: [['入木三分', 'l’encre entre de trois doigts dans le bois'], ['力透纸背', 'la force traverse le papier']] },
};

/* ====== On peint ====== */

// La largeur du cadre : celle qui donne à la scène la forme de la fenêtre. On
// la borne, sinon un écran très large étire les montagnes jusqu'au ridicule et
// un écran très haut tasse tout au milieu.
function decorLargeur() {
  const r = (window.innerWidth || 360) / (window.innerHeight || 640);
  return Math.round(Math.min(1500, Math.max(320, DECOR_H * r)));
}

let decorPeint = '';
function dessinerDecor() {
  const hote = document.getElementById('decorScene');
  if (!hote) return;
  const cle = (typeof S === 'object' && S.theme) || 'encre';
  const d = DECORS[cle] || DECORS.encre;
  const W = decorLargeur();
  // Rien n'a changé ? On ne redessine pas : chaque scène, ce sont quelques
  // centaines de nœuds SVG, et un redimensionnement en envoie des dizaines.
  const signature = cle + '|' + W;
  if (signature === decorPeint) return;
  decorPeint = signature;
  hote.setAttribute('viewBox', `0 0 ${W} ${DECOR_H}`);
  hote.innerHTML = COMPOSITIONS[d.scene](W);
  // Les deux proverbes des marges. Le français est dans le title : on le lit en
  // survolant, sans que la marge devienne une leçon de vocabulaire.
  [['decorColG', 0], ['decorColD', 1]].forEach(([id, n]) => {
    const b = document.getElementById(id);
    if (!b) return;
    const p = (d.cols || [])[n];
    b.textContent = p ? p[0] : '';
    if (p) b.title = p[1];
  });
}

// Le redimensionnement : on attend que ça se calme. Et on ne bouge que si la
// forme de la fenêtre a vraiment changé — sur un téléphone, la barre d'adresse
// qui se replie déclenche un resize à chaque scroll.
let decorAttente;
window.addEventListener('resize', () => {
  clearTimeout(decorAttente);
  decorAttente = setTimeout(dessinerDecor, 180);
});
