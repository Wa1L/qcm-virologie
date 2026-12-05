# QCM Microbiologie — site de révision interactive

Site web de QCM (questions à choix multiples) de **microbiologie médicale** — virologie & bactériologie —, déployé sur **GitHub Pages**.

**967 questions** réparties en **11 thèmes**, plus un mode **Examen blanc** (40 questions tirées au sort parmi tous les thèmes) :

### Virologie

| Thème | QCM | Contenu |
|---|---|---|
| Hépatites virales | 75 | VHA · VHB · VHC · VHD · VHE — systématique, diagnostic, épidémiologie, traitement |
| Infections virales materno-fœtales | 49 | CMV congénital · Diagnostic anténatal · Infections néonatales |
| Infections cutanées virales | 56 | Herpesviridae · Poxviridae · Adénovirus · Éruptions morbilliformes |
| Infections respiratoires virales | 46 | Orthomyxovirus · Paramyxoviridae · Surveillance de la grippe |
| Infections virales du SNC | 74 | Méningites · Encéphalites · Arbovirus neurotropes · Encéphalites chroniques |
| Diagnostic virologique & GEA | 49 | Culture cellulaire · VIH (OMS/Algérie) · Sérologie · GEA virales |
| Oncovirologie & oncogenèse virale | 55 | Polyomaviridae · HPV · B19 · Retroviridae · VHB/VHC/EBV/HHV-8/MCPyV |
| Zoonoses, arboviroses & One Health | 70 | Zoonoses émergentes · Arbovirus · One Health |

### Bactériologie & transversal

| Thème | QCM | Contenu |
|---|---|---|
| Antibiotiques & antibiogramme | 172 | Mécanismes d'action · PK/PD · Résistance et détection au laboratoire · Antibiogramme (14 lots) |
| Bactériologie générale | 121 | Structure · Physiologie · Milieux de culture · Identification · Génétique bactérienne (11 lots) |
| Vaccins, sérothérapie & antiviraux | 200 | Plateformes vaccinales · Vaccins antibactériens et antiviraux · PEV Algérie · Sérothérapie · APE (11 lots) |
| Examen blanc | 40 | Mélange aléatoire des 11 thèmes |

## Fonctionnalités

- QCM à **réponses multiples** : sélectionnez une ou plusieurs propositions, validez avec le bouton ou la touche `Entrée`.
- **Notation exacte** : une question n'est juste que si la sélection correspond exactement à l'ensemble des bonnes réponses.
- **🔤 Propositions mélangées** : l'ordre des propositions change **aléatoirement à chaque session** (chargement, « Recommencer », changement de toggle) — les lettres des bonnes réponses et des explications sont recalculées automatiquement. Désactivable via le bouton `🔤 Propositions` (préférence mémorisée).
- **Feedback immédiat** après chaque question : bonnes réponses + explication détaillée (+ commentaire pédagogique et sources PDF quand disponibles).
- **Navigation clavier** : touches `1`–`n` pour cocher, `Entrée` pour valider / passer.
- Option **🔀 Questions** pour randomiser l'ordre des questions.
- **Meilleur score** mémorisé localement (localStorage) pour chaque thème — affiché sur la page d'accueil.
- Récapitulatif des **questions à revoir** en fin de quiz.
- Interface **responsive** (mobile / tablette / desktop), 100 % statique : aucun serveur, aucune dépendance.

## Structure du projet

```
.
├── index.html          Page d'accueil (thèmes groupés Virologie / Bactériologie + fonctionnalités)
├── quiz.html           Moteur de quiz (?q=<id> avec id ∈ manifest, ou exam)
├── data/
│   ├── manifest.js     Métadonnées des thèmes (généré)
│   ├── hepatites.js    Banque de questions — hépatites virales (généré)
│   ├── imfv.js         Banque de questions — materno-fœtal (généré)
│   ├── cutanees.js     Banque de questions — cutané (généré)
│   ├── respiratoires.js Banque de questions — respiratoire (généré)
│   ├── snc.js          Banque de questions — SNC (généré)
│   ├── gastro.js       Banque de questions — diagnostic & GEA (généré)
│   ├── onco.js         Banque de questions — oncovirologie (généré)
│   ├── zoonoses.js     Banque de questions — zoonoses & arbovirus (généré)
│   ├── antibiotiques.js Banque de questions — antibiotiques & antibiogramme (généré)
│   ├── bacteriologie.js Banque de questions — bactériologie générale (généré)
│   └── vaccins.js      Banque de questions — vaccins, sérothérapie & antiviraux (généré)
└── .github/workflows/deploy-pages.yml   Déploiement automatique GitHub Pages
```

### Format d'une question (`data/*.js`)

Les fichiers `data/<id>.js` sont **compressés** : la banque de questions (JSON) est déflatée puis encodée en base64 dans le champ `packed`, et décompressée nativement par le navigateur via `DecompressionStream` — aucune dépendance, fonctionne hors ligne. Structure décompressée d'une question :

```js
{ cat: "cCMV · Épidémiologie",          // catégorie affichée en chip
  q: "Énoncé de la question",           // texte de la question
  opts: ["Proposition A", "…"],         // options (2 à 6)
  a: [0, 1, 3],                         // index des bonnes réponses
  exp: "Explication détaillée" }        // chaîne OU tableau [{ i, correct, text }]
// champs optionnels : lot, discipline, difficulty, commentaire (HTML), sources [{pdf, page, section}]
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

Les fichiers `data/*.js` sont générés à partir des QCM HTML sources :
- banques **virologie** : tableau `const QUESTIONS = [...]` dans chaque HTML source ;
- banques **bactériologie** : blocs `<script>ajouterLot("Lot N - …", [...])</script>` (champs `id, discipline, domaine, cat, difficulte, q, opts, a, exp, commentaire_pdf, sources`).

Modifier le fichier source puis régénérer la banque (déflate + base64 dans le champ `packed`), ou éditer directement les fichiers `data/*.js` (mêmes clés : `cat`, `q`, `opts`, `a`, `exp`).
