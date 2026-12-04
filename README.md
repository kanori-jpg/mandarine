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
| **Les histoires** | 9 textes gradués à lire mot à mot : touche un mot pour son pinyin, son sens et son son |
| **Pinyin et tons** | les 5 tons, les 21 initiales, les 36 finales, les 8 pièges d’écriture |
| **Les caractères** | les 8 traits, les 7 règles d’ordre, 45 clés (avec les mots qui les cachent), les nombres et les classificateurs |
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
histoires.js    les 9 histoires et les mots de tous les jours (contenu seul)
app.js          sauvegarde, XP, son, cartes, routeur, accueil, dictionnaire
pages.js        pinyin, caractères, leçons, grammaire, découvrir, progrès, crédits
jeux.js         les six jeux
tracer.js       le tracé animé des caractères et l'écriture au doigt
lire.js         la liste des histoires et le lecteur mot à mot
signaler.js     le bouton 🚩 après chaque écoute et la page « Les sons »
sw.js, pwa.js   le site hors connexion, l'application installable
traces.js       fabriqué : le dessin de chaque caractère, trait par trait (1 Mo)
composants.js   fabriqué : de quoi chaque caractère est fait (clé, parties, type) — 40 Ko
audio/          les enregistrements de synthèse (zh/*.mp3), sons.js la table, index.json le suivi
audio/humain/   les mots dits par de vraies personnes, voix.js la table, index.json les crédits
outils/         scripts non publiés : sons.py (la synthèse), voix.py (les vraies voix),
                traces.py (les tracés), faire_icones.py
LICENCES.md     d'où viennent les tracés et les voix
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

Chaque mot, phrase et réplique de dialogue a son enregistrement dans `audio/zh/`, fabriqué par
**`outils/sons.py`** avec les voix neuronales chinoises de Microsoft (`edge-tts`, voix *Xiaoxiao*,
ralenties de 10 %). L'appareil garde les sons dès la première écoute : ils marchent ensuite hors
connexion. Si un son manque, la voix du navigateur prend le relais.

```
python outils/sons.py            # fabrique les sons manquants et réécrit audio/sons.js
python outils/sons.py --compter  # dit seulement ce qu'il y aurait à faire
python outils/sons.py --liste    # les sons signalés 🚩 depuis le site
python outils/sons.py --refaire  # refait tous les sons signalés, avec la voix suivante
python outils/sons.py --refaire 你好 谢谢    # refait ces sons-là en particulier
```

Le nom de chaque fichier est l'empreinte de son texte : ajouter du vocabulaire ne refait jamais les
sons existants, et `audio/index.json` garde la trace de ce qui a été fabriqué. L'outil monte tout seul
le `?v=` de `audio/sons.js` dans `index.html`.

### Des voix de vraies personnes

Quand un mot a été enregistré par un locuteur sur **Lingua Libre** (le projet d'enregistrement de
Wikimédia), c'est sa voix qu'on entend, avant celle de synthèse. Environ la moitié du vocabulaire
du site est dans ce cas ; le reste — et toutes les phrases — garde la synthèse.

```
python outils/voix.py             # cherche les mots pas encore trouvés et les télécharge
python outils/voix.py --compter   # dit seulement combien de mots auraient une voix humaine
python outils/voix.py --tout      # recommence tout depuis zéro
```

L'outil ne cherche que les mots d'un à quatre caractères : Lingua Libre enregistre des mots, pas
des phrases. Il garde le locuteur, la licence et l'adresse d'origine de chaque son — ce que
demandent les licences CC — et les affiche sur la page **Crédits** et sous le mot dans le
dictionnaire. Voir `LICENCES.md`, qui dit aussi la seule modification apportée (conversion en MP3
et silences coupés). Après un passage, monter le `?v=` de `audio/humain/voix.js`.

**Trois rangs pour dire un mot** : la voix d'une personne, sinon l'enregistrement de synthèse,
sinon la voix du navigateur. Le drapeau 🚩 fait descendre d'un rang.

### Signaler un son mal prononcé 🚩

Après chaque écoute, une bulle « 🚩 Mal prononcé ? » apparaît quelques secondes en bas de l'écran.
Si c'est une voix humaine qu'on vient d'entendre, le drapeau l'écarte pour ce mot-là et la synthèse
reprend la main — rien à refaire sur l'ordinateur, et la page **« Les sons »** permet de la
rétablir. Si c'est la synthèse, le son est écarté — c'est la voix du navigateur qui le lit — et la
page **« Les sons »** (`#/sons`, lien depuis *Mes progrès*) liste ce qui reste à refaire.

Quand le site est ouvert avec `Lancer Zhongwen.bat`, le signalement part vers `serveur.py`, qui
l'écrit dans `audio/signalements.json` (non publié). Il suffit alors de dire
« j'ai signalé des sons » ou de lancer `python outils/sons.py --refaire` : chaque son est refait avec
la voix suivante (*Xiaoxiao*, *Yunxi*, *Xiaoyi*, *Yunjian*), l'ancien fichier est supprimé, et le
🚩 s'efface tout seul sur le site pour qu'on réécoute. Signalé depuis le téléphone, le 🚩 reste dans
le navigateur : la page « Les sons » donne la commande à copier.

## Le tracé des caractères

Chaque caractère du site se dessine trait par trait : `#/tracer/你`, accessible depuis la fiche d'un
mot (« ✍️ Tracer »), la fiche d'une clé, et l'onglet **L'ordre** des caractères. On peut revoir,
ralentir, avancer trait par trait — puis **écrire le caractère soi-même** au doigt ou à la souris :
le site compare le geste à la ligne médiane du trait et dit ce qui ne va pas (trop court, à
l'envers, pas au bon endroit). Un caractère écrit en entier vaut +3 XP, une seule fois.

Les dessins sont dans `traces.js`, fabriqué par **`outils/traces.py`** :

```
python outils/traces.py            # (re)fabrique traces.js pour les caractères du site
python outils/traces.py --compter  # dit seulement combien il y en a
```

Le même outil fabrique aussi **`composants.js`** (40 Ko, chargé au démarrage) : de quoi chaque
caractère est fait. C'est lui qui permet à la page du tracé de dire « 河, c'est 氵 pour le sens et
可 pour le son », et à la fiche d'une clé de lister les mots où elle est **cachée à l'intérieur**
d'un caractère — 氵 ramène 河, 海, 法, 酒, 汤, 没… et plus seulement 水.

Les deux fichiers sources (30 Mo et 3 Mo) sont téléchargés une fois dans `outils/`, qui n'est pas
publié. À chaque nouveau caractère dans `data.js`, `contenu.js` ou `histoires.js`, relancer l'outil. `traces.js`
fait 1 Mo : il n'est pas chargé au démarrage mais arrive en arrière-plan (`<link rel="prefetch">`),
et n'est lu qu'à la première fiche ouverte. Provenance et licence : voir `LICENCES.md`.

## Les histoires

Neuf textes courts, de « Ma journée » au chengyu 画蛇添足, classés en trois niveaux. Le lecteur
découpe chaque phrase en mots — il prend le plus long mot connu, de quatre caractères à un — et
toucher un mot ouvre la barre du bas : pinyin, sens, 🔊, ✍️ tracé, ➕ mes cartes. Le pinyin et la
traduction sont cachés par défaut (deux boutons les montrent, et toucher une phrase ouvre la
sienne seule). « ▶ Tout écouter » lit l'histoire phrase après phrase. La question de fin vaut
+8 XP la première fois.

**Ajouter une histoire** : un objet de plus dans `HISTOIRES` (`histoires.js`), puis
`python outils/sons.py` et `python outils/traces.py` pour les sons et les tracés des nouveaux mots.
Les mots déjà dans le site n'ont pas à être répétés dans `mots` : seuls les mots nouveaux. Pour un
mot outil qui revient partout, c'est `MOTS_COURANTS`, en haut du même fichier.

## Ce qui pourrait venir ensuite

- Des articles, un feuilleton — pour aller plus loin que les histoires.
