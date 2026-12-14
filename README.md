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
| **Les leçons** | 124 dialogues. Les cent premiers vont du bonjour au « à la prochaine ». D’abord le quotidien — les repas, les transports, le travail, la santé, le logement, le temps qu’il fait, la famille, les études, le téléphone, l’argent — puis ce qui demande plus d’aisance : se plaindre poliment, prendre rendez-vous, raconter un souvenir, donner son avis, expliquer un malentendu, réconforter quelqu’un. Les douze suivants (le deuxième cycle) ne décrivent plus une situation : on y prend position — peser une offre de travail, refuser poliment, expliquer un retard, consoler, convaincre. Les douze derniers (le troisième cycle) font entrer un absent : transmettre un mot, demander à la place de quelqu’un, rapporter ce qui se dit, s’excuser pour un autre. Chacun avec ses mots nouveaux, son point de grammaire et son test |
| **L’examen HSK** | Ce qu’est le diplôme officiel, les six niveaux avec leur vocabulaire et leur format d’épreuve, le changement du 13 décembre 2026, où en est ton vocabulaire, l’exercice 书写 (remettre une phrase en désordre dans le bon ordre) et un **blanc d’épreuve** complet : trois épreuves d’affilée, chronométrées, note sur 300 |
| **Les histoires** | 65 textes gradués et 7 feuilletons de 6 épisodes, à lire mot à mot : touche un mot pour son pinyin, son sens et son son |
| **Les romans** | Cinq récits entiers. *Plein sud* 一路向南, 24 chapitres et 284 phrases, des premières histoires au vrai chinois ; *Les mots sur le mur* 墙上的字, 16 chapitres et 272 phrases, facile d’un bout à l’autre ; *La pluie de Yiwu* 义乌的雨, 15 chapitres et 293 phrases, une enquête de niveau moyen ; *Vingt jours* 二十天, 20 chapitres et 417 phrases, un compte à rebours dans un marché de Shenzhen ; *L’écart* 偏差, 15 chapitres et 315 phrases, le plus difficile, dans le Chongqing d’une quinzaine d’années. Dans les cinq, un mot présenté à un chapitre reste expliqué jusqu’au bout du livre |
| **À toi de parler** | *Doucement* 慢慢来 : une année à Xi’an en 15 scènes, où l’on choisit ce qu’on dit. Trois répliques par tour, la personne en face répond à celle qu’on prend. Le chinois durcit d’acte en acte pendant que les aides se retirent — pinyin et traduction en septembre, caractères seuls en juin — et l’année se termine sur l’une de quatre fins |
| **L’enquête** | *Le onzième étage* 十一楼 : un homme tombe du balcon du 1101 un mardi soir. Six habitants parlent trois fois chacun — 18 chapitres, 281 phrases, pas de narrateur et pas de police. **Chaque voix garde son niveau d’un bout à l’autre** : le gardien parle en phrases de six mots, l’avocate du 9ᵉ en phrases de trente. On accuse après le 6, le 12 et le 18, et le chapitre 19 est celui du coupable |
| **Dans la vraie vie** | 17 documents du quotidien — recette, billet de train, carte de restaurant, météo, annonce, colis, tableau des départs, fiche d’hôtel, notice de médicament, ticket de caisse, panneaux, offre d’emploi, bulletin d’hôpital, avis de la banque, brève de journal — avec, pour chacun, trois informations à y retrouver, une page « Chercher » où il faut trouver la ligne qui répond, et une page « À l’oreille » où 14 annonces passent sans rien montrer |
| **Pinyin et tons** | les 5 tons, les 6 règles de tons qui changent (变调), les 21 initiales, les 36 finales, les 5 pièges d’écriture |
| **Les caractères** | les 8 traits, les 7 règles d’ordre, 45 clés (avec les mots qui les cachent), les nombres et les classificateurs |
| **Grammaire** | 100 points rangés en 9 familles, du « pas de conjugaison » au 连…都 de l’insistance, et **un exercice au bas de chacun** : remettre une phrase dans l’ordre, retrouver le mot qui manque, reconnaître le sens — avec les mêmes sept boîtes que les cartes |
| **Mes cartes** | répétition espacée sur 7 boîtes (1, 2, 4, 8, 16, 32, 64 jours), 4 façons d’interroger, et une série à part pour **les mots qui résistent** — ceux qu’on rate le plus, tous thèmes mêlés. **Un mot n’y entre que le jour où le site l’a montré** : les thèmes qu’on n’a pas atteints restent fermés, avec la leçon qui les ouvrira |
| **Dictionnaire** | 1266 mots et phrases, cherchables en français, en pinyin ou en caractères — et 1092 de plus que seules les lectures glosent, cherchables aussi, chacun avec l’endroit où on l’a rencontré |
| **Jeux** | quiz, reconnaissance des tons, paires, chrono, écrire le pinyin, le caractère caché du jour |
| **Découvrir** | 10 pages de culture, les 成语 à quatre caractères |
| **Mes progrès** | niveau, série, badges, statistiques, les mots qui résistent (avec le bouton qui les reprend), sauvegarde dans un fichier |
| **Le poème du jour** | 6 quatrains des Tang au bas de l’accueil, chaque vers à écouter |

## Les fichiers

```
index.html      la coquille : le menu, l'en-tête, l'ordre de chargement (?v=)
parcours.js     le chemin dans l'ordre, ses paliers et leurs contrôles
hsk.js          l'examen HSK : les niveaux, la date visée, 书写, le blanc d'épreuve
decor.js        la peinture de chaque thème : huit compositions en SVG, redessinées
style.css       tout le style, 12 thèmes (couleurs + couleurs de décor) + mode nuit
data.js         tons, initiales, finales, traits, clés, vocabulaire par thème, traditionnel
contenu.js      leçons, grammaire, expressions, 成语, pages Découvrir
histoires.js    les 65 histoires, les 7 feuilletons et les mots de tous les jours (contenu seul)
roman.js        « Plein sud » : ses 4 parties et ses 24 chapitres (contenu seul)
mur.js          « Les mots sur le mur » : ses 4 parties et ses 16 chapitres (contenu seul)
pluie.js        « La pluie de Yiwu » : ses 4 parties et ses 15 chapitres (contenu seul)
jours.js        « Vingt jours » : ses 4 parties et ses 20 chapitres (contenu seul)
ecart.js        « L’écart » : ses 4 parties et ses 15 chapitres (contenu seul)
groupe.js       « Quitter le groupe » : ses 4 parties et ses 15 chapitres (contenu seul)
aventure.js     le récit dont on décide : 5 actes, 15 scènes, 4 fins (contenu seul)
temoins.js      l'enquête : 6 voix, 3 tours, 18 chapitres + l'aveu (contenu seul)
documents.js    les 17 documents de « Dans la vraie vie » et leurs questions (contenu seul)
annonces.js     les 14 annonces qu'on entend sans les voir (contenu seul)
ecouter.js      la page « À l'oreille » : le son, la question, puis le texte
lexique.js      récolté au démarrage : tous les mots que les lectures glosent, et d'où ils viennent
rencontres.js   ce que le site a déjà montré : les cartes ne contiennent que ça
exercer.js      les questions de grammaire, fabriquées avec les phrases de chaque point
app.js          sauvegarde, XP, son, cartes, routeur, accueil, dictionnaire
pages.js        pinyin, caractères, leçons, grammaire, découvrir, progrès, crédits
jeux.js         les six jeux
tracer.js       le tracé animé des caractères et l'écriture au doigt
lire.js         les histoires, les feuilletons, le roman, les documents, « Chercher »
parler.js       « À toi de parler » : les scènes, les choix, les aides, le journal
enqueter.js     « L'enquête » : les chapitres, les trois accusations, le chapitre 19
signaler.js     le bouton 🚩 après chaque écoute et la page « Les sons »
sw.js, pwa.js   le site hors connexion, l'application installable
synchro.js      la progression d'un appareil à l'autre, par un gist secret du compte GitHub
traces.js       fabriqué : le dessin de chaque caractère, trait par trait (1 Mo)
composants.js   fabriqué : de quoi chaque caractère est fait (clé, parties, type) — 40 Ko
audio/          les enregistrements de synthèse (zh/*.mp3), sons.js la table, index.json le suivi
audio/humain/   les mots dits par de vraies personnes, voix.js la table, index.json les crédits
outils/         scripts non publiés : sons.py (la synthèse), voix.py (les vraies voix),
                traces.py (les tracés), faire_icones.py
LICENCES.md     d'où viennent les tracés et les voix
```

## Le lexique des lectures

Le dictionnaire, c'est `data.js` : 1266 mots rangés par thème, chacun avec sa fiche, ses cartes, son
tracé. Mais les lectures en glosent bien d'autres — un mot présenté au chapitre 12 du roman, une
tournure du marché de nuit, le mot que l'avocate est seule à dire. Ces mots-là n'existaient qu'à
l'endroit où ils tombaient : touchés dans la phrase ils donnaient leur sens, cherchés au dictionnaire
le lendemain ils ne donnaient rien. **1092 mots** étaient dans ce cas, et pas des mots rares : 起床,
每天, 时候, 热闹.

`lexique.js` les récolte au démarrage — leçons, histoires, feuilletons, roman, scènes, enquête,
documents — en retenant d'où chacun vient. Il garde **tout** ce qui est glosé, y compris les mots qui
sont déjà dans les thèmes : un mot versé dans « Mes mots » change de camp sans perdre sa provenance.

- La recherche du dictionnaire répond sur les deux. Les mots du site d'abord, puis une seconde
  liste, **« Rencontrés dans les lectures »**, où chaque case dit son origine au lieu de son thème.
  Elle ne se déroule qu'à la recherche : la page, au repos, reste le vocabulaire du site.
- La fiche d'un mot gagne un bloc **« Où il t'a été expliqué »**, avec le lien vers chaque endroit.
  Il apparaît aussi sur les mots du vocabulaire. Juste en dessous, la fiche portait déjà **« On le
  rencontre dans »**, qui liste les leçons où le mot paraît : les deux disent deux choses différentes
  — expliqué n'est pas rencontré — mais quand la provenance EST une leçon, les deux cartes donnaient
  le même lien avec le même libellé. Sur 早起, deux fois la leçon 80, 179 px de carte pour rien.
  `lexProvenance(w, sauf)` retire les liens que l'autre carte dit déjà ; la carte disparaît quand il
  n'en reste rien. Ce n'est pas un cas rare : sur les mots qui portent les deux blocs, **430 se
  recouvraient entièrement** et 313 en partie. Sur 认识, la leçon 2 s'efface et il reste l'histoire 6
  et l'épisode 3 du feuilleton.
- Un mot de lecture n'a pas de thème. Son bouton l'inscrit d'abord dans « Mes mots » — sans ça sa
  carte n'appartiendrait à rien, et ni les révisions ni le compte des mots sus ne la verraient.
- Dans les lectures, la barre du mot touché offre désormais **📔 Sa fiche** à ces mots aussi.

Deux endroits sont nommés sans être montrés : **le dernier chapitre de l'enquête** et **les quatre
fins** de « À toi de parler ». Leurs mots sont cherchables comme les autres, mais le lien ramène à la
page de tête de l'œuvre — un dictionnaire n'a pas à vendre la mèche.

Rien à fabriquer et rien à tenir à jour : une histoire ajoutée entre dans le lexique toute seule.

## Les cartes ne donnent que ce qu'on a rencontré

Jusqu'au 11 décembre 2026, « Mes cartes » contenait **les 1266 mots du site d'un seul bloc**, dès
la première visite : le vocabulaire de l'hôpital et du marché de nuit arrivait dans la série du
jour pendant qu'on en était à la troisième leçon. Deux choses n'allaient pas. On ne *révise* pas un
mot qu'on n'a jamais vu, on le devine ; et la répétition espacée n'avait plus rien à espacer,
puisque chaque mot inconnu repartait dans la première boîte à chaque passage. Le compteur disait
« 12 / 1266 mots maîtrisés » et c'était, en plus d'être décourageant, faux dans son principe.

`rencontres.js` répond à une seule question : **le site a-t-il déjà mis ce mot sous les yeux ?**
Quatre portes, et une règle pour les phrases.

- Une **leçon faite** donne ses mots nouveaux, tout ce que son dialogue contient, et **les dix mots
  de son thème que sa page montre**. Cette page disait déjà « ces mots reviendront dans tes
  cartes » : c'est maintenant vrai dans ce sens-là aussi.
- Une **lecture faite** — histoire, chapitre de l'un des cinq romans, scène, chapitre d'enquête,
  document — donne les mots qu'elle glose. Son texte, lui, n'est pas dépouillé : il est écrit avec
  le vocabulaire de ce qui précède, donc déjà rencontré.
- Un **thème que le parcours a ouvert** donne tous ses mots. Sans cette porte, l'étape de thème
  serait infaisable : il lui faut 80 % du thème su, donc il faut bien que le thème existe. C'est la
  leçon après laquelle `pcSemer` le sème qui l'ouvre — « Se saluer » à la leçon 3, « Dire et
  raconter » à la 122 — et **pas l'étape courante**, qui peut reculer : remettre les cartes à zéro
  défait les étapes de thème, et un thème déjà travaillé se serait refermé sous les pieds.
- **« Mes mots »** et tout mot qui a déjà une carte : ce qui est entré ne ressort jamais.

Restaient les **phrases utiles** (`EXPRESSIONS`), que rien ne présente : aucune leçon ne les donne,
aucune étape ne les ouvre, et sept d'entre elles seraient restées fermées pour toujours. Une phrase
arrive donc quand on connaît **tous les mots qui la composent** — 我会说一点儿中文。le jour où 我,
会, 说, 一点儿 et 中文 sont tous rencontrés, ce qui est exactement le moment où elle sert. Le
découpage est celui des lectures (le plus long gagne, fenêtre de quatre caractères), en excluant la
phrase elle-même : 我饿了。est dans le vocabulaire et s'attendrait indéfiniment.

**Vérifié en bout de course : rien n'est hors d'atteinte.** Les 124 leçons faites, le filtre laisse
passer les 1266 mots, pas 1251. C'est la propriété à retenir si on touche à ce fichier : une porte
mal posée ne se voit pas tout de suite, elle enferme quinze mots pour toujours. La mesure tient en
une ligne dans la console, et il faut la refaire après tout ajout de vocabulaire :

```js
LECONS.forEach((l) => (S.lecons[l.id] = true));
WORDS.filter((w) => !rencontres().has(w.hz)).map((w) => w.hz);   // doit rendre []
```

Les ordres de grandeur : **0 mot** sur un profil neuf, **207** après dix leçons, 1266 à la fin. Le
calcul tient en 2 ms sur le profil le plus chargé, donc il n'est pas mis en cache — un cache aurait
demandé une clé, et la clé aurait raté le passage « chapitre ouvert » → « chapitre lu ».

**Le filtre est posé dans `cartesDe` / `cartesDu` (app.js) et pas dans `themeWords`.** C'est
délibéré : la page d'une leçon montre les dix mots de son thème, et le parcours compte 80 % d'un
thème — ces deux-là doivent continuer de voir le thème entier. Les jeux, le dictionnaire, le
caractère caché du jour et la page HSK aussi : ils font découvrir, ils ne révisent pas.

Un **thème fermé reste visible** sur `#/cartes`, grisé, avec le nombre de mots qui attendent et la
leçon qui l'ouvrira. Rien n'a disparu, et on voit ce qui vient. Les thèmes à moitié ouverts portent
un « +6 à venir » discret.

La progression a été **remise à zéro en même temps**, une fois par appareil (`S.cartesRaz`), parce
que les boîtes d'avant comptaient des mots jamais vus. `S.cards` et `S.erreurs` repartent de rien —
les erreurs avec, sinon « les mots qui résistent » serait une liste de mots inconnus. L'XP, les
yuans, les badges, les leçons et les lectures ne sont pas touchés. Un bouton **↺ Remettre mes cartes
à zéro** en bas de `#/cartes` fait la même chose à la demande, sans avoir à redemander.

**Conséquence à connaître :** une remise à zéro défait les étapes de thème du parcours, qui se
lisent dans `S.cards`. Le chemin recule de quelques pas, et c'est cohérent — il redemande les
séances de cartes qui n'ont plus eu lieu.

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

## Ce qui ramène au travail

Trois petites choses, qui ne sont pas des pages mais des portes.

**Les mots qui résistent.** *Mes progrès* affichait depuis toujours les huit mots les plus ratés,
chacun lié à sa fiche — on regardait la liste de ses fautes sans pouvoir s'y remettre. Un bouton les
reprend maintenant d'affilée : `#/cartes/resistent`, une série de douze tirée de `S.erreurs`, sans
attendre qu'ils soient dus. Ils le sont déjà, c'est tout leur problème. Ce n'est pas un thème, donc
le retour de la série et sa carte de fin ramènent à *Mes progrès* et non à la liste des thèmes.

**Le programme du jour mène aux lectures.** Ses quatre tâches étaient la leçon, les cartes, le
caractère caché et l'objectif XP : les cinq grandes œuvres du site n'avaient aucune raison de
revenir d'elles-mêmes. Une cinquième tâche montre l'étape courante du parcours — la seule chose qui
sache où on en est dans les histoires, le roman, les scènes, l'enquête et les documents. Elle
disparaît au tout début, quand cette étape est déjà la prochaine leçon. Le grand bouton du bandeau,
lui, proposait « Jouer un peu » une fois les cartes revues et la leçon faite ; il propose maintenant
de reprendre là où on s'est arrêté.

La case se coche quand le compte d'étapes acquises a bougé dans la journée. `etatParcours()` tient
`S.pcFaites` et `S.pcJour` ; le bandeau du parcours rappelle cette fonction toutes les secondes et
demie, donc la date est posée même si on ne repasse pas par l'accueil. Au tout premier passage on ne
note que le compte, sans la date : sinon un profil déjà avancé verrait sa case cochée le jour de
l'ouverture sans avoir rien fait.

**Le bouton « Mes cartes » de « À toi de parler ».** Les histoires, le roman, les documents et
l'enquête versaient leur vocabulaire dans les cartes d'un coup ; les scènes, non — leurs mots ne se
ramassaient qu'un par un dans la barre du bas. Le bouton est à la fin de la scène, à côté de celui
qui mène à la suivante : avant, la scène n'a pas encore dit la moitié de ce qu'elle apporte.

## Le rappel de sauvegarde

Toute la progression tient dans le `localStorage` d'un seul navigateur : pas de compte, pas de
serveur, rien qui sorte d'ici (c'est vérifié plus bas, au chapitre des origines). C'est ce qui
rend le site sûr, et c'est exactement ce qui le rend fragile — vider les données du navigateur,
changer de téléphone, et quatre mois de travail n'existent plus.

Le remède existait depuis toujours : **💾 Enregistrer un fichier**, sur *Mes progrès*. La date
du dernier enregistrement était même gardée dans `S.lastExport`, et affichée… **sans que rien ne
s'en serve**. Une donnée écrite, lue une fois, et aucune conséquence : on ne sauvegarde pas une
chose à laquelle on ne pense pas.

D'où un rappel à l'accueil, sous le programme du jour (`rappelSauvegarde()`, pages.js), qui ne
paraît que quand il a lieu d'être : **jamais enregistré, ou plus de quinze jours** (`SAUVE_JOURS`),
et seulement s'il y a quelque chose à perdre — 40 XP ou une leçon faite. Un profil tout neuf
n'est pas en danger et n'a rien à lire.

Trois choix valent d'être dits :

- **Il compte ce qu'il y a à perdre.** « Ta progression » ne dit rien ; « 391 XP · 10 leçons ·
  3 points de grammaire · 1 jour d'affilée » se regarde deux fois. C'est `sauveTresor()`, qui
  n'énumère que ce qui existe.
- **Le bouton enregistre sur place.** Renvoyer vers *Mes progrès* ajoutait deux pages, et deux
  pages sont deux occasions de remettre à demain. `enregistrerFichier()` est donc sorti de la
  page des progrès ; les deux endroits appellent la même fonction, et c'est le seul bouton de
  l'accueil — tout le reste y est fait de liens.
- **Il n'est pas refermable, et c'est voulu.** Il disparaît en enregistrant, ce qui prend deux
  secondes, et revient quinze jours plus tard. Une croix n'aurait fait que déplacer l'oubli.

Le fichier est fabriqué par le navigateur et téléchargé localement : il ne part nulle part, et
le rappel le dit — c'est la question que se pose n'importe qui devant un bouton « enregistrer ».

## D'un appareil à l'autre

Le fichier répond à la perte, pas au va-et-vient : on travaille le soir sur l'ordinateur, on
ouvre le site dans le métro, et le téléphone est un débutant. **`synchro.js`** répond à ça, de
la même façon que le site frère en hébreu : la progression est rangée dans un **gist secret**
du compte GitHub, sous le nom `zhongwen-progression.json`. Chaque appareil garde son propre
code d'accès (permission `gist` seulement), dans son navigateur et nulle part ailleurs — il
n'est ni dans `S`, ni dans les fichiers de sauvegarde. Le réglage est à la fin de *Mes
progrès*, sous l'enregistrement par fichier (l'ancre `#syncCarte`, posée par pages.js).

L'envoi est la partie facile : quelques secondes après chaque `save()`, et tout de suite quand
on quitte la page. **Le difficile, c'est la rencontre.** Deux appareils qui ont travaillé
chacun de leur côté ne se remplacent pas l'un l'autre, ils fusionnent, et chaque sorte de
donnée a sa règle :

