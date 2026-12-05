'use strict';
/* ============ À l'oreille : les annonces ============
   Les documents se lisent, ceux-là s'entendent. Un haut-parleur de gare, une voix dans un
   magasin, quelqu'un au téléphone : l'information passe une fois, et rien n'est écrit.
   C'est pour ça que la page ne montre jamais le chinois avant qu'on ait répondu — seulement
   le lieu, parce que dans la vraie vie on sait toujours où on est.

   Une annonce : { id, emoji, lieu, hz, py, fr,
                   q, choix: [], bonne,
                   mots: [ [hz, py, fr] … ],
                   note }

   Elles sont écrites pour le site, dans la forme exacte de celles qu'on entend — formules
   d'usage comprises. Les noms de rue et les numéros sont inventés.

   Comme pour les documents, `mots` ne contient que ce qui est propre à l'annonce : ce que
   plusieurs textes partagent vit dans MOTS_COURANTS (histoires.js). La page est ecouter.js. */

const ANNONCES = [
  {
    id: 'quai', emoji: '🚉', lieu: 'Dans le hall d’une gare',
    hz: '各位旅客请注意：开往上海的G103次列车在第七站台检票。',
    py: 'Gèwèi lǚkè qǐng zhùyì: kāiwǎng Shànghǎi de G103 cì lièchē zài dì-qī zhàntái jiǎnpiào.',
    fr: 'Avis aux voyageurs : le train G103 à destination de Shanghai est contrôlé au quai 7.',
    q: 'Où faut-il aller ?',
    choix: ['Au quai 7', 'Au quai 1', 'Au quai 3'], bonne: 0,
    mots: [
      ['各位', 'gèwèi', 'mesdames et messieurs'], 
      ['开往', 'kāiwǎng', 'à destination de (par la route, le rail)'],
      ['第', 'dì', '(fait un nombre ordinal : premier, deuxième…)'],
      ['站台', 'zhàntái', 'quai'], ['检票', 'jiǎnpiào', 'contrôler les billets'],
    ],
    note: 'Une gare chinoise n’annonce pas la voie, elle annonce où l’on contrôle les billets : 检票. Et 第 devant un chiffre en fait un rang — 第七, le septième.',
  },
  {
    id: 'retard', emoji: '🚉', lieu: 'Sur le quai, à la gare',
    hz: '开往西安的K1288次列车晚点四十分钟，请旅客在候车室等候。',
    py: 'Kāiwǎng Xī’ān de K1288 cì lièchē wǎndiǎn sìshí fēnzhōng, qǐng lǚkè zài hòuchēshì děnghòu.',
    fr: 'Le train K1288 à destination de Xi’an a quarante minutes de retard ; les voyageurs sont priés d’attendre en salle d’attente.',
    q: 'Combien de retard ?',
    choix: ['Quarante minutes', 'Quatorze minutes', 'Quatre minutes'], bonne: 0,
    mots: [
      ['晚点', 'wǎndiǎn', 'avoir du retard'], ['候车室', 'hòuchēshì', 'salle d’attente'],
      ['等候', 'děnghòu', 'attendre (soutenu)'],
    ],
    note: '四十 sìshí et 十四 shísì : quarante et quatorze. À l’oral, c’est la paire qui décide si on attend ou si on court.',
  },
  {
    id: 'embarquement', emoji: '✈️', lieu: 'Dans un aéroport',
    hz: '飞往成都的CZ3908次航班现在开始登机，请旅客到C07登机口。',
    py: 'Fēiwǎng Chéngdū de CZ3908 cì hángbān xiànzài kāishǐ dēngjī, qǐng lǚkè dào C07 dēngjīkǒu.',
    fr: 'L’embarquement du vol CZ3908 à destination de Chengdu commence ; présentez-vous porte C07.',
    q: 'Quelle porte ?',
    choix: ['La C07', 'La C17', 'La G07'], bonne: 0,
    mots: [
      ['飞往', 'fēiwǎng', 'à destination de (en avion)'], 
    ],
    note: 'Deux mots pour « à destination de », selon ce qui roule ou ce qui vole : 开往 pour un train, 飞往 pour un avion.',
  },
  {
    id: 'correspondance', emoji: '🚇', lieu: 'Dans une rame de métro',
    hz: '下一站，人民广场，可以换乘一号线和八号线。',
    py: 'Xià yí zhàn, Rénmín Guǎngchǎng, kěyǐ huànchéng yī hào xiàn hé bā hào xiàn.',
    fr: 'Prochaine station : place du Peuple. Correspondance avec les lignes 1 et 8.',
    q: 'Quelles correspondances ?',
    choix: ['Les lignes 1 et 8', 'Les lignes 1 et 18', 'La ligne 8 seulement'], bonne: 0,
    mots: [
      ['人民', 'rénmín', 'peuple'], ['广场', 'guǎngchǎng', 'place (publique)'],
      ['换乘', 'huànchéng', 'prendre une correspondance'], ['线', 'xiàn', 'ligne'],
    ],
    note: '换乘, mot à mot « changer et monter ». Les lignes se comptent avec 号线 : 八号线, la ligne 8.',
  },
  {
    id: 'bus', emoji: '🚌', lieu: 'Dans un bus',
    hz: '下一站，中山路。有下车的乘客请提前按铃。',
    py: 'Xià yí zhàn, Zhōngshān Lù. Yǒu xiàchē de chéngkè qǐng tíqián àn líng.',
    fr: 'Prochain arrêt : rue Zhongshan. Les passagers qui descendent sont priés de sonner à l’avance.',
    q: 'Que faut-il faire pour descendre ?',
    choix: ['Appuyer sur le bouton', 'Lever la main', 'Prévenir le chauffeur'], bonne: 0,
    mots: [
      ['乘客', 'chéngkè', 'passager'], ['下车', 'xiàchē', 'descendre (d’un véhicule)'],
      ['按', 'àn', 'appuyer'], ['铃', 'líng', 'sonnette'], ['中山路', 'Zhōngshān Lù', 'la rue Zhongshan'], 
    ],
    note: 'Dans un nom de rue, 路 se prononce comme le reste, sans pause : 中山路, « la rue Zhongshan ». Les bus annoncent la rue, pas le quartier.',
  },
  {
    id: 'fermeture', emoji: '🛒', lieu: 'Dans un supermarché',
    hz: '亲爱的顾客，本店将在十分钟后关门，请您尽快到收银台结账。',
    py: 'Qīn’ài de gùkè, běn diàn jiāng zài shí fēnzhōng hòu guānmén, qǐng nín jǐnkuài dào shōuyíntái jiézhàng.',
    fr: 'Chers clients, le magasin ferme dans dix minutes ; merci de passer en caisse au plus vite.',
    q: 'Dans combien de temps ferme le magasin ?',
    choix: ['Dix minutes', 'Quatre minutes', 'Une heure'], bonne: 0,
    mots: [
      ['亲爱的', 'qīn’ài de', 'cher, chère'], ['顾客', 'gùkè', 'client'],
      ['本店', 'běn diàn', 'ce magasin (le nôtre)'], ['将', 'jiāng', 'va (bientôt)'],
      ['关门', 'guānmén', 'fermer'], ['尽快', 'jǐnkuài', 'au plus vite'],
      ['收银台', 'shōuyíntái', 'caisse'], ['结账', 'jiézhàng', 'régler, payer l’addition'],
    ],
    note: '本 veut dire « celui-ci, le nôtre » dans la langue des commerces et des administrations : 本店, ce magasin ; 本次列车, ce train-ci.',
  },
  {
    id: 'promo', emoji: '🛒', lieu: 'Au rayon fruits d’un supermarché',
    hz: '水果区的苹果今天买二送一，只到晚上八点。',
    py: 'Shuǐguǒ qū de píngguǒ jīntiān mǎi èr sòng yī, zhǐ dào wǎnshang bā diǎn.',
    fr: 'Au rayon fruits, les pommes sont à deux achetées, une offerte — jusqu’à vingt heures seulement.',
    q: 'Jusqu’à quand dure l’offre ?',
    choix: ['Jusqu’à ce soir vingt heures', 'Jusqu’à demain', 'Jusqu’à huit heures du matin'], bonne: 0,
    mots: [
      ['区', 'qū', 'rayon, zone'], ['送', 'sòng', 'offrir ; accompagner ; livrer'],
      ['只', 'zhǐ', 'seulement'],
    ],
    note: '买二送一, mot à mot « acheter deux, offrir un ». Et 只 a deux vies : zhǐ, seulement, et zhī, le classificateur des animaux. Même caractère, deux mots.',
  },
  {
    id: 'appel', emoji: '📢', lieu: 'Dans un grand magasin',
    hz: '请王先生到一楼服务台，您的朋友在那里等您。',
    py: 'Qǐng Wáng xiānsheng dào yī lóu fúwùtái, nín de péngyou zài nàlǐ děng nín.',
    fr: 'Monsieur Wang est demandé à l’accueil du rez-de-chaussée ; son ami l’y attend.',
    q: 'Où doit aller monsieur Wang ?',
    choix: ['À l’accueil du rez-de-chaussée', 'Au premier étage', 'À la sortie'], bonne: 0,
    mots: [
      ['服务台', 'fúwùtái', 'accueil, comptoir'], 
    ],
    note: '一楼, c’est le rez-de-chaussée, et 二楼 le premier étage : les étages chinois sont décalés d’un cran par rapport aux français.',
  },
  {
    id: 'telephone', emoji: '📱', lieu: 'Au téléphone',
    hz: '喂，不好意思，我路上堵车，大概晚二十分钟到，你先点菜吧。',
    py: 'Wéi, bù hǎoyìsi, wǒ lùshang dǔchē, dàgài wǎn èrshí fēnzhōng dào, nǐ xiān diǎn cài ba.',
    fr: 'Allô, désolée, je suis dans les embouteillages ; j’aurai vingt minutes de retard, commande sans moi.',
    q: 'Que demande-t-elle de faire ?',
    choix: ['De commander sans l’attendre', 'De quitter le restaurant', 'De la rappeler plus tard'], bonne: 0,
    mots: [
      ['喂', 'wéi', 'allô'], ['不好意思', 'bù hǎoyìsi', 'désolé, gêné'], ['晚', 'wǎn', 'tard ; avoir un retard de'], ['路上', 'lùshang', 'en chemin'], ['堵车', 'dǔchē', 'embouteillage'],
      ['大概', 'dàgài', 'environ, sans doute'], ['点菜', 'diǎn cài', 'commander (à manger)'],
    ],
    note: 'Au téléphone, 喂 se dit sur un ton montant, wéi. Le même caractère au quatrième ton, wèi, sert à héler quelqu’un dans la rue — et ce n’est pas poli.',
  },
  {
    id: 'livreur', emoji: '📦', lieu: 'Un message vocal du livreur',
    hz: '您好，您的快递到了，我放在门口的柜子里，取件码是三七二四。',
    py: 'Nín hǎo, nín de kuàidì dào le, wǒ fàng zài ménkǒu de guìzi lǐ, qǔjiànmǎ shì sān qī èr sì.',
    fr: 'Bonjour, votre colis est arrivé ; je l’ai mis dans le casier à l’entrée, le code de retrait est 3724.',
    q: 'Quel est le code de retrait ?',
    choix: ['3724', '3742', '2734'], bonne: 0,
    mots: [
      ['柜子', 'guìzi', 'casier, armoire'], 
    ],
    note: 'Les codes s’égrènent chiffre par chiffre : 三七二四, jamais « trois mille sept cent vingt-quatre ». Pareil pour les numéros de téléphone et de chambre.',
  },
  {
    id: 'guichet', emoji: '🏥', lieu: 'Dans la salle d’attente d’un hôpital',
    hz: '请三十二号到五号窗口，三十二号，五号窗口。',
    py: 'Qǐng sānshí’èr hào dào wǔ hào chuāngkǒu, sānshí’èr hào, wǔ hào chuāngkǒu.',
    fr: 'Le numéro 32 est appelé au guichet 5 ; numéro 32, guichet 5.',
    q: 'À quel guichet ?',
    choix: ['Au guichet 5', 'Au guichet 32', 'Au guichet 25'], bonne: 0,
    mots: [
      ['窗口', 'chuāngkǒu', 'guichet'],
    ],
    note: 'Le même 号 sert au numéro d’attente et au numéro du guichet. C’est la place des mots qui dit lequel est lequel : 三十二号 … 五号窗口.',
  },
  {
    id: 'decollage', emoji: '✈️', lieu: 'À bord d’un avion',
    hz: '女士们，先生们，飞机即将起飞，请系好安全带，收起小桌板。',
    py: 'Nǚshìmen, xiānshengmen, fēijī jíjiāng qǐfēi, qǐng jìhǎo ānquándài, shōuqǐ xiǎo zhuōbǎn.',
    fr: 'Mesdames et messieurs, l’avion va décoller ; attachez votre ceinture et relevez votre tablette.',
    q: 'Que demande-t-on de faire ?',
    choix: ['Attacher sa ceinture et relever sa tablette', 'Éteindre son téléphone', 'Rester assis jusqu’à l’arrêt complet'], bonne: 0,
    mots: [
      ['女士', 'nǚshì', 'madame'], 
      ['即将', 'jíjiāng', 'sur le point de'],
      ['系', 'jì', 'attacher'],
      ['安全带', 'ānquándài', 'ceinture de sécurité'], ['收起', 'shōuqǐ', 'ranger, relever'],
      ['小桌板', 'xiǎo zhuōbǎn', 'tablette (d’avion)'],
    ],
    note: '系 se lit jì quand il veut dire attacher, et xì quand il veut dire lien ou département. Un caractère, deux mots — le contexte tranche.',
  },
  {
    id: 'table', emoji: '🍜', lieu: 'À l’entrée d’un restaurant',
    hz: '三十六号，两位，您的桌子好了，请到前台。',
    py: 'Sānshíliù hào, liǎng wèi, nín de zhuōzi hǎo le, qǐng dào qiántái.',
    fr: 'Numéro 36, deux personnes : votre table est prête, présentez-vous à l’accueil.',
    q: 'Pour combien de personnes ?',
    choix: ['Deux', 'Trois', 'Six'], bonne: 0,
    mots: [
      ['前台', 'qiántái', 'accueil, comptoir'],
    ],
    note: '位 est le classificateur poli : 两位 pour deux clients, là où 两个人 serait sec. Au restaurant, on vous comptera toujours en 位.',
  },
  {
    id: 'meteo-radio', emoji: '📻', lieu: 'Le bulletin météo, à la radio',
    hz: '今天夜里有大风，明天早上气温零下三度，出门请多穿一点。',
    py: 'Jīntiān yèlǐ yǒu dàfēng, míngtiān zǎoshang qìwēn língxià sān dù, chūmén qǐng duō chuān yìdiǎn.',
    fr: 'Vent fort cette nuit ; demain matin, moins trois degrés — couvrez-vous pour sortir.',
    q: 'Quelle température demain matin ?',
    choix: ['−3 degrés', '3 degrés', '−13 degrés'], bonne: 0,
    mots: [
      ['夜里', 'yèlǐ', 'dans la nuit'], ['大风', 'dàfēng', 'vent fort'],
      ['气温', 'qìwēn', 'température'], ['零下', 'língxià', 'au-dessous de zéro'],
      ['出门', 'chūmén', 'sortir de chez soi'], ['穿', 'chuān', 's’habiller, porter'],
    ],
    note: '零下三度 : « trois degrés sous zéro ». 零下 passe vite, en deux syllabes avalées — et c’est pourtant lui qui change tout.',
  },
];
