# D’où viennent les contenus du site

## Les tracés des caractères — `traces.js`

Les contours et les lignes médianes de chaque caractère viennent du projet
**[Make Me a Hanzi](https://github.com/skishore/makemeahanzi)** (Shaunak Kishore), qui les a
extraits des polices calligraphiques **Arphic** *AR PL UMing* et *AR PL KaitiM*.

Ces données sont distribuées sous la **licence publique Arphic** et sous **LGPL**. La licence
Arphic demande que la mention suivante accompagne toute redistribution :

> 「本字型著作權為文鼎公司所有，並授權使用者在遵守 Arphic Public License 的前提下自由使用、複製、
> 修改及散布本字型。」
>
> *Ces polices sont la propriété d’Arphic Technology Co., Ltd. ; leur usage, copie, modification et
> distribution sont libres dans le respect de l’Arphic Public License.*

Seuls les ~500 caractères utilisés par le site sont repris ici, redimensionnés et simplifiés par
`outils/traces.py`. Le texte complet des licences est dans le dépôt de Make Me a Hanzi.

## Les enregistrements — `audio/`

Fabriqués par `outils/sons.py` avec les **voix neuronales chinoises de Microsoft** (`edge-tts` :
*Xiaoxiao*, *Yunxi*, *Xiaoyi*, *Yunjian*). Ce sont des voix de synthèse, destinées à
l’apprentissage personnel.

## Le reste

Les leçons, les dialogues, la grammaire, les histoires, le vocabulaire et le code du site sont
écrits pour Zhongwen !