- **Ce qui monte prend le plus haut** : l'XP, les records, les statistiques, les jours
  travaillés, les mots qui résistent.
- **Une carte garde la boîte la plus avancée** — et, à boîte égale, la revue la plus lointaine.
  Idem pour les points de grammaire.
- **Ce qui est fait reste fait** : une histoire lue, un chapitre lu, une scène jouée, un
  document compris, un palier réussi. `fusFait()` descend dans les objets à tous les étages,
  parce que les formes diffèrent (`{ lu, date }`, `{ faites: {…} }`, `{ best, reussi, date }`) :
  un booléen vrai quelque part reste vrai, un nombre prend le plus haut, et une date prend la
  **plus ancienne** — c'est la première fois que la chose a été faite.
- **Ce qui s'accumule se réunit** : badges, pinyin vu, clés vues, caractères tracés, mes mots —
  avec une réserve pour les derniers, dite plus bas.
- **Les réglages viennent de l'appareil qui a servi en dernier** : le thème, l'objectif, le
  pinyin caché, les yuans. Deux exceptions qui comptent : une progression **vide** ne l'emporte
  jamais (un appareil tout neuf n'impose pas ses réglages à celui qui a tout fait), et la
  **série de jours** est celle de l'appareil qui a travaillé le plus récemment, pas celle du
  plus avancé.

**Le seul cas qui demande de la méfiance est la remise à zéro.** Sans marque, l'autre appareil
ramènerait tout à la synchronisation suivante, et le bouton rouge ne voudrait plus rien dire.
La marque est `S.remiseAZero`, la date en millisecondes, posée aussi par la **restauration d'un
fichier** — restaurer, c'est dire « voilà la vérité ». Quand les deux côtés ne portent pas la
même, le plus ancien ne garde que les **signalements de sons** (`GARDES_REMISE`) : ce n'est pas
de la progression, et les refaire un par un serait une peine. Et le fichier **change de nom** à
chaque remise (`zhongwen-progression-<date>.json`), le site lisant toujours le plus récent : un
appareil resté sur une vieille version, qui n'écrit que dans `zhongwen-progression.json`, ne
peut plus rien faire revenir.

**« Mes mots » demandait la même méfiance que la remise à zéro**, et pour la même raison :
réunir deux listes marche dans un sens seulement. Un mot **retiré** sur un appareil est absent
ici, présent là-bas — il ressemble trait pour trait à un mot neuf, et la fusion le remettait.
D'où `S.mesMotsAjouts` et `S.mesMotsRetires`, une date par mot dans chaque sens : **un mot
retiré après son dernier ajout ne revient pas**, et un mot rajouté après son retrait revient.
Les deux journaux sont tenus par synchro.js, qui se pose par-dessus `ajouterMesMots()` et
`retirerMesMots()` — tout le site les appelle par leur nom, donc app.js n'a pas à connaître la
synchronisation. Et quand la fusion fait partir un mot, `appliquer()` le sort aussi des cartes
et du dictionnaire d'ici, avec la fonction d'origine : le retrait est déjà daté, le redater
l'emporterait sur un rajout fait ailleurs.

Deux précautions encore. Ce qui arrive du gist passe par `nettoyer()`, qui ne garde que les
clés connues de `defaults()` — plus les trois que synchro.js tient lui-même (`HORS_DEFAUTS`) —
et du bon genre : un fichier abîmé ne peut pas casser le site au démarrage. Et la **première** fusion sur un appareil écrit d'abord l'ancienne progression dans
`zhongwen-avant-synchro`, qu'aucun code ne relit : c'est une porte de sortie, pas une donnée.

La progression fusionnée est mise en place **sans recharger la page** (`appliquer()`), et seules
les pages d'ensemble sont redessinées — jamais un exercice, une leçon ou un chapitre en cours,
jamais pendant qu'on écrit dans un champ.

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

Soixante-cinq textes courts qui se lisent seuls, de « Ma journée » au chengyu 塞翁失马, plus
sept feuilletons de six épisodes, le tout classé en quatre niveaux (vingt-deux, vingt-sept,
trente-deux, vingt-six en comptant les épisodes). Le lecteur
découpe chaque phrase en mots — il prend le plus long mot connu, de quatre caractères à un — et
toucher un mot ouvre la barre du bas : pinyin, sens, 🔊, ✍️ tracé, ➕ mes cartes. Le pinyin et la
traduction sont cachés par défaut (deux boutons les montrent, et toucher une phrase ouvre la
sienne seule). « ▶ Tout écouter » lit l'histoire phrase après phrase. La question de fin vaut
+8 XP la première fois.

### Les cinquante de plus

Les cinquante histoires ajoutées après coup (`id` 22 à 71) sont réparties à peu près également
sur les quatre niveaux : douze au niveau 1, treize au niveau 2, treize au niveau 3, douze au
niveau 4. L'idée était de donner à chaque niveau assez de textes pour qu'on puisse en lire
plusieurs de suite sans monter d'un cran.

Les deux premiers niveaux restent dans ce qu'on peut nommer : ma chambre, la pluie, le chien qui
s'est sauvé, une tasse de thé, le bus, chez le médecin, chez le coiffeur, la poste, la fête de la
lune, les tomates aux œufs, la danse sur la place, la première neige. Le niveau 3 ajoute trois
chengyu de plus (守株待兔 attendre le lièvre au pied de l'arbre, 刻舟求剑 marquer la barque pour
retrouver l'épée, 愚公移山 le vieux Yu qui déplace la montagne) et des scènes de ville — Shanghai
la nuit, le train à grande vitesse, la maison de thé, le marché de nuit, la vieille librairie. Le
niveau 4 suit la pente des six histoires d'avant : les heures supplémentaires, la colocation, la
demande d'un collègue, l'après-midi à l'hôpital, la dispute en ligne, le livreur, la vieille
lettre, le métier du grand-père, l'embouteillage, deux versions d'un même souvenir. On n'y
comprend le texte qu'en suivant qui pense quoi.

**Ce que la vérification a trouvé.** Le découpage de `lire.js` refait hors du navigateur (voir
« La vérification qui compte », plus bas) a sorti deux familles de manques. D'abord des mots
coupés en plein milieu : 公共汽车 se lisait 公|共|汽|车, 消息 se lisait 消|息 — soixante-cinq
entrées de plus dans `MOTS_COURANTS`. Ensuite, et c'est le piège que
les vingt et une premières histoires évitaient sans le dire, **treize phrases où un nombre se
coupait en deux** : 八十七 rendu 八十|七, qui se lit « quatre-vingts, sept ». Neuf nombres composés
rejoignent donc `MOTS_COURANTS` (qui passe en tout de 152 à 226 mots), et les deux années
(一九八七, 一九九三) vont dans les `mots` de leur histoire, avec la glose qui dit qu'une année se
lit chiffre à chiffre. Après correction : aucun caractère sans glose et aucun nombre coupé sur les
soixante et onze histoires, vérifié deux fois — par le découpage refait en Python, puis dans la
page, en comptant les `.mot.inconnu` de chaque histoire ouverte l'une après l'autre.

Un mot déjà dans le site **peut** être repris dans les `mots` d'une histoire : la glose de
l'histoire gagne, et aucune carte en double n'est créée, parce que les `mots` des histoires ne
sont pas versés dans `THEMES`. C'est l'inverse des `mots` des leçons (voir le piège des doublons,
plus bas), et les vingt et une premières histoires le faisaient déjà.

### Les feuilletons

Sept feuilletons de six épisodes, rangés du plus facile au plus exigeant. Chacun garde ses
personnages d'un épisode à l'autre, monte de niveau en avançant, et réemploie le vocabulaire des
épisodes précédents. Ils ne racontent pas la même sorte d'histoire : une petite énigme, une
chronique à plusieurs voix, un souvenir de famille, une comédie d'échecs répétés, une dispute de
voisinage.

| id | Titre | 中文 | Niveaux | Ce que c'est |
| --- | --- | --- | --- | --- |
| `doudou` | Le chat du cinquième | 五楼的猫 | 1 → 3 | Un chat noir frappe chaque soir chez Anna ; il faut remonter au cinquième pour savoir d'où il vient |
| `velo` | Le vélo jaune n° 7 | 七号黄车 | 1 → 3 | Une étudiante trouve des petits mots dans le panier du vélo qu'elle prend tous les matins |
| `mianguan` | Les nouilles de minuit | 半夜的面馆 | 2 → 4 | Une échoppe qui n'ouvre qu'à minuit, un client par épisode, et à la fin la raison d'ouvrir la nuit |
| `waipo` | La maison de ma grand-mère | 外婆的房子 | 3 → 4 | Vider la maison d'une morte, et trouver des lettres que personne n'a jamais reçues |
| `numero` | Le mauvais numéro | 发错的消息 | 2 → 4 | Un message pour sa mère arrive chez une inconnue de soixante-treize ans, qui répond quand même |
| `jiazhao` | Le permis | 驾照 | 1 → 3 | Trois tentatives, une ceinture oubliée, et un moniteur qui ne crie jamais |
| `caiyuan` | Le potager du toit | 屋顶的菜园 | 3 → 4 | Des tomates sur le toit, une fuite chez le voisin du dessous, et un groupe de copropriétaires qui s'enflamme |

Dans les données, un épisode est une histoire comme les autres avec deux champs de plus :
`serie: 'waipo'` et `ep: 1`. Les feuilletons eux-mêmes sont la liste `FEUILLETONS` (`histoires.js`)
— un objet par feuilleton : `id`, `emoji`, `titre`, `zh`, `py`, `resume` — et **l'ordre de cette
liste est celui des cartes sur la page**. `lire.js` en construit `SERIES`, qui laisse de côté un
feuilleton dont aucun épisode n'est encore écrit : on peut donc déclarer le prochain avant de
l'écrire sans rien casser. La liste montre chaque feuilleton dans sa carte, avec sa jauge et son
bouton « Reprendre à l'épisode n » ; dans le lecteur, les flèches avant / après restent à
l'intérieur du feuilleton, sans retomber ni sur les histoires seules ni sur un autre feuilleton.

**Le piège des gloses y est plus serré que dans une histoire seule.** Un nom glosé à l'épisode 1
— 林姐, 外婆, 车筐 — revient à l'épisode 4, où il n'est plus nulle part : le découpage le casse en
caractères et la page l'affiche en gris pâle. Tout ce qui traverse les épisodes va donc dans
`MOTS_COURANTS`, pas dans les `mots` du premier épisode. C'est ce qui a fait passer
`MOTS_COURANTS` de 226 à 278 entrées en ajoutant ces six feuilletons.

**Quatre caractères, pas un de plus.** `decouper()` essaie le plus long mot connu à partir de
quatre caractères : une entrée plus longue ne peut donc jamais être reconnue dans le texte, même
glosée. Deux conséquences. Un nombre de cinq caractères (两百一十二, deux cent douze) se coupera
toujours — il faut écrire autrement, 两百多人 par exemple. Et un proverbe long
(站着说话不腰疼) ne se touche pas dans la phrase : il reste utile dans « Les mots nouveaux » en
bas de l'histoire, mais ses morceaux doivent être glosés à part pour que la phrase se lise.

**Les étages** : en Chine le rez-de-chaussée est le 一楼, donc 三楼 n'est pas notre « troisième ».
Les traductions du « Chat du cinquième » gardent le compte chinois, celui qu'on lit dans le texte,
et la glose du mot 楼 le dit.

**Ajouter une histoire** : un objet de plus dans `HISTOIRES` (`histoires.js`), puis
`python outils/sons.py` et `python outils/traces.py` pour les sons et les tracés des nouveaux mots.
Les mots déjà dans le site n'ont pas à être répétés dans `mots` : seuls les mots nouveaux. Pour un
mot outil qui revient partout, c'est `MOTS_COURANTS`, en haut du même fichier — et c'est aussi là
que doit aller un mot employé par plusieurs histoires, sinon le découpage casse là où il manque
(每天 redevient 每 + 天).

**Relire une histoire neuve** : ouvrir le site, puis dans la console

```js
HISTOIRES.forEach((h) => { const d = dicoHistoire(h.mots);
  h.texte.forEach((p) => console.log(decouper(p.hz, d).map((m) => m.t).join('|'))); });
```

Les mots sans glose s'affichent déjà en gris pâle dans la page, mais cette liste montre en plus
les découpages qui tombent mal : 八十二 coupé en 八 + 十二 se lit « huit, douze ».

## Les romans

Ils sont cinq, et `#/roman` est une étagère : la page présente les livres les uns sous les
autres, chacun avec son résumé, sa jauge et son bouton de reprise. `#/roman/sud` donne la
table des matières d’un livre, `#/roman/mur/7` un chapitre. Un numéro là où le site attend un
nom de livre — `#/roman/7` — reste le chapitre 7 du premier roman : c’est l’ancienne adresse,
celle que le parcours et les signets d’avant connaissent, et elle ne devait pas casser.

```js
const LIVRES = [
  { id: 'sud', data: ROMAN, cle: 'roman', cleOu: 'romanOu', em: '📕' },
  { id: 'mur', data: MUR, cle: 'mur', cleOu: 'murOu', em: '📗' },
  { id: 'pluie', data: PLUIE, cle: 'pluie', cleOu: 'pluieOu', em: '📘' },
  { id: 'jours', data: JOURS, cle: 'jours', cleOu: 'joursOu', em: '📙' },
  { id: 'ecart', data: ECART, cle: 'ecart', cleOu: 'ecartOu', em: '📓' },
  { id: 'groupe', data: GROUPE, cle: 'groupe', cleOu: 'groupeOu', em: '📒' },
];
```

Ajouter un livre, c’est ajouter une ligne ici et une balise dans `index.html` : l’étagère, les
jauges, les signets, le compte des chapitres et jusqu’au « Cinq récits entiers » du
chapeau se recalculent seuls. Chaque livre garde son coin dans `S` — `S.roman` / `S.romanOu`,
`S.mur` / `S.murOu`, `S.pluie` / `S.pluieOu`, `S.jours` / `S.joursOu`, `S.ecart` / `S.ecartOu`,
`S.groupe` / `S.groupeOu` : avancer dans l’un ne fait pas avancer les
autres, et on peut laisser un livre au chapitre 9 pendant des semaines sans le perdre.

Sur l’étagère, les cartes portent `.roman-dos` en plus de `.roman-tete` : une page de titre
annonce *le* livre, et quatre à la suite, ce sont quatre commencements. La classe les ramène à
ce qu’elles sont là, des entrées de liste — alignées à gauche, résumé coupé à deux lignes.
Le résumé entier est sur la page du livre, où mènent les deux boutons.

**À trois livres, on ne voit pas toute l’étagère d’un coup, et c’est accepté.** Mesuré : en
375 px, les cartes font 416 px et commencent à 346, 780 et 1214, pour une vue de 812 ; en
1024 × 768, elles font 349 px et commencent à 184, 551 et 918. Deux dos au-dessus de la ligne
de flottaison, le troisième en dessous, aux deux largeurs. Ce n’est pas le défaut qu’on a
corrigé la veille : celui-là était qu’une page de titre centrée *avait l’air finie*, et que
rien n’annonçait une suite. Une liste dont on voit qu’elle continue, c’est ce que fait toute
liste du site. Réduire encore coûterait le résumé, et le résumé est ce avec quoi on choisit
un livre.

**Le quatrième livre est arrivé, donc le point de bascule est passé, et le rayon est en
deux colonnes.** `etagereRomans()` enveloppe les cartes dans un `<div class="etagere">`, et
`style.css` en fait une grille :

```css
.etagere {
  display: grid; gap: 18px; margin-top: 18px;
  grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr));
}
.etagere > .mt { margin-top: 0; }
```

**Ce n’est pas « au-dessus de 900 px », c’est « quand la place y est »** — la formulation que
ce paragraphe donnait d’abord était fausse. `auto-fit` ne regarde pas la largeur de l’écran
mais celle du conteneur, donc la bascule suit le rayon et non une taille d’appareil devinée ;
en pratique elle tombe vers 920 px de fenêtre, et aucune media query n’est écrite. En 768, une
colonne de 729 px, puisqu’il en faudrait 778 pour deux ; en 375, une colonne de 351 px et les
dos à 346, 780, 1214 et 1648 — au pixel près la mise en page d’avant la grille.

**Ce que la grille fait gagner en 1024 × 768, mesuré proprement :** même page, même ruban
(`document.body.scrollHeight`), la grille allumée puis éteinte à la main, sur deux profils.

| état du lecteur | une colonne | la grille | gain |
| --- | --- | --- | --- |
| aucun livre commencé | 1796 px | 1229 px | 567 px |
| les quatre signets entre les chapitres 2 et 9 | 1796 px | 1141 px | 655 px |
| les quatre signets au chapitre 10 ou au-delà | 1796 px | 1229 px | 567 px |

Trois choses à lire là-dedans, et aucune n’était évidente avant de les mesurer. **En une
colonne la hauteur ne dépend pas du lecteur** : 1796 px dans les trois cas, les quatre dos à
349 px. **En deux colonnes elle en dépend**, de 88 px. Et surtout, **ce n’est pas « neuf
contre avancé »** : la page courte est une fenêtre qui s’ouvre au deuxième chapitre et se
referme au dixième, mesurée à 1141 px sur un signet 3 comme sur un signet 9, et de retour à
1229 px sur un signet 10 comme sur un signet 12. Le gain est donc 567 px la plupart du temps,
et 655 px pendant huit chapitres.

La cause tient à une seule ligne de la carte, et elle est plus fine qu’il n’y paraît. Les
deux boutons sont toujours là — `lire.js` pose « Tous les chapitres » sans condition à côté du
bouton principal, et on en compte deux sur les quatre dos, quel que soit l’avancement. Ce qui
change, c’est **la largeur du libellé principal**, et la rangée a un budget.

En 1024, la rangée intérieure fait 390 px. Le bouton fantôme en prend 139, le `gap` 10 : il
reste **241 px** pour le bouton principal. Mesuré en ligne, libellé par libellé :

| ce que dit le bouton | largeur | ça tient ? | la rangée de boutons |
| --- | --- | --- | --- |
| ▶ Commencer le chapitre 1 | 244 px | non | 91 px |
| ▶ Reprendre au chapitre 2 … 9 | 238 px | oui | 47 px |
| ▶ Reprendre au chapitre 10 et au-delà | 248 px | non | 91 px |

Donc le dos n’est court **que pendant que le signet du lecteur est entre les chapitres 2 et
9** : avant, le livre n’est pas commencé et le libellé est trop long de trois pixels ; après,
le deuxième chiffre le rallonge de dix et il repasse à la ligne. Tout se joue dans cette
marge-là. À 881 px de large la question ne se pose pas — il y a de la place pour n’importe
lequel des trois — et c’est pour ça que la page en une colonne ne dépend pas du lecteur.

Comme **une rangée de grille prend la hauteur de sa carte la plus haute**, un seul dos dans
cet état suffit à faire grandir toute sa rangée.

**Et c’est le piège qui nous a eus deux fois, chacun notre tour : dans une grille, une carte
n’est pas libre de sa hauteur.** `align-items` vaut `stretch` par défaut, donc une carte
mesurée avec `getBoundingClientRect()` rend la hauteur de sa rangée, c’est-à-dire celle de sa
voisine quand la voisine est plus haute. Pour lire la vraie hauteur d’un dos il faut poser
`align-items: start` le temps de la mesure. Sur un profil neuf, les deux lectures ne disent
pas la même chose :

| | étiré (ce qu’on lit par défaut) | propre (`align-items: start`) |
| --- | --- | --- |
| 📕 Plein sud | 419 | **419** |
| 📗 Les mots sur le mur | 419 | **393** |
| 📘 La pluie de Yiwu | 393 | 393 |
| 📙 Vingt jours | 393 | 393 |

Une seule carte faisait 419, et c’était toujours la même. Les dos sont identiques au pixel
près partout ailleurs : `26 + 29 + 22 + 53 + 26 + 10 + …`. Chez *Plein sud*, la ligne
« 24 chapitres · 284 phrases · **Débutant → Du vrai chinois** » fait 51 px au lieu de 26,
parce que sa montée de niveau passait à la ligne. Ce n’est donc ni le titre ni le nombre de
chapitres : c’est `monteeDe()`, et un futur livre qui traverserait beaucoup de niveaux ferait
pareil.

**Un dos a donc deux lignes qui peuvent doubler, et elles sont indépendantes** — la montée de
niveau et la rangée de boutons. Mesurées en `align-items: start` sur les quatre livres et deux
états de signet, les quatre cas se ferment :

| hauteur d’un dos | boutons sur une ligne | boutons sur deux |
| --- | --- | --- |
| **montée sur une ligne** | 349 px | 393 px |
| **montée sur deux lignes** | 375 px | 419 px |

349 px de base, **+26 px** pour la montée, **+44 px** pour les boutons, et les deux s’ajoutent
sans se gêner : 419 − 393 = 393 − 349 = 26 pour l’un, 419 − 375 = 393 − 349 = 44 pour l’autre.
Aucun profil ne montre cette grille entier : sur un lecteur neuf *Plein sud* est la carte la
plus **haute** des quatre, et sur un lecteur arrivé au chapitre 7 c’est la plus **courte**.
Le même livre, les deux extrêmes, selon où en est celui qui regarde.

**Le seuil futur n’est donc pas « 419 », c’est « les deux retours à la ligne en même temps »**,
dont 419 px était la valeur du jour — à recalculer, pas à recopier. Il suffirait qu’un libellé
de `monteeDe()` s’allonge, ou qu’un titre finisse par passer à la ligne lui aussi, pour qu’un
nombre figé ici redevienne faux sans prévenir. La règle, non.

**Et elle a servi au livre suivant.** 《偏差》 va de *Plus costaud* à *Du vrai chinois*, un
libellé plus long encore que celui de *Plein sud* : sa ligne de méta double, sa rangée de
boutons double aussi tant qu’il n’est pas entamé, et il occupe désormais seul la case haute
du tableau. Ce n’est plus *Plein sud* le dos le plus haut de l’étagère.

Le tableau a été repris au centième, sur les deux origines, et il tombe juste partout :

| | reste du dos | montée | boutons | total |
| --- | --- | --- | --- | --- |
| *Plein sud*, au chapitre 7 | 276,66 | 51,2 | 46,8 | **374,66** |
| les trois neufs | 276,66 | 25,6 | 90,8 | **393,06** |
| *L’écart*, neuf | 276,66 | 51,2 | 90,8 | **418,66** |

Le reste du dos vaut **276,66 px pour les cinq livres**, au centième ; la montée passe de 25,6
à 51,2 et les boutons de 46,8 à 90,8. D’où les quatre cases, 349,06 / 374,66 / 393,06 /
418,66, soit 349 / 375 / 393 / 419 — **exactement le tableau plus haut**. Les sommes ne sont
pas une reconstruction : ce sont les hauteurs mesurées.

Une erreur de mesure de plus, et la dernière de la série : ce même dos avait d’abord été lu à
421. Rien dans la page n’avait bougé — la lecture avait simplement été prise trop tôt, dans le
même lot que le changement de taille du volet, avant que la mise en page ne se stabilise.
**Après avoir changé la taille de la fenêtre, il faut rendre la main à la page avant de la
mesurer** ; sinon on lit un état intermédiaire qui ressemble à un résultat.

**Même famille, trouvé le 11 décembre en vérifiant une tuile fermée : dans un volet caché, une
transition CSS n’avance jamais.** Le survol était bien actif — `matches(':hover')` vrai — et
`transform` restait obstinément à l’identité, y compris sur les tuiles ouvertes qui, elles,
devaient bouger. Ce n’était pas le CSS : `.tuile` porte `transition: transform .14s`, et
`getComputedStyle` rendait éternellement la valeur de départ. Un `<div>` d’essai sans transition
bougeait tout de suite. **Couper la transition avant de mesurer une valeur qui en a une** — ou
montrer le volet — et la mesure redevient vraie : l’ouverte monte bien de −3 px, la fermée reste
à 0. C’est la troisième fois qu’une lecture intermédiaire se fait passer pour un résultat, après
l’étirement de la grille et la mesure prise trop tôt.

**Une mesure comme celle-là se paie, et il faut le savoir avant de la prendre.** Pour voir les
quatre cases du tableau il faut deux états de signet, donc il faut toucher à `S`. Sauver
`localStorage` avant et le réécrire après **ne suffit pas** : le site enregistre `S` tout seul
au fil des rendus, et une sauvegarde automatique passée après la restauration la recouvre sans
rien dire. C’est arrivé ici.

**Et la question « qu’est-ce qui a été perdu, au juste » s’est révélée plus difficile que
l’incident.** Le volet du programme garde un état par origine : `localhost:8098` d’un côté,
`kanori-jpg.github.io` de l’autre, sans rapport entre eux. La mesure fautive tournait sur
l’origine GitHub Pages, c’est donc celle-là qui a été écrasée ; `localhost` n’a rien eu et
porte toujours ses 372 XP. Les deux premières versions de cette page disaient le contraire,
chacune dans un sens différent.

**Il y a trois questions sous une perte de données, et nous n’en avions lu qu’une :** quel
navigateur, quelle origine, quel contenu. La troisième est la seule qu’on pense à regarder,
et c’est la première qui décide si la perte touche la lectrice ou seulement les outils. Ici
elle se tranche dans le code, pas à l’usage : `save()` est un `localStorage.setItem` et rien
d’autre (`app.js:99`), et le seul `fetch` sortant de tout le site est celui des sons signalés
(`signaler.js:41`, vers `api/signalements`) — les autres sont ceux du service worker, qui ne
va chercher que les fichiers du site. **Donc `S` ne quittait jamais le navigateur où il était
né.** Le navigateur de tous les jours, sur l’ordinateur comme sur le téléphone, gardait le
sien et rien ne reliait les deux : c’est l’architecture qui le garantissait, pas la chance.

**Ce paragraphe a cessé d’être vrai le jour où `synchro.js` est arrivé**, et il vaut mieux le
dire que le laisser périmer. Il reste vrai tant qu’on ne relie pas d’appareil : la
synchronisation ne part pas toute seule, elle attend un code d’accès collé à la main sur
*Mes progrès*. Une fois relié, `S` sort — vers un gist **secret** du compte GitHub de la
lectrice, et nulle part ailleurs : pas de serveur à nous, rien à lire pour personne d’autre,
et le code d’accès ne sert qu’à ça (permission `gist`, rien de plus). C’est le prix du
va-et-vient entre l’ordinateur et le téléphone, et il se paie en connaissance de cause.

**Et regarder un état peut l’abîmer, mais pas partout.** Vérifié en interceptant
`Storage.prototype.setItem` pour *refuser* l’écriture au lieu de la subir, puis en se
promenant : `#/`, `#/roman`, la table des matières d’un livre, `#/lecons`, `#/progres` —
**zéro écriture**. Et ce zéro n'est pas un coup de chance de parcours : `verifierBadges()`,
l'autre écrivain possible, a vingt et un points d'appel dans le site et **pas un seul sur le
rendu d'une page** — tous sont derrière une action accomplie, une réponse juste, une série
finie, un record battu. Il n'existait aucun chemin pour écrire. Une seule tentative sur tout
le parcours, donc, et elle vient de `lire.js:410` :
ouvrir un chapitre pose le signet. Donc aller voir une étagère ne coûte rien, **ouvrir un
chapitre pour vérifier qu’il s’affiche bien, si**. Les quinze chapitres de 《偏差》 parcourus
pour la recette sont comptés comme lus dans le profil `localhost` du volet, et c’est pour ça
qu’il affiche `ecart:15`. Le garde ci-dessus est la bonne façon d’inspecter : il rend
l’inspection inoffensive par construction, au lieu de l’espérer. La
seule façon sûre est de mesurer dans un profil vide, ou de ne pas écrire dans `S` du tout :
`monteeDe()` et les libellés de boutons se calculent à froid, sans rendre la page.

**Et un profil vide s'obtient sans rien effacer : il suffit de changer d'origine.** Le serveur
local répond aussi bien sur `http://127.0.0.1:8098/` que sur `http://localhost:8098/`, et pour un
navigateur ce sont **deux origines sans rapport** — deux `localStorage`, deux service workers, deux
profils. C'est là qu'il faut faire les essais qui touchent à `S` : poser des leçons faites,
mesurer des hauteurs, vider les cartes, tout casser. Les profils de la lectrice, `localhost` et
`kanori-jpg.github.io`, ne sont même pas atteignables depuis cette page-là. La séparation est
garantie par le navigateur, pas par la prudence de celui qui tape.

**Une règle pour les mesures à venir, qui nous a coûté deux allers-retours :** dire quelle
boîte on mesure. `main` et `body.scrollHeight` diffèrent ici de 54 px — le bandeau et les
marges hors de `main` — et un avant-après où l’avant vient d’un ruban et l’après de l’autre ne
vaut rien, même quand les deux mesures sont justes séparément. Les chiffres de ce tableau sont
tous `body.scrollHeight`, pris dans la même minute sur la même page en ligne.

Les deux finesses de la règle valent d’être dites, parce que l’une et l’autre viennent d’un
défaut mesuré, pas d’une précaution de principe. **`min(380px, 100%)` et non `380px`** : sous
380 px de conteneur, `auto-fit` crée quand même une piste de 380 et la carte dépasse — 29 px
de trop sur un téléphone, le bord droit à un pixel de celui de l’écran, et
`scrollWidth > innerWidth` répondait quand même `false`, donc le contrôle habituel ne voyait
rien. **`.etagere > .mt` et non `.etagere .mt`** : la marge haute des cartes fait double
emploi avec le `gap`, mais chaque carte contient aussi un `.row.centre.mt`, et le sélecteur
descendant l’aurait écrasé — les boutons seraient remontés contre la jauge.

La règle posée par la version précédente de ce paragraphe tient toujours : ajouter un livre,
c’est une ligne dans `LIVRES`, une balise dans `index.html`, et un mot à qui tient le style
quand la forme de l’étagère change. Le point de bascule suivant, en revanche, ne sera plus le
nombre de livres : la grille absorbe le cinquième et le sixième sans rien changer. Ce sera la
hauteur des rangées, le jour où deux rangées de dos ne tiendront plus à l’écran. Et il devra
se calculer sur **le dos dont les deux lignes ont doublé** — montée de niveau longue et
boutons sur deux lignes, 419 px aujourd’hui — jamais sur ce qu’un profil affiche un jour
donné : le cas haut est à la fois celui du premier jour et celui des deux tiers de la lecture,
puisque le dos n’est court que du deuxième au neuvième chapitre.

### 《一路向南》 — *Plein sud*

**《一路向南》 — *Plein sud*.** Vingt-quatre chapitres, 284 phrases, un seul récit. Février :
le grand-père de Chen Mo meurt à Harbin et laisse une boîte en bois fermée à clé, une adresse
à Chengdu et quatre caractères, 亲自送到 — à remettre en mains propres. Dedans, un manuel de
CP emprunté en 1958 et jamais rendu. Deux mille six cents kilomètres de trains pour le
rapporter à une institutrice de quatre-vingt-quatorze ans qui ne voit plus.

Ce n'est pas un huitième feuilleton. Un épisode se lit en dix phrases et se suffit ; un roman
se lit sur des semaines, et il lui fallait sa page. Les quatre parties (`ROMAN.parties`)
coupent les vingt-quatre en morceaux lisibles,
et comme la grammaire avec ses familles, un chapitre qu'aucune partie ne couvre tombe sous
« La suite » plutôt que de disparaître.

| partie | chapitres | niveau | où l'on est |
| --- | --- | --- | --- |
| Le Nord 北方 | 1 à 4 | 1 | Harbin, la boîte, le billet |
| Le train 火车 | 5 à 10 | 2 | Pékin, la nuit, ce qu'il y a dans la boîte |
| La descente 南下 | 11 à 17 | 3 | Jinan, Nankin, Wuhan, et 1958 |
| Chengdu 成都 | 18 à 24 | 4 | l'adresse rasée, le comité de quartier, les six étages |

**Le dictionnaire grossit au lieu de repartir de zéro.** C'est la vraie différence avec les
feuilletons. Là-bas, un mot glosé à l'épisode 1 et repris à l'épisode 4 se cassait en
caractères : il fallait le recopier dans `MOTS_COURANTS`. Ici, le chapitre *n* est lu avec ses
propres mots **plus ceux de tous les chapitres d'avant** :

```js
const dicoChapitre = (L, c) => dicoHistoire(
  c.mots,
  L.data.chapitres.filter((x) => x.n < c.n).reduce((t, x) => t.concat(x.mots), []),
);
```

Le second argument de `dicoHistoire` est nouveau : c'est un *fond*, qui comble les trous comme
`MOTS_COURANTS` sans marquer les mots comme neufs. Seuls les mots du chapitre courant sont
signalés et listés sous « Les mots nouveaux » ; les autres restent cliquables dans le texte,
discrètement. Rien à recopier, donc — en échange, une règle : **un mot se glose au chapitre où
il paraît pour la première fois, jamais plus tard**, sinon il s'affiche en gris pâle dans les
chapitres d'avant.

Deuxième effet, utile : comme les mots du chapitre passent **par-dessus** le fond mais que le
fond ne passe pas par-dessus le vocabulaire du site, un chapitre peut redonner un caractère
que le site connaît déjà, dans sa lecture à lui, sans rien changer ailleurs. C'est ce qui
permet 行 *háng* « ligne de texte » au chapitre 10 alors que le site enseigne 行 *xíng*
« ça convient », 还 *huán* « rendre » là où le site a 还 *hái* « encore », 空 *kōng* « se
vider » là où le site a 空 *kòng* « temps libre ». Six gloses du roman sont dans ce cas, et
elles ne valent que dans leur chapitre.

**Relire un roman** : `outils/` n'a pas de script pour ça, mais la console suffit.

```js
const L = LIVRES[0];
L.data.chapitres.forEach((c) => { const d = dicoChapitre(L, c);
  c.texte.forEach((p) => console.log(c.n, decouper(p.hz, d).map((m) => m.t).join('|'))); });
```

Trois choses à y chercher : un caractère seul là où il devrait y avoir un mot (il est déjà en
gris pâle dans la page), un nombre coupé en deux — 六十八 rendu 六十|八 se lit « soixante,
huit », et c'est pour ça que les nombres composés du roman sont allés dans `MOTS_COURANTS` —
et un mot glosé trop tard. Les trois ont été passés chapitre par chapitre : il reste zéro mot
sans glose et zéro nombre coupé sur les 284 phrases.

**Dans le parcours.** Les vingt-quatre chapitres sont semés le long des leçons comme les
histoires et les documents, dans leur ordre à eux : le chapitre 1 tombe au centième du chemin
et le 24 à la fin, et vingt-quatre des quarante contrôles de palier peuvent tirer une de leurs
phrases. Le parcours est passé de 413 à 439 étapes (456 depuis que les scènes s'y sont jointes).

**Le signet.** `S.romanOu` retient le dernier chapitre ouvert, `S.roman` ce qui est lu
(+8 XP la première fois, comme une histoire). Le bouton de la page renvoie au dernier chapitre
ouvert s'il n'est pas fini, sinon au premier pas encore lu — et il dit où il mène, ce qui
n'est pas un détail : un bouton qui annonce « Commencer le chapitre 1 » et ouvre le 9 est
pire que pas de bouton.

### 《墙上的字》 — *Les mots sur le mur*

**Seize chapitres, 272 phrases, seize matins d'affilée.** Lao He a cinquante-huit ans et ne
retient plus rien depuis la veille : chaque matin il se réveille sans savoir qui il est et lit
son mur, où six grandes lignes le lui redisent. *Je m'appelle Lao He. C'est ma maison. J'ai été
blessé à la tête. Je ne retiens pas hier.* Et la cinquième, qui tient tout le livre :
**墙上的字都是我写的** — « tous les mots du mur sont de ma main ». Depuis un an, quelqu'un entre
chez lui dans la journée et écrit sur ce mur. Comme il croit la cinquième ligne, il lit chaque
nouvelle ligne comme une note de lui-même, et il y répond. Le livre est le journal de cette
conversation à une voix. Il déterre ce qu'il a fait, le comprend un soir, l'écrit en bas du
mur — et, au seizième matin, il lit de haut en bas comme toujours et ne descend pas jusque-là.

| partie | chapitres | niveau | où l'on est |
| --- | --- | --- | --- |
| Le mur 墙 | 1 à 4 | 1 | les six lignes, et une septième qu'il n'a pas écrite |
| Les questions 问题 | 5 à 9 | 1 → 2 | l'usine brûlée, tante Wang, le livret sous le lit |
| Le livret 存折 | 10 à 13 | 2 | les comptes, ce lundi-là, deux écritures sur le mur |
| Celle qui entre 来的人 | 14 à 16 | 2 | Xiao Mei, ce qu'elle dit, le matin d'après |

**Facile veut dire quelque chose de mesurable.** C'était la consigne : un roman facile. Le
vérificateur l'a chiffrée. Sur les 272 phrases, le livre ne glose que **68 mots** — contre
186 pour les 284 phrases de *Plein sud*. Tout le reste est déjà au vocabulaire du site. Le
premier jet en glosait 172 : le script en a retiré 112 qui ne faisaient que redire ce que le
site enseigne (dont cinq qui, en plus, arrivaient trop tard) et en a ajouté 8 qui manquaient.
Deux doublons restent **exprès** : 站
« être debout » (le site l'enseigne comme « station, arrêt ») et 少 « manquer » (le site dit
« peu ») — un mot connu dans un sens inhabituel vaut une glose.

Le texte s'y prête : Lao He écrit en phrases courtes parce qu'il écrit pour lui-même, et
Xiao Mei lui parle en phrases courtes parce qu'il faut qu'il retienne. Au chapitre 15, elle
redit tout une seconde fois à sa demande — ce qui, pour une lectrice, est une révision.

**Les noms propres sont glosés.** 老何 et 小梅 sont dans les mots du chapitre 1, sinon 何 et 梅
s'affichent en gris pâle à chaque page. Même chose pour 一样东西 au chapitre 16 : le site
connaît 一样 « pareil », qui aurait gagné au découpage et donné le mauvais sens dans
墙上少了一样东西 — « il manque **une chose** au mur ». Une glose de quatre caractères passe
devant, puisque `decouper()` prend toujours la plus longue.

**Le vérificateur**, repris de celui du roman, refait le découpage de `lire.js` hors du
navigateur et cherche cinq choses : un caractère qu'aucun mot ne couvre, un mot glosé trop
tard, une glose qui redit le vocabulaire du site, un mot glosé deux fois, un nombre coupé. Il
sort à zéro partout, les deux doublons voulus exceptés.

### 《义乌的雨》 — *La pluie de Yiwu*

**Quinze chapitres, 293 phrases, un meurtre.** Yiwu est le plus grand marché de petites
marchandises du monde : des milliers d’acheteurs étrangers y vivent à l’année, et la langue
qu’ils ont en commun n’est ni l’anglais ni l’arabe, c’est le chinois. C’est ce qui rend le
livre possible au niveau moyen — tout le monde, dans cette histoire, parle une langue qui
n’est pas la sienne, et parle donc simplement. Le décor justifie le niveau au lieu de le
subir.

Un lundi de juin, Lin Xiaoyu trouve son patron mort dans le bureau qu’elle avait fermé à clé
le samedi. Il était transitaire : à Yiwu, tout le marché passe par un transitaire, et tout le
marché lui doit ou lui reproche quelque chose. Dix personnes de huit pays — Ali le Yéménite,
Fatou la Sénégalaise, Anna la Russe, Moussa le Malien, M. Kim le Coréen, la femme, le neveu,
le gardien, le patron d’usine, l’inspecteur.

| partie | chapitres | niveau | ce qu’on y cherche |
| --- | --- | --- | --- |
| La pluie 雨 | 1 à 4 | 2 | la porte, les clés, l’escalier de derrière |
| Dix personnes 十个人 | 5 à 8 | 2 → 3 | les alibis, et la page arrachée du carnet |
| Les vieilles affaires 旧事 | 9 à 12 | 3 | 2019, un conteneur de jouets pour Moscou |
| Une phrase 一句话 | 13 à 15 | 3 | onze caractères de trop |

**La structure est celle d’une enquête, pas d’une surprise finale.** Chaque chapitre se ferme
sur la question que Lin Xiaoyu écrit dans son carnet, et le chapitre suivant y répond en en
ouvrant une autre. Le lecteur a tout ce qu’il faut pour trouver avant elle, et c’est voulu :
la clé est posée au chapitre 4, où l’inspecteur explique qu’on ne dira jamais quelle était
l’arme, *parce que seul le meurtrier le sait* ; elle se referme au chapitre 13, sur une phrase
de onze caractères. Entre les deux, onze chapitres pour l’oublier.

Deux choses ont été posées exprès longtemps à l’avance. La balance de fer sur le bureau paraît
au chapitre 2, au milieu d’un inventaire de pièce, parce qu’un transitaire pèse ce qu’il
expédie — onze chapitres avant qu’elle ne compte, et sans que le texte y revienne. Et
l’escalier de fer du chapitre 3 n’est pas un décor : c’est la raison pour laquelle le gardien
n’a vu personne, et il faut avoir travaillé dans l’immeuble pour le connaître.

**Le niveau, mesuré.** 160 mots glosés sur 293 phrases, entre *Plein sud* (186 sur 284) et
*Les mots sur le mur* (68 sur 272) — c’est bien le milieu, et pas par hasard : la charge est
en tête de livre (15 mots au chapitre 1, 5 au chapitre 15), parce que ce qu’il faut apprendre
ici, ce sont les gens et le métier. Le premier jet en glosait 210 : le vérificateur a retiré
66 gloses qui redisaient le vocabulaire du site et en a réclamé 15 qui manquaient.

Sept gloses n’ont pas pu rester telles quelles et ont demandé une réécriture, parce que le
caractère paraissait **plus tôt dans le livre dans un autre sens** — et la règle du
dictionnaire cumulatif est qu’un mot se glose à sa première apparition, pas à celle qui
arrange. 看 *kān* « garder » au chapitre 3 se heurtait au 看 « regarder » du chapitre 1 : le
gardien est devenu 门卫. 打 « virer de l’argent » au chapitre 6 se heurtait au 打 de 打了110 au
chapitre 1 : on paie maintenant avec 付. 还 *huán* « rembourser » au chapitre 9 se heurtait au
还 *hái* du chapitre 1 : Anna rembourse avec 赔. Et 把 classificateur au chapitre 2 se heurtait
au 把 de la construction, au chapitre 1 : les trois clés se comptent en 个.

Quatre doublons restent **exprès**, là où le site connaît le mot dans un autre sens que
l’histoire : 倒 « verser » (le site dit « au contraire »), 麻烦 « des ennuis » (le site dit
« déranger »), 花 « dépenser » (le site dit « fleur »), 少 « manquer » (le site dit « peu »).

### 《二十天》 — *Vingt jours*

**《二十天》 — *Vingt jours*.** Vingt chapitres, 417 phrases, 244 gloses, niveau 2 pour les
sept premiers jours puis 3. Le plus rapide des quatre : un chapitre est un jour, le titre de
chaque chapitre est sa date (`第一天`, `第二天`…), et rien ne revient en arrière — pas une
scène de souvenir dans tout le livre. Un matin, vingt-quatre comptoirs d’un étage de
Huaqiangbei, le marché d’électronique de Shenzhen, trouvent le même avis collé sur leur
rideau de fer : partez sous vingt jours, et les cautions ne seront pas rendues. Zhou Xiaoman
répare des écrans, elle a vingt-trois ans, et elle reste.

Shenzhen fait ici le travail que Yiwu fait pour *La pluie de Yiwu* : une ville où presque
personne n’est né, où l’on arrive du Hunan, du Jiangxi ou du Nigeria, et où la langue commune
est le mandarin. Le niveau du livre n’est pas une convention, c’est le décor.

| partie | chapitres | ce qui se joue |
| --- | --- | --- |
| L’avis · 通知 | 1-5 | l’avis, les contrats, ce que la société prépare pour le vingtième jour |
| Leurs moyens · 他们的办法 | 6-11 | le courant, le monte-charge, le contrôle incendie, un dîner |
| Les nôtres · 我们的办法 | 12-16 | le plan, le mur de reçus, et une trahison qui n’en est pas une |
| Le vingtième jour · 第二十天 | 17-20 | les trois derniers jours, et ce qui descend du huitième étage |

Le vocabulaire est celui d’un marché qui se défend : `押金` une caution, `合同` un contrat,
`收据` un reçu, `营业执照` une licence commerciale, `投诉` une réclamation, `法人` le
représentant légal d’une société, `挂名` prête-nom, `敲诈` l’extorsion — le mot que l’avocat
écrit pour expliquer pourquoi il ne faut surtout pas téléphoner. Ce sont des mots qu’on
n’apprend pas dans un manuel et qu’on lit dans la presse chinoise tous les jours.

Deux phrases préparent la fin, et elles sont volontairement discrètes : une au chapitre 11,
une au chapitre 18. Qui les a lues voit venir le chapitre 20 ; qui ne les a pas lues ne se
sent pas trompé. C’était la contrainte : surprendre sans tricher.

### 《偏差》 — *L’écart*

**《偏差》 — *L’écart*.** Quinze chapitres, 315 phrases, 213 gloses, niveau 3 jusqu’au chapitre
7 puis 4 : c’est le livre le plus difficile de l’étagère, et le seul avec *Plein sud* à finir
en *Du vrai chinois*. Chongqing, dans une quinzaine d’années. La ville possède un jumeau
numérique — 数字孪生, un modèle vivant qui la copie rue par rue, nourri par quatre millions de
capteurs. He Wei, vingt-six ans, travaille de nuit à corriger les endroits où le modèle et la
ville ne disent pas la même chose. Ces endroits s’appellent des écarts. Un arbre qui n’existe
plus et que le modèle fait reverdir chaque printemps. Un étage brûlé il y a dix ans et jamais
reconstruit. De l’eau qui coule tous les soirs à dix-neuf heures quarante dans un appartement
démoli il y a douze ans.

C’est le seul roman du site qui ne se passe pas aujourd’hui, et Chongqing n’est pas un décor
choisi au hasard : c’est la ville la plus difficile à cartographier de Chine, des routes sur
des toits, un métro qui traverse un immeuble, un fleuve en bas et un autre à côté. Une ville
qu’un modèle n’arrive pas à tenir.

| partie | chapitres | ce qui se joue |
| --- | --- | --- |
| Les écarts · 偏差 | 1-4 | le métier, l’arbre, l’étage en trop, et un secteur rasé qui tient encore debout dans les données |
| Quelqu’un · 有个人 | 5-8 | une habitante dont tout le monde a un peu l’air, et personne jusqu’au bout |
| Deux mille quatre cents · 两千四百 | 9-12 | pourquoi un modèle ne sait pas dire « je ne sais pas » |
| Le onze avril · 四月十一号 | 13-15 | un seul jour de l’année qui refuse de se laisser moyenner |

Son moteur n’est ni une enquête ni une horloge — c’est **une question qui change trois fois de
nature**. On croit chercher une erreur, puis quelqu’un, puis on découvre au chapitre 11 que la
question n’était pas la bonne, et le livre la repose autrement. Rien de ce qu’on trouve au
bout n’est mort.

Le vocabulaire est celui des données, qu’on lit partout dans la presse chinoise et dans aucun
manuel : `模型` un modèle, `数据` des données, `传感器` un capteur, `偏差` un écart, `生成`
générer, `删除` supprimer, `审计` un audit, `中位数` la médiane, `坐标` des coordonnées,
`空白` un blanc. À côté, celui d’une ville qu’on défait : `拆迁` la démolition et le
relogement, `推平` raser, `搬迁名单` la liste de relogement, `住户` un foyer. Les deux
registres se parlent — c’est tout le sujet du livre.

Deux pièges du dictionnaire cumulatif s’y sont présentés et sont réglés dans le fichier
plutôt que contournés à la lecture. `分` vaut « minute » au chapitre 1 et « distinguer » au
15 : la glose du chapitre 1 porte les deux sens, puisque c’est elle qui vaut jusqu’au bout.
`落` de même, `luò` « tomber » au chapitre 10 et `là` « manquer » au 15. Et deux phrases ont
été réécrites parce que le découpage les cassait : `最后悔` se coupait en `最后` + `悔`, et
`系统自己会清` demandait un `清` « nettoyer » que le site ne connaît qu’en « clair, net » —
c’est devenu `清理`.

## À toi de parler

**《慢慢来》 — *Doucement*.** Une année à Xi'an en quinze scènes, de septembre à juin. On
arrive un soir d'orage avec un papier plié dans la poche et trois phrases en tête ; on
repartira, ou pas. Entre les deux : une concierge, un voisin de palier venu du Gansu, un
patron de gargote hui, un hiver sans chauffage, et tout ce qu'on aura su dire.

Ce n'est pas un second roman. Le roman se lit ; celui-ci s'écrit en le lisant. **À chaque
tour quelqu'un te parle, et tu choisis ta réplique parmi trois.** Les trois sont du vrai
chinois, aucune n'est fausse — et la personne en face répond à *celle que tu prends*. Une
réplique maladroite ne bloque rien, elle laisse une trace.

| acte | mois | niveau | ce que le site affiche |
| --- | --- | --- | --- |
| Les premiers mots | septembre 九月 | 1 | tout : pinyin et traduction, sous les phrases **et** sous les réponses |
| Se débrouiller | octobre 十月 | 2 | le pinyin reste, la traduction se demande (touche la phrase) |
| L'hiver | janvier 一月 | 3 | plus rien : touche une phrase pour son pinyin et son sens |
| Ce qui se dit | avril 四月 | 3 | pareil, mais les trois réponses se ressemblent — c'est le ton qui les sépare |
| Partir ou rester | juin 六月 | 4 | caractères seuls, tes réponses comprises |

**La difficulté monte des deux côtés à la fois** : le chinois durcit d'acte en acte, et les
aides se retirent. C'est le seul réglage du récit, et il tient dans un tableau :

```js
const AV_AIDES = {
  tout:    { py: true,  fr: true,  choixPy: true,  choixFr: true },
  pinyin:  { py: true,  fr: false, choixPy: true,  choixFr: true },
  toucher: { py: false, fr: false, choixPy: true,  choixFr: true },
  hanzi:   { py: false, fr: false, choixPy: false, choixFr: false },
};
```

Quatre classes sur le fil (`sans-py`, `sans-fr`, et `sans-cpy` / `sans-cfr` pour les
réponses) suffisent à tout faire, et le bouton 👁 les lève d'un coup pour qui cale en juin —
ce choix-là est gardé (`S.parler.aides`). Il **ne reconstruit pas la page** : rejouer une
scène en plein milieu recompterait les traits et doublerait le journal.

**On ne perd jamais, mais on ne rejoue rien.** Il n'y a pas de bonne réponse, donc pas de
score. Chaque réplique ajoute un ou deux points à des traits que le site n'affiche nulle
part — `poli`, `direct`, `ouvert`, `seul`, `reste`, `part` — et pose parfois un drapeau
(`lin`, `ma`, `photo`). Les drapeaux changent la scène d'après : le réveillon du Nouvel An a
trois versions selon qu'on a su se faire un voisin, un patron de gargote, ou personne.

```js
{ n: 9, si: 'lin',  … }   // tu as laissé entrer le voisin
{ n: 9, si: 'ma',   … }   // tu es un habitué chez Lao Ma
{ n: 9, si: '',     … }   // le réveillon tout seul — et cette version-là n'a pas de condition
```

La version sans condition est toujours la dernière de la liste : comme « La suite » dans la
grammaire ou le roman, elle garantit qu'un drapeau manquant ne laisse jamais un trou.

**Quatre fins, et deux axes qu'on ne voit pas.** Rester ou partir, seul ou entouré.

```js
const entoure = avTrait('ouvert') - avTrait('seul') >= 16;
```

Le seuil n'est pas choisi à vue : en cherchant toujours la réplique la plus chaleureuse on
finit à +49, en les fuyant toutes à −17, et 16 est le milieu de ce qu'un lecteur peut
vraiment atteindre. Sur dix mille parties au hasard les quatre fins tombent 35 / 34 / 14 /
17 % — aucune n'est un coup de chance, aucune n'est le défaut. S'y ajoutent des **cartes
postales**, une ligne d'épilogue qu'un drapeau allume (`AVENTURE.cartes`) : ce qu'est devenue
la photo du magasin de vin, le mémoire de Xiao Lin sur les greniers à grain des Tang. Moins
cher qu'une version de fin par drapeau, et ça rend au lecteur ce qu'il a fait de singulier.

**Le dictionnaire est celui du roman**, cumulatif : la scène *n* se lit avec ses mots plus
ceux de toutes les scènes d'avant, et un mot glosé une fois le reste jusqu'en juin. Attention
tout de même : **les versions d'une même scène ne se voient pas entre elles** (`x.n < sc.n`),
donc un mot qui n'apparaît que dans la version `ma` de la scène 12 doit y être glosé, même
s'il l'est déjà dans la version par défaut.

**Un piège qu'il vaut mieux connaître.** À la scène 2 on se choisit un nom chinois (安明,
方远, 高山). Ce nom n'apparaît **jamais dans une ligne chinoise**, seulement en `{nom}` dans
la narration française : `outils/sons.py` lit les chaînes du fichier et fabriquerait un son
pour le littéral `{nom}`.

**Relire le récit** : `outils/verif_aventure.py` n'existe pas dans le dépôt, mais la console
fait la même chose que pour le roman —

```js
AVENTURE.scenes.forEach((sc) => { const d = avDico(sc);
  sc.tours.forEach((t) => console.log(sc.n, decouper(t.hz, d).map((m) => m.t).join('|'))); });
```

368 lignes chinoises passées au peigne : zéro caractère sans glose, zéro nombre coupé. Les
nombres composés du récit (三十九, 五十九, 九十九) sont allés dans `MOTS_COURANTS` ; 四一二, le
numéro de ta chambre, est glosé sur place.

**Dans le parcours.** Les quinze scènes sont semées comme les chapitres, dans leur ordre :
la scène 1 au vingt-cinquième du chemin, la 15 à la fin. Le parcours passe à 456 étapes, et
un contrôle de palier sur cinq peut tirer une phrase du récit — ce que les gens te disent,
jamais tes répliques à toi, qui dépendent de ce que tu as choisi.

**Ce qui est gardé** (`S.parler`) : la scène où on en est, les traits, les drapeaux, le nom,
le journal de tout ce qu'on a dit, et la fin une fois atteinte. Le journal est la page de
garde du récit : la liste, dans l'ordre, des phrases qu'on a choisi de dire. C'est le seul
résumé de l'histoire qui existe, et il n'est pareil pour personne.

## L'enquête

**《十一楼》 — *Le onzième étage*.** Mardi 11 juin, 21 h 40. 吴建平, comptable, quarante et
un ans, divorcé, tombe du balcon du 1101. Personne ne lui connaissait d'ennemi, et c'est
vrai. **Six habitants parlent, trois fois chacun, et il n'y a personne d'autre** — pas de
narrateur, pas de police, pas un mot de décor qui ne sorte de la bouche de quelqu'un. Ce
qu'on sait de l'immeuble, on l'apprend de ce qu'ils en disent.

L'un des six l'a fait. Le mobile tient en une phrase qu'il a dite dans l'ascenseur à six
heures cinquante, en regardant son téléphone, et qui était pour lui sans importance.

| voix | qui | niveau | chapitres | phrases | mots glosés |
| --- | --- | --- | --- | --- | --- |
| 周师傅 Zhōu shīfu | le gardien de nuit, 58 ans | 1 | 1, 7, 13 | 46 | 12 |
| 林阿姨 Lín āyí | la retraitée du 1001, 61 ans | 2 | 2, 8, 14 (+ 19) | 83 | 32 |
| 小刘 Xiǎo Liú | le voisin de palier du 1102, 29 ans | 2 | 3, 9, 15 | 45 | 21 |
| 阿芳 Ā Fāng | la femme de ménage de l'étage, 35 ans | 3 | 4, 10, 16 | 45 | 22 |
| 小雨 Xiǎo Yǔ | l'adolescente du 1103, 16 ans | 3 | 5, 11, 17 | 47 | 22 |
| 郑律师 Zhèng lǜshī | l'avocate du 902, 44 ans | 4 | 6, 12, 18 | 50 | 46 |

**Le niveau tient à la voix, pas au chapitre**, et c'est pour ça que ce livre existe à côté
du roman. Le roman monte : chapitre 1 débutant, chapitre 24 vrai chinois. Ici rien ne monte —
le gardien parle en phrases de six mots au chapitre 13 comme au chapitre 1, l'avocate en
phrases de trente dès le chapitre 6. La dernière colonne du tableau le dit mieux que le
reste : douze mots nouveaux pour le gardien sur trois chapitres, quarante-six pour l'avocate.
C'est la seule forme de récit où un niveau se justifie tout seul : personne ne s'étonne qu'un
gardien de nuit et une avocate en droit des contrats ne parlent pas pareil.

**L'ordre est imposé**, et c'est la condition du dictionnaire cumulatif : le chapitre *n* se
lit avec ses mots plus ceux des chapitres 1 à *n* − 1. Un chapitre s'ouvre quand le précédent
a été **ouvert** — ouvert, pas réussi. Se tromper à la question ne doit jamais fermer la
suite ; elle ne commande que les 8 XP.

L'ordre à l'intérieur d'un tour **est** l'échelle des niveaux : 1, 2, 2, 3, 3, 4. Chaque tour
commence par le gardien et finit par l'avocate, et la difficulté refait le même escalier trois
fois.

**Une seule porte dans cet ordre, et elle était nécessaire.** La page promettait qu'une
débutante lise les trois chapitres du gardien dès le premier jour, et l'ordre strict le lui
interdisait : pour atteindre le 7 il fallait avoir ouvert 2 à 6 *et* accusé une fois, pour le
13 avoir accusé deux fois — c'est-à-dire traverser deux fois l'avocate du 9ᵉ, exactement ce
qu'on lui disait d'éviter. **Quand une voix a parlé une fois, ses chapitres suivants
s'ouvrent.**

```js
function enqOuvrable(c) {
  if (enqOuvert(c)) return true;                        // rien ne se referme derrière soi
  const avant = c.tour > 1 && enqTour(c.tour - 1);
  if (avant && enqAccusable(avant) && !enqQui(avant.n)) return false;    // l'accusation est due dès qu'elle est possible
  if (enqSuitSaVoix(c)) return true;                    // le 7 une fois le 1 ouvert
  if (!ENQ_CHAPS.every((x) => x.n >= c.n || enqOuvert(x))) return false; // TOUT ce qui précède, pas que le chapitre d'avant
  const t = enqTour(c.tour);
  return c.n !== t.de || c.tour === 1 || !!enqQui(c.tour - 1);
}
```

Rien ne devient illisible : le fond du dictionnaire couvre **tous** les chapitres d'avant, lus
ou non. On croise seulement quelques mots donnés sans être signalés neufs, et c'est peu :

| suivre… | ses chapitres | mots à elle | croisés sans les avoir vus |
| --- | --- | --- | --- |
| 周师傅 le gardien | 1, 7, 13 | 12 | **6** (一〇〇一 一般 为 加拿大 林阿姨 男) |
| 小刘 le voisin | 3, 9, 15 | 21 | 2 |
| 林阿姨 la retraitée | 2, 8, 14 | 18 | 6 |
| 阿芳 | 4, 10, 16 | 22 | 8 |
| 小雨 | 5, 11, 17 | 22 | 12 |
| 郑律师 l'avocate | 6, 12, 18 | 46 | 18 |

**Deux garde-fous que la porte a rendus nécessaires**, et ni l'un ni l'autre n'était là au
premier jet :

- l'ordre du livre demande **tout** ce qui précède, pas seulement le chapitre d'avant. Sans
  ça, suivre le gardien jusqu'au 7 ouvrait le 8 au passage, et on lisait le deuxième chapitre
  de 林阿姨 sans avoir lu le premier ;
- **l'accusation est due dès qu'elle est possible.** Sans ça, lire les six du premier tour
  ouvrait le deuxième en entier — les six ayant parlé, chacune pouvait être suivie — et
  l'accusation du tour 1 se sautait toute seule, alors qu'elle est la moitié du livre. Dès que
  les six d'un tour ont parlé, plus rien du tour suivant ne s'ouvre tant qu'on n'a pas répondu.

Le `enqOuvert(c)` en tête compte aussi : une lectrice qui suit le gardien jusqu'au 13 puis
revient lire les chapitres 2 à 6 rend l'accusation du tour 1 possible, donc due — et ses
chapitres 7 et 13, déjà lus, doivent rester ouverts. Rien ne se referme derrière soi.

La porte ne s'ouvre qu'**après** la première prise de parole : on ne peut pas commencer par
l'avocate au chapitre 6, il faut y arriver. Et elle ne touche pas aux accusations — pour
accuser, il faut toujours que les six du tour aient parlé. Un chapitre encore fermé dit
maintenant les deux chemins : « il s'ouvre quand tu auras lu le chapitre 6, ou lu le chapitre
1 pour suivre 周师傅 ».

**On accuse trois fois**, après les chapitres 6, 12 et 18. Les six sont tous accusables et le
coupable est parmi eux — accuser n'aurait pas de sens autrement. « Je ne sais pas » est une
réponse entière, que le site garde comme les autres, et c'est souvent la bonne au premier
tour. **Une accusation donnée ne se reprend pas** : tout l'intérêt est de les retrouver figées
au chapitre 19, dans l'ordre, avec le tour où l'on a changé d'avis. C'est la même idée que le
journal de « À toi de parler » — te rendre ta propre lecture, pas te noter.

| tour | chapitres | ce qui s'y dit |
| --- | --- | --- |
| Ce qu'ils ont dit tout de suite 第一次 | 1 à 6 | le lendemain : tout le monde est poli, tout le monde dit du bien du mort |
| Ce qu'ils avaient omis 第二次 | 7 à 12 | une semaine après : les petites hontes sortent, pas les grandes |
| Ce qu'ils n'avaient jamais dit 第三次 | 13 à 18 | fin juin : l'un des six dit une phrase qu'il ne pouvait pas savoir |

**Le chapitre 19 n'est pas dans `TEMOINS.chapitres`** : il vit dans `TEMOINS.aveu` et ne
s'atteint que les trois accusations données — même fausses les trois fois. Trente-cinq
phrases, le soir du début à la fin, sans excuse et sans explication. Il se lit avec le
vocabulaire des dix-huit autres derrière lui, ce qui fait de lui le chapitre le plus facile
du livre alors qu'il en est le plus dur à entendre.

**La phrase qui la trahit** est au chapitre 14 : « 他阳台上那个烟灰缸，一直放在栏杆上。» Du
1001, directement en dessous, on ne voit pas le dessus de la rambarde du 1101. Tout le reste
du troisième tour la cerne sans la nommer — l'ascenseur resté au onzième, la vidéo effacée de
21 h 41, les chaussons de toile gris, la chambre vidée le lendemain.

**Relire l'enquête** : `outils/verif_temoins.py` n'est pas publié (comme tout `outils/`), mais
il refait hors du navigateur le découpage de `lire.js` sur les 316 phrases et vérifie quatre
choses — caractère sans glose, mot glosé trop tard, glose inutile parce que le site l'enseigne
déjà, nombre coupé. Les deux pièges ont été réels :

- `decouper()` ne remonte qu'à **quatre caractères**, donc 业主委员会 (six) ne pouvait jamais
  être pris. La glose est devenue 委员会, et 业主 + 委员会 se recolle tout seul.
- 四十一 et 十三 se lisaient « quarante, un » et « dix, trois ». Ils sont allés dans
  `MOTS_COURANTS`, comme les nombres composés du récit interactif ; les numéros
  d'appartement (一一〇一, 一〇〇一, 九〇二) restent glosés sur place.

Quatre-vingt-cinq gloses ont aussi été retirées parce que le site enseigne déjà ces mots
ailleurs : ils gardent leur info-bulle (le fond de `dicoHistoire`), ils ne sont simplement plus
comptés comme nouveaux. Il reste 155 mots vraiment neufs sur dix-neuf chapitres.

**Dans le parcours.** Les dix-huit chapitres sont semés comme ceux du roman, dans leur ordre.
Le parcours passe à 476 étapes. Le chapitre 19 n'y est pas : il ne se gagne pas en marchant.

**Ce qui est gardé** (`S.enquete`) : les chapitres ouverts et lus, les trois accusations, et
la fin une fois atteinte.

## Dans la vraie vie

Treize documents du quotidien. Les huit premiers se laissent encore lire : une recette, un
billet de train, la carte d'un restaurant, le panneau d'un marchand de thé au lait, un fil de
messages, un bulletin météo, une petite annonce de location, un avis de colis. Les cinq autres
sont **plus secs** — un tableau des départs d'aéroport, une fiche d'hôtel à remplir, une notice
de médicament, un ticket de caisse, une planche de panneaux et de consignes. Ce ne sont pas des
textes gradués : ils sont denses, pleins de chiffres, d'abréviations et de mots qu'on ne connaît
pas, exactement comme dehors.

La lecture n'a donc pas le même but que dans les histoires : à la fin de chaque document, trois
questions demandent d'y **retrouver une information** (à quelle heure part le train, quel plat
n'a pas de viande, quel est le code du casier). On peut y répondre sans comprendre le reste, et
c'est précisément la compétence qu'on cherche. Tout juste du premier coup : +10 XP.

Les documents sont **écrits pour le site**, dans la forme exacte des vrais, pas recopiés d'un
texte existant — un vrai document appartient à quelqu'un. Les numéros de téléphone sont masqués
comme ils le sont vraiment (138****5678) et les adresses sont inventées.

Trois sortes de blocs leur donnent leur allure : `champ` pour les lignes « étiquette：valeur »
d'un billet ou d'une annonce, `item` pour les listes d'une recette ou d'un menu, `bulle` pour un
fil de messages. La quatrième, `note`, est une remarque du site en français : elle n'a pas de
chinois, pas de son, et ne compte pas dans les lignes à écouter.

**Ajouter un document** : un objet de plus dans `DOCUMENTS` (`documents.js`), puis
`python outils/sons.py` et `python outils/traces.py` — les deux montent leur `?v=` tout seuls.

**Puis vérifier le découpage**, toujours : ouvrir le site et passer son propre `decouper()` sur
chaque ligne des nouveaux documents (console du navigateur), en listant les morceaux chinois
restés sans pinyin. Un mot absent du dictionnaire ne disparaît pas, il se casse en caractères :
上海 se lisait 上|海 et 日期 se lisait 日|期 avant qu'ils ne soient ajoutés. **Un mot que
plusieurs documents partagent va dans `MOTS_COURANTS` (`histoires.js`)**, pas recopié dans
chacun ; seul ce qui est propre au document reste dans son `mots`.

### Chercher la ligne qui répond

Les trois questions de la fin d'un document donnent trois réponses à choisir : on les lit, et
la bonne se devine parfois sans regarder le document. La page **Chercher** (`#/chercher`, on y
entre par la liste des documents) n'en donne aucune. Une question en français, un document
entier en chinois — **sans pinyin, sans traduction** — et une ligne à toucher : celle qui
répond. Six questions, six documents différents, un chrono qui tourne.

C'est volontairement l'inverse d'une lecture. On ne comprend pas le document, on le balaie,
exactement comme l'œil devant un panneau ou un écran de départs : il ne lit pas tout, il
cherche une forme et s'arrête dessus. La ligne trouvée se découvre alors — son pinyin, sa
traduction, et on l'entend. Une fausse piste s'éteint sans rien coûter d'autre que les
secondes qu'elle prend ; « Je ne trouve pas » montre la réponse et passe à la suite. Deux XP
par ligne trouvée, six de plus pour une manche sans faute, et le record est un temps.

Les questions vivent dans le document lui-même : `cherche: [ { q, hz } … ]`, où `hz` est le
**texte chinois exact** de la ligne visée. Rien ne relie les deux à part cette chaîne, donc
après avoir ajouté des questions il faut vérifier, dans la console du site, que chacune tombe
sur une ligne et une seule :

```js
DOCUMENTS.every((d) => d.cherche.every((c) => d.blocs.filter((b) => b.hz === c.hz).length === 1))
```

Et surtout : une question dont deux lignes du document pourraient être la réponse n'est pas
une question. Sur le ticket de caisse, 合计 et 实付 portent la même somme — demander « combien
en tout ? » n'aurait pas eu de réponse unique, alors on demande comment elle a payé.

### Écouter une annonce

Un document se lit, une annonce s'entend. La page **À l'oreille** (`#/ecouter`, on y entre
par la liste des documents) ne montre rien : le lieu où l'on se trouve, trois barres qui
bougent pendant que le son passe, et une question. Le chinois — texte, pinyin, traduction,
mots — n'apparaît qu'une fois la réponse donnée.

On réécoute autant qu'on veut, et plus lentement si besoin : ce n'est pas une épreuve de
vitesse. Mais on ne répond qu'une fois, parce qu'un haut-parleur de gare ne se répète pas
pour vous. À la fin, la page compte les écoutes plutôt que les secondes — c'est ce nombre-là
qui baisse avec les semaines, et il dit mieux que tout le reste où on en est.

Les quatorze annonces sont dans `annonces.js` : `{ id, emoji, lieu, hz, py, fr, q, choix,
bonne, mots, note }`. Elles sont écrites pour le site, dans la forme exacte de celles qu'on
entend — formules d'usage comprises — et les numéros sont inventés. Une annonce comprise est
marquée dans `S.annonces`, et elle ne ressort qu'une fois les autres passées.

**Un piège à connaître** : après chaque écoute, le site montre une bulle « 🚩 Mal prononcé ? »
qui contient le texte entendu. Sur cette page, elle donnait la réponse. `ecouter.js` lève donc
`window.sansBulleSon` tant qu'on n'a pas répondu, et `signaler.js` le fait retomber au premier
changement de page. Si tu ajoutes un exercice où le chinois doit rester caché, pense à cette
bulle : c'est la seule chose du site qui parle sans qu'on le lui demande.

**Ajouter une annonce** : un objet de plus dans `ANNONCES`, puis `python outils/sons.py` et
`python outils/traces.py`, et la même vérification du découpage que pour les documents — un
mot partagé avec un document monte dans `MOTS_COURANTS`, il ne se recopie pas.

## Les tons qui changent

Un onglet de la page Pinyin (`#/pinyin/changements`), avec les six cas du 变调 : deux troisièmes
tons de suite, trois à la file, le demi-troisième ton, le 不, le 一, et 一 ou 不 serrés entre deux
fois le même verbe. Chaque exemple s'écoute, et un exercice de huit mots ferme la page (+8 XP si
tout est juste du premier coup).

Le point qui manquait et qui est maintenant écrit en toutes lettres : **deux de ces changements
s'écrivent, les autres non**. 一 et 不 se notent avec leur ton changé — le site écrit bú kèqi,
yì tiān, yí ge, comme les manuels. Le troisième ton, lui, garde sa marque d'origine : nǐ hǎo
s'écrit nǐ hǎo partout alors que personne ne le dit comme ça.

Les trois règles tenaient avant en trois lignes parmi les « pièges d'écriture », où elles n'avaient
rien à faire (ce sont des règles de prononciation), et l'onglet des tons affirmait que ces
changements ne se notent jamais — ce qui est faux pour 一 et 不. Les données sont dans `data.js`
(`CHANGEMENTS` et `EXO_TONS`), la page dans `pages.js`.

## Le dessin du site

Le site est peint comme un lavis : papier de riz (deux voiles et deux trames de fibres en CSS,
dans `body`), encre `--encre`, cinabre `--accent`, titres en Cormorant Garamond soulignés d'un
trait de pinceau. Les barres et les cartes sont translucides (`--voile` + `backdrop-filter`) :
le décor se voit à travers.

### Le décor : une peinture par thème

Longtemps le site n'a eu qu'**un** décor — un paysage à l'encre en bas de chaque page,
reteint par `--encre` — et un thème ne changeait donc que des couleurs. Les dix-sept
maquettes, elles, changeaient trois choses : les couleurs, les polices et **l'image**.
C'est l'image qui manquait, et c'est elle que `decor.js` rend aux thèmes.

**Huit compositions**, reprises des maquettes, dans `COMPOSITIONS` :

| nom | ce qu'on y voit | thèmes |
| --- | --- | --- |
| `rond` | la porte ronde, un paysage dedans, la glycine aux deux coins | glycine, brume |
| `monts` | trois crêtes, une pagode, deux barques, le reflet, un soleil rouge | encre |
| `lune` | la grosse lune, un avant-toit qui entre par le coin, le prunier | nuit, prunier |
| `baie` | la baie, les barques, les lanternes d'or au-dessus de l'eau | lanterne, feux |
| `val` | une gorge, une cascade, deux pagodes perdues dans la brume | jade |
| `treille` | la glycine en plein jour, la balustrade blanche | glycinejour |
| `pont` | un pont en dos d'âne, de la brume, et il neige | neige |
| `branche` | un aplat, une branche d'encre, deux lanternes, des pétales | pivoine, cerisier |

Deux choses à savoir avant d'y toucher :

- **Les scènes sont dessinées pour la forme de la fenêtre.** Les maquettes étaient des
  écrans de téléphone, 300 × 640. Étirer ce cadre sur un écran large ovalise la lune et
  écrase les pavillons ; le recadrer en `slice` n'en montre plus qu'une bande. Alors on
  garde la hauteur (640) et on **recalcule la largeur** : `W = 640 × largeur/hauteur` de la
  fenêtre, bornée entre 320 et 1500. Les montagnes s'étalent, la lune reste ronde. Tout ce
  qui est horizontal se place en fraction de `W`, jamais en pixels. Un redimensionnement
  redessine, mais seulement si `thème|W` a vraiment changé : sur un téléphone, la barre
  d'adresse qui se replie envoie un `resize` à chaque scroll.
- **Les couleurs ne sont pas dans le code.** Chaque thème donne sept variables — `--d-ciel`,
  `--d-loin`, `--d-pres`, `--d-eau`, `--d-lune`, `--d-fleur`, `--d-trait` — et les
  compositions ne connaissent qu'elles. Une même scène tient donc dans une nuit violette
  comme dans un papier crème, et le mode nuit la reteint sans qu'on y pense. Si tu ajoutes
  un thème, ce sont ces sept-là qu'il ne faut pas oublier, avec `--sur-accent`.

Les pièces se redessinent au lieu d'être copiées : `dCrete` (n sommets tirés au sort, mais
toujours les mêmes — même graine, même montagne), `dFleur` (cinq pétales ronds, jamais une
étoile), `dBranche`, `dPavillon`, `dLanterne`, `dGrappe`, `dCachet`, `dPoussiere`, `dOndes`.

