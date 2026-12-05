# QCM Virologie — site de révision interactive

Site web de QCM (questions à choix multiples) de virologie médicale, déployé sur **GitHub Pages**.

**274 questions** réparties en **5 thèmes**, plus un mode **Examen blanc** (40 questions tirées au sort parmi tous les thèmes) :

| Thème | QCM | Contenu |
|---|---|---|
| Infections virales materno-fœtales | 49 | CMV congénital · Diagnostic anténatal · Infections néonatales |
| Infections cutanées virales | 56 | Herpesviridae · Poxviridae · Adénovirus · Éruptions morbilliformes |
| Infections respiratoires virales | 46 | Orthomyxovirus · Paramyxoviridae · Surveillance de la grippe |
| Infections virales du SNC | 74 | Méningites · Encéphalites · Encéphalites chroniques virales |
| Virus des gastro-entérites | 49 | Culture cellulaire · VIH · Sérologie · GEA virales |
| Examen blanc | 40 | Mélange aléatoire des 5 thèmes |

## Fonctionnalités

- QCM à **réponses multiples** : sélectionnez une ou plusieurs propositions, validez avec le bouton ou la touche `Entrée`.
- **Notation exacte** : une question n'est juste que si la sélection correspond exactement à l'ensemble des bonnes réponses.
- **Feedback immédiat** après chaque question : bonnes réponses + explication détaillée.
- **Navigation clavier** : touches `1`–`5` pour cocher, `Entrée` pour valider / passer.
- Option **🔀 Mélanger** pour randomiser l'ordre des questions.
- **Meilleur score** mémorisé localement (localStorage) pour chaque thème — affiché sur la page d'accueil.
- Récapitulatif des **questions à revoir** en fin de quiz.
- Interface **responsive** (mobile / tablette / desktop), 100 % statique : aucun serveur, aucune dépendance.

## Structure du projet

```
.
├── index.html          Page d'accueil (grille des thèmes + fonctionnalités)
├── quiz.html           Moteur de quiz (?q=imfv|cutanees|respiratoires|snc|gastro|exam)
├── data/
│   ├── manifest.js     Métadonnées des thèmes (généré)
│   ├── imfv.js         Banque de questions — materno-fœtal (généré)
│   ├── cutanees.js     Banque de questions — cutané (généré)
│   ├── respiratoires.js Banque de questions — respiratoire (généré)
│   ├── snc.js          Banque de questions — SNC (généré)
│   └── gastro.js       Banque de questions — gastro-entérites (généré)
└── .github/workflows/deploy-pages.yml   Déploiement automatique GitHub Pages
```

### Format d'une question (`data/*.js`)

```js
{ cat: "cCMV · Épidémiologie",          // catégorie affichée en chip
  q: "Énoncé de la question",           // texte de la question
  opts: ["Proposition A", "…"],         // options (2 à 6)
  a: [0, 1, 3],                         // index des bonnes réponses
  exp: "Explication détaillée" }        // affichée après validation
```

## Lancer en local

Ouvrir `index.html` directement dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Déploiement

Le déploiement se fait automatiquement sur chaque `push` vers `main` via
`.github/workflows/deploy-pages.yml` (actions officielles `configure-pages` /
`upload-pages-artifact` / `deploy-pages`).

Le site est disponible sur : `https://<utilisateur>.github.io/qcm-virologie/`

> Si le déploiement échoue la première fois : **Settings → Pages → Source → GitHub Actions**, puis relancer le workflow (**Actions → Deploy to GitHub Pages → Run workflow**).

## Mettre à jour les questions

Les fichiers `data/*.js` sont générés à partir des QCM HTML sources (script `scripts/extract_questions.js` du projet) : modifier le tableau `QUESTIONS` d'un fichier source puis relancer le script, ou éditer directement les fichiers `data/*.js` (mêmes clés : `cat`, `q`, `opts`, `a`, `exp`).
