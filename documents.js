'use strict';
/* ============ Dans la vraie vie ============
   Une recette, un billet de train, une carte de restaurant, un avis de colis : des documents
   écrits pour le site, mais dans la forme exacte de ceux qu'on rencontre, abréviations et
   chiffres compris. (Ils sont écrits ici, pas recopiés : un vrai texte appartient à quelqu'un.)
   On n'y comprend jamais tout, et ce n'est pas le but : il s'agit d'y trouver une information
   précise, ce que demandent les « tâches » à la fin de chaque document.

   Un document : { id, emoji, genre, titre, zh, py, ou,
                   blocs: [ { k, hz, py, fr } … ],
                   mots: [ [hz, py, fr] … ],
                   taches: [ { q, choix: [], bonne } … ] }

   Les sortes de blocs (k) :
     titre   la ligne de tête du document
     ligne   une ligne ordinaire, ou un intertitre
     item    un élément d'une liste : un ingrédient, une étape, un plat
     champ   une ligne « étiquette：valeur », séparée par le deux-points chinois ：
     bulle   un message, avec qui l'écrit (qui: 'elle' ou 'moi')
     note    une remarque du site, en français seulement (pas de chinois, pas de son)

   Le vocabulaire déjà connu du site et MOTS_COURANTS (histoires.js) n'a pas à être répété :
   mots ne contient que ce qui est propre au document. La lecture est dans lire.js. */