**Le voile** fait le reste du travail. Il couvre la peinture partout, qui ne reste qu'en
lavis derrière le texte — lire sur une montagne est un supplice. Sur l'accueil seulement
il s'ouvre en haut (`html[data-vue=""]`, posé par `route()`) : c'est là qu'on regarde
l'image, et c'est là que les maquettes la montraient.

**Le dragon** est rangé une seule fois dans `<template id="tplDragon">`. Il ne hante plus le
fond des pages — depuis que chaque thème a sa peinture, il s'y battait avec les montagnes ;
il reste en filigrane dans le coin du sceau de l'accueil. C'est un 神龙见首不见尾, « du dragon
divin on voit la tête, jamais la queue » : la tête prend toute la place et le corps file dans
un nuage. Ses classes ne disent que la façon de peindre — `dr-plein` à l'encre, `dr-trait` au
pinceau, `dr-reserve` et `dr-gap` **réservent le papier** (`fill: var(--bg)`) : l'œil, les
plis de la crinière et le ventre du nuage sont creusés dans l'encre, pas posés dessus.

### Le sceau : la tête de l'accueil

Les maquettes ne mettaient pas le titre dans une carte. Elles le posaient sur la peinture :
un **dicton** en petits caractères très espacés, **中文** en grand, la romanisation plus
espacée encore, un filet de 46 px pour fermer. L'accueil fait pareil (`.sceau`) — plus
d'encadré, plus de fond, plus de grille à trois colonnes ; le mot du jour descend dans sa
propre carte en dessous.

