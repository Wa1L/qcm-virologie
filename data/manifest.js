/* Manifeste des thèmes de QCM — généré automatiquement. */
window.QUIZ_MANIFEST = [
 {
  "id": "hepatites",
  "title": "Hépatites virales",
  "subtitle": "VHA · VHB · VHC · VHD · VHE — systématique, diagnostic, épidémiologie, traitement",
  "icon": "🩺",
  "count": 75,
  "themes": [
   "Caractéristiques virologiques",
   "Épidémiologie",
   "Physiopathologie",
   "Diagnostic",
   "Clinique",
   "Traitement",
   "Étiologies syndromiques"
  ]
 },
 {
  "id": "imfv",
  "title": "Infections virales materno-fœtales",
  "subtitle": "CMV congénital · Diagnostic anténatal · Infections néonatales",
  "icon": "🧬",
  "count": 49,
  "themes": [
   "cCMV",
   "Anténatal",
   "Néonatal",
   "Pièges",
   "Synthèse générale"
  ]
 },
 {
  "id": "cutanees",
  "title": "Infections cutanées virales",
  "subtitle": "Herpesviridae · Poxviridae · Adénovirus · Éruptions morbilliformes",
  "icon": "🩹",
  "count": 56,
  "themes": [
   "Herpesviridae",
   "EBV",
   "CMV",
   "HSV",
   "HSV-1/HSV-2",
   "VZV",
   "HHV-8",
   "HHV-6",
   "Poxviridae",
   "Adénovirus",
   "Éruptions",
   "Rougeole",
   "Syndrome mononucléosique",
   "Éruptions vésiculeuses"
  ]
 },
 {
  "id": "respiratoires",
  "title": "Infections respiratoires virales",
  "subtitle": "Orthomyxovirus · Paramyxoviridae · Surveillance de la grippe",
  "icon": "🫁",
  "count": 46,
  "themes": [
   "Orthomyxovirus",
   "Paramyxoviridae",
   "Surveillance",
   "Respiratoire",
   "Clinique",
   "Traitement"
  ]
 },
 {
  "id": "snc",
  "title": "Infections virales du SNC",
  "subtitle": "Méningites · Encéphalites · Arbovirus neurotropes · Encéphalites chroniques",
  "icon": "🧠",
  "count": 74,
  "themes": [
   "SNC",
   "Méningite",
   "HSV-1",
   "HSV-2",
   "HSV",
   "VZV",
   "CMV",
   "EBV/HHV-6",
   "Encéphalites",
   "Arbovirus",
   "Rhombencéphalite/myélite flasque",
   "ADEM",
   "Anti-NMDAR",
   "Rougeole",
   "LEMP",
   "Infection congénitale",
   "Familles",
   "CMV/EBV/HHV-6",
   "Entérovirus",
   "EV-A71",
   "EV-D68",
   "Poliovirus",
   "WNV",
   "TBEV",
   "JEV",
   "Toscana",
   "Oropouche",
   "Dengue/Zika/Chikungunya",
   "Oreillons",
   "Nipah",
   "Rage",
   "VIH",
   "JC virus",
   "HTLV-1",
   "Immunodéprimé",
   "HAND / PRP",
   "LCR",
   "Diagnostic",
   "PESS",
   "HAND",
   "Traitement"
  ]
 },
 {
  "id": "gastro",
  "title": "Diagnostic virologique & GEA",
  "subtitle": "Culture cellulaire · VIH (OMS/Algérie) · Sérologie · Gastro-entérites virales",
  "icon": "🧫",
  "count": 49,
  "themes": [
   "Culture",
   "VIH",
   "Sérologie",
   "GEA"
  ]
 },
 {
  "id": "onco",
  "title": "Oncovirologie & oncogenèse virale",
  "subtitle": "Polyomaviridae · HPV · Parvovirus B19 · Retroviridae · VHB/VHC/EBV/HHV-8/MCPyV",
  "icon": "🧫",
  "count": 55,
  "themes": [
   "Caractéristiques virales",
   "Physiopathologie",
   "Diagnostic virologique",
   "Clinique",
   "Traitement et prévention",
   "Étiologies syndromiques",
   "Épidémiologie"
  ]
 },
 {
  "id": "zoonoses",
  "title": "Zoonoses, arboviroses & One Health",
  "subtitle": "Zoonoses virales émergentes · Arbovirus · One Health",
  "icon": "🌍",
  "count": 70,
  "themes": [
   "Zoonoses",
   "Virologie",
   "Arbovirus",
   "Épidémiologie",
   "One Health",
   "Physiopathologie",
   "Clinique",
   "Diagnostic",
   "Traitement",
   "Prévention",
   "Synthèse"
  ]
 }
];

/* ------------------------------------------------------------------
   Correctif données : la banque « hepatites » (data/hepatites.js) a été
   publiée avec un caractère base64 manquant (1 caractère perdu sur
   54 584). Ce garde-fou réinsère le caractère à la position exacte au
   moment de la lecture, avant la décompression ; l'intégrité des
   données reste garantie par la somme de contrôle Adler-32 du flux
   zlib. Une fois data/hepatites.js régénéré proprement, le correctif
   devient automatiquement inopérant (garde sur la longueur).
   ------------------------------------------------------------------ */
(function(){
  window.QUIZZES = window.QUIZZES || {};
  var entry = null;
  try {
    Object.defineProperty(window.QUIZZES, "hepatites", {
      configurable: true,
      set: function(v){ entry = v; },
      get: function(){
        if (entry && typeof entry.packed === "string" && entry.packed.length === 54583){
          entry.packed = entry.packed.slice(0, 36929) + "X" + entry.packed.slice(36929);
        }
        return entry;
      }
    });
  } catch(e){ /* environnement très ancien : le reste du site n'est pas affecté */ }
})();
