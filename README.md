# statistic

Statistiques individuelles de combat des athlètes de l'équipe de Polynésie de judo.

Site : https://teamtahitijudo.github.io/statistic/

## Deux espaces

| Page | Pour qui | Accès |
|---|---|---|
| `index.html` | chaque athlète | son **code personnel** (ex. `ABCD-EFGH`) : il voit uniquement ses combats et ses statistiques, comparés à la moyenne anonyme de l'équipe |
| `admin.html` | l'entraîneur | le **mot de passe administrateur** : toute la base, les imports (Word, Excel), les codes et la publication |

## Confidentialité

Le dépôt est public, mais **aucune donnée n'y est en clair** :

- `data/admin.enc` contient la base complète (avec les ID et les codes), chiffrée avec le mot de passe administrateur (AES-GCM, clé PBKDF2-SHA-256, 600 000 itérations).
- `data/a/<identifiant>.json` contient les données d'un seul athlète, chiffrées avec son code. Le nom du fichier est lui aussi dérivé du code : sans le code, on ne peut savoir à qui appartient un fichier.
- Le fichier d'un athlète ne contient ni son ID ni sa date de naissance.
- Le jeton GitHub qui sert à publier reste dans le navigateur de l'administrateur, chiffré avec son mot de passe. Il n'est jamais écrit dans le dépôt.

Si le mot de passe administrateur est perdu, la base chiffrée ne peut plus être ouverte. Garde-le dans un gestionnaire de mots de passe.

## Mettre à jour les résultats (administrateur)

1. Ouvrir `admin.html` et entrer le mot de passe.
2. Importer :
   - **Importer Word** : le document « Détail des combats » au format de sa légende (liste des athlètes avec leur ID, puis les combats avec l'ID devant le nom du judoka). Le document Word est la référence : son import remplace toute la base. L'ancienne base est sauvegardée et peut être restaurée avec « Imports » → « Annuler cet import ».
   - **Importer Excel** : le modèle « saisie rapide » (un onglet par athlète, une ligne par combat).
   - On peut aussi saisir ou corriger un combat à la main (onglets « Saisir un combat » et « Combats »).
3. Cliquer sur **Publier les modifications**. Les athlètes voient la mise à jour après 1 à 2 minutes.

Tant que rien n'est publié, les modifications restent dans un brouillon chiffré, sur l'appareil de l'administrateur.

### Jeton GitHub (une seule fois par appareil)

Sur GitHub : *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*.

- Repository access : *Only select repositories* → `teamtahitijudo/statistic`
- Permissions : *Contents* → **Read and write**

Ensuite, colle le jeton dans `admin.html` → **Codes & réglages** → *Jeton GitHub*.

## Codes athlètes

Ils se gèrent dans **Codes & réglages** :

- copier un code ou tous les codes ;
- exporter la liste en Excel ;
- donner un nouveau code à un athlète (l'ancien ne fonctionne plus après la publication).

Un athlète ajouté reçoit un code automatiquement.

## Fichiers

- `index.html`, `admin.html` : les deux pages
- `app.js`, `app.css` : l'application, commune aux deux pages (moteur de statistiques, imports, chiffrement, publication)
- `data/` : les données chiffrées, écrites par le bouton « Publier »