Le dicton vient du thème (`DECORS[...].dicton`, avec son sens en `title`) : 笔走龙蛇 sur
l'encre, 灯火阑珊 sur les feux, 瑞雪兆丰年 sur la neige. C'est lui autant que l'image qui
donne son ton à l'écran.

Un détail qui n'en est pas un : `.sceau::before` pose un halo couleur papier derrière le
titre. On ne le voit pas, mais sans lui une branche ou une lune qui passe au mauvais endroit
rend 中文 illisible. Les maquettes avaient le même.

### La colonne vertébrale de l'accueil

Règle de Design, formulée le 11 décembre 2026 en rangeant le rappel de sauvegarde, et qui
vaut pour tout ce qu'on ajoutera à cette page : **l'accueil a une colonne vertébrale — ce
qu'elle vient faire aujourd'hui — et tout ce qui est épisodique se range en dessous, si
important soit-il.** Le sceau, le mot du jour, le programme du jour : ça, c'est la colonne.
Un bloc qui paraît une fois sur quinze ne doit jamais repousser vers le bas celui qu'elle
vient voir tous les jours.

C'est pour ça que le rappel de sauvegarde est sous le programme et non au-dessus, alors
qu'il est le seul bloc de la page dont l'oubli coûte tout. Et c'est pour ça qu'il porte une
teinte : **la marque compense la position basse sans la disputer.**

