# Zhongwen ! — 中文

Le site d’apprentissage du chinois mandarin, bâti sur le même modèle qu’**Ivrit !** : du HTML, du CSS
et du JavaScript écrits à la main, aucun cadre, aucune bibliothèque, tout tourne hors connexion.

## En ligne

<https://kanori-jpg.github.io/mandarine> — dépôt `kanori-jpg/mandarine`, branche `main`.
Le site est aussi une application installable : « Installer » dans le menu du navigateur.

**Après chaque modification** : monter le `?v=` du fichier touché dans `index.html`, puis
`git add -A && git commit && git push`. Sans ça, le téléphone continue de servir l'ancienne version.

## Ouvrir le site en local

Double-clic sur **`Lancer Zhongwen.bat`** : le serveur démarre et le navigateur s’ouvre sur
<http://localhost:8098/>. Laisse la fenêtre noire ouverte tant que tu utilises le site.

Il faut un serveur (et non un double-clic sur `index.html`) pour que la progression et le mode
hors connexion fonctionnent.

## Ce qu’il y a dedans

| Page | Ce qu’elle contient |
| --- | --- |
| **Les leçons** | 10 dialogues, du bonjour au voyage à Pékin, avec mots nouveaux, point de grammaire et test |
| **Pinyin et tons** | les 5 tons, les 21 initiales, les 36 finales, les 8 pièges d’écriture |
| **Les caractères** | les 8 traits, les 7 règles d’ordre, 45 clés, les nombres et les classificateurs |
| **Grammaire** | 21 points, du « pas de conjugaison » au 比 de la comparaison |
| **Mes cartes** | répétition espacée sur 7 boîtes (1, 2, 4, 8, 16, 32, 64 jours), 4 façons d’interroger |
| **Dictionnaire** | 286 mots et phrases, cherchables en français, en pinyin ou en caractères |
| **Jeux** | quiz, reconnaissance des tons, paires, chrono, écrire le pinyin, le caractère caché du jour |
| **Découvrir** | 10 pages de culture, les 成语 à quatre caractères |
| **Mes progrès** | niveau, série, badges, statistiques, sauvegarde dans un fichier |

## Les fichiers

```
index.html      la coquille : le menu, l'en-tête, l'ordre de chargement (?v=)
style.css       tout le style, 5 thèmes de couleurs + mode nuit
data.js         tons, initiales, finales, traits, clés, vocabulaire par thème, traditionnel
contenu.js      leçons, grammaire, expressions, 成语, pages Découvrir
app.js          sauvegarde, XP, son, cartes, routeur, accueil, dictionnaire
pages.js        pinyin, caractères, leçons, grammaire, découvrir, progrès, crédits
jeux.js         les six jeux
sw.js, pwa.js   le site hors connexion, l'application installable
audio/sons.js   les enregistrements ({} pour l'instant : c'est la voix du navigateur qui lit)
outils/         scripts qui ne sont pas publiés (fabrication des icônes)
```

## Les conventions

- **Après toute modification d’un fichier, monter son `?v=` dans `index.html`.** Sans ça, le service
  worker continue de servir l’ancienne version (sur le téléphone surtout).
- **Les tons ont des couleurs fixes**, les mêmes partout : rouge (1), orange (2), vert (3), bleu (4),
  gris (neutre). Elles sont définies une seule fois, en haut de `style.css`.
- **Ajouter du vocabulaire** : une ligne `['汉字', 'pīnyīn', 'français']` dans le thème voulu de
  `data.js`. Le mot entre aussitôt dans les cartes, le dictionnaire et les jeux.
- **Le pinyin s’écrit avec ses accents de ton.** C’est lui qui colore les caractères : le découpage en
  syllabes (`syllabes()` dans `app.js`) s’appuie dessus.
- **Caractères simplifiés**, forme traditionnelle indiquée quand elle diffère (table `TRAD`).

## Le son

Les mots sont lus par la voix chinoise de l’appareil. Sur Windows, la meilleure est celle de
Microsoft Edge ; dans Chrome, il faut que la voix « Chinois (simplifié) » soit installée dans Windows
(Paramètres → Heure et langue → Voix).

Des enregistrements pourront être ajoutés plus tard dans `audio/` : il suffira de remplir
`audio/sons.js` (`{ "你好": "nihao.mp3" }`) et ils passeront avant la synthèse, comme dans Ivrit.

## Ce qui pourrait venir ensuite

- Des vrais enregistrements audio, et un outil pour les fabriquer.
- Le tracé animé des caractères (ordre des traits).
- Des histoires à lire, des articles, un feuilleton — comme dans Ivrit.
- Les clés : lister aussi les caractères qui les contiennent (il y faudrait une table des composants).
