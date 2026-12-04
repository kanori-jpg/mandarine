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

## La composition des caractères — `composants.js`

Du même projet **Make Me a Hanzi** vient `dictionary.txt` : pour chaque caractère, sa
décomposition, sa clé et son type de formation (dessin, assemblage de sens, ou sens + son). Ces
données-là sont publiées sous **CC BY-SA 4.0**, et dérivent de CC-CEDICT et de la base Unihan du
consortium Unicode.

`outils/traces.py` n'en garde que les caractères du site et ceux qui les composent (813 en tout),
et seulement les champs utiles. Les explications affichées sur le site sont écrites en français à
partir de ces données ; les commentaires en anglais du projet d'origine ne sont pas repris.

## Les voix de vraies personnes — `audio/humain/`

Les mots dits par un locuteur viennent de **[Lingua Libre](https://lingualibre.org/)**, le projet
d'enregistrement de Wikimédia, via Wikimedia Commons (fichiers `LL-Q9192 (cmn)-<locuteur>-<mot>.wav`).

Chaque enregistrement garde **le nom de son locuteur, sa licence et l'adresse de sa page
d'origine** dans `audio/humain/index.json`. Ces trois informations sont affichées sur la page
**Crédits** du site et sous le mot concerné dans le dictionnaire : c'est ce que demandent les
licences **CC BY-SA**, **CC BY** et **CC0** sous lesquelles ces voix sont publiées.

**Modification apportée** : les fichiers d'origine sont des WAV de 48 kHz. `outils/voix.py` les
convertit en MP3 mono 24 kHz, coupe le silence du début et de la fin et égalise le volume. Rien
d'autre n'est touché, et les enregistrements restent sous leur licence d'origine.

## Les enregistrements de synthèse — `audio/`

Pour tout ce qui n'a pas de voix humaine — les phrases, les dialogues, et les mots que
Lingua Libre n'a pas. Fabriqués par `outils/sons.py` avec les **voix neuronales chinoises de Microsoft** (`edge-tts` :
*Xiaoxiao*, *Yunxi*, *Xiaoyi*, *Yunjian*). Ce sont des voix de synthèse, destinées à
l’apprentissage personnel.

## Le reste

Les leçons, les dialogues, la grammaire, les histoires, le vocabulaire et le code du site sont
écrits pour Zhongwen !