La teinte, elle, suit une autre règle, qui est de langage et non de place : **le rouge de ce
site veut dire « tu t'es trompée »** — `.opt.faux`, `.mauvais`, le verdict d'une histoire
ratée. Devant un rappel de sauvegarde elle ne s'est trompée en rien, elle n'a simplement pas
encore fait quelque chose. D'où l'or (`.card.rappel-sauve`), qui est déjà la couleur de ce
qu'elle a gagné — les XP, les yuans, le sceau — et le bloc parle précisément de ne pas le
perdre. La marque dit la chose au lieu de crier. Mesuré sur les 28 combinaisons de thème et
de mode : le texte du bloc va de 4,71 à 15,54 contre son fond, aucune sous 4,5.

Dernière chose, tirée du même rangement : **un bloc qui demande un geste doit contenir le
geste.** Le rappel existe parce que la sauvegarde ne se faisait jamais ; renvoyer vers *Mes
progrès* pour y chercher le bon bouton réintroduisait exactement la friction qui a causé le
problème. D'où le seul bouton de toute la page d'accueil, et la seule ligne de JavaScript
après son rendu.

### Les deux affiches en cursive, et la police de titre

Il restait une chose des maquettes : les polices. Vérification faite, elles ne
variaient presque pas — **quinze** des dix-sept affiches étaient en Noto Serif
SC, et les **dix-sept** en Cormorant Garamond. Deux seulement portaient une
cursive au pinceau, Ma Shan Zheng : « Aster » (紫苑) et « Encre rouge » (朱墨).
Et ce sont justement les deux que le site n'avait jamais reprises.

Donc « transposer les polices » ne voulait pas dire douze polices : ça voulait
dire ajouter ces deux affiches-là, puisque c'est tout ce que la variation de
police recouvrait. L'ajouter à un thème existant aurait été inventer.

`--han-titre` est la police du chinois en grand. Elle vaut Noto Serif SC
partout, et Ma Shan Zheng sur ces deux thèmes. Elle s'arrête au sceau, aux
proverbes des marges, aux cachets et au chinois des titres de page : **jamais**
au chinois des leçons, des cartes ou des histoires. Une cursive est magnifique
en grand et illisible quand on apprend encore à reconnaître les traits — et le
site sert à ça avant de servir à être beau.

Les deux compositions correspondantes dans `decor.js` :

- **`aster`** — un aplat lilas en dégradé, cinq lunes pâles, une branche à
  chaque bord, deux cachets rouges. Presque pas d'image : c'est le titre qui
  porte tout, et c'est bien pour ça que celle-ci était en cursive.
- **`pinceau`** — le seul décor du lot qui ne représente rien : une coulée
  rouge, un trait noir, des éclaboussures. C'est le geste, pas un paysage. Les
  épaisseurs suivent la largeur du cadre, sinon un trait de 26 prévu pour un
  téléphone n'est plus qu'un fil sur un écran d'ordinateur.

Deux choses apprises en les posant :

- **« Aster » a dû descendre d'un ton.** L'affiche posait un texte presque blanc
  sur un lilas clair : tenable pour dix mots, illisible pour une page de
  paragraphes. Le lilas pâle de l'affiche reste, mais dans la peinture
  (`--d-*`), là où il n'y a rien à lire ; l'interface est plus sombre. L'accent
  est celui de la maquette — le rose très pâle, pas le rouge, qui ne sert qu'aux
  cachets (`--d-sceau`, la huitième variable de peinture, ajoutée pour eux).
- **Rien ne se place en pixels près du bord gauche.** Le rail couvre les 92
  premiers pixels : les deux cachets, posés à 22 comme dans la maquette,
  disparaissaient dessous. Ils sont maintenant à `W * .105`.

Enfin, **les tons sur fond sombre**. Les cinq couleurs des tons sont faites pour
du papier : sur « Aster » et les autres thèmes sombres, le premier ton rouge et
le quatrième bleu passaient sous le seuil de lisibilité — on ne reconnaissait
plus le ton, ce que la couleur était pourtant censée apprendre. Les thèmes
sombres en prennent une version éclaircie, les mêmes teintes montées en clarté.

### Le liseré, les marges, et le langage des briques

La peinture et le sceau donnent le fond et la tête de page. Il manquait encore
les trois choses qu'une maquette a et qu'on ne regarde jamais directement.

**Le liseré** : un filet à 9 px du bord avec ses quatre coins, qui n'entoure que
la page et pas le rail — le rail a déjà son propre bord. En dessous de 900 px il
disparaît : sur un téléphone, un cadre si près du bord ne se lit pas comme un
encadrement mais comme un défaut d'affichage.

**Les deux proverbes debout dans les marges.** Chaque thème en porte deux, dans
`DECORS[thème].cols`, avec leur sens en français dans le `title` : on le lit en
survolant, sans que la marge devienne une leçon de vocabulaire. Aucun ne répète
le dicton du sceau, sinon la page dit deux fois la même chose. Ils ne s'affichent
qu'au-delà de 1280 px : le rail fait 92 px et la colonne de lecture 1000, en
dessous il n'y a plus de marge et ils passeraient derrière une carte.

**Le langage des briques**, enfin. C'est la partie la moins spectaculaire et la
plus présente, puisqu'elle vaut sur toutes les pages et sur tous les thèmes, y
compris les anciens :

- l'étiquette en petites capitales serif italiques très espacées (`.poeme-chapeau`,
  `.carte-genre`, `.etiq`) ;
- la carte avec un dégradé très court au lieu d'un aplat — on ne le voit pas, on
  voit que la carte est posée sur quelque chose ;
- la pastille en filet et en vide, plus en pavé plein ;
- le bouton en pilule, dont le relief vient d'une lueur (`--lueur`, transparente
  sur les thèmes clairs) et non d'une ombre dure de trois pixels ;
- `.filet`, une séparation qui s'éteint aux deux bouts au lieu de buter contre le
  bord de la carte.

Le dragon du sceau, lui, passe désormais devant une peinture et non plus sur du
papier uni : ses réserves — l'œil, les plis de la crinière, le ventre du nuage —
étaient peintes couleur de fond et perçaient un trou dans la lune. Au-dessus de
la peinture, il ne garde que son trait.

**La page de titre du roman.** Le roman est le seul texte du site qui soit un
livre : la carte de tête de `#/roman` prend donc l'habit d'une page de titre
plutôt que d'une tuile de plus — titre en serif, han dans la police de titre du
thème, un filet, puis le résumé en italique comme une quatrième de couverture
(`.roman-tete`, `.roman-resume`). Le reste de la page garde l'habit des
histoires, et c'est voulu : seule l'entrée change de registre. En dessous de
720 px le résumé revient à gauche, parce qu'un texte centré dans 375 px se
hache en lignes de cinq mots.

`.roman-tete` sert depuis à d'autres pages que le roman — l'enquête s'en sert
pour l'immeuble. C'est une carte **centrée** : tout ce qu'on y dépose doit le
savoir. Un filet d'aparté (`border-left`) y reste seul à huit cents pixels de
sa phrase, et une ligne `flex` y ignore le centrage et colle au bord gauche.
Les deux cas sont rattrapés au cas par cas en fin de feuille, pas en touchant
à `.roman-tete` elle-même.

### Sur un téléphone

Tout ce qui précède a été regardé en 375 × 812, page par page. La mise en page tient :
le rail passe de colonne à bande horizontale (`@media (max-width: 900px)`), le voile du
décor s'ouvre plus tôt (8vh/38vh au lieu de 20vh/58vh), le dragon du sceau disparaît
sous 860 px, rien ne déborde de la largeur de l'écran.

