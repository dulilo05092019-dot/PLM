# PLUM’ Beauté et massages

Site vitrine en HTML, CSS et JavaScript, sans outil de build.

- `index.html` : la structure et les textes
- `style.css` : tout le design, dont le savon sphérique violet et bleu et ses bulles
- `script.js` : animations, onglets, avis, interaction du savon et page devis

Le savon du haut de page reste à sa place. Chaque clic ajoute quatre bulles ; après une courte pause, elles montent et s'estompent progressivement.

## Mettre le site en ligne avec GitHub Pages

1. Créer un dépôt sur github.com (par exemple `plum-site`).
2. Cliquer sur « Add file » puis « Upload files », y glisser `index.html`, `style.css` et `script.js`, puis « Commit changes ».
3. Dans le dépôt : Settings, puis Pages. Dans « Build and deployment », choisir « Deploy from a branch », la branche `main` et le dossier `/ (root)`, puis Save.
4. Après une à deux minutes, le lien s'affiche en haut de la page Pages : `https://VOTRE-PSEUDO.github.io/plum-site/`

## À personnaliser avant livraison

- Ajouter de vraies photos de Florence et de ses soins.
- Remplacer le lien Google Maps (recherche) par le lien de la vraie fiche Google, dans `index.html` (bouton « Voir sur Google Maps »).
- Les liens Mentions légales, Confidentialité et CGV pointent encore vers l'ancien site.
- La page devis ouvre l'application mail avec la demande prête à envoyer. Pour un envoi automatique, brancher un service de formulaire.