const DOCUMENTS = [
  {
    id: 'recette', emoji: '🍳', genre: 'Une recette',
    titre: 'Œufs brouillés aux tomates', zh: '番茄炒蛋', py: 'Fānqié chǎo dàn',
    ou: 'Sur une fiche recette, au dos d’un paquet, ou recopiée par une amie.',
    blocs: [
      { k: 'titre', hz: '番茄炒蛋', py: 'Fānqié chǎo dàn', fr: 'Œufs brouillés aux tomates' },
      { k: 'ligne', hz: '两人份，十分钟。', py: 'Liǎng rén fèn, shí fēnzhōng.', fr: 'Pour deux, dix minutes.' },
      { k: 'ligne', hz: '材料：', py: 'Cáiliào:', fr: 'Ingrédients :' },
      { k: 'item', hz: '番茄两个', py: 'fānqié liǎng ge', fr: 'deux tomates' },
      { k: 'item', hz: '鸡蛋三个', py: 'jīdàn sān ge', fr: 'trois œufs' },
      { k: 'item', hz: '糖一小勺', py: 'táng yì xiǎo sháo', fr: 'une petite cuillère de sucre' },
      { k: 'item', hz: '盐一点', py: 'yán yìdiǎn', fr: 'un peu de sel' },
      { k: 'item', hz: '葱一根', py: 'cōng yì gēn', fr: 'une tige de ciboule' },
      { k: 'ligne', hz: '做法：', py: 'Zuòfǎ:', fr: 'Préparation :' },
      { k: 'item', hz: '鸡蛋打散，加一点盐。', py: 'Jīdàn dǎsàn, jiā yìdiǎn yán.', fr: 'Battre les œufs, ajouter un peu de sel.' },
      { k: 'item', hz: '热油，炒鸡蛋三十秒，盛出来。', py: 'Rè yóu, chǎo jīdàn sānshí miǎo, chéng chūlái.', fr: 'Huile bien chaude, faire revenir les œufs trente secondes, les retirer.' },
      { k: 'item', hz: '番茄切块，炒两分钟，加糖。', py: 'Fānqié qiē kuài, chǎo liǎng fēnzhōng, jiā táng.', fr: 'Couper les tomates en morceaux, les faire revenir deux minutes, ajouter le sucre.' },
      { k: 'item', hz: '放鸡蛋，一起炒一分钟。', py: 'Fàng jīdàn, yìqǐ chǎo yì fēnzhōng.', fr: 'Remettre les œufs, faire sauter le tout une minute.' },
      { k: 'item', hz: '放葱，关火。', py: 'Fàng cōng, guān huǒ.', fr: 'Ajouter la ciboule, éteindre le feu.' },
      { k: 'note', fr: 'Le sucre n’est pas une faute de frappe : il enlève l’acidité de la tomate. C’est le plat que tout le monde sait faire en Chine, celui qu’on apprend en premier.' },
    ],
    mots: [
      ['番茄', 'fānqié', 'tomate'], ['炒', 'chǎo', 'faire sauter'], ['鸡蛋', 'jīdàn', 'œuf'],
      ['炒蛋', 'chǎo dàn', 'œufs brouillés'], ['放', 'fàng', 'mettre, poser'],
      ['材料', 'cáiliào', 'ingrédients'], ['做法', 'zuòfǎ', 'préparation, façon de faire'],
      ['糖', 'táng', 'sucre'], ['盐', 'yán', 'sel'], ['葱', 'cōng', 'ciboule'],
      ['勺', 'sháo', 'cuillère'], ['根', 'gēn', 'classificateur : tiges'],
      ['份', 'fèn', 'part, portion'], ['分钟', 'fēnzhōng', 'minute'], ['秒', 'miǎo', 'seconde'],
      ['打散', 'dǎsàn', 'battre (des œufs)'], ['加', 'jiā', 'ajouter'], ['油', 'yóu', 'huile'],
      ['盛出来', 'chéng chūlái', 'retirer (de la poêle)'], ['切', 'qiē', 'couper'],
      ['块', 'kuài', 'morceau'], ['关火', 'guān huǒ', 'éteindre le feu'],
    ],
    taches: [
      { q: 'Combien de temps en tout ?', choix: ['十分钟 — dix minutes', '三十秒 — trente secondes', '两分钟 — deux minutes'], bonne: 0 },
      { q: 'Qu’est-ce qu’on met dans les œufs avant de les cuire ?', choix: ['一点盐 — un peu de sel', '糖 — du sucre', '葱 — de la ciboule'], bonne: 0 },
      { q: 'Et en tout dernier ?', choix: ['放葱，关火 — la ciboule, puis on éteint', '炒鸡蛋 — on fait revenir les œufs', '番茄切块 — on coupe les tomates'], bonne: 0 },
    ],
  },
  {
    id: 'billet', emoji: '🚄', genre: 'Un billet de train',
    titre: 'Pékin – Shanghai', zh: '高铁车票', py: 'Gāotiě chēpiào',
    ou: 'Sur le téléphone après l’achat, ou imprimé au guichet de la gare.',
    blocs: [
      { k: 'titre', hz: '高铁车票', py: 'Gāotiě chēpiào', fr: 'Billet de train à grande vitesse' },
      { k: 'champ', hz: '车次：G103', py: 'chēcì: G103', fr: 'Numéro de train : G103' },
      { k: 'champ', hz: '出发：北京南 07:00', py: 'chūfā: Běijīng Nán 07:00', fr: 'Départ : Pékin-Sud, 7 h 00' },
      { k: 'champ', hz: '到达：上海虹桥 11:29', py: 'dàodá: Shànghǎi Hóngqiáo 11:29', fr: 'Arrivée : Shanghai-Hongqiao, 11 h 29' },
      { k: 'champ', hz: '座位：08车 12F', py: 'zuòwèi: 08 chē 12F', fr: 'Place : voiture 8, siège 12F' },
      { k: 'champ', hz: '票价：553元', py: 'piàojià: 553 yuán', fr: 'Prix : 553 yuans' },
      { k: 'champ', hz: '检票口：B12', py: 'jiǎnpiàokǒu: B12', fr: 'Contrôle : porte B12' },
      { k: 'ligne', hz: '请提前三十分钟到站。', py: 'Qǐng tíqián sānshí fēnzhōng dào zhàn.', fr: 'Présentez-vous à la gare trente minutes à l’avance.' },
      { k: 'note', fr: 'Les grandes villes ont plusieurs gares, nommées par leur côté : 北京南, c’est Pékin-Sud. Et 车 derrière un chiffre, c’est le numéro de la voiture — 08车, voiture 8.' },
    ],
    mots: [
      ['高铁', 'gāotiě', 'train à grande vitesse'], ['车票', 'chēpiào', 'billet'],
      ['车次', 'chēcì', 'numéro de train'], ['出发', 'chūfā', 'départ, partir'],
      ['到达', 'dàodá', 'arrivée, arriver'], ['座位', 'zuòwèi', 'place, siège'],
      ['票价', 'piàojià', 'prix du billet'], ['检票口', 'jiǎnpiàokǒu', 'portillon de contrôle'],
      ['提前', 'tíqián', 'à l’avance'], ['站', 'zhàn', 'gare, station'], ['南', 'nán', 'sud'],
      ['上海', 'Shànghǎi', 'Shanghai'], ['虹桥', 'Hóngqiáo', 'Hongqiao (le quartier de la gare, à Shanghai)'],
      ['车', 'chē', 'voiture (d’un train) ; véhicule'],
    ],
    taches: [
      { q: 'À quelle heure part le train ?', choix: ['07:00 — sept heures', '11:29 — onze heures vingt-neuf', '12:00 — midi'], bonne: 0 },
      { q: 'Dans quelle voiture ?', choix: ['08车 — la voiture 8', '12F — la voiture 12', 'B12 — la voiture B'], bonne: 0 },
      { q: 'Combien de temps avant faut-il être à la gare ?', choix: ['三十分钟 — trente minutes', '十分钟 — dix minutes', '一分钟 — une minute'], bonne: 0 },
    ],
  },
  {
    id: 'menu', emoji: '🍜', genre: 'Une carte de restaurant',
    titre: 'Le menu du jour', zh: '今日菜单', py: 'Jīnrì càidān',
    ou: 'Plastifiée sur la table, ou collée au mur au-dessus de la caisse.',
    blocs: [
      { k: 'titre', hz: '今日菜单', py: 'Jīnrì càidān', fr: 'Le menu du jour' },
      { k: 'ligne', hz: '热菜', py: 'Rè cài', fr: 'Plats chauds' },
      { k: 'item', hz: '宫保鸡丁 38元', py: 'gōngbǎo jīdīng 38 yuán', fr: 'poulet kung pao — 38 yuans' },
      { k: 'item', hz: '麻婆豆腐 28元（辣）', py: 'mápó dòufu 28 yuán (là)', fr: 'tofu mapo — 28 yuans (piquant)' },
      { k: 'item', hz: '番茄炒蛋 22元', py: 'fānqié chǎo dàn 22 yuán', fr: 'œufs brouillés aux tomates — 22 yuans' },
      { k: 'item', hz: '清炒时蔬 18元（素）', py: 'qīng chǎo shíshū 18 yuán (sù)', fr: 'légumes de saison sautés — 18 yuans (sans viande)' },
      { k: 'ligne', hz: '主食', py: 'Zhǔshí', fr: 'Riz et nouilles' },
      { k: 'item', hz: '米饭 3元一碗', py: 'mǐfàn 3 yuán yì wǎn', fr: 'riz — 3 yuans le bol' },
      { k: 'item', hz: '牛肉面 26元', py: 'niúròu miàn 26 yuán', fr: 'nouilles au bœuf — 26 yuans' },
      { k: 'ligne', hz: '饮料', py: 'Yǐnliào', fr: 'Boissons' },
      { k: 'item', hz: '茶 免费', py: 'chá miǎnfèi', fr: 'thé — gratuit' },
      { k: 'item', hz: '啤酒 10元', py: 'píjiǔ 10 yuán', fr: 'bière — 10 yuans' },
      { k: 'note', fr: '辣 (piquant) et 素 (sans viande) sont les deux caractères qui sauvent un repas. Ils sont presque toujours entre parenthèses, à côté du prix.' },
    ],
    mots: [
      ['菜单', 'càidān', 'menu, carte'], ['今日', 'jīnrì', 'aujourd’hui (écrit)'],
      ['热菜', 'rè cài', 'plats chauds'], ['主食', 'zhǔshí', 'l’accompagnement de base (riz, nouilles)'],
      ['饮料', 'yǐnliào', 'boisson'], ['辣', 'là', 'piquant'], ['素', 'sù', 'sans viande, végétarien'],
      ['免费', 'miǎnfèi', 'gratuit'], ['碗', 'wǎn', 'bol'], ['元', 'yuán', 'yuan (écrit)'],
      ['宫保鸡丁', 'gōngbǎo jīdīng', 'poulet kung pao'], ['麻婆豆腐', 'mápó dòufu', 'tofu mapo'],
      ['清炒时蔬', 'qīng chǎo shíshū', 'légumes de saison sautés'], ['米饭', 'mǐfàn', 'riz cuit'],
      ['番茄炒蛋', 'fānqié chǎo dàn', 'œufs brouillés aux tomates'],
      ['牛肉面', 'niúròu miàn', 'nouilles au bœuf'],
    ],
    taches: [
      { q: 'Quel plat n’a pas de viande ?', choix: ['清炒时蔬 — les légumes de saison', '宫保鸡丁 — le poulet kung pao', '牛肉面 — les nouilles au bœuf'], bonne: 0 },
      { q: 'Lequel est piquant ?', choix: ['麻婆豆腐 — le tofu mapo', '番茄炒蛋 — les œufs aux tomates', '米饭 — le riz'], bonne: 0 },
      { q: 'Combien coûte un bol de riz ?', choix: ['3元 — trois yuans', '18元 — dix-huit yuans', '26元 — vingt-six yuans'], bonne: 0 },
    ],
  },
  {
    id: 'naicha', emoji: '🧋', genre: 'Le panneau d’un bubble tea',
    titre: 'Commander un thé au lait', zh: '珍珠奶茶', py: 'Zhēnzhū nǎichá',
    ou: 'Au-dessus du comptoir, ou sur l’écran où l’on commande soi-même.',
    blocs: [
      { k: 'titre', hz: '珍珠奶茶', py: 'Zhēnzhū nǎichá', fr: 'Thé au lait aux perles' },
      { k: 'ligne', hz: '中杯 16元，大杯 19元', py: 'Zhōng bēi 16 yuán, dà bēi 19 yuán', fr: 'Moyen 16 yuans, grand 19 yuans' },
      { k: 'ligne', hz: '糖度：', py: 'Tángdù:', fr: 'Sucre :' },
      { k: 'item', hz: '全糖、七分糖、半糖、三分糖、无糖', py: 'quán táng, qī fēn táng, bàn táng, sān fēn táng, wú táng', fr: 'normal, 70 %, moitié, 30 %, sans sucre' },
      { k: 'ligne', hz: '冰量：', py: 'Bīng liàng:', fr: 'Glace :' },
      { k: 'item', hz: '正常冰、少冰、去冰、热饮', py: 'zhèngcháng bīng, shǎo bīng, qù bīng, rè yǐn', fr: 'normale, peu de glace, sans glace, chaud' },
      { k: 'ligne', hz: '加珍珠 +3元', py: 'Jiā zhēnzhū +3 yuán', fr: 'Perles en supplément : 3 yuans' },
      { k: 'note', fr: 'On commande d’une traite, toujours dans cet ordre : taille, sucre, glace. « 中杯，半糖，少冰 » suffit, et personne ne vous demandera rien de plus.' },
    ],
    mots: [
      ['珍珠', 'zhēnzhū', 'perle (de tapioca)'], ['奶茶', 'nǎichá', 'thé au lait'],
      ['中杯', 'zhōng bēi', 'taille moyenne'], ['大杯', 'dà bēi', 'grande taille'],
      ['加', 'jiā', 'ajouter'],
      ['糖度', 'tángdù', 'niveau de sucre'], ['全', 'quán', 'entier, complet'],
      ['分', 'fēn', 'dixième, part'], ['无', 'wú', 'sans'], ['冰', 'bīng', 'glace'],
      ['量', 'liàng', 'quantité'], ['正常', 'zhèngcháng', 'normal'], ['少', 'shǎo', 'peu de'],
      ['去', 'qù', 'enlever ; aller'], ['热饮', 'rè yǐn', 'boisson chaude'], ['糖', 'táng', 'sucre'],
    ],
    taches: [
      { q: 'Comment demander moitié sucre ?', choix: ['半糖', '无糖', '全糖'], bonne: 0 },
      { q: '« 去冰 », qu’est-ce que ça veut dire ?', choix: ['sans glace', 'peu de glace', 'une boisson chaude'], bonne: 0 },
      { q: 'Un grand, avec des perles : combien ?', choix: ['22元 — 19 + 3', '19元', '16元'], bonne: 0 },
    ],
  },
  {
    id: 'messages', emoji: '💬', genre: 'Des messages sur le téléphone',
    titre: 'On se voit quand ?', zh: '几点见', py: 'Jǐ diǎn jiàn',
    ou: 'Sur WeChat, l’application où se passe à peu près toute la vie en Chine.',
    blocs: [
      { k: 'bulle', qui: 'elle', hz: '明天去看电影吗？', py: 'Míngtiān qù kàn diànyǐng ma?', fr: 'On va au cinéma demain ?' },
      { k: 'bulle', qui: 'moi', hz: '好啊，几点？', py: 'Hǎo a, jǐ diǎn?', fr: 'D’accord, à quelle heure ?' },
      { k: 'bulle', qui: 'elle', hz: '七点的那场。', py: 'Qī diǎn de nà chǎng.', fr: 'La séance de sept heures.' },
      { k: 'bulle', qui: 'moi', hz: '我七点下班，来不及。', py: 'Wǒ qī diǎn xiàbān, lái bu jí.', fr: 'Je finis à sept heures, je n’y arriverai pas.' },
      { k: 'bulle', qui: 'elle', hz: '那九点半的呢？', py: 'Nà jiǔ diǎn bàn de ne?', fr: 'Et celle de neuf heures et demie ?' },
      { k: 'bulle', qui: 'moi', hz: '可以！在哪儿见？', py: 'Kěyǐ! Zài nǎr jiàn?', fr: 'Ça marche ! On se retrouve où ?' },
      { k: 'bulle', qui: 'elle', hz: '电影院门口，九点二十。', py: 'Diànyǐngyuàn ménkǒu, jiǔ diǎn èrshí.', fr: 'Devant le cinéma, à neuf heures vingt.' },
      { k: 'bulle', qui: 'moi', hz: '好，明天见。', py: 'Hǎo, míngtiān jiàn.', fr: 'D’accord, à demain.' },
      { k: 'note', fr: '来不及 : « je n’y arriverai pas à temps ». Son contraire se dit 来得及 — on a le temps. Les deux s’emploient tout le temps, et on les reconnaît à leur petit 不 ou 得 au milieu.' },
    ],
    mots: [
      ['电影', 'diànyǐng', 'film'], ['电影院', 'diànyǐngyuàn', 'cinéma'],
      ['场', 'chǎng', 'séance'], ['下班', 'xiàbān', 'finir le travail'],
      ['来不及', 'lái bu jí', 'ne pas avoir le temps d’y arriver'],
      ['可以', 'kěyǐ', 'ça marche ; pouvoir'], ['见', 'jiàn', 'se retrouver, voir'],
      ['呢', 'ne', 'particule : et… ?'], ['啊', 'a', 'particule : ton adouci'],
    ],
    taches: [
      { q: 'À quelle heure est la séance, finalement ?', choix: ['九点半 — neuf heures et demie', '七点 — sept heures', '九点二十 — neuf heures vingt'], bonne: 0 },
      { q: 'Où se retrouvent-elles ?', choix: ['电影院门口 — devant le cinéma', '在家 — à la maison', '在车站 — à la gare'], bonne: 0 },
      { q: 'Pourquoi pas sept heures ?', choix: ['她七点下班 — elle finit le travail à sept heures', 'elle n’aime pas ce film', 'le cinéma est fermé'], bonne: 0 },
    ],
  },
  {
    id: 'meteo', emoji: '🌦️', genre: 'Le bulletin météo',
    titre: 'La météo de Pékin', zh: '北京天气', py: 'Běijīng tiānqì',
    ou: 'Sur le téléphone au réveil, ou en bandeau au bas de l’écran de télévision.',
    blocs: [
      { k: 'titre', hz: '北京 今天', py: 'Běijīng jīntiān', fr: 'Pékin, aujourd’hui' },
      { k: 'ligne', hz: '多云转晴，12度到22度', py: 'Duō yún zhuǎn qíng, 12 dù dào 22 dù', fr: 'Nuageux puis dégagé, de 12 à 22 degrés' },
      { k: 'champ', hz: '风：东北风三级', py: 'fēng: dōngběi fēng sān jí', fr: 'Vent : de nord-est, force 3' },
      { k: 'champ', hz: '空气质量：良', py: 'kōngqì zhìliàng: liáng', fr: 'Qualité de l’air : correcte' },
      { k: 'ligne', hz: '明天：小雨，10度到16度，记得带伞。', py: 'Míngtiān: xiǎo yǔ, 10 dù dào 16 dù, jìde dài sǎn.', fr: 'Demain : petite pluie, de 10 à 16 degrés, pensez au parapluie.' },
      { k: 'note', fr: '转 marque le changement : 多云转晴, « nuageux qui tourne au beau ». Et 良 veut dire « correct » — c’est la note du milieu, entre 优 (excellent) et 差 (mauvais).' },
    ],
    mots: [
      ['天气', 'tiānqì', 'le temps qu’il fait'], ['多云', 'duō yún', 'nuageux'],
      ['转', 'zhuǎn', 'tourner, passer à'], ['晴', 'qíng', 'dégagé, ensoleillé'],
      ['度', 'dù', 'degré'], ['风', 'fēng', 'vent'], ['东北', 'dōngběi', 'nord-est'],
      ['级', 'jí', 'niveau, force'], ['空气', 'kōngqì', 'l’air'], ['质量', 'zhìliàng', 'qualité'],
      ['良', 'liáng', 'correct, passable'], ['小雨', 'xiǎo yǔ', 'petite pluie'],
      ['记得', 'jìde', 'ne pas oublier de'], ['带', 'dài', 'emporter'], ['伞', 'sǎn', 'parapluie'],
    ],
    taches: [
      { q: 'Quel temps fera-t-il demain ?', choix: ['小雨 — une petite pluie', '晴 — du soleil', '多云 — nuageux'], bonne: 0 },
      { q: 'Que faut-il emporter demain ?', choix: ['伞 — un parapluie', '水 — de l’eau', '书 — un livre'], bonne: 0 },
      { q: 'Quelle température au plus chaud, aujourd’hui ?', choix: ['22度', '12度', '16度'], bonne: 0 },
    ],
  },
  {
    id: 'location', emoji: '🏠', genre: 'Une petite annonce',
    titre: 'Un appartement à louer', zh: '出租', py: 'Chūzū',
    ou: 'Sur une appli de location, ou affichée à la vitrine d’une agence.',
    blocs: [
      { k: 'titre', hz: '出租', py: 'Chūzū', fr: 'À louer' },
      { k: 'champ', hz: '房型：两室一厅', py: 'fángxíng: liǎng shì yì tīng', fr: 'Type : deux chambres, un séjour' },
      { k: 'champ', hz: '面积：85平米', py: 'miànjī: 85 píngmǐ', fr: 'Surface : 85 m²' },
      { k: 'champ', hz: '楼层：6楼，有电梯', py: 'lóucéng: 6 lóu, yǒu diàntī', fr: 'Étage : 6e, avec ascenseur' },
      { k: 'champ', hz: '朝向：朝南', py: 'cháoxiàng: cháo nán', fr: 'Orientation : plein sud' },
      { k: 'champ', hz: '租金：6500元一个月', py: 'zūjīn: 6500 yuán yí ge yuè', fr: 'Loyer : 6 500 yuans par mois' },
      { k: 'champ', hz: '交通：近地铁十号线', py: 'jiāotōng: jìn dìtiě shí hào xiàn', fr: 'Transports : près de la ligne 10 du métro' },
      { k: 'ligne', hz: '看房请打电话：138****5678', py: 'Kàn fáng qǐng dǎ diànhuà: 138****5678', fr: 'Pour visiter, appelez le 138****5678' },
      { k: 'note', fr: '朝南, plein sud, se paie : c’est le côté qui a le soleil toute la journée, et la première chose qu’on regarde. 两室一厅 compte les chambres et le séjour — la cuisine et la salle de bains ne comptent pas.' },
    ],
    mots: [
      ['出租', 'chūzū', 'louer, à louer'], ['房型', 'fángxíng', 'type de logement'],
      ['室', 'shì', 'chambre'], ['厅', 'tīng', 'séjour'], ['面积', 'miànjī', 'surface'],
      ['平米', 'píngmǐ', 'mètre carré'], ['楼层', 'lóucéng', 'étage'], ['电梯', 'diàntī', 'ascenseur'],
      ['朝向', 'cháoxiàng', 'orientation'], ['朝南', 'cháo nán', 'plein sud'],
      ['租金', 'zūjīn', 'loyer'], ['交通', 'jiāotōng', 'transports'], ['近', 'jìn', 'près de'],
      ['地铁', 'dìtiě', 'métro'], ['号线', 'hào xiàn', 'ligne (de métro)'],
      ['看房', 'kàn fáng', 'visiter un logement'], ['打电话', 'dǎ diànhuà', 'téléphoner'],
    ],
    taches: [
      { q: 'Combien de chambres ?', choix: ['两室 — deux', '一室 — une', '三室 — trois'], bonne: 0 },
      { q: 'Combien coûte le loyer ?', choix: ['6500元一个月 — 6 500 yuans par mois', '85元 — 85 yuans', '10元 — 10 yuans'], bonne: 0 },
      { q: 'Qu’est-ce que l’annonce dit des transports ?', choix: ['近地铁 — c’est près du métro', '有电梯 — il y a un ascenseur', '朝南 — c’est plein sud'], bonne: 0 },
    ],
  },
  {
    id: 'colis', emoji: '📦', genre: 'Un avis de colis',
    titre: 'Votre colis est arrivé', zh: '快递到了', py: 'Kuàidì dào le',
    ou: 'En message sur le téléphone, dès que le livreur dépose le colis au casier.',
    blocs: [
      { k: 'titre', hz: '您的快递已到', py: 'Nín de kuàidì yǐ dào', fr: 'Votre colis est arrivé' },
      { k: 'champ', hz: '收件人：王丽', py: 'shōujiànrén: Wáng Lì', fr: 'Destinataire : Wang Li' },
      { k: 'champ', hz: '电话：138****5678', py: 'diànhuà: 138****5678', fr: 'Téléphone : 138****5678' },
      { k: 'champ', hz: '地址：幸福路18号楼3单元502', py: 'dìzhǐ: Xìngfú Lù 18 hào lóu 3 dānyuán 502', fr: 'Adresse : rue du Bonheur, bâtiment 18, cage 3, appartement 502' },
      { k: 'champ', hz: '取件码：8-2-3047', py: 'qǔjiànmǎ: 8-2-3047', fr: 'Code de retrait : 8-2-3047' },
      { k: 'ligne', hz: '快递柜在小区东门，二十四小时都可以取。', py: 'Kuàidì guì zài xiǎoqū dōng mén, èrshísì xiǎoshí dōu kěyǐ qǔ.', fr: 'Le casier est à la porte est de la résidence, accessible vingt-quatre heures sur vingt-quatre.' },
      { k: 'ligne', hz: '请在三天内取件。', py: 'Qǐng zài sān tiān nèi qǔ jiàn.', fr: 'Merci de retirer le colis sous trois jours.' },
      { k: 'note', fr: '取件码, le code de retrait : c’est lui qu’on tape sur le casier, et sans lui il n’y a pas de colis. Les adresses chinoises vont du grand au petit — la rue, puis le bâtiment, puis la cage d’escalier, puis l’appartement.' },
    ],
    mots: [
      ['快递', 'kuàidì', 'colis, livraison express'], ['您', 'nín', 'vous (poli)'],
      ['王丽', 'Wáng Lì', 'Wang Li (un nom)'], ['取件', 'qǔ jiàn', 'retirer un colis'],
      ['已', 'yǐ', 'déjà'], ['收件人', 'shōujiànrén', 'destinataire'], ['地址', 'dìzhǐ', 'adresse'],
      ['号楼', 'hào lóu', 'bâtiment n°'], ['单元', 'dānyuán', 'cage d’escalier'],
      ['取件码', 'qǔjiànmǎ', 'code de retrait'], ['快递柜', 'kuàidì guì', 'casier à colis'],
      ['小区', 'xiǎoqū', 'résidence, ensemble d’immeubles'], ['东门', 'dōng mén', 'porte est'],
      ['取', 'qǔ', 'retirer, aller chercher'], ['内', 'nèi', 'dans (un délai)'],
      ['小时', 'xiǎoshí', 'heure (durée)'], ['幸福', 'xìngfú', 'bonheur'],
    ],
    taches: [
      { q: 'Où faut-il aller chercher le colis ?', choix: ['小区东门 — à la porte est de la résidence', '在家 — chez soi', '在车站 — à la gare'], bonne: 0 },
      { q: 'Dans quel délai ?', choix: ['三天内 — sous trois jours', '一天内 — sous un jour', '三个星期 — trois semaines'], bonne: 0 },
      { q: 'Quel est le code à taper sur le casier ?', choix: ['8-2-3047', '138****5678', '502'], bonne: 0 },
    ],
  },
];