Une seule chose ne marchait pas : **le rail en bande**. Quatorze liens font 992 px, la
fenêtre en laisse voir 217 — trois. Rien ne disait qu'on pouvait faire glisser la
bande, et le lien de la page où l'on se trouvait restait hors de vue : sur
`#/progres`, la bande montrait toujours « Accueil · Mon parcours · Les leçons ».

Deux corrections, toutes deux dans le code existant :

- `route()` amène le lien actif sous les yeux (`scrollIntoView` avec `inline: 'center'`,
  et `behavior: 'auto'` si l'appareil demande moins d'animation). Le mouvement lui-même
  apprend que la bande glisse. Sur un écran large, où le rail est une colonne, le même
  appel fait descendre la colonne quand elle est trop haute — et `block: 'nearest'`
  l'empêche de faire bouger la page.
- un fondu de 10 px aux deux bouts de la bande (`mask-image`), pour qu'elle continue au
  lieu de couper un mot net. Dix pixels et pas davantage : le lien actif se retrouve
  souvent collé à un bord, et un fondu large le mangerait.

## Le poème du jour

Six quatrains des Tang (`POEMES` dans `data.js`), un par jour, au bas de l'accueil : 静夜思,
春晓, 登鹳雀楼, 相思, 江雪, 鹿柴. Ils ont mille trois cents ans et n'appartiennent plus à
personne ; les traductions sont écrites pour le site, au plus près du mot à mot — on est là
pour lire du chinois, pas pour faire de la belle poésie française. Chaque vers s'écoute.

Ils ne passent pas par le découpage en mots : la langue des Tang n'est pas celle du
dictionnaire du site, et `decouper()` y ferait n'importe quoi. Pinyin et traduction sont donc
écrits à la main, vers par vers.

### La grammaire

Cent points dans `GRAMMAIRE` (contenu.js), chacun
`{ id, groupe, titre, resume, texte, ex, piege }`.

**Les neuf familles.** À trente-trois points, une liste à plat se lisait encore ; à cent, non.
Chaque point porte donc un `groupe`, et `GRAM_GROUPES` (en tête du même fichier) donne l'ordre
et le nom des familles. La page les affiche l'une après l'autre avec son compteur de points lus,
et la numérotation reste globale — le point 57 reste le 57e, dans sa famille. L'ordre de
`GRAMMAIRE` suit celui des familles, donc le parcours les sème dans cet ordre-là.

| famille | points | ce qu'elle couvre |
| --- | --- | --- |
| `phrase` | 18 | l'ordre des mots, 是, 很, 有, les deux négations, les questions, 也 / 都 / 还 / 只 / 再 / 又 / 就 / 才 |
| `noms` | 10 | classificateurs, nombres, 二 et 两, 半 et 多, 每…都, 所有 / 全 / 整个 |
| `degres` | 8 | 太…了, 有点儿 et 一点儿, 比, 跟…一样, 最, 得, 越来越 |
| `lieu` | 8 | 在, la place du complément de lieu, 上/下/里/外, 从…到, 离, 往, 来 et 去, verbe + direction + 来/去 |
| `temps` | 9 | le moment avant le verbe, l'heure, …的时候, 以前 / 以后, 刚, 快要…了, 还没…呢, la fréquence |
| `verbe` | 20 | 了 (les deux), 过, 着, le verbe redoublé, 一下, durée et nombre de fois, les verbes séparables, 看得懂 / 看不懂, 是…的, 把, 被 |
| `modaux` | 7 | 会 / 能 / 可以, 要 / 想 / 喜欢, 应该 / 必须 / 得, 别 / 不用, 可能 / 也许 / 一定, 敢 / 肯, 好像 |
| `liens` | 16 | les couples (虽然…但是, 因为…所以), 如果…就, 既然…就, 只要…就 et 只有…才, 不管…都, 一…就, 除了…以外, 连…都 |
| `ton` | 4 | 请 / 麻烦 / 劳驾, 啊 / 呀 / 嘛, la question qui n'en est pas une (难道, 不是…吗), 对了 / 其实 / 反正 |

Un point sans `groupe` connu n'est pas perdu : `famillesGrammaire()` (pages.js) le met à la fin
sous « Le reste ». Mieux vaut le voir dépasser que le voir disparaître.

Le `piege` n'est pas décoratif : c'est la faute que fait un francophone. Si tu ajoutes un
point, écris-le, ou n'ajoute pas le point. C'est la règle qui a décidé du contenu des
soixante-sept points ajoutés : chacun répond à une faute précise — le lieu placé après le
verbe, « encore » traduit par 又 quand c'est 再, 很 glissé dans une phrase en 比, 还没 suivi
d'un 了, 只要 marié à 才.

Les exemples ne passent pas par `decouper()` : la page de grammaire les affiche en entier, mot
par mot non cliquable. Ils n'ont donc pas besoin d'entrée dans `MOTS_COURANTS` — mais ils
passent par `outils/sons.py` comme le reste, et chaque exemple neuf fabrique un son.

### La grammaire qui se travaille

Pendant longtemps, les cent points ne se *faisaient* pas. On lisait, le site notait « point
lu » (`S.gramVues`, +3 XP), et c'était fini : aucune question, rien qui revienne vérifier que
ça tient. Le vocabulaire avait sept boîtes de répétition espacée ; la grammaire, une case à
cocher. C'était le plus gros trou du site pour quelqu'un qui débute, et il se bouchait **sans
écrire une phrase de plus** : chaque point porte déjà trois exemples traduits et un piège.

`exercer.js` en tire deux à quatre questions, de trois façons :

| | ce qu'on demande | couverture |
| --- | --- | --- |
| **Remettre dans l'ordre** | un exemple découpé par `decouper()` et mélangé, la traduction pour consigne — l'exercice 书写 de la page HSK, posé sur un point précis | **93 points** |
| **Le trou** | le petit mot du point retiré de sa phrase, à retrouver parmi quatre | **78 points** |
| **Le sens** | la phrase française, et le chinois à reconnaître **parmi les trois exemples du même point** | **100 points** |

Les sept points sans « remettre dans l'ordre » sont les doubles connecteurs (虽然…但是,
除了…以外) : leur phrase a une virgule au milieu, et une phrase à deux propositions se remet
dans l'ordre à tâtons. C'est la même exclusion que `hskPhrases()`.

**Le choix qui fait la différence entre un exercice de grammaire et un exercice de
vocabulaire, c'est d'où viennent les leurres.** Le mot caché se lit dans le titre du point
(« 是 : être » → 是), et les trois leurres sont tirés **d'abord des points de la même
famille**, puis du reste s'il en manque. Sur 我＿好。, proposer 很 contre 都 et 呢 demande la
règle ; proposer 很 contre 停 ne demande rien. Même chose pour « le sens » : les deux leurres
sont les autres exemples **du point lui-même**, qui illustrent tous la règle — il faut donc
lire la phrase, pas reconnaître le sujet.

**Aucun point n'a moins de deux questions, et 66 peuvent en donner quatre.** C'est la propriété
à revérifier après tout ajout dans `GRAMMAIRE`, et elle se mesure dans la console :

```js
GRAMMAIRE.map((g) => [g.titre, exoQuestions(g).length]).filter(([, n]) => n < 2);  // doit rendre []
```

`S.gram[id] = { box, due, vus, ok }` — les sept boîtes de `BOITES`, celles des cartes. Une
séance **sans faute** monte le point d'une boîte ; une faute le ramène à la première, et il
revient le lendemain. Après chaque réponse, juste ou fausse, le titre et le résumé du point
sont rappelés ; sur une faute, son `piege` s'ajoute — c'est là qu'il sert vraiment.

`S.gramVues` n'a pas bougé, et c'est délibéré : c'est lui que le parcours lit pour ses étapes
de grammaire. Le remplacer par « point exercé » aurait défait des étapes acquises et fait
reculer le chemin — la leçon de la remise à zéro des cartes, apprise le même jour.

Trois portes y mènent : le bloc au bas de chaque point, la ligne « N points à revoir » en tête
de `#/grammaire`, et la **pastille du rail** sur Grammaire, qui compte les points dus comme
celle des cartes compte les mots. `#/exercer` sans rien mélange jusqu'à trois points dus en une
séance de dix questions ; `#/exercer/<id>` ne travaille qu'un point.

### Mon parcours

Le site a cent vingt-quatre leçons, vingt-quatre thèmes de cartes, cent points de
grammaire, les vingt-quatre chapitres du roman, soixante-cinq histoires (plus les
quarante-deux épisodes des sept feuilletons), les quinze scènes du récit dont on décide,
dix-sept documents et quatorze annonces. Ça fait beaucoup de portes, et la question « je
fais quoi, là ? » revient à chaque visite. **Mon parcours** (`#/parcours`, `parcours.js`)
y répond d'une seule façon : un chemin dans l'ordre, une étape à la fois, 456 en tout.

Les leçons en sont la colonne vertébrale — elles sont déjà graduées. Le reste est *semé*
le long d'elles par `pcSemer`, qui répartit chaque liste régulièrement sur les
leçons : on ne fait jamais dix dialogues d'affilée. Ajouter une histoire ou un point de
grammaire suffit à le replacer tout seul, il n'y a aucun ordre écrit à la main.

**Les lectures s'étalent par proportion, pas index par index.** Histoires, chapitres du
roman, documents et écoutes forment une seule file avant d'être semés. Tant que les trois listes avaient à
peu près la même longueur, les mêler un par un suffisait ; avec soixante et onze
histoires pour dix-sept documents, le dernier document tombait aux deux cinquièmes du
chemin et toute la fin n'était plus que des histoires. Chaque liste reçoit donc un rang
entre 0 et 1 — `(k + 0.5) / liste.length` — et la file est triée là-dessus : les
documents vont maintenant de 3 % à 97 % du parcours, les chapitres du roman de 1 % à 98 %,
et les trois paliers d'écoute tombent au sixième, à la moitié et aux cinq sixièmes. **C'est à revoir chaque fois qu'une
des trois listes grossit beaucoup plus vite que les autres** : la façon de mesurer est
d'ouvrir le site et de demander la position de chaque type.

```js
const e = etapesParcours();
const ou = (t) => e.map((x, i) => (x.type === t ? Math.round((i / e.length) * 100) : null))
  .filter((x) => x !== null);
console.log(ou('document'), ou('chapitre'), ou('ecoute'));
```

**Rien de neuf n'est enregistré**, sauf les contrôles. L'état d'une étape se lit dans ce
qui existe déjà : `S.lecons`, `S.cards`, `S.gramVues`, `S.histoires`, `S.roman`,
`S.docs`, `S.annonces`. Donc ce qui est fait ailleurs dans le site compte dans le parcours, et
inversement — c'est ce qui empêche le parcours de devenir un deuxième site parallèle.
Seul `S.paliers[n] = { best, reussi, date }` lui appartient.

Tous les dix pas, un **contrôle de palier** : dix questions tirées de ce que le palier
contenait (les mots de ses thèmes et de ses leçons, une phrase de chacun de ses points de
grammaire, une réplique de ses lectures), sept justes pour passer. La première réussite
vaut 20 元 et 30 XP.

Et un **bandeau** en bas de l'écran suit l'étape en cours dès qu'on l'ouvre depuis le
parcours : sans lui, on ouvre une leçon et on oublie qu'on était sur un chemin. Il se
range tout seul quand on va ailleurs, et la croix le fait taire jusqu'à ce que l'étape
change d'état.

### La page HSK

`hsk.js` tient deux sortes de chiffres, et les tient séparées exprès.

Les **chiffres officiels** sont écrits en dur dans `HSK_NIVEAUX`, parce qu'ils ne se
devinent pas : vocabulaire cumulé, format de l'épreuve, note de passage. Il y en a deux
jeux, parce qu'il y a deux examens — le **HSK 2.0** (150 / 300 / 600 / 1200 / 2500 /
5000 mots), celui des sessions régulières jusqu'au 7 novembre 2026, et le **HSK 3.0**
(norme GF 0025-2021 : 500 / 1272 / 2245 / 3245 / 4316 / 5456 mots, et 300 à 1800
caractères), celui des sessions à partir du **13 décembre 2026**. Les chiffres du 3.0
qui circulent ne concordent pas : le programme d'examen de novembre 2025 annonce des
seuils plus bas que la norme de 2021. La page le dit au lieu de choisir, et renvoie à
chinesetest.cn. Le format d'épreuve donné est celui du 2.0, le seul documenté
précisément — ne pas inventer celui du 3.0.

Tout le reste **se calcule** : `WORDS.length`, `LECONS.length`, `GRAMMAIRE.length`,
`mastered()`, `S.cards`, `S.lecons`. Aucun nombre parlant du site n'est écrit à la main,
pour qu'ajouter du contenu mette la page à jour toute seule. La comparaison aux seuils
est présentée pour ce qu'elle est — un ordre de grandeur, pas une équivalence : le site
n'étiquette pas ses mots par niveau HSK, et les listes officielles n'appartiennent qu'au
CTI.

Et **la date se lit dans l'horloge**, pas dans une phrase figée. L'encadré d'alerte
disait « Depuis le 13 décembre 2026, c'est le HSK 3.0 qui s'applique » dès le jour où il
a été écrit : pendant des semaines, la page a annoncé au passé une chose qui n'avait pas
eu lieu. `hskBascule()` compare `HSK_BASCULE` au jour présent et renvoie le titre et la
phrase qui conviennent — « change … dans 7 jours » avant, « a changé … depuis » après.
La date du jour se passe en argument (`hskBascule(new Date(2027, 0, 20))`) pour qu'on
puisse vérifier les deux côtés sans toucher à l'horloge de la machine. Toute autre phrase
du site qui parle d'une date à venir mérite le même traitement.

**L'exercice 书写** (`#/ordre`) est le seul endroit du site qui entraîne ce que l'examen
demande à partir du HSK 3 : une phrase coupée en mots, mélangée, à remettre dans
l'ordre. Les phrases viennent des dialogues et des histoires, découpées par le
`decouper()` de `lire.js` — donc jamais en morceaux que le site ne saurait pas gloser.
On ne garde que les phrases de quatre à huit morceaux, et on écarte celles qui ont une
virgule au milieu : à deux propositions, l'ordre se devine à tâtons et l'exercice ne
prouve plus rien. `hsk.js` se charge après `lire.js` pour cette raison.

### Viser une date

