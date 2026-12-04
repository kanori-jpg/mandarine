// Leçons, grammaire, expressions et culture — Zhongwen !

// Leçons : dialogue, point de grammaire et mots nouveaux
// dialogue : [qui, hanzi, pinyin, français]
const LECONS = [
  {
    id: 1, titre: '你好 !', sous: 'Se dire bonjour', emoji: '👋', theme: 'salutations',
    dialogue: [
      ['A', '你好！', 'Nǐ hǎo!', 'Bonjour !'],
      ['B', '你好！你好吗？', 'Nǐ hǎo! Nǐ hǎo ma?', 'Bonjour ! Comment vas-tu ?'],
      ['A', '我很好，谢谢。你呢？', 'Wǒ hěn hǎo, xièxie. Nǐ ne?', 'Je vais bien, merci. Et toi ?'],
      ['B', '我也很好。', 'Wǒ yě hěn hǎo.', 'Moi aussi je vais bien.'],
      ['A', '再见！', 'Zàijiàn!', 'Au revoir !'],
      ['B', '明天见！', 'Míngtiān jiàn!', 'À demain !'],
    ],
    points: ['questions-ma', 'adjectifs-hen'],
    mots: [['也', 'yě', 'aussi'], ['呢', 'ne', '(et… ?)'], ['明天见', 'míngtiān jiàn', 'à demain']],
    note: 'Deux troisièmes tons de suite : 你好 se prononce « ní hǎo ». Le premier glisse vers le deuxième ton, mais on continue de l’écrire nǐ.',
  },
  {
    id: 2, titre: '你叫什么名字 ?', sous: 'Se présenter', emoji: '🙋', theme: 'moi',
    dialogue: [
      ['A', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Comment t’appelles-tu ?'],
      ['B', '我叫玛丽。你呢？', 'Wǒ jiào Mǎlì. Nǐ ne?', 'Je m’appelle Marie. Et toi ?'],
      ['A', '我叫王明。你是法国人吗？', 'Wǒ jiào Wáng Míng. Nǐ shì Fǎguórén ma?', 'Je m’appelle Wang Ming. Tu es française ?'],
      ['B', '是，我是法国人。你是中国人吗？', 'Shì, wǒ shì Fǎguórén. Nǐ shì Zhōngguórén ma?', 'Oui, je suis française. Tu es chinois ?'],
      ['A', '对，我是中国人。很高兴认识你。', 'Duì, wǒ shì Zhōngguórén. Hěn gāoxìng rènshi nǐ.', 'Oui, je suis chinois. Enchanté.'],
      ['B', '我也很高兴认识你。', 'Wǒ yě hěn gāoxìng rènshi nǐ.', 'Enchantée également.'],
    ],
    points: ['verbe-shi', 'mots-question'],
    mots: [['什么', 'shénme', 'quoi, quel'], ['对', 'duì', 'c’est juste, oui'], ['高兴', 'gāoxìng', 'content'], ['认识', 'rènshi', 'connaître, faire connaissance']],
    note: 'En chinois, le nom de famille se dit avant le prénom : 王明, c’est Wang (famille) Ming (prénom).',
  },
  {
    id: 3, titre: '这是什么 ?', sous: 'Montrer et posséder', emoji: '👉', theme: 'maison',
    dialogue: [
      ['A', '这是什么？', 'Zhè shì shénme?', 'Qu’est-ce que c’est ?'],
      ['B', '这是我的书。', 'Zhè shì wǒ de shū.', 'C’est mon livre.'],
      ['A', '那是你的手机吗？', 'Nà shì nǐ de shǒujī ma?', 'Et ça, c’est ton téléphone ?'],
      ['B', '不是，那是老师的手机。', 'Bú shì, nà shì lǎoshī de shǒujī.', 'Non, c’est le téléphone du professeur.'],
      ['A', '这本书是谁的？', 'Zhè běn shū shì shéi de?', 'À qui est ce livre ?'],
      ['B', '是我的。', 'Shì wǒ de.', 'Il est à moi.'],
    ],
    points: ['particule-de', 'ce-cela'],
    mots: [['这', 'zhè', 'ceci, ce'], ['那', 'nà', 'cela, ce… là'], ['的', 'de', '(de, appartenance)'], ['谁', 'shéi', 'qui'], ['本', 'běn', '(classificateur des livres)']],
    note: '不 bù devient bú devant un quatrième ton : 不是 se dit bú shì.',
  },
  {
    id: 4, titre: '你家有几口人 ?', sous: 'Parler de sa famille', emoji: '👨‍👩‍👧', theme: 'famille',
    dialogue: [
      ['A', '你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'Vous êtes combien dans ta famille ?'],
      ['B', '我家有四口人：爸爸、妈妈、姐姐和我。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', 'Nous sommes quatre : papa, maman, ma grande sœur et moi.'],
      ['A', '你有哥哥吗？', 'Nǐ yǒu gēge ma?', 'Tu as un grand frère ?'],
      ['B', '我没有哥哥。你呢？', 'Wǒ méi yǒu gēge. Nǐ ne?', 'Je n’ai pas de grand frère. Et toi ?'],
      ['A', '我有一个弟弟和两只猫。', 'Wǒ yǒu yí gè dìdi hé liǎng zhī māo.', 'J’ai un petit frère et deux chats.'],
    ],
    points: ['verbe-you', 'classificateurs', 'bu-mei'],
    mots: [['人', 'rén', 'personne'], ['和', 'hé', 'et'], ['个', 'gè', '(classificateur passe-partout)'], ['只', 'zhī', '(classificateur des animaux)']],
    note: 'Devant un classificateur, « deux » se dit 两 liǎng et non 二 èr : 两个人, deux personnes.',
  },
  {
    id: 5, titre: '多少钱 ?', sous: 'Acheter au marché', emoji: '🧺', theme: 'ville',
    dialogue: [
      ['A', '您好！这个多少钱？', 'Nín hǎo! Zhège duōshao qián?', 'Bonjour ! Combien coûte celui-ci ?'],
      ['B', '二十块。', 'Èrshí kuài.', 'Vingt yuans.'],
      ['A', '太贵了！便宜一点儿吧。', 'Tài guì le! Piányi yìdiǎnr ba.', 'C’est trop cher ! Un peu moins cher, allez.'],
      ['B', '十五块，怎么样？', 'Shíwǔ kuài, zěnmeyàng?', 'Quinze yuans, ça vous va ?'],
      ['A', '好，我买两个。', 'Hǎo, wǒ mǎi liǎng gè.', 'D’accord, j’en prends deux.'],
    ],
    points: ['degres', 'nombres-dizaines'],
    mots: [['这个', 'zhège', 'celui-ci, ce… -ci'], ['块', 'kuài', 'yuan (langue parlée)'], ['贵', 'guì', 'cher'], ['便宜', 'piányi', 'bon marché'], ['怎么样', 'zěnmeyàng', 'comment ? ça te va ?'], ['吧', 'ba', '(suggestion)']],
    note: 'Les dizaines se construisent tout simplement : 二十 (2×10), 十五 (10+5), 二十五 (2×10+5).',
  },
  {
    id: 6, titre: '现在几点 ?', sous: 'Dire l’heure', emoji: '🕗', theme: 'temps',
    dialogue: [
      ['A', '现在几点？', 'Xiànzài jǐ diǎn?', 'Quelle heure est-il ?'],
      ['B', '现在八点半。', 'Xiànzài bā diǎn bàn.', 'Il est huit heures et demie.'],
      ['A', '你几点去学校？', 'Nǐ jǐ diǎn qù xuéxiào?', 'À quelle heure vas-tu à l’école ?'],
      ['B', '我九点去。你呢？', 'Wǒ jiǔ diǎn qù. Nǐ ne?', 'J’y vais à neuf heures. Et toi ?'],
      ['A', '我下午两点有课。', 'Wǒ xiàwǔ liǎng diǎn yǒu kè.', 'J’ai cours à deux heures de l’après-midi.'],
    ],
    points: ['temps-avant-verbe', 'heure'],
    mots: [['半', 'bàn', 'demi'], ['课', 'kè', 'cours'], ['刻', 'kè', 'quart d’heure']],
    note: 'L’expression de temps se place avant le verbe : 我下午两点有课, littéralement « je, l’après-midi à deux heures, ai cours ».',
  },
  {
    id: 7, titre: '我要一杯茶', sous: 'Commander au restaurant', emoji: '🍵', theme: 'boire',
    dialogue: [
      ['A', '服务员，这是菜单吗？', 'Fúwùyuán, zhè shì càidān ma?', 'Monsieur, c’est la carte ?'],
      ['B', '是的，请看。您要什么？', 'Shì de, qǐng kàn. Nín yào shénme?', 'Oui, je vous en prie. Que désirez-vous ?'],
      ['A', '我要一碗面条和一杯茶。', 'Wǒ yào yì wǎn miàntiáo hé yì bēi chá.', 'Je voudrais un bol de nouilles et un thé.'],
      ['B', '还要别的吗？', 'Hái yào biéde ma?', 'Autre chose ?'],
      ['A', '不用了，谢谢。买单！', 'Bú yòng le, xièxie. Mǎidān!', 'Ce sera tout, merci. L’addition !'],
    ],
    points: ['vouloir', 'classificateurs'],
    mots: [['碗', 'wǎn', 'bol'], ['杯', 'bēi', '(classificateur des tasses)'], ['还', 'hái', 'encore'], ['别的', 'biéde', 'autre chose'], ['不用', 'bú yòng', 'ce n’est pas la peine']],
    note: 'Un plat se commande avec 要 yào (« je veux ») : ce n’est pas brusque en chinois, c’est la formule ordinaire.',
  },
  {
    id: 8, titre: '火车站在哪里 ?', sous: 'Demander son chemin', emoji: '🧭', theme: 'transports',
    dialogue: [
      ['A', '请问，火车站在哪里？', 'Qǐngwèn, huǒchēzhàn zài nǎli?', 'Excusez-moi, où est la gare ?'],
      ['B', '往前走，在第二个路口向右转。', 'Wǎng qián zǒu, zài dì-èr gè lùkǒu xiàng yòu zhuǎn.', 'Allez tout droit, et tournez à droite au deuxième carrefour.'],
      ['A', '远吗？', 'Yuǎn ma?', 'C’est loin ?'],
      ['B', '不远，走十分钟就到了。', 'Bù yuǎn, zǒu shí fēnzhōng jiù dào le.', 'Non, dix minutes à pied et vous y êtes.'],
      ['A', '谢谢您！', 'Xièxie nín!', 'Merci beaucoup !'],
    ],
    points: ['lieu-zai', 'ordinaux'],
    mots: [['请问', 'qǐngwèn', 'excusez-moi (pour demander)'], ['往', 'wǎng', 'vers'], ['路口', 'lùkǒu', 'carrefour'], ['转', 'zhuǎn', 'tourner'], ['远', 'yuǎn', 'loin'], ['就', 'jiù', 'alors, aussitôt'], ['第二', 'dì-èr', 'deuxième']],
    note: 'Pour les rangs, on met 第 devant le nombre : 第一 (premier), 第二 (deuxième), 第三 (troisième).',
  },
  {
    id: 9, titre: '你会说中文吗 ?', sous: 'Parler de sa langue', emoji: '💬', theme: 'verbes',
    dialogue: [
      ['A', '你会说中文吗？', 'Nǐ huì shuō Zhōngwén ma?', 'Tu parles chinois ?'],
      ['B', '我会说一点儿。', 'Wǒ huì shuō yìdiǎnr.', 'J’en parle un peu.'],
      ['A', '你说得很好！', 'Nǐ shuō de hěn hǎo!', 'Tu parles très bien !'],
      ['B', '谢谢。请说慢一点儿，我听不懂。', 'Xièxie. Qǐng shuō màn yìdiǎnr, wǒ tīng bu dǒng.', 'Merci. Parle plus lentement, s’il te plaît : je ne comprends pas.'],
      ['A', '没问题。你学了多久了？', 'Méi wèntí. Nǐ xué le duō jiǔ le?', 'Pas de problème. Tu apprends depuis combien de temps ?'],
      ['B', '三个月了。', 'Sān gè yuè le.', 'Depuis trois mois.'],
    ],
    points: ['pouvoir', 'degres'],
    mots: [['中文', 'Zhōngwén', 'le chinois (langue)'], ['一点儿', 'yìdiǎnr', 'un peu'], ['懂', 'dǒng', 'comprendre'], ['没问题', 'méi wèntí', 'pas de problème'], ['多久', 'duō jiǔ', 'combien de temps']],
    note: '听不懂 tīng bu dǒng : « écouter sans arriver à comprendre ». Le 不 glissé entre deux verbes dit qu’on n’y parvient pas.',
  },
  {
    id: 10, titre: '明天我去北京', sous: 'Dire ce qu’on va faire', emoji: '🚆', theme: 'transports',
    dialogue: [
      ['A', '你明天做什么？', 'Nǐ míngtiān zuò shénme?', 'Que fais-tu demain ?'],
      ['B', '我明天去北京。', 'Wǒ míngtiān qù Běijīng.', 'Demain je vais à Pékin.'],
      ['A', '你坐飞机还是坐火车？', 'Nǐ zuò fēijī háishi zuò huǒchē?', 'Tu prends l’avion ou le train ?'],
      ['B', '我坐火车。我已经买了票。', 'Wǒ zuò huǒchē. Wǒ yǐjīng mǎi le piào.', 'Le train. J’ai déjà acheté mon billet.'],
      ['A', '祝你旅行愉快！', 'Zhù nǐ lǚxíng yúkuài!', 'Bon voyage !'],
    ],
    points: ['particule-le', 'ou-bien'],
    mots: [['做', 'zuò', 'faire'], ['北京', 'Běijīng', 'Pékin'], ['还是', 'háishi', 'ou bien (dans une question)'], ['已经', 'yǐjīng', 'déjà'], ['旅行', 'lǚxíng', 'voyage, voyager'], ['愉快', 'yúkuài', 'agréable']],
    note: 'Le chinois ne conjugue pas : 明天我去 (« demain je vais ») suffit pour parler du futur. C’est le mot de temps qui situe l’action.',
  },
];

// Grammaire : [id, titre, résumé, explication, exemples [hanzi, pinyin, français], piège]
const GRAMMAIRE = [
  {
    id: 'ordre', titre: 'L’ordre des mots', resume: 'Sujet – verbe – complément, et rien ne se conjugue.',
    texte: 'Le chinois n’a ni conjugaison, ni genre, ni pluriel sur le verbe. Un mot garde toujours la même forme : c’est sa place dans la phrase qui dit son rôle. La phrase de base suit l’ordre français : qui fait quoi.',
    ex: [['我喝茶。', 'Wǒ hē chá.', 'Je bois du thé.'], ['他吃米饭。', 'Tā chī mǐfàn.', 'Il mange du riz.'], ['我们学中文。', 'Wǒmen xué Zhōngwén.', 'Nous apprenons le chinois.']],
    piege: 'Le complément de temps et de lieu, lui, se place avant le verbe, contrairement au français.',
  },
  {
    id: 'verbe-shi', titre: '是 : être', resume: 'A 是 B, et 不是 pour nier.',
    texte: '是 shì relie deux noms : « A est B ». On ne l’emploie pas devant un adjectif (voir 很). Sa négation est 不是.',
    ex: [['我是法国人。', 'Wǒ shì Fǎguórén.', 'Je suis française.'], ['他不是老师。', 'Tā bú shì lǎoshī.', 'Il n’est pas professeur.'], ['这是我的书。', 'Zhè shì wǒ de shū.', 'C’est mon livre.']],
    piege: 'Jamais 我是好 pour « je vais bien » : avec un adjectif, on dit 我很好.',
  },
  {
    id: 'adjectifs-hen', titre: '很 : l’adjectif sans verbe', resume: 'Un adjectif se suffit à lui-même ; 很 le soutient.',
    texte: 'Un adjectif chinois contient déjà le verbe « être ». On ne dit pas « je suis bien » mais « je bien ». Dans une phrase affirmative, on met presque toujours 很 hěn devant : il sert d’appui plus qu’il ne veut dire « très ».',
    ex: [['我很好。', 'Wǒ hěn hǎo.', 'Je vais bien.'], ['这个很贵。', 'Zhège hěn guì.', 'C’est cher.'], ['天气不好。', 'Tiānqì bù hǎo.', 'Il fait mauvais.']],
    piege: 'Dans une question ou une négation, 很 disparaît : 你好吗 ? 不好。',
  },
  {
    id: 'verbe-you', titre: '有 : avoir et il y a', resume: '有 pour posséder, 没有 pour ne pas posséder.',
    texte: '有 yǒu dit la possession et l’existence. C’est le seul verbe que 不 ne nie pas : sa négation est 没有 méi yǒu.',
    ex: [['我有一个弟弟。', 'Wǒ yǒu yí gè dìdi.', 'J’ai un petit frère.'], ['我没有钱。', 'Wǒ méi yǒu qián.', 'Je n’ai pas d’argent.'], ['桌子上有一本书。', 'Zhuōzi shang yǒu yì běn shū.', 'Il y a un livre sur la table.']],
    piege: 'On ne dit jamais 不有.',
  },
  {
    id: 'bu-mei', titre: '不 et 没 : les deux négations', resume: '不 pour le présent et l’habitude, 没 pour le passé.',
    texte: '不 bù nie une volonté, une habitude, un état présent ou futur. 没 méi nie un fait accompli : l’action n’a pas eu lieu.',
    ex: [['我不喝咖啡。', 'Wǒ bù hē kāfēi.', 'Je ne bois pas de café.'], ['我没喝咖啡。', 'Wǒ méi hē kāfēi.', 'Je n’ai pas bu de café.'], ['他不来。', 'Tā bù lái.', 'Il ne vient pas.']],
    piege: '不 se prononce bú devant un quatrième ton : 不是 bú shì, 不去 bú qù.',
  },
  {
    id: 'questions-ma', titre: '吗, 呢, 吧 : les petites particules', resume: 'Une particule à la fin suffit à poser la question.',
    texte: 'L’ordre des mots ne change pas pour interroger : on ajoute 吗 ma à la fin d’une phrase affirmative. 呢 ne renvoie la question (« et toi ? »). 吧 ba adoucit une suggestion.',
    ex: [['你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Tu es professeur ?'], ['我很好，你呢？', 'Wǒ hěn hǎo, nǐ ne?', 'Je vais bien, et toi ?'], ['我们走吧。', 'Wǒmen zǒu ba.', 'Allons-y.']],
    piege: '吗 ne s’emploie pas avec un mot interrogatif : 你叫什么名字吗 ? est fautif.',
  },
  {
    id: 'mots-question', titre: 'Les mots interrogatifs', resume: 'Ils restent à la place de la réponse.',
    texte: '什么 (quoi), 谁 (qui), 哪里 (où), 几 (combien, petit nombre), 多少 (combien), 怎么 (comment), 为什么 (pourquoi) prennent exactement la place qu’occuperait la réponse dans la phrase.',
    ex: [['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Comment t’appelles-tu ?'], ['这是谁的？', 'Zhè shì shéi de?', 'À qui est-ce ?'], ['你住在哪里？', 'Nǐ zhù zài nǎli?', 'Où habites-tu ?']],
    piege: 'Pas d’inversion, pas de « est-ce que » : la phrase garde sa forme.',
  },
  {
    id: 'particule-de', titre: '的 : à qui, de quoi', resume: 'Le possesseur ou la précision passe avant, suivi de 的.',
    texte: '的 de relie un déterminant à son nom, dans l’ordre inverse du français : « le livre du professeur » devient « professeur 的 livre ». Avec les membres de la famille, on le laisse souvent tomber : 我妈妈.',
    ex: [['我的书', 'wǒ de shū', 'mon livre'], ['老师的手机', 'lǎoshī de shǒujī', 'le téléphone du professeur'], ['我妈妈', 'wǒ māma', 'ma mère']],
    piege: 'Seul, 我的 veut dire « le mien ».',
  },
  {
    id: 'ce-cela', titre: '这, 那, 哪', resume: 'Ceci, cela, lequel.',
    texte: '这 zhè désigne ce qui est près, 那 nà ce qui est loin, 哪 nǎ interroge. Devant un nom, ils demandent un classificateur : 这本书, 那个人.',
    ex: [['这是什么？', 'Zhè shì shénme?', 'Qu’est-ce que c’est ?'], ['那个人是我的朋友。', 'Nàge rén shì wǒ de péngyou.', 'Cette personne est mon ami.'], ['你要哪一个？', 'Nǐ yào nǎ yí gè?', 'Lequel veux-tu ?']],
    piege: '那 nà (cela) et 哪 nǎ (lequel) ne diffèrent que par le ton et la petite bouche 口 ajoutée à gauche.',
  },
  {
    id: 'classificateurs', titre: 'Les classificateurs', resume: 'Nombre + classificateur + nom, toujours.',
    texte: 'On ne compte jamais un nom directement : il faut un mot de mesure entre le nombre et le nom, comme « deux tranches de pain ». 个 gè convient à presque tout, mais chaque famille d’objets a le sien.',
    ex: [['三个人', 'sān gè rén', 'trois personnes'], ['一本书', 'yì běn shū', 'un livre'], ['两杯茶', 'liǎng bēi chá', 'deux thés']],
    piege: 'Devant un classificateur, « deux » se dit 两 liǎng, pas 二 èr.',
  },
  {
    id: 'temps-avant-verbe', titre: 'Le temps avant le verbe', resume: 'Quand, puis qui fait quoi.',
    texte: 'L’expression de temps se place en tête de phrase ou juste après le sujet, mais toujours avant le verbe. Du plus grand au plus petit : année, mois, jour, moment, heure.',
    ex: [['我明天去北京。', 'Wǒ míngtiān qù Běijīng.', 'Demain je vais à Pékin.'], ['他下午两点有课。', 'Tā xiàwǔ liǎng diǎn yǒu kè.', 'Il a cours à deux heures.'], ['我们星期一见。', 'Wǒmen xīngqīyī jiàn.', 'On se voit lundi.']],
    piege: 'Jamais après le verbe : 我去北京明天 est fautif.',
  },
  {
    id: 'heure', titre: 'Dire l’heure et la date', resume: '点 pour les heures, 号 pour le jour, 月 pour le mois.',
    texte: 'L’heure se dit avec 点 diǎn (heure sonnante), 分 fēn (minutes), 半 bàn (demie), 刻 kè (quart). La date va du plus grand au plus petit : année, mois, jour.',
    ex: [['八点半', 'bā diǎn bàn', 'huit heures et demie'], ['三点一刻', 'sān diǎn yí kè', 'trois heures et quart'], ['二零二六年十一月二十九号', 'èr líng èr liù nián shíyī yuè èrshíjiǔ hào', 'le 29 novembre 2026']],
    piege: 'Deux heures se dit 两点 liǎng diǎn, jamais 二点.',
  },
  {
    id: 'lieu-zai', titre: '在 : être à, et être en train de', resume: '在 pour le lieu, et devant le verbe pour l’action en cours.',
    texte: '在 zài situe : « A 在 + lieu ». Placé devant un verbe, il dit que l’action est en train de se faire.',
    ex: [['火车站在哪里？', 'Huǒchēzhàn zài nǎli?', 'Où est la gare ?'], ['我在家。', 'Wǒ zài jiā.', 'Je suis à la maison.'], ['我在吃饭。', 'Wǒ zài chī fàn.', 'Je suis en train de manger.']],
    piege: 'Le lieu se place avant le verbe : 我在家吃饭, « je mange à la maison ».',
  },
  {
    id: 'particule-le', titre: '了 : c’est fait', resume: 'Après le verbe, l’action est accomplie.',
    texte: '了 le marque qu’une action est achevée ou qu’une situation a changé. Ce n’est pas un temps du passé : 明天我吃了饭就去 est parfaitement correct.',
    ex: [['我买了票。', 'Wǒ mǎi le piào.', 'J’ai acheté le billet.'], ['他走了。', 'Tā zǒu le.', 'Il est parti.'], ['我饿了。', 'Wǒ è le.', 'J’ai faim (maintenant).']],
    piege: 'Avec 没, 了 disparaît : 我没买票.',
  },
  {
    id: 'pouvoir', titre: '会, 能, 可以', resume: 'Savoir faire, avoir la force, avoir le droit.',
    texte: '会 huì : on a appris, on sait faire. 能 néng : on en a la possibilité physique. 可以 kěyǐ : on en a la permission.',
    ex: [['我会说中文。', 'Wǒ huì shuō Zhōngwén.', 'Je sais parler chinois.'], ['今天我不能去。', 'Jīntiān wǒ bù néng qù.', 'Aujourd’hui je ne peux pas y aller.'], ['我可以进来吗？', 'Wǒ kěyǐ jìnlái ma?', 'Puis-je entrer ?']],
    piege: '会 annonce aussi un futur probable : 明天会下雨, « il va pleuvoir demain ».',
  },
  {
    id: 'vouloir', titre: '要, 想, 喜欢', resume: 'Vouloir, avoir envie, aimer.',
    texte: '要 yào : je veux, j’ai besoin (une commande, une demande). 想 xiǎng : j’aimerais, j’ai dans l’idée de. 喜欢 xǐhuan : j’aime, je goûte.',
    ex: [['我要一杯茶。', 'Wǒ yào yì bēi chá.', 'Je voudrais un thé.'], ['我想去中国。', 'Wǒ xiǎng qù Zhōngguó.', 'J’aimerais aller en Chine.'], ['我喜欢中国菜。', 'Wǒ xǐhuan Zhōngguó cài.', 'J’aime la cuisine chinoise.']],
    piege: '不要 veut dire « ne pas vouloir », mais aussi « ne fais pas ! ».',
  },
  {
    id: 'degres', titre: '太…了, 一点儿, 得', resume: 'Doser un adjectif.',
    texte: '太…了 tài… le : trop. 一点儿 yìdiǎnr : un peu (après l’adjectif). 得 de relie un verbe à la manière dont on le fait.',
    ex: [['太贵了！', 'Tài guì le!', 'C’est trop cher !'], ['便宜一点儿。', 'Piányi yìdiǎnr.', 'Un peu moins cher.'], ['你说得很好。', 'Nǐ shuō de hěn hǎo.', 'Tu parles très bien.']],
    piege: '很 (appui), 太…了 (trop), 非常 (extrêmement) : trois intensités à ne pas confondre.',
  },
  {
    id: 'ou-bien', titre: '还是 et 和', resume: '« Ou » dans une question, « et » entre deux noms.',
    texte: '还是 háishi propose un choix dans une question. 或者 huòzhě dit « ou » dans une affirmation. 和 hé relie deux noms, jamais deux propositions.',
    ex: [['你喝茶还是咖啡？', 'Nǐ hē chá háishi kāfēi?', 'Tu bois du thé ou du café ?'], ['爸爸和妈妈', 'bàba hé māma', 'papa et maman'], ['我喝茶或者咖啡。', 'Wǒ hē chá huòzhě kāfēi.', 'Je bois du thé ou du café.']],
    piege: '和 ne traduit pas le « et » qui enchaîne deux actions : on les met côte à côte.',
  },
  {
    id: 'comparer', titre: '比 : comparer', resume: 'A 比 B + adjectif.',
    texte: 'La comparaison se fait avec 比 bǐ, sans mot pour « plus » : « A 比 B grand » veut dire « A est plus grand que B ».',
    ex: [['我比他高。', 'Wǒ bǐ tā gāo.', 'Je suis plus grand que lui.'], ['今天比昨天冷。', 'Jīntiān bǐ zuótiān lěng.', 'Il fait plus froid qu’hier.'], ['这个和那个一样。', 'Zhège hé nàge yíyàng.', 'Celui-ci est pareil que celui-là.']],
    piege: 'Avec 比, on ne met pas 很 : 我比他很高 est fautif.',
  },
  {
    id: 'nombres-dizaines', titre: 'Compter', resume: 'Les nombres se construisent comme un calcul.',
    texte: 'De 11 à 99, tout s’enchaîne : 十一 (10+1), 二十 (2×10), 二十五 (2×10+5). Au-delà : 百 (cent), 千 (mille), 万 (dix mille). Les Chinois comptent par tranches de quatre chiffres, pas de trois.',
    ex: [['十一', 'shíyī', 'onze'], ['二十五', 'èrshíwǔ', 'vingt-cinq'], ['一百零八', 'yìbǎi líng bā', 'cent huit']],
    piege: 'Un zéro au milieu se dit : 一百零八, « cent-zéro-huit ».',
  },
  {
    id: 'ordinaux', titre: '第 : les rangs', resume: '第 + nombre = le rang.',
    texte: 'Pour dire « premier, deuxième… », on place 第 dì devant le nombre. Avec un nom, le classificateur reste : 第二个路口.',
    ex: [['第一', 'dì-yī', 'premier'], ['第三课', 'dì-sān kè', 'la troisième leçon'], ['第二个路口', 'dì-èr gè lùkǒu', 'le deuxième carrefour']],
    piege: 'Les jours de la semaine marchent ainsi : 星期一 (jour 1 = lundi), 星期二, et 星期天 pour dimanche.',
  },
];

// Phrases et expressions utiles : [hanzi, pinyin, français]
const EXPRESSIONS = [
  ['我叫……', 'wǒ jiào……', 'je m’appelle…'],
  ['很高兴认识你。', 'Hěn gāoxìng rènshi nǐ.', 'Enchanté de faire ta connaissance.'],
  ['我是法国人。', 'Wǒ shì Fǎguórén.', 'Je suis française.'],
  ['我不会说中文。', 'Wǒ bú huì shuō Zhōngwén.', 'Je ne parle pas chinois.'],
  ['我会说一点儿中文。', 'Wǒ huì shuō yìdiǎnr Zhōngwén.', 'Je parle un peu chinois.'],
  ['你会说英语吗？', 'Nǐ huì shuō Yīngyǔ ma?', 'Parlez-vous anglais ?'],
  ['请再说一遍。', 'Qǐng zài shuō yí biàn.', 'Répétez, s’il vous plaît.'],
  ['请说慢一点儿。', 'Qǐng shuō màn yìdiǎnr.', 'Parlez plus lentement, s’il vous plaît.'],
  ['我听不懂。', 'Wǒ tīng bu dǒng.', 'Je ne comprends pas.'],
  ['这个多少钱？', 'Zhège duōshao qián?', 'Combien ça coûte ?'],
  ['太贵了！', 'Tài guì le!', 'C’est trop cher !'],
  ['厕所在哪里？', 'Cèsuǒ zài nǎli?', 'Où sont les toilettes ?'],
  ['我要一杯茶。', 'Wǒ yào yì bēi chá.', 'Je voudrais un thé.'],
  ['买单！', 'Mǎidān!', 'L’addition !'],
  ['很好吃！', 'Hěn hǎochī!', 'C’est très bon !'],
  ['我饿了。', 'Wǒ è le.', 'J’ai faim.'],
  ['我渴了。', 'Wǒ kě le.', 'J’ai soif.'],
  ['我累了。', 'Wǒ lèi le.', 'Je suis fatiguée.'],
  ['没问题。', 'Méi wèntí.', 'Pas de problème.'],
  ['不好意思。', 'Bù hǎoyìsi.', 'Désolée, je suis gênée.'],
  ['请帮我。', 'Qǐng bāng wǒ.', 'Aidez-moi, s’il vous plaît.'],
  ['明天见！', 'Míngtiān jiàn!', 'À demain !'],
  ['加油！', 'Jiāyóu!', 'Courage ! Allez !'],
  ['我喜欢中国菜。', 'Wǒ xǐhuan Zhōngguó cài.', 'J’aime la cuisine chinoise.'],
];

// Expressions à quatre caractères (成语) : [hanzi, pinyin, mot à mot, sens]
const CHENGYU = [
  ['马马虎虎', 'mǎmǎhūhū', 'cheval cheval tigre tigre', 'Comme ci comme ça, sans grand soin.'],
  ['熟能生巧', 'shú néng shēng qiǎo', 'la pratique engendre l’habileté', 'C’est en forgeant qu’on devient forgeron.'],
  ['入乡随俗', 'rù xiāng suí sú', 'entrer au village, suivre la coutume', 'À Rome, fais comme les Romains.'],
  ['画蛇添足', 'huà shé tiān zú', 'peindre un serpent et lui ajouter des pattes', 'En faire trop et tout gâcher.'],
  ['对牛弹琴', 'duì niú tán qín', 'jouer du luth devant un bœuf', 'Parler dans le vide, à qui ne peut comprendre.'],
  ['一步一步', 'yí bù yí bù', 'un pas, un pas', 'Pas à pas — ce que fait ce site.'],
];

// Découvrir : petites pages de culture et de curiosité
const DECOUVRIR = [
  {
    id: 'tons', titre: 'Pourquoi des tons ?', emoji: '🎵',
    texte: 'Le chinois a peu de syllabes différentes : environ quatre cents. Pour distinguer des milliers de mots, il les chante. La syllabe « ma » dite sur quatre hauteurs donne quatre mots sans rapport : 妈 (maman), 麻 (chanvre), 马 (cheval), 骂 (gronder). Le ton n’est pas une intonation d’humeur : il fait partie du mot, comme une voyelle.',
    mots: [['妈', 'mā', 'maman'], ['麻', 'má', 'chanvre'], ['马', 'mǎ', 'cheval'], ['骂', 'mà', 'gronder']],
  },
  {
    id: 'combien', titre: 'Combien de caractères ?', emoji: '🔢',
    texte: 'Les grands dictionnaires en recensent plus de 80 000, mais c’est un inventaire d’archéologue. Pour lire un journal, 2 500 caractères suffisent ; 1 000 permettent déjà de se débrouiller. Les 100 premiers couvrent à eux seuls près de la moitié de tout texte courant, parce que ce sont les petits mots qui reviennent sans cesse : 的, 是, 我, 不, 了.',
    mots: [['的', 'de', '(appartenance)'], ['是', 'shì', 'être'], ['不', 'bù', 'ne pas'], ['了', 'le', '(action accomplie)']],
  },
  {
    id: 'simplifie', titre: 'Simplifié ou traditionnel ?', emoji: '✂️',
    texte: 'Dans les années 1950, la Chine populaire a allégé environ deux mille caractères pour rendre l’écriture plus accessible. Taïwan, Hong Kong et Macao ont gardé les formes anciennes. 門 est devenu 门, 謝 est devenu 谢. Ce site enseigne le simplifié, celui du continent, et montre la forme traditionnelle quand elle diffère.',
    mots: [['门', 'mén', 'porte (門)'], ['谢', 'xiè', 'remercier (謝)'], ['马', 'mǎ', 'cheval (馬)'], ['学', 'xué', 'apprendre (學)']],
  },
  {
    id: 'pinyin', titre: 'Le pinyin, une invention de 1958', emoji: '🔤',
    texte: 'Le pinyin (拼音, « assembler les sons ») est la transcription officielle du mandarin en lettres latines, adoptée en 1958. Ce n’est pas une écriture concurrente : c’est une béquille, pour apprendre à prononcer, pour classer les dictionnaires et pour taper au clavier. Les enfants chinois l’apprennent la première année, puis le quittent.',
    mots: [['拼音', 'pīnyīn', 'pinyin'], ['中文', 'Zhōngwén', 'le chinois'], ['汉字', 'Hànzì', 'caractère chinois']],
  },
  {
    id: 'cles', titre: 'Les clés, l’alphabet caché', emoji: '🗝️',
    texte: 'Un caractère n’est pas un dessin à apprendre par cœur : c’est un assemblage. Une partie suggère le sens (la clé), l’autre souvent le son. 妈 mā, c’est la femme 女 et le cheval 马 : la femme pour le sens, le cheval pour le son « ma ». Connaître deux cents clés, c’est pouvoir deviner, et pouvoir chercher dans un dictionnaire papier.',
    mots: [['妈', 'mā', 'maman (女 + 马)'], ['河', 'hé', 'rivière (氵 + 可)'], ['问', 'wèn', 'demander (门 + 口)']],
  },
  {
    id: 'clavier', titre: 'Taper le chinois', emoji: '⌨️',
    texte: 'On tape le pinyin, et le clavier propose les caractères possibles : on choisit le bon dans une liste. « nihao » donne 你好 du premier coup. C’est pour cela que le pinyin reste utile toute la vie, et pour cela aussi que beaucoup de Chinois savent lire un caractère sans savoir l’écrire à la main.',
    mots: [['你好', 'nǐ hǎo', 'bonjour'], ['手机', 'shǒujī', 'téléphone portable'], ['电脑', 'diànnǎo', 'ordinateur']],
  },
  {
    id: 'noms', titre: 'Le nom de famille d’abord', emoji: '📛',
    texte: 'En chinois, le nom de famille précède le prénom : 王明, c’est Wang Ming, de la famille Wang. Les noms de famille sont très peu nombreux — une centaine couvre presque tout le pays — et presque tous d’un seul caractère : 王, 李, 张, 刘, 陈. Les prénoms, eux, sont choisis librement, souvent pour le sens des caractères.',
    mots: [['姓', 'xìng', 'nom de famille'], ['名字', 'míngzi', 'nom, prénom'], ['王', 'Wáng', 'Wang (nom)']],
  },
  {
    id: 'zodiaque', titre: 'Les douze animaux', emoji: '🐉',
    texte: 'Chaque année porte un animal, dans un cycle de douze : rat, bœuf, tigre, lapin, dragon, serpent, cheval, chèvre, singe, coq, chien, cochon. Demander son animal à quelqu’un, c’est une manière polie de demander son âge. 2026 est l’année du cheval 马.',
    mots: [['鼠', 'shǔ', 'rat'], ['牛', 'niú', 'bœuf'], ['虎', 'hǔ', 'tigre'], ['龙', 'lóng', 'dragon'], ['马', 'mǎ', 'cheval']],
  },
  {
    id: 'nouvelan', titre: 'Le Nouvel An chinois', emoji: '🧨',
    texte: 'La fête du Printemps (春节) suit le calendrier lunaire : elle tombe entre fin janvier et mi-février. On rentre chez ses parents, on colle des papiers rouges aux portes, on offre aux enfants des enveloppes rouges remplies d’argent, et l’on se souhaite 新年好 — bonne année.',
    mots: [['春节', 'Chūnjié', 'la fête du Printemps'], ['新年好', 'xīnnián hǎo', 'bonne année'], ['红包', 'hóngbāo', 'enveloppe rouge']],
  },
  {
    id: 'chiffres', titre: 'Chiffres heureux, chiffres à éviter', emoji: '🍀',
    texte: 'Le 8 (八 bā) ressemble à 发 fā, « prospérer » : il se vend cher dans les numéros de téléphone. Le 4 (四 sì) sonne comme 死 sǐ, « mourir » : certains immeubles n’ont pas de quatrième étage. Le 6 porte chance, le 9 dit la longévité.',
    mots: [['八', 'bā', 'huit'], ['四', 'sì', 'quatre'], ['九', 'jiǔ', 'neuf']],
  },
];
