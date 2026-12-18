# V1 Janvier : version figée

Cette version (accueil, Valeurs, 20 ans, pages légales) correspond dans ce dépôt à `v19.html`, `v1-engagements.html`, `v1-20-ans.html`, `confidentialite.html`, `mentions-legales.html`, `fonts/` et trois images (`img/film-poster.jpg`, `img/logo-zenika.png`, `img/logo-ecovadis.png`). Elle **ne bouge plus**. Étiquette Git : `v1-janvier-figee`.

- Les évolutions (page Offres, etc.) se font dans la version suivante, dans le laboratoire « Zenika Site Versions » (dépôt `wsznk`).
- Un crochet Git local (`.githooks/pre-commit`) refuse tout commit qui modifie ces fichiers. Dégeler volontairement : `ZK_DEGEL=1 git commit ...`
- Pour revenir à cet état exact : `git checkout v1-janvier-figee`.

Mise à jour 18 déc. : le lien « 20 ans » a été retiré du menu et du pied de page de la V1 (la page arrive dans la V1.1). Nouvelle étiquette : `v1-janvier-figee-2`.