`S.hskCible = { niv, date }` — un niveau et une date d'examen. Dès qu'elle est posée, la
page remplace son formulaire par un compte à rebours et trois nombres : les mots du
niveau qui ne sont pas encore sûrs (`mastered()` sur les thèmes jusqu'à ce niveau), les
leçons qui restent, et **ce que ça fait par jour**. C'est ce dernier chiffre qui sert :
au-delà de quinze mots par jour, la page dit de viser le niveau en dessous ou de
repousser la date, parce qu'un HSK 3 obtenu vaut mieux qu'un HSK 4 manqué.

La seule mesure de rythme que le site puisse donner honnêtement est le nombre de **jours
travaillés sur les quatorze derniers** (`S.days`) : l'historique des mots appris jour par
jour n'est pas gardé, donc la page ne prétend pas le connaître. Elle met les deux
chiffres côte à côte et laisse conclure.

### S'entraîner, une épreuve à la fois

Le blanc ne corrige rien avant la fin : c'est un examen. `#/entrainement` fait le
contraire — dix questions d'une seule épreuve, la réponse tout de suite, la phrase
chinoise sous les yeux, et pas de chronomètre. C'est là qu'on apprend ; le blanc, lui,
mesure.

Les questions viennent du même générateur que le blanc (`hskBlancQuestions`), filtrées
sur la section voulue. Une seule fournée n'en donne pas dix d'une même épreuve, donc on
en tire jusqu'à huit et on garde ce qui va, sans jamais reposer la même question
(clé `corrige|type`). Le niveau est celui qu'on vise (`S.hskCible`), sinon le HSK 3.
Une bonne réponse vaut 3 XP, et chaque question qui porte sur un mot le note dans les
cartes — l'entraînement nourrit la révision, contrairement au blanc qui ne fait que
renvoyer les ratés en boîte 0.

C'est là que mènent désormais les conseils de `HSK_OU` : quand l'historique dit que
« 听力 tient le moins », le lien va droit à dix questions d'écoute.

### Deux sortes d'écoute de plus

L'épreuve 听力 cyclait sur trois sortes de questions ; elle en a maintenant cinq aux
niveaux 3 et 4, quatre en dessous :

- **Un échange.** Deux répliques A→B tirées d'un dialogue de leçon, jouées à la suite
  (`speak(a).then(() => speak(b))`), et il faut reconnaître ce que répond la deuxième
  personne. Les leurres sont les réponses d'autres échanges : rien ne se devine au ton.
  On ne prend que les paires dont les deux lignes font 24 caractères ou moins.
- **Une annonce.** Un message de `annonces.js` joué sans rien montrer d'autre que le lieu
  et la question. Réservé au HSK 3 et au-delà : les annonces sont denses, ne s'adressent
  à personne, et c'est là que l'épreuve en met vraiment.

### Les copies d'avant

Chaque blanc rendu se range dans `S.hskCopies` — date, niveau, note par épreuve, total —
et on n'en garde que **douze** : de quoi voir une pente, pas de quoi alourdir la
sauvegarde. La page en tire un graphique à barres et, surtout, une phrase : quelle
épreuve tient le moins, et où aller la travailler (`HSK_OU` : 听力 → « À l'oreille »,
阅读 → « Dans la vraie vie », 书写 → l'exercice d'ordre).

Deux précautions de lecture, qui sont tout l'intérêt du bloc :

- **La moyenne par épreuve ne se calcule que sur un même niveau.** Mélanger un blanc de
  HSK 1 et un de HSK 4 ne dirait rien d'une faiblesse ; seules les copies du dernier
  niveau passé comptent.
- **La barre de reçu se trace en pourcentage, pas en points.** Les copies affichées
  peuvent être sur 200 (niveaux 1 et 2) ou sur 300 (niveaux 3 et plus) ; un trait à
  « 180 points » ne voudrait rien dire pour la moitié d'entre elles. On est reçu à 60 %
  partout, donc le trait est à 60 %, et il vaut pour toutes les barres.

Le graphique a une boîte large de 600 quel que soit le nombre de copies : le dessin
remplit la carte au lieu de se tasser au milieu, et les barres s'écartent toutes seules
quand il y en a peu.

### Le rappel à l'accueil

Quand une date est fixée, `hskRappel()` pose une ligne entre la bannière et le programme
du jour : le niveau, les jours qui restent, et combien de mots par jour. `accueil()`
(dans `app.js`) l'appelle en testant d'abord `typeof hskRappel === 'function'` — `hsk.js`
se charge après `app.js`, et l'accueil doit continuer de s'afficher si ce fichier
disparaît un jour.

### Les ratés du blanc repartent en cartes

Sur la copie rendue, les questions qui portaient sur **un mot précis** (听力 · un mot,
选词填空, 选字填空) portent ce mot dans leur objet. À la fin, un bouton les verse dans
`S.cards` avec `box: 0` et `due: null` — donc à revoir dès maintenant. Les questions de
compréhension n'y sont pas : une phrase mal comprise ne se range pas dans une boîte, et
faire semblant du contraire remplirait les cartes de bruit.

### Le blanc d'épreuve

`#/blanc` fabrique un examen entier à partir du contenu du site, pour le niveau demandé
(1 à 4). Trente questions au lieu de quatre-vingts, mais **les proportions du vrai
examen** entre les épreuves, et la note qui va avec : chaque épreuve vaut 100, donc 300
au total et reçu à 180 — sauf aux niveaux 1 et 2, où il n'y a pas d'épreuve d'écrit et
où la note est sur 200. C'est le vrai examen qui est ainsi.

Ce qui est tenu comme là-bas, et qui compte plus que les questions elles-mêmes :
l'enregistrement **ne passe qu'une fois** (il n'y a pas de bouton pour réécouter), on ne
**revient pas en arrière**, la lecture ne donne **aucune traduction**, et à zéro le
chronomètre ramasse la copie — ce qui reste compte faux.

Les huit sortes de questions sont engendrées depuis `data.js`, `contenu.js` et
`histoires.js`, filtrées par niveau (`hskMatiere`) :

| Épreuve | Type | D'où ça vient |
| --- | --- | --- |
| 听力 | comprendre une phrase · un mot · 判断对错 | phrases des leçons et des histoires, mots des thèmes |
| 阅读 | 选词填空 · comprendre · 排列顺序 | un mot retiré par `decouper()` ; trois phrases consécutives d'une histoire |
| 书写 | 完成句子 · 选字填空 | les phrases de 4 à 8 morceaux ; un caractère retiré d'un mot |

Deux détails qui font la différence entre un exercice et un entraînement :

- **Les leurres de 选字填空 ne sont pas tirés au hasard.** On cherche d'abord des
  caractères qui partagent une partie avec le bon, par `piecesDe()` de `tracer.js` :
  认 contre 议 (même 讠), pas 认 contre 足. C'est le piège du vrai examen. Et les mots
  redoublés sont écartés — dans 爸爸, le caractère caché se lit dans celui qui reste.
- **Une différence assumée** : au vrai HSK 4, on écrit le caractère à la main. Ici on le
  choisit parmi quatre, parce qu'un clavier ne permet pas l'autre. La page le dit.

### Le deuxième cycle de leçons (101 à 112)

La leçon 100 est un adieu — 别说再见，说下次见 — et c'en était bien une fin. Les douze
suivantes ouvrent autre chose. Jusqu'à 100, un dialogue montre comment on fait une
chose : commander, demander son chemin, prendre rendez-vous. À partir de 101, les deux
personnes **ne sont pas d'accord**, ou l'une doit faire admettre quelque chose à
l'autre : peser une offre de travail, refuser poliment une idée, expliquer un retard,
proposer une autre façon de faire, se plaindre du bruit du voisin, choisir entre deux
options, consoler, expliquer un usage chinois, décaler un rendez-vous, raconter un
changement, parler du caractère de quelqu'un, défendre une idée.

Les `note` y portent moins sur la langue que sur l'usage, parce que c'est là que ça se
joue : pourquoi 我不太同意 et jamais 我不同意 tout sec, pourquoi une excuse qui s'arrête à
对不起 paraît inachevée, pourquoi on console en disant qu'on est passé par là puis en
proposant d'aller manger.

**Un piège à connaître avant d'ajouter une leçon** : `app.js` verse tous les `mots` des
leçons dans le thème « Mots des leçons » sans les dédoublonner
(`THEMES.push … LECONS.flatMap`). Un mot déjà ailleurs dans le site y fait donc une
deuxième carte, qui se révise de son côté et compte deux fois. Sur ces douze leçons, 44
des 93 mots candidats ont été écartés pour cette raison — presque la moitié, parce que
les thèmes de niveau 4 les avaient déjà.

### Le troisième cycle de leçons (113 à 124)

Jusqu'à 112, les deux personnes qui parlent sont les deux seules concernées : elles
font une chose ensemble, ou elles ne sont pas d'accord. Les douze dernières font entrer
**quelqu'un qui n'est pas là**. C'est tout ce qui change, et ça change beaucoup : on
transmet un mot de la part d'un tiers, on demande à la place de quelqu'un, on rapporte
ce qui se dit sans en être sûr, on défait un malentendu sur ce qu'on avait dit, on met
deux personnes en relation, on prend un message au téléphone, on remonte une parole
jusqu'à sa source, on s'excuse pour un autre, on rapporte un refus, on s'interpose
entre deux versions, on demande de ne pas répéter. Et la 124, 让他自己说, dit quand
s'arrêter : qui parle toujours pour un autre finit par lui prendre la parole.

Deux points de grammaire manquaient pour ça, et ont été ajoutés à la fin de `GRAMMAIRE` :

| point | ce qu'il porte |
| --- | --- |
| `rapporter` | 说 suivi de la phrase telle quelle, sans « que » ni concordance ; 听说 et 据说 en tête, qui rapportent sans nommer de source |
| `faire-faire` | 让 / 叫 / 请 + quelqu'un + verbe, et la différence entre 帮 (t'aider à faire) et 替 (faire à ta place) |

Les `note` de ce cycle portent sur ce que le français ne distingue pas : 转告 contre
转达, 替 contre 帮, 弄错 contre 听错, 来不了 contre 不来, 咱们 contre 我们. Chaque fois,
le chinois demande de choisir ce que le français laisse dans l'ombre.

**Les 44 mots nouveaux ont tous été vérifiés un par un** contre le reste du site —
`THEMES`, `EXPRESSIONS`, `MOTS_COURANTS`, les `mots` des 112 leçons précédentes, les
histoires, les documents et les annonces — à cause du piège décrit juste au-dessus. Sur
les 127 formes envisagées, 55 étaient déjà ailleurs et ont été écartées ; aucun des 44
retenus ne fait de carte en double.

Le niveau 4 du HSK a suivi : `HSK_BLANC[4].lecon` passe de 112 à 124, donc le blanc
d'épreuve tire désormais ses phrases d'écoute et de lecture dans ces douze leçons aussi.

### Le niveau 4 : lire pour suivre un raisonnement

Les trois premiers niveaux de lecture décrivent une scène : on comprend le texte si on
reconnaît les choses nommées. Les six histoires de `niveau: 4` du départ demandent autre chose —
suivre qui pense quoi, pourquoi quelqu'un se fâche, ce qui change entre le début et la
fin. L'entretien d'embauche, le malentendu entre deux collègues, 塞翁失马 (le chengyu de
la chance qu'on ne sait pas reconnaître), le déménagement, le renvoi d'un achat, le
village qu'on ne reconnaît plus. Elles emploient en contexte le vocabulaire abstrait des
thèmes de niveau 4 : c'est là qu'il s'installe, pas dans les cartes.

Quatre documents suivent la même pente : une offre d'emploi, un bulletin de consultation
d'hôpital, un message de la banque, une brève de journal. Ils apportent ce que les douze
premiers n'avaient pas — les tournures de l'écrit administratif et journalistique (据…消息,
将, 此次, 如, 以上, 不限) et les formules qui ne nomment personne, comme 有关部门.

**La vérification qui compte** : refaire le découpage de `lire.js` hors du navigateur
(le plus long mot connu d'abord, quatre caractères puis trois, deux, un) sur chaque
phrase neuve, contre le vocabulaire du site — `THEMES`, `EXPRESSIONS`, les `mots` des
leçons, `MOTS_COURANTS` — et lister ce qui ressort sans glose. Un caractère oublié
s'affiche en gris pâle dans la page et ne dit rien quand on le touche. Dans l'autre
sens, un mot glosé **qui est déjà dans le site** s'affiche à tort comme nouveau : les
deux listes sont à regarder.

### Le vocabulaire

Les quatorze premiers thèmes de `data.js` sont des thèmes de choses : la table, la ville,
le corps, les vêtements. Ils suffisent tant qu'on nomme ce qu'on voit. Les dix derniers
(`niveau: 4`) servent à autre chose — dire ce qu'on pense, ce qu'on ressent, ce qu'on
reproche, ce qu'on a l'intention de faire : **Penser et dire son avis**, **Ce qu'on
ressent**, **Le travail et l'argent**, **Le temps qui passe**, **Raisonner**, **Mesurer
et comparer**, **Le caractère des gens**, **La société et le monde**, **Faire, manier,
ranger**, **Dire et raconter**. Ce sont eux qui font passer de « je sais nommer » à « je
sais expliquer », et c'est ce que HSK 4 demande.

Ils ont été écrits en écartant d'abord tout ce que le site disait déjà : les mots
candidats ont été filtrés contre les 1462 entrées chinoises de `data.js`, `contenu.js`,
`histoires.js`, `documents.js` et `annonces.js` réunis. Soixante-dix-neuf ont été jetés
pour cette raison. **Si tu ajoutes un thème, fais pareil** — un doublon ne se voit pas
dans le fichier, mais il donne deux cartes pour le même mot, qui se révisent chacune de
leur côté et comptent deux fois dans « mots maîtrisés ».

### Les thèmes de couleurs

Un thème, c'est trois choses : une ligne de variables dans `style.css` sous
`html[data-theme="..."]`, une entrée dans `PALETTES` (app.js), et une entrée dans
`DECORS` (decor.js) qui lui donne sa peinture et son dicton. Les sept variables
`--d-*` de la ligne CSS sont les couleurs de cette peinture (voir « Le décor »).
Les cinq premiers (encre, lanterne, jade, nuit, pivoine) sont d'origine ; les sept
suivants — glycine, glycinejour, prunier, feux, neige, cerisier, brume — viennent des
maquettes de `maquettes.html`, une page à part qui montre dix-sept affiches transposées
en écrans d'accueil. Elle n'est pas reliée au site : c'est un carnet, pas une page.

**Le piège des thèmes sombres** : leur accent est une couleur *claire*, donc le blanc
écrit dessus devient illisible — le bouton principal tombait à un contraste de 1,7.
D'où `--sur-accent`, la couleur du texte posé sur l'accent : blanc par défaut, sombre
dans les quatre thèmes de nuit. Si tu ajoutes un thème sombre, c'est la variable à ne
pas oublier, et le fond `--bg2` doit rester plus sombre que `--card`, sinon les cartes
disparaîssent dans la page.

**Et le même piège sous une autre forme, trouvé le 11 décembre 2026 : une couleur en dur
qui existe *trop*.** `#fbe9e7`, le rose pâle du fond d'une réponse fausse, était écrit
à la main à trois endroits — `.opt.faux`, `.ton-btn.faux`, `.choix .btn.faux`. Sur un
thème clair, il va bien. Sur un thème sombre, l'encre passe au blanc cassé et restait
posée dessus. Mesuré sur les quatorze thèmes, en mode jour : **six tombaient entre 1,01
et 1,07 contre 1** — nuit, glycine, prunier, feux, brume, aster. Illisible, et au moment
précis où il faut lire quelle réponse était fausse. Depuis toujours, et dans tout ce qui
pose une question : les jeux, les tons, les lectures, les nouvelles questions de grammaire.

Le remède est `color-mix(in srgb, var(--red) 13%, var(--card))` : le rouge du thème teinté
dans la carte du thème. Remesuré après, toujours sur les quatorze : de **5,61** (aster) à
**14,43** (zhumo), tous au-dessus des 4,5 attendus.

`html[data-nuit="oui"]` ne rattrapait rien, et c'est ce qui rendait le défaut invisible à
la relecture : **`data-nuit` vient de `S.night`, l'interrupteur jour/nuit, pas de la
clarté du thème.** Un thème sombre choisi en mode jour ne porte pas cet attribut. Une
règle `html[data-nuit="oui"]` ne corrige donc jamais un thème sombre, elle corrige le
mode nuit — ce sont deux choses différentes, et il n'y a que les variables du thème pour
tenir les deux.

**Le vert avait exactement la même histoire, et elle se termine en trois règles.** `#e6f5ec`,
le fond d'une bonne réponse, était en dur à cinq endroits — `.opt.juste`, `.ton-btn.juste`,
`.choix .btn.juste`, `.memo-case.paire`, `.marque.fini` — avec sept règles
`html[data-nuit="oui"]` qui posaient un fond sombre par-dessus. Même `color-mix`, mêmes 13 %,
et les sept rattrapages sont partis : une teinte calculée sur `--card` tient les deux axes,
puisque `--card` connaît et le thème et le mode. État final mesuré sur les 28 combinaisons :
bonne réponse de 5,46 à 14,84, mauvaise de 5,61 à 14,43, paire du memo et pastille « fini »
de 5,46 à 14,84.

Les trois règles, qui valent plus que l'épisode :

1. **Un rattrapage ne corrige que l'axe qu'il regarde, et donne au relecteur l'impression
   que tout est couvert.** C'est ce qui a fait durer les deux défauts : on lit
   `html[data-nuit="oui"]`, on voit une correction, on passe. Elle corrigeait le mode nuit ;
   personne ne regardait le thème.
2. **Remplacer une couleur en dur par une teinte n'est pas une opération mécanique** quand
   l'élément porte déjà cette couleur en encre. `.marque.fini` est du vert sur du vert : la
   substitution faite au kilomètre la faisait tomber à **1,77**, pire qu'avant. Vu en
   mesurant après, pas en s'en doutant. Son fond teinté dit déjà « fini », donc son encre y
   est redevenue ordinaire.
3. **Mesurer une classe toute seule, c'est mesurer un état que l'application ne produit
   peut-être jamais.** `.memo-case.paire` isolée donne 1,14 et semble catastrophique —
   sauf qu'une paire trouvée est toujours `.vue` aussi (jeux.js ajoute `vue` au retournement
   et `paire` à l'appariement, sans retirer la première), et `.vue` repasse l'encre en
   `--ink`. Mesurée dans son vrai état, `.memo-case.vue.paire` ne descend pas sous 5,46. Une
   fausse alerte coûte le même temps qu'un vrai défaut, et la confiance en plus.

**La sixième place, et une quatrième règle qui sort du dosage.** `.dico-case.su`, la tuile
d'un mot maîtrisé dans le dictionnaire, avait son propre vert en dur — `#f2fbf6`, et pas
`#e6f5ec`, ce qui est précisément pourquoi la recherche de la couleur l'avait manquée. L'encre
y tombait entre 1,04 et 1,16 sur six thèmes en mode jour. Et le remède n'était pas la recette
des cinq autres : **13 % de `--green` sur du blanc reproduit `#e6f5ec` à un point près par
canal, et il faut descendre à 6,5 % pour retrouver `#f2fbf6`.** La nuance d'origine n'était
donc pas une approximation, c'était un rapport de moitié — une tuile de mot su dans une grille
de résultats n'est pas une bonne réponse qu'on vient de donner. D'où 7 %, et l'encre remonte
de 5,63 à 15,82 sur les 28 combinaisons.

4. **Une couleur en dur peut porter une intention, et le dosage est où elle se cache.** Avant
   de remplacer, calculer ce que la valeur d'origine valait en pourcentage : si ce n'est pas
   le même que celui des voisines, la différence était voulue. Un remplacement mécanique
   aurait corrigé la lisibilité en écrasant l'intention, et personne n'aurait su qu'elle avait
   existé.
5. **Un chiffre mesuré sur un élément décrit l'élément, pas la variable.** Pour conclure sur
   une variable, il faut la mesurer contre chaque surface où elle se pose. Trois thèmes
   fautifs sur `--card` en faisaient dix en comptant `--bg` et `--bg2`, et la pire des trois
   surfaces est celle qu'on oublie parce qu'elle ne porte presque rien d'autre.
6. **Un chiffre faux dans une raison est pire qu'un chiffre faux dans une description**, parce
   qu'il survit à sa correction : le prochain lecteur retient la raison et pas le nombre. Ce
   fichier a écrit « quinze thèmes » pendant des jours, et pas n'importe où — c'était
   l'argument de prendre `--muted` plutôt qu'un gris en dur. L'argument tenait, il en couvrait
   quatorze. Donc un nombre qui sert de raison se vérifie à la source (`PALETTES`, app.js:340)
   et pas de mémoire, et une recherche sur le mot ne suffit pas : à deux cents lignes de là,
   « les quinze autres gardaient Noto Serif SC » parle de quinze maquettes sur dix-sept et dit
   vrai.

**Les trois pastilles d'une tuile, où mon conseil était faux.** `.marque.neuf` cumulait les
deux pièges — `#e9f3ff` en dur *et* `var(--blue)` en encre, donc du bleu sur du bleu, à 4,27
sur les 28 combinaisons : la même valeur partout, signature d'une règle qui ne connaît ni le
thème ni le mode. J'avais conseillé de lui garder son encre bleue, qui la distingue de « à
revoir ». En mesurant les quatre pastilles ensemble au lieu de celle-là, Design a trouvé
l'inverse : **`.marque.revoir` était la pire des quatre** — de 2,56 à 13,90, sous le seuil sur
douze combinaisons, jade à 3,45 et lanterne en nuit à 3,14 — et elle suivait pourtant l'idiome
maison, `--accent-soft` sur `--accent`. Ce qui distinguait `.revoir` était exactement ce qui la
rendait illisible. D'où la septième règle :

7. **Une couleur sur sa propre teinte est un pari sur la distance entre les deux, et le thème
   peut la rapprocher autant qu'il veut.** C'est ce que `--accent-soft` fait sur jade. Les
   trois pastilles passent donc au patron de `.fini` — fond teinté, encre ordinaire — et se
   distinguent par la teinte, qu'on lit du coin de l'œil, plutôt que par l'encre, qu'on ne lit
   qu'en s'arrêtant. Après : `.fini` 5,46 à 14,84 · `.neuf` 5,64 à 14,40 · `.revoir` 4,52 à
   13,90, le 4,52 étant aster en mode jour, qui passe sans marge.

**Et cette règle a un revers, mesuré après coup** : trois teintes au même pourcentage de trois
couleurs différentes se rejoignent dès que le thème pose son accent sur la couleur d'une
voisine. Sur **jade**, dont l'accent `#2f8f6a` est un vert à côté du `--green` `#3f9b6d`,
« à revoir » donne `#e0f0e9` et « terminé » `#e3f1e9` — **3 unités d'écart sur 441**, soit
deux pastilles qu'on ne distingue plus. Sur **neige**, dont l'accent est un bleu, « à revoir »
et « neufs » sont à 8. Ce n'est pas un défaut de lisibilité, les mots restent nets et au-dessus
du seuil : c'est l'argument de la distinction par la teinte qui ne tient pas sur trois thèmes
des quatorze. Une pastille porte son mot en entier — « 4 à revoir », « terminé » — et c'est lui
qui décide quand la couleur ne décide plus.

Et ce revers avait une cause en amont, que Design a trouvée elle-même : sa vérification
comparait les trois fonds **par inégalité de chaîne**. Un tel test répond « distincts » pour
deux couleurs à quatre unités l'une de l'autre ; il ne pouvait rien répondre d'autre. D'où la
huitième règle, qui est la sienne :

8. **Un test qui ne peut pas échouer ne prouve rien**, et c'est pire que de ne pas avoir
   mesuré, parce que ça met un chiffre rassurant sous une affirmation fausse. Le signe, ici :
   la réponse était booléenne là où la question portait sur une distance.

### Les numéros d'ordre des traits, trouvés par ricochet

**Corriger `--muted` a donné la liste de ses usages, et c'est comme ça qu'un dixième défaut
est tombé** — à l'endroit dont la lisibilité est tout le propos. Le numéro d'un trait **déjà
tiré** était en `--accent-fonce`, la variante sombre d'un accent : **elle suppose une surface
claire**, et la grille est `--bg2`. Sous le seuil sur **dix combinaisons des vingt-huit**, neuf
en mode nuit, jusqu'à **1,91 sur encre**, et une en mode jour. Même mécanisme que les fonds de
réponse, à un endroit où personne n'avait regardé. D'où la neuvième règle, celle de Design :

9. **Corriger une variable, c'est se donner la liste de ses usages.** Les quatre gris ont
   donné `.trace-nums` gratuitement, et personne ne l'aurait cherché autrement.

Deux fausses pistes, écartées par la mesure et non par le raisonnement — elles valent d'être
dites parce qu'elles étaient toutes deux séduisantes. Une règle `data-nuit` : la faute a l'air
nocturne, mais il y a un recalé en mode jour, donc **aucune règle de mode ne la répare**. Et
`--accent`, « le frère clair » de `--accent-fonce` : il échoue sept fois le jour et sept la
nuit. C'est `--encre` qui tient, l'encre des caractères, parce que la règle de nuit la
redéfinit comme elle redéfinit `--bg2` : elle suit la surface. **6,85 à 13,18 contre la
grille, aucune exception.**

Une précision de méthode, mesurée après : ces chiffres portent un halo de 3 px en `--card`
(`paint-order: stroke`), donc le voisin immédiat du glyphe est le halo et pas la grille.
Contre le halo, le pire tombe à **4,42** sur une combinaison des vingt-huit. Ça reste un autre
monde que le 1,91 d'avant, et c'est le genre de détail qu'on ne voit qu'en lisant la règle
jusqu'au bout.

**Et la dixième règle est sortie de là, en regardant où ces chiffres se posent vraiment.**
Le numéro d'un trait fait est placé au départ de sa médiane, donc **sur le pinceau qui vient
d'être tracé**. Mesurée contre le pinceau — `.trace .pinceau`, `--accent`, largeur 38, aucune
opacité — son encre va de **1,00** (brume en jour) à **3,20** au mieux : **recalée sur les 28**,
dans les deux modes et sur les quatorze thèmes. Ce qui la sauve n'est ni la grille ni la carte :
c'est son halo de 3 px. Un détail qui avait l'air d'une finition est la seule chose qui sépare
ce chiffre de son propre trait.

Ces deux chiffres ont coûté deux mesures fausses en une heure, une chacun, et c'est la
onzième règle qui en sort :

11. **Nommer l'élément qu'on modélise, pas la chose qu'on croit modéliser.** « Le pinceau »
    désigne deux règles dans cette feuille : `.trace .pinceau`, le tracé de la démonstration
    en `--accent` à opacité pleine, et `.trace-encre .encre`, le tracé de la lectrice en
    `--blue` à `.75`. J'ai pris la couleur de la première et l'opacité de la
    seconde, et j'ai publié 1,11 pour un élément qui n'existe pas. Design avait mesuré le même
    chiffre contre la grille, qu'il ne touche jamais. Dans les deux cas le mot était juste et
    l'élément ne l'était pas.

Et il y a une raison de fond pour laquelle l'encre de la lectrice ne pouvait pas être la
surface : **il n'y a jamais de chiffre au-dessus de son encre.** Sur la page du tracé le
groupe `.trace-encre` est vide, et sur « À toi d'écrire », où elle trace vraiment, `svgTrace`
est appelé avec `numeros: false` (tracer.js:287). C'est la règle 3 retournée — une combinaison
que l'application ne produit jamais, mesurée comme si elle existait.

10. **La bonne surface n'est pas celle qu'on voit, c'est celle que l'élément touche — et elle
    peut changer selon l'état du même élément.** Le chiffre fait touche son pinceau, le chiffre
    à venir touche la grille nue. Même sélecteur, deux fonds, et une mesure qui n'en regarde
    qu'un se croit complète.

**Les trois états du numéro d'un trait.** Le numéro d'un trait à venir était à `opacity: .45`,
donc illisible : 2,03 à 2,27 sur les 28. Le rendre lisible demandait **entre 81 et 88 %
d'opacité selon le thème**, c'est-à-dire presque l'opacité pleine : il n'existait pas de
compromis, et pâle et lisible étaient vraiment contraires. Mais la question était mal posée,
parce que le numéro dont on a besoin n'est pas n'importe lequel des à-venir : **c'est le
suivant**, celui du trait qu'on s'apprête à tirer. Les autres n'ont à dire que « pas encore ».

D'où trois états au lieu de deux, choisis par la lectrice le 12 décembre 2026 parmi trois
réponses : **fait** à l'encre, **le suivant** en gris franc (`.suivant`, `opacity: 1`, posé par
`poserTraits()` sur `i === jusque + 1`), **les autres** fantômes à 45 %. Le suivant garde le
gris `--muted` — celui qu'on venait de corriger — donc il devient lisible par son poids sans
cesser de dire « pas encore fait » par sa couleur, et **sans qu'on ait inventé un ton de
plus** : 4,54 au pire contre son halo, 4,53 contre la grille nue, aucune exception sur les 28.
Et comme un trait à venir n'a pas encore de pinceau sous lui, le problème de la règle 10 ne
le concerne pas.

`animerTrace()` fait avancer les trois états pendant l'animation, pour que le gris franc suive
le pinceau au lieu de rester sur le premier trait.

**Connu et pas corrigé**, deux choses.

Le numéro d'un trait fait tombe à **4,42** contre son halo sur une combinaison des vingt-huit,
aster en mode jour — 0,08 sous le seuil, sur un thème dont la douceur est le propos. Le noter
juste vaut mieux que le forcer.

**La pastille du rail** est du blanc sur `--red`, soit 4,07 contre 1 pour du gras de 9,6 px.
Elle se lit, et changer le rouge d'alerte touche tout le site.

### Le gris du texte secondaire

**Dernier épisode de la série, et le plus large : `--muted` était sous le seuil sur dix thèmes
des quatorze.** La mesure faite sur la seule tuile du dictionnaire en donnait trois ; en
mesurant la variable contre les trois surfaces où le texte secondaire se pose vraiment, voici
l'état d'avant, tous les cas en mode jour :

| sur | thèmes sous 4,5 | au pire |
|---|---|---|
| `--card` | brume 4,30 · zhumo 3,94 · aster 3,80 | 3,80 |
| `--bg` | encre 4,39 · neige 4,28 · zhumo 3,58 | 3,58 |
| `--bg2` | jade 4,15 · lanterne 4,08 · pivoine 4,04 · cerisier 3,98 · glycinejour 3,95 · encre 3,87 · neige 3,71 · zhumo 3,05 | 3,05 |

Donc tous les `.sub`, tous les `small` et la pastille `.marque` du site, sur toutes les pages.
Ce n'est pas le dictionnaire : la tuile `su` coûte un dixième (3,68 contre 3,80 sur aster), le
reste était là avant elle. **La leçon de méthode : un chiffre mesuré sur un élément décrit
l'élément, pas la variable.** Pour conclure sur une variable, il faut la mesurer contre chaque
surface où elle se pose — et `--bg2`, la pire des trois, est celle qu'on oublie parce qu'elle
ne porte presque rien d'autre que du texte secondaire.

Relever ce gris n'était pas une correction mais une décision de dessin — chaque texte
secondaire de ces thèmes devient plus présent — donc elle revenait à la lectrice, et c'est
elle qui l'a prise, le 12 décembre 2026. Ce qui a fait la décision, c'est la troisième ligne
du tableau : ce n'était pas « quelques textes un peu pâles », c'était une surface entière du
site sous le seuil.

Quatre valeurs ont changé, chacune le **minimum qui passe**, teinte et saturation gardées en
HSL — seule la clarté bouge, parce que ces gris ne sont pas gris et que c'est ce qui distingue
les ambiances :

| | avant | après | au pire | sens |
|---|---|---|---|---|
| `:root`, pour sept thèmes | `#736e63` | `#656057` | 3,71 → 4,55 | assombri |
| brume | `#a995c0` | `#ad9ac3` | 4,30 → 4,55 | éclairci |
| aster | `#cfc0e8` | `#ded4ef` | 3,80 → 4,55 | éclairci |
| zhumo | `#857e78` | `#68635e` | 3,05 → 4,55 | assombri |

Les sept thèmes qui n'ont pas leur propre gris — encre, lanterne, jade, pivoine, glycinejour,
neige, cerisier — étaient tous fautifs, et tous sur `--bg2` : une seule valeur les règle.
Les quatre thèmes de nuit (nuit, glycine, prunier, feux) passaient déjà et n'ont pas bougé.
Vérifié ensuite sur les **84 combinaisons** — quatorze thèmes, deux modes, trois surfaces —
sans exception : de 4,53 à 7,52. Les trois valeurs les plus serrées sont zhumo sur `--bg2`
(4,53), brume et aster sur `--card` (4,54) : c'est voulu, le minimum ayant été préféré à une
marge confortable pour ne pas durcir des ambiances choisies pour leur douceur.

## Ce qu'on confond

Le site comptait les fautes et jetait les réponses. Or c'est la réponse donnée qui porte
l'information : répondre « vendre » pour 买, ce n'est pas que le mot est difficile, c'est que
买 et 卖 se ressemblent. Un compteur par mot dit « celui-là résiste » ; une paire dit « voilà
ce qu'il faut démêler », et une confusion ne se défait qu'en travaillant les deux ensemble.

`confusions.js` range la paire **sans ordre** — les deux hanzi triés, joints par une barre —
parce que confondre 买 avec 卖 et 卖 avec 买 est un seul phénomène. Et elle s'efface comme elle
s'est écrite : chaque discrimination juste retire une occurrence, la paire disparaît à zéro.
Ce n'est pas une liste de hontes, c'est une file d'attente. `#/confusions` pose la question
avec **deux options seulement**, les deux membres de la paire : c'est la discrimination qu'on
travaille, donc tout autre leurre serait une aide.

**Ce que la proposition supposait et qui était faux.** J'avais écrit que « le site jette la
réponse que tu as donnée ». Vrai au quiz et au chrono ; **faux pour les cartes**, qui
s'auto-évaluent — on retourne la carte et on dit « je savais » ou « à revoir ». Il n'y a là
aucune mauvaise réponse à enregistrer, et aucune confusion à en tirer. Le site ne peut nommer
que ce qu'on lui a montré.

**Et une chose qu'on a trouvée en branchant l'autre.** Le quiz ne passait pas son mot à son
propre juge : `mot: w` n'existait nulle part dans `jeux.js`, donc `q.mot` était toujours
indéfini. Conséquences, trois, qui dormaient là depuis le début : le quiz n'appelait jamais
`noter()`, donc **il ne faisait avancer ni reculer aucune boîte de révision** ; il
n'incrémentait pas `S.erreurs`, donc ses fautes n'arrivaient jamais dans « les mots qui
résistent » ; et sa correction affichait un bouton « réécouter » au lieu du mot avec son
pinyin et son sens, parce que la branche qui les montre testait `q.mot`. Quatre questions
câblées, et les trois se réparent.

## Le contrôle des contrastes — `#/verifier`

Les onze règles ci-dessus disent comment vérifier ; cette page les exécute. Elle n'est liée de
nulle part : c'est un outil, pas une pièce du site.

**Pourquoi dans le navigateur et pas en script.** Un script devrait réimplémenter la cascade,
`color-mix()`, l'opacité composée et l'héritage pour deviner ce qu'une règle produit — il se
tromperait là où nous nous sommes trompés. Ici le navigateur calcule et nous lisons :
`getComputedStyle()` sur de vrais éléments, dans les 28 combinaisons de thème et de mode.

Ce qu'elle applique, et qui est exactement ce qui nous avait manqué :

- **la surface est celle que l'élément touche** (règle 10) : on remonte depuis l'élément
  lui-même jusqu'au premier fond non transparent ;
- **un état qui n'existe pas ne se mesure pas** (règle 3) : chaque spécimen porte toutes les
  classes que l'application lui donne vraiment — `.memo-case.vue.paire`, jamais `.paire` seule ;
- **un chiffre ne décrit que son élément** (règle 5) : d'où une liste de spécimens plutôt
  qu'une conclusion sur une variable ;
- **un test qui ne peut pas échouer ne prouve rien** (règle 8) : deux spécimens sont
  volontairement fautifs, et la page se déclare cassée s'ils ne sont pas signalés ;
- le seuil vient de la **taille rendue** et pas de notre avis : 3 contre 1 à partir de
  18,66 px en gras ou 24 px en maigre, 4,5 en dessous.

**Elle a trouvé son premier faux positif toute seule, et c'était le mien** : elle annonçait
1,00 pour `.btn` en comparant du blanc à la carte *derrière* le bouton, parce que je partais du
parent. Un bouton porte son propre fond. L'erreur de la règle 11 — nommer l'élément qu'on
modélise — commise dans l'outil qui sert à l'éviter.

**Et elle se valide sur ce qu'on savait déjà** : elle retrouve la pastille du rail à 4,07 sur
les 28, et le numéro d'un trait fait à 4,42 sur **une seule** combinaison, aster en jour,
exactement la mesure faite à la main. Ces deux-là sont dans `VERIF_TOLERES` avec leur raison :
un écart toléré doit rester affiché, sinon il devient un oubli.

**Sept spécimens qu'elle a signalés le 12 décembre 2026, dont personne n'avait pris la
mesure** : `.say` 2,37 · `.carte-genre` 2,52 · `.btn.red` 2,70 · `.btn` 3,00 · `.btn.green`
3,21 · le texte secondaire du rappel de sauvegarde 3,65 · le nom du thème sur une tuile `su`
4,23. Design les a tous remesurés à la main avant d'y toucher ; quatre tombaient au centième.

**Trois corrigés le jour même.** `.btn.red` et `.btn.green` héritaient de `.btn` son encre
`--sur-accent`, réglée thème par thème pour l'accent du thème et posée sur `--red` et
`--green`, qui ne changent jamais. **Un fond constant veut une encre constante** —
`.btn.gold` le faisait déjà trois lignes plus haut, l'idiome existait et n'avait pas été
suivi. Le blanc ne passait pas brut, alors le fond est assombri de 6 % sur le rouge et de
15 % sur le vert : **4,54 et 4,57**, plats sur les 28, contre 2,70 et 3,21. `--red` et
`--green` eux-mêmes ne bougent pas, ils servent ailleurs en teinte et en bordure où ils
passaient déjà. Et `.say` était la règle 7 à la lettre, `--accent` sur `--accent-soft` : même
réponse que les pastilles, fond coloré et encre ordinaire, **9,29 à 14,44**.

12. **Un chiffre plat est l'indice d'une faute quand le fond dépend du thème, et l'indice
    d'une justesse quand il n'en dépend pas.** Le README avait écrit « 4,27 partout, signature
    d'une règle qui ne connaît ni le thème ni le mode » comme si la platitude était en soi le
    symptôme. Elle ne l'est que rapportée au fond : le rouge à 4,54 sur les vingt-huit est
    plat parce que `--red` est constant, et c'est exactement ce qu'on veut.

**Et le faux positif de l'outil a eu son symétrique à la main, une heure après.** Le spécimen
de `.carte-genre` que Design a mesuré de son côté n'avait pas de fond peint : elle a comparé
l'encre à `rgba(0,0,0,0)` et trouvé 3,24 là où la page donne 2,52. C'est la page qui a raison
— elle remonte chercher la surface réellement peinte — et c'est la règle 11 commise dans
l'autre sens que la mienne. Un outil qui tourne sur de vrais éléments bat une mesure à la main
sur un élément reconstruit, et c'est à peu près tout l'argument pour l'avoir écrit.

**Le bouton principal, corrigé le même jour sur décision de la lectrice.** `.btn` tombait à
3,00 sur Nuit de Shanghai et 3,99 sur Jade. Ce n'était pas la famille des deux autres
boutons : `--sur-accent` **est** l'encre juste pour l'accent, elle était seulement mal réglée
— ces deux thèmes-là n'en déclaraient aucune et héritaient du `#fff` de `:root`, posé sur un
accent de valeur moyenne. Or cinq thèmes ont déjà leur encre sombre propre (`glycine`,
`prunier`, `feux`, `brume`, `aster`) : l'idiome existait, ces deux-là ne l'avaient pas suivi.
Jade reçoit `#06160f`, Nuit de Shanghai `#3a1a0a` — deux valeurs de palette, la clarté seule,
dans la teinte de leur accent. **`.btn` passe de 3,00 à 4,57 au pire sur les 28.** Et comme
`--sur-accent` sert aussi l'icône du rail, les tuiles de mémoire, les onglets, les numéros
d'ordre et `.btn.on`, la correction les suit (règle 9 : corriger une variable donne la liste
de ses usages).

15. **Quand une valeur manque, regarder si les voisins en ont une avant d'en inventer une.**
    Deux fois dans la même journée, la correction juste était déjà écrite ailleurs dans le
    fichier : `.btn.gold` portait l'encre constante que `.btn.red` et `.btn.green` auraient dû
    avoir, et cinq thèmes déclaraient le `--sur-accent` sombre qui manquait à Jade et à Nuit
    de Shanghai. Dans les deux cas, ce n'était pas une valeur à trouver mais un idiome à
    suivre.

16. **« Le minimum qui passe » se mesure sur les surfaces qu'on connaît, et interdit en
    silence toutes celles qu'on ajoutera.** `--muted` a été réglé au plus juste sur les fonds
    nus — c'était la consigne, et elle était raisonnable. Conséquence qu'on n'a pas vue en la
    prenant : il ne reste **aucune marge** pour une teinte posée par-dessus. Design a cherché
    à quel pourcentage une teinte redevient acceptable, et la réponse est : aucun au-dessus de
    1 %. Nos teintes à 7 et 10 % sont pourtant modestes et elles suffisent au dessin. À 4,8 au
    lieu de 4,5, les deux écarts qui ont suivi n'existeraient pas. On ne refait pas les gris —
    la douceur a été choisie en connaissance de cause — mais un seuil pris au ras du minimum
    est une dette qu'on découvre à la teinte suivante.

**Le texte secondaire du rappel de sauvegarde, corrigé** (`73a29f5`) : il prend l'encre
pleine, **4,71 à 15,54**, et pas faute de mieux. C'est l'encart qui avertit que toute la
progression tient dans un navigateur et nulle part ailleurs ; le registre secondaire était le
mauvais choix au départ, et le corps du texte suffit à tenir la hiérarchie.

**L'étiquette d'exercice, tranchée par la lectrice** (`397cc84`, v53) : `.carte-genre` passe
de `--accent` à `--muted`, **2,52 → 4,54, zéro recalée**. C'est l'étiquette en majuscules
au-dessus de chaque question — « À l'oreille », « Du français au chinois », « Lequel des
deux ? », les types de questions HSK — donc la seule indication de ce qu'on attend d'elle sur
une carte. Trois sorties lui ont été proposées avec leurs chiffres : `--muted` 4,54 pour
garder le rang sans la couleur, `--encre` 5,48 pour la franchise, ou l'écart assumé. Elle a
pris le gris.

**État au 13 décembre 2026, mesuré et non supposé : 29 spécimens × 28 combinaisons = 812
mesures, aucun spécimen sous le seuil.** Il reste trois écarts, tous décidés et inscrits dans
`VERIF_TOLERES` avec leur raison : la pastille du rail à 4,07, l'étiquette du dictionnaire à
4,23, le numéro d'un trait fait contre son halo à 4,42. Côté mécanismes, les quinze épreuves
passent, neuf écritures refusées, progression intacte.

17. **Refaire le calcul de l'autre avant de s'en servir.** Sur la dernière série, la
    contre-mesure a rattrapé trois choses sur quatre : un `.carte-genre` à 3,24 mesuré contre
    un fond transparent, un `.btn` relu à 3,00 sur une feuille périmée faute d'avoir vidé le
    cache, et la description entière d'un élément, conclue depuis le nom de sa classe sans
    ouvrir les fichiers qui l'emploient — avec le conseil inverse du bon qui en découlait.
    Aucune des trois n'était une négligence ; toutes les trois auraient produit une correction
    plausible et fausse. C'est la seule des dix-sept règles qui ne porte pas sur ce qu'on
    mesure mais sur qui mesure, et c'est celle qui a le plus servi.

**Les deux qui restaient** sont des choix de dessin autant que des mesures. Le nom du thème sous
un mot su (4,23 sur brume, 4,40 sur aster, deux combinaisons sur 28) est **assumé et inscrit
comme tel** dans `VERIF_TOLERES` : c'est une étiquette de catégorie, et lui donner l'encre
pleine la mettrait au niveau du mot, qui est ce qu'on vient lire. Reste `.carte-genre` à
2,52 — le seul des sept qu'on ne puisse pas corriger sans changer le dessin, puisque c'est
l'accent employé comme couleur de texte et que toute correction lui retire sa couleur.

La table du relevé n'a pas de CSS : c'est volontaire, on n'habille pas une page d'outil dans
la feuille du site.

### La treizième règle, et ce qu'elle réclame

13. **Une panne qui n'a pas de symptôme ne sera pas cherchée.** Le quiz donnait ses XP,
    affichait ses bonnes réponses, félicitait à la fin : tout ce qui se voit marchait. Seul ce
    qui ne se voit pas — l'avancement des boîtes de révision — était mort, et depuis le début.
    Les douze autres règles disent comment vérifier ce qu'on regarde ; celle-ci dit qu'il faut
    aussi vérifier ce que personne ne regarde. Elle n'a pas été trouvée en cherchant : elle est
    tombée en branchant autre chose dessus.

D'où **`#/eprouver`**, l'autre page d'outil : quinze épreuves sur ce que le site fait et qui
ne se voit pas. La boîte qui monte d'un cran après une bonne réponse et retombe à zéro après
une faute, le délai qui suit la boîte, les 4 XP et le 1 XP, la faute comptée dans `S.erreurs`,
un mot jamais vu qui doit être dû, les confusions qui s'écrivent et s'effacent, aucune carte
hors des mots rencontrés, la série qui retombe à zéro quand le dernier jour travaillé n'est
ni aujourd'hui ni hier.

**Elle appelle le vrai code**, `noter()` et pas une imitation — on sait ce que vaut une
imitation depuis `.memo-case.paire`. Ce qui posait un problème : `noter()` écrit dans `S` puis
appelle `save()`, et un contrôle qui peut abîmer des mois de progression n'est pas un
contrôle. `save` est une constante, donc irremplaçable — mais ce n'est pas là qu'il faut se
mettre. **Son seul effet extérieur est un `setItem` sur `KEY`, et `Storage.prototype.setItem`
se remplace**, le temps du contrôle, rendu dans un `finally`. Trois choses rendent ça propre :
le `try/catch` de `save()` avale tout, donc une écriture refusée ne casse rien et la fonction
repart comme si elle avait écrit ; `noter()` mute `S` **avant** d'appeler `save()`, donc on
observe la vraie boîte bouger dans le vrai état ; et refuser l'écriture vaut mieux que
sauvegarder puis restaurer, qui n'est pas atomique — ici il n'y a rien à restaurer. Le filtre
porte sur `KEY` seule, parce que `parcours.js` écrit dans `sessionStorage`, qui partage le
même prototype. La mémoire est rendue à la fin, sinon un `save()` déclenché plus tard par un
clic figerait sur le disque l'état laissé par les épreuves. Relevé de la page : **neuf
écritures refusées, progression enregistrée intacte.**

**La condition d'origine est gardée quand même, pour une autre raison que celle qu'on
croyait.** Elle ne protège plus la progression — l'interception le fait mieux et sans dépendre
de l'adresse. Elle garde le cas que l'interception ne verrait pas : une épreuve ajoutée plus
tard qui écrirait par un autre chemin que `save()`. La page refuse donc de tourner ailleurs
que sur `127.0.0.1`, et sur le site publié elle ne fait rien d'autre que l'expliquer. Deux
protections de natures différentes valent mieux que deux fois la même.

**Et la première épreuve écrite était fausse.** J'attendais qu'une faute rende la carte due
*le jour même* : la page a dit non, et c'est le code qui avait raison. `noter()` pose toujours
`addDays(BOITES[c.box])`, donc une faute la ramène **demain**, pas tout de suite. L'invariant
juste n'est pas « elle est due » mais « le délai suit la boîte » — ce qui n'était écrit nulle
part, et qu'on ne sait maintenant que parce qu'une épreuve s'est trompée à voix haute.

14. **Lister les fichiers avant de nommer le sien.** Cette page devait s'appeler
    `temoins.js`. Or `temoins.js` existe : c'est le contenu entier de 《十一楼》, six voix et
    dix-huit chapitres, 78 765 octets chargés par `enqueter.js`. Dans un projet qui tient par
    « un fichier par domaine, le nom dit le domaine », le nom juste pour une idée neuve est
    précisément celui qu'un autre domaine a déjà pris : `temoins`, `verifier`, `cartes`,
    `progres` sont tous des mots que ce site emploie déjà pour autre chose. D'où `eprouver.js`.

    Et le corollaire, qui est le plus utile des deux : **ce n'est pas un raisonnement qui a
    sauvé le roman, c'est un garde-fou d'outil.** Le nom était choisi, l'écriture lancée ; seul
    le refus de remplacer un fichier qu'on n'a pas lu a arrêté le geste. Donc la règle n'est
    pas « mieux réfléchir au nom », qui n'aurait rien changé puisque j'y avais réfléchi, c'est
    de lister d'abord — et de se méfier de toute automatisation qui écrase sans garde-fou,
    `sed -i` et `>` compris.

## Ce qui pourrait venir ensuite

- Taper ce qu'on a entendu au lieu de choisir entre trois réponses. Trois réponses, on peut
  les deviner ; un numéro de porte à écrire, non.
