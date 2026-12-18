// ---------------------------------------------------------------
// Contenu du portfolio. Pour modifier un texte, changez-le ici.
// Chaque champ existe en français (fr) et en anglais (en).
// ---------------------------------------------------------------
window.CONFIG = {
  email: "forkanchrigui5@gmail.com",      // ex. "prenom.nom@gmail.com" : le bouton e-mail apparaît si rempli
  linkedin: "https://www.linkedin.com/in/forkan-chrigui-7796b8287/"    // ex. "https://www.linkedin.com/in/votre-profil" : le bouton apparaît si rempli
};

window.UI = {
  fr: {
    "nav.timeline":"Parcours","nav.projects":"Projets","nav.stages":"Stages","nav.skills":"Compétences","nav.contact":"Contact",
    "hero.tag":"Bonjour ! Du modèle à l’atelier.","hero.title":"Voici","hero.open":"ENSIT · Tunis · Génie mécanique, 3GM Productique",
    "hero.lead":"Élève ingénieure en dernière année de génie mécanique, spécialité productique : <b>Lean Management</b>, <b>planification et ordonnancement</b>, <b>optimisation des processus industriels</b> et <b>gestion de production</b>, <b>du calcul jusqu’à l’atelier</b>.","hero.avail":"À la recherche d’un PFE de 4 à 6 mois à partir de février 2027","contact.cv":"Télécharger le CV",
    "hero.cta1":"Voir les projets","hero.cv":"Voir le CV","hero.cta2":"Me contacter",
    "sec.interests":"Domaines d’intérêt","sec.good":"Ce que je fais de mieux",
    "sec.timeline":"Parcours","sec.timeline.sub":"De la première année d’ingénieur à aujourd’hui, à l’ENSIT.",
    "lang.t":"Langues",
    "sec.projects":"Projets","sec.projects.sub":"Ouvrez un projet pour découvrir la problématique, l’approche et les résultats.","row.hint":"Survolez pour mettre en pause","row.hint.touch":"Faites glisser pour parcourir",
    "sec.stages":"Stages en entreprise","sec.stages.sub":"Deux expériences de terrain : un stage technicien sur un skid de pompage et un stage d’initiation en poste de transport électrique.",
    "sec.skills":"Compétences","sec.cert":"Certifications et formations en ligne",
    "cert.1":"formation en ligne, SAP Learning","cert.2":"formation en ligne, Alison, score 96 %","cert.3":"certification, The Knights of Safety Academy",
    "sec.contact":"Contact","sec.contact.sub":"Un stage, un PFE ou une question sur un projet ? Écrivez-moi : je réponds volontiers.",
    "foot":"Portfolio d’ingénieur, ENSIT","foot.top":"Haut de page ↑",
    "d.more":"Détail de l’approche et des résultats","d.of":"sur","d.prevI":"Image précédente","d.nextI":"Image suivante","d.prob":"Problématique","d.app":"Approche","d.mt":"Outils et méthodes","d.meth":"Méthodes","d.tools":"Outils","d.kw":"Mots-clés","d.note":"Cadre du projet","d.repo":"Voir le code sur GitHub","d.res":"Résultats","detail":"Voir le détail","source":"Source","prev":"Précédent","next":"Suivant",
    "cat.opt":"Optimisation","cat.prod":"Production et qualité","cat.sim":"Simulation et CAO","cat.ent":"Entrepreneuriat","cat.stage":"Stage"
  },
  en: {
    "nav.timeline":"Journey","nav.projects":"Projects","nav.stages":"Internships","nav.skills":"Skills","nav.contact":"Contact",
    "hero.tag":"Hello! From model to shop floor.","hero.title":"Meet","hero.open":"ENSIT · Tunis · Mechanical engineering, 3GM Production",
    "hero.lead":"Final-year mechanical engineering student, production specialisation: <b>Lean Management</b>, <b>planning and scheduling</b>, <b>industrial process optimisation</b> and <b>production management</b>, <b>from calculation to the shop floor</b>.","hero.avail":"Looking for a 4 to 6-month final-year project (PFE) starting February 2027","contact.cv":"Download CV",
    "hero.cta1":"View projects","hero.cv":"View CV","hero.cta2":"Contact me",
    "sec.interests":"Areas of interest","sec.good":"What I do best",
    "sec.timeline":"Journey","sec.timeline.sub":"From the first engineering year to today, at ENSIT.",
    "lang.t":"Languages",
    "sec.projects":"Projects","sec.projects.sub":"Open a project to discover the problem, the approach and the results.","row.hint":"Hover to pause","row.hint.touch":"Swipe to browse",
    "sec.stages":"Internships","sec.stages.sub":"Two field experiences: a technician internship on a pumping skid and an introductory internship in an electrical transmission substation.",
    "sec.skills":"Skills","sec.cert":"Certifications and online courses",
    "cert.1":"online course, SAP Learning","cert.2":"online course, Alison, score 96 %","cert.3":"certification, The Knights of Safety Academy",
    "sec.contact":"Contact","sec.contact.sub":"An internship, a final-year project or a question about a project? Write to me, I’m happy to answer.",
    "foot":"Engineer’s portfolio, ENSIT","foot.top":"Back to top ↑",
    "d.more":"Approach and results in detail","d.of":"of","d.prevI":"Previous image","d.nextI":"Next image","d.prob":"Problem","d.app":"Approach","d.mt":"Tools and methods","d.meth":"Methods","d.tools":"Tools","d.kw":"Keywords","d.note":"Project scope","d.repo":"View code on GitHub","d.res":"Results","detail":"See details","source":"Source","prev":"Previous","next":"Next",
    "cat.opt":"Optimisation","cat.prod":"Production and quality","cat.sim":"Simulation and CAD","cat.ent":"Entrepreneurship","cat.stage":"Internship"
  }
};

// Phrases qui s’écrivent sous le nom
window.TYPED = {
  fr: ["Élève ingénieure en génie mécanique, spécialité productique","Lean Management et gestion de production","Planification et ordonnancement","Optimisation des processus industriels"],
  en: ["Mechanical engineering student, production specialisation","Lean Management and production management","Planning and scheduling","Industrial process optimisation"]
};

window.INTERESTS = {
  fr: ["Supply chain et ERP","Optimisation et recherche opérationnelle","Lean manufacturing","Simulation numérique et CAO","Robotique industrielle","Qualité et ISO 9001","Maintenance industrielle","Entrepreneuriat"],
  en: ["Supply chain and ERP","Optimisation and operations research","Lean manufacturing","Numerical simulation and CAD","Industrial robotics","Quality and ISO 9001","Industrial maintenance","Entrepreneurship"]
};

window.STRENGTHS = {
  fr: [
    ["Modéliser et optimiser","PLNE, programmation par contraintes et Python : 15 solutions de Pareto en quelques secondes."],
    ["Améliorer un flux de production","SMED, VSM et simulation : changement de série ramené de 45 à 30 minutes (cas d’étude)."],
    ["Dimensionner une installation","Skid de pompage chez SNDP AGIL : pompe, moteur de 18,5 kW, instrumentation et sécurité."],
    ["Concevoir et simuler en 3D","CATIA V5, Abaqus et RoboDK, du plan au modèle validé."]
  ],
  en: [
    ["Model and optimise","MILP, constraint programming and Python: 15 Pareto solutions in a few seconds."],
    ["Improve a production flow","SMED, VSM and simulation: changeover cut from 45 to 30 minutes (case study)."],
    ["Size an installation","Pumping skid at SNDP AGIL: pump, 18.5 kW motor, instrumentation and safety."],
    ["Design and simulate in 3D","CATIA V5, Abaqus and RoboDK, from drawing to validated model."]
  ]
};

window.TIMELINE = {
  fr: [
    {when:"2023 – 2024", title:"1re année, cycle ingénieur en génie mécanique", school:"ENSIT",
     desc:"Premier projet de fin d’année : mise en place d’un système qualité ISO 9001 pour une entreprise fictive de jus de fraise.", go:"iso"},
    {when:"2024 – 2025", title:"2e année, génie mécanique", school:"ENSIT",
     desc:"Stage d’initiation à la STEG, tamis de sable vibrant, simulation d’usinage CNC, flow shop (CP, PLNE, Q-learning) et certification ISO 9001:2015.", go:"flowshop"},
    {when:"2025 – 2026", title:"Génie mécanique, 3GM Productique", school:"ENSIT",
     desc:"SMED, forgeage et moulage sous CATIA, robot sous RoboDK, plaques acier-aluminium sous Abaqus, ERP Prélude, puis stage technicien chez SNDP AGIL (juin–juillet 2026).", go:"sndp"},
    {when:"2026 – 2027", title:"Projets en cours et récents", school:"ENSIT",
     desc:"Logistique inverse (front de Pareto), business plan AquaCatch pour le cours Création d’Entreprise, formations SAP S/4HANA et SAP MM.", go:"aquacatch"}
  ],
  en: [
    {when:"2023 – 2024", title:"1st year, mechanical engineering degree", school:"ENSIT",
     desc:"First end-of-year project: setting up an ISO 9001 quality system for a fictional strawberry-juice company.", go:"iso"},
    {when:"2024 – 2025", title:"2nd year, mechanical engineering", school:"ENSIT",
     desc:"Introductory internship at STEG, vibrating sand sieve, CNC machining simulation, flow shop (CP, MILP, Q-learning) and ISO 9001:2015 certification.", go:"flowshop"},
    {when:"2025 – 2026", title:"Mechanical engineering, 3GM Production", school:"ENSIT",
     desc:"SMED, forging and casting in CATIA, robot in RoboDK, steel-aluminium plates in Abaqus, Prélude ERP, then a technician internship at SNDP AGIL (June–July 2026).", go:"sndp"},
    {when:"2026 – 2027", title:"Current and recent projects", school:"ENSIT",
     desc:"Reverse logistics (Pareto front), AquaCatch business plan for the Business Creation course, SAP S/4HANA and SAP MM courses.", go:"aquacatch"}
  ]
};

window.LANGS = {fr:"Arabe (langue maternelle) · Français (C1) · Anglais (C1)", en:"Arabic (native) · French (C1) · English (C1)"};

// Compétences : un domaine = un titre + une liste de points
window.SKILLS = {
  fr: [
    ["ERP et supply chain",["PDP et MRP","SAP S/4HANA (PP) et SAP MM","ERP Prélude","Gestion des stocks"],"peach"],
    ["Conception et fabrication",["SolidWorks, CATIA V5, Siemens NX","AutoCAD Plant 3D","Analyse fonctionnelle (APTE)","Programmation CN"],"blue"],
    ["Simulation et robotique",["Abaqus (éléments finis)","MATLAB/Simulink","RoboDK, cinématique","Méthodes numériques"],"lav"],
    ["Optimisation",["PLNE, CP (IBM CPLEX, PuLP)","Heuristiques, programmation dynamique","Q-learning","SimPy, AHP"],"mint"],
    ["Informatique et data",["Python, NumPy","SQL, Excel avancé","Git et GitHub","Tests avec pytest"],"blue"],
    ["Lean et qualité",["Kanban, SMED, VSM, Yamazumi","5S, Kaizen, PDCA","SPC, Ishikawa, Pareto, AMDEC","ISO 9001, indicateurs (KPI)"],"mint"],
    ["Maintenance et électrique",["Maintenance préventive, GMAO","Métrologie, capteurs","Électrotechnique, instrumentation","Protections électriques, ATEX"],"rose"],
    ["Mécanique et thermique",["Structures, milieux continus","Vibrations","Transfert thermique","Fluides, thermodynamique"],"peach"]
  ],
  en: [
    ["ERP and supply chain",["Master schedule and MRP","SAP S/4HANA (PP) and SAP MM","Prélude ERP","Inventory management"],"peach"],
    ["Design and manufacturing",["SolidWorks, CATIA V5, Siemens NX","AutoCAD Plant 3D","Functional analysis (APTE)","CNC programming"],"blue"],
    ["Simulation and robotics",["Abaqus (finite elements)","MATLAB/Simulink","RoboDK, kinematics","Numerical methods"],"lav"],
    ["Optimisation",["MILP, CP (IBM CPLEX, PuLP)","Heuristics, dynamic programming","Q-learning","SimPy, AHP"],"mint"],
    ["Computing and data",["Python, NumPy","SQL, advanced Excel","Git and GitHub","Testing with pytest"],"blue"],
    ["Lean and quality",["Kanban, SMED, VSM, Yamazumi","5S, Kaizen, PDCA","SPC, Ishikawa, Pareto, FMEA","ISO 9001, KPIs"],"mint"],
    ["Maintenance and electrical",["Preventive maintenance, CMMS","Metrology, sensors","Electrical engineering, instrumentation","Electrical protection, ATEX"],"rose"],
    ["Mechanics and thermal",["Structures, continuum mechanics","Vibrations","Heat transfer","Fluids, thermodynamics"],"peach"]
  ]
};

// cat : opt | prod | sim | ent | stage
window.PROJECTS = [
{
  id:"logistique-inverse", cat:"opt", img:"chart-pareto.png", period:"09–10/2026",
  alt:{fr:"Front de Pareto de 15 solutions : tonnage valorisé en fonction du coût annuel",en:"Pareto front of 15 solutions: recovered tonnage versus annual cost"},
  title:{fr:"Logistique inverse : front de Pareto",en:"Reverse logistics: Pareto front"},
  tags:["PLNE","Python","PuLP","HiGHS"],
  fig:{fr:"15 solutions de Pareto en quelques secondes",en:"15 Pareto solutions in a few seconds"},
  sum:{fr:"Réseau à 3 échelons (40 nœuds) modélisé en PLNE bi-objectif : coût minimisé, tonnage valorisé maximisé.",en:"A 3-tier network (40 nodes) modelled as a bi-objective MILP: minimise cost, maximise recovered tonnage."},
  more:{fr:["Données synthétiques (aucun cas réel) : 20 points de collecte (14 275 t), 12 centres de tri et 8 centres de traitement candidats.",
    "Méthode ε-contrainte : front de 15 solutions de Pareto en quelques secondes, de 2,84 M€ (6 129 t) à 4,65 M€ (11 460 t) ; le compromis n°12 valorise 10 318 t pour 3,90 M€.",
    "Réseau le moins cher : perte de capacité moyenne de 39,2 % sur 5 scénarios de panne. Réseau robuste à +3,3 % de coût : 20,7 %.",
    "Sur 12 instances, la perte baisse de 35,8 % en moyenne (de 2,2 % à 68,4 % selon l’instance) pour +5,45 % de coût."],
    en:["Synthetic data (no real case): 20 collection points (14,275 t), 12 candidate sorting centres and 8 candidate processing centres.",
    "ε-constraint method: front of 15 Pareto solutions in a few seconds, from €2.84 M (6,129 t) to €4.65 M (11,460 t); compromise no. 12 recovers 10,318 t for €3.90 M.",
    "Cheapest network: average capacity loss of 39.2 % over 5 disruption scenarios. Robust network at +3.3 % cost: 20.7 %.",
    "Across 12 instances, the loss falls by 35.8 % on average (from 2.2 % to 68.4 % depending on the instance) for +5.45 % cost."]},
  src:{fr:"Rapport de projet : logistique inverse.",en:"Project report: reverse logistics."}
},
{
  id:"erp", cat:"opt", img:"chart-erp.png", period:"01–05/2026",
  alt:{fr:"Réduction des ruptures article-semaine pour huit scénarios, le scénario S7 est le meilleur",en:"Item-week stock-out reduction across eight scenarios, with S7 the best"},
  title:{fr:"ERP Prélude et calcul MRP",en:"Prélude ERP and MRP calculation"},
  tags:["ERP Prélude","MRP","Scénarios"],
  fig:{fr:"46,3 % de ruptures en moins (simulation)",en:"46.3 % fewer stock-outs"},
  sum:{fr:"Paramétrage d’un ERP de production (50 articles) et calcul du MRP sur 12 semaines, comparé sur 9 scénarios.",en:"Set-up of a production ERP (50 items) and a 12-week MRP run, compared across 9 scenarios."},
  more:{fr:[
    "Cas d’école, données fictives : 50 articles, nomenclatures à 3 niveaux, 10 gammes et ordres associés.",
    "MRP sur 12 semaines : besoins nets, jalonnement, ordres de fabrication et d’achat.",
    "Sur données fictives et 1 000 tirages simulés, le scénario S7 (couverture de 2 semaines sur les achats longs délais et les sous-ensembles, plus 0,5 semaine de stock de sécurité sur les produits finis) réduit de 46,3 % les ruptures article-semaine pour +4,1 k€ sur 12 semaines.",
    "Les ordres d’achat passent de 328 à 196 avec les lots regroupés."],
    en:[
    "Textbook case with fictitious data: 50 items, 3-level bills of materials, 10 routings and associated orders.",
    "12-week MRP: net requirements, scheduling, manufacturing and purchase orders.",
    "On fictitious data and 1,000 simulated draws, scenario S7 (2-week coverage on long-lead purchases and subassemblies, plus half a week of safety stock on finished goods) cuts item-week stock-outs by 46.3 % for +€4.1 k over 12 weeks.",
    "Purchase orders fall from 328 to 196 with grouped lots."]},
  src:{fr:"Rapport de configuration ERP Prélude et calcul MRP.",en:"Prélude ERP configuration and MRP report."}
},
{
  id:"flowshop", cat:"opt", img:"chart-flowshop.png", period:"02–05/2025",
  alt:{fr:"Temps de calcul de la CP, de la PLNE et du Q-learning sur 20 et 50 tâches (échelle logarithmique)",en:"Computation time of CP, MILP and Q-learning on 20 and 50 jobs (log scale)"},
  title:{fr:"Flow shop : CP, PLNE et Q-learning",en:"Flow shop: CP, MILP and Q-learning"},
  tags:["CPLEX","OPL","CP","PLNE","Q-learning","Python"],
  fig:{fr:"CP : environ 1 s ; PLNE : 1 800 s sans preuve",en:"CP: about 1 s; MILP: 1,800 s without proof"},
  sum:{fr:"Flow shop de permutation (minimisation du makespan) : comparaison de la programmation par contraintes, de la PLNE sous CPLEX et du Q-learning sur deux instances de 20 et 50 tâches.",en:"Permutation flow shop (makespan minimisation): constraint programming, MILP in CPLEX and Q-learning compared on two instances of 20 and 50 jobs."},
  more:{fr:["Deux instances générées au hasard, 20 tâches × 5 machines et 50 × 5 (une seule par taille). CP et PLNE écrites en OPL sous IBM ILOG CPLEX ; Q-learning en Python, à partir d’un dépôt GitHub public.",
    "CP : 1,04 s sur 20×5 (makespan 1 312, gap 3,5 %) et 1,33 s sur 50×5 (2 658, optimum prouvé).",
    "PLNE : limite de 1 800 s atteinte dans les deux cas, gaps de 47,34 % et 78,45 % ; meilleur makespan sur 20×5 (1 265), 2 660 sur 50×5.",
    "Q-learning : 0,0465 s et 0,734 s après entraînement, mais 9,1 % et 7,3 % au-dessus du meilleur makespan ; temps d’entraînement non mesuré.",
    "Limites signalées dans le rapport : une instance par taille, et un gap de la CP sur 20×5 à revérifier (incohérent avec le 1 265 de la PLNE)."],
    en:["Two randomly generated instances, 20 jobs × 5 machines and 50 × 5 (one per size). CP and MILP written in OPL in IBM ILOG CPLEX; Q-learning in Python, based on a public GitHub repository.",
    "CP: 1.04 s on 20×5 (makespan 1,312, gap 3.5 %) and 1.33 s on 50×5 (2,658, proven optimal).",
    "MILP: 1,800 s limit reached in both cases, gaps of 47.34 % and 78.45 %; best makespan on 20×5 (1,265), 2,660 on 50×5.",
    "Q-learning: 0.0465 s and 0.734 s after training, but 9.1 % and 7.3 % above the best makespan; training time not measured.",
    "Limits stated in the report: one instance per size, and the CP gap on 20×5 needs rechecking (inconsistent with the MILP’s 1,265)."]},
  src:{fr:"Rapport flow shop CP, PLNE et Q-learning.",en:"Flow shop report: CP, MILP and Q-learning."}
},
{
  id:"smed", cat:"prod", img:"chart-smed.png", period:"10–12/2025",
  alt:{fr:"Diagramme en cascade du changement de série de 45 à 30 minutes",en:"Waterfall chart of the changeover from 45 to 30 minutes"},
  title:{fr:"SMED : changement de série de 45 à 30 min",en:"SMED: changeover from 45 to 30 min"},
  tags:["SMED","VSM","Yamazumi","SimPy"],
  fig:{fr:"Cas d’étude · −33 % de temps de changement",en:"Case study · −33 % changeover time"},
  sum:{fr:"Cas d’étude du goulet CNC : changement de série de 45 à 30 minutes avec la méthode SMED, capacité confirmée par simulation SimPy (sans mesure en atelier).",en:"Case study of the CNC bottleneck: changeover from 45 to 30 minutes with SMED, capacity confirmed by SimPy simulation (no workshop measurement)."},
  more:{fr:["Cas d’étude : durées de référence (45 → 30 min, 353 → 383 pièces par jour). Aucune mesure ni modification dans un atelier réel.",
    "VSM, décomposition en 11 tâches (détail illustratif), classement interne/externe et Yamazumi ; 9 min de tâches externes étaient faites machine arrêtée.",
    "Trois gains : outils préparés avant l’arrêt (−6 min), programme prêt avant l’arrêt (−3 min), réglage hors machine (−6 min).",
    "Le changement passe de 45 à 30 minutes ; la capacité de 353 à 383 pièces par jour (+8,5 %) avec 2 changements par jour.",
    "Simulation SimPy sur 200 jours : 352,8 → 382,7 pièces par jour ; gain de 30,0 pièces, positif chaque jour."],
    en:["Case study: reference durations (45 → 30 min, 353 → 383 parts a day). No measurement or change in a real workshop.",
    "VSM, breakdown into 11 tasks (illustrative detail), internal/external classification and Yamazumi; 9 min of external tasks were done with the machine stopped.",
    "Three gains: tools prepared before stopping (−6 min), program ready before stopping (−3 min), off-machine setting (−6 min).",
    "Changeover drops from 45 to 30 minutes; capacity from 353 to 383 parts a day (+8.5 %) with 2 changeovers a day.",
    "SimPy simulation over 200 days: 352.8 → 382.7 parts a day; gain of 30.0 parts, positive every day."]},
  src:{fr:"Fiche de synthèse SMED.",en:"SMED summary sheet."}
},
{
  id:"iso", cat:"prod", img:"iso-carto.png", period:"09–12/2024",
  alt:{fr:"Cartographie des processus d’une entreprise fictive de jus de fraise",en:"Process map of a fictional strawberry-juice company"},
  title:{fr:"ISO 9001 : projet de fin d’année",en:"ISO 9001: end-of-year project"},
  tags:["ISO 9001","Processus","KPI","PDCA"],
  fig:{fr:"3 indicateurs · procédure en 9 étapes",en:"3 KPIs · 9-step procedure"},
  sum:{fr:"Comprendre la norme ISO 9001 puis l’appliquer à une entreprise fictive de production de jus de fraise.",en:"Understand ISO 9001, then apply it to a fictional strawberry-juice company."},
  more:{fr:[
    
    "Cartographie des processus (management, réalisation, support) et processus de production en 5 activités avec acteurs, ressources et 3 indicateurs : non-conformité du jus, efficacité des machines d’extraction, non-conformité des emballages.",
    "Procédure de préparation des fraises (PRC.PRE.01), logigramme et fiches d’enregistrement.",
    "Procédure de mise en place de la norme (PRC.ELA.01) en 9 étapes, de l’engagement de la direction à l’audit de certification."],
    en:[
    
    "Process map (management, realisation, support) and a production process in 5 activities with actors, resources and 3 KPIs: juice non-conformity rate, extraction machine efficiency, packaging non-conformity rate.",
    "Strawberry preparation procedure (PRC.PRE.01), flowchart and record forms.",
    "Standard implementation procedure (PRC.ELA.01) in 9 steps, from management commitment to the certification audit."]},
  src:{fr:"Rapport de projet de fin d’année, 1re Génie Mécanique, 2023-2024.",en:"End-of-year project report, 1st-year Mechanical Engineering, 2023-2024."}
},
{
  id:"abaqus", cat:"sim", img:"abaqus-deformation.jpg", period:"01–05/2026",
  alt:{fr:"Champ de déformation d’une plaque multicouche acier-aluminium simulée sous Abaqus",en:"Strain field of a steel-aluminium multilayer plate simulated in Abaqus"},
  title:{fr:"Abaqus : plaques acier-aluminium (FGM)",en:"Abaqus: steel-aluminium plates (FGM)"},
  tags:["Abaqus","Éléments finis","FGM"],
  fig:{fr:"Écart < 0,4 % avec la loi des mélanges",en:"< 0.4 % from the rule of mixtures"},
  sum:{fr:"Flexion 3 points et traction de plaques à gradient fonctionnel acier-aluminium, de 2 à 12 couches.",en:"3-point bending and tension of steel-aluminium functionally graded plates, from 2 to 12 layers."},
  more:{fr:[
    "Empilements alternés et symétriques comparés : la flexion est sensible à la position des couches.",
    "L’énergie de déformation maximale passe de 87,3 % à 70,1 % de celle de l’acier pur quand on passe de 2 à 12 couches.",
    "Modèle validé : maillage de 1 mm retenu (variation < 1 % avec 0,75 mm), module apparent de 139,0 à 139,4 GPa pour 139,5 GPa en théorie.",
    ],
    en:[
    "Alternating and symmetric stackings compared: bending is sensitive to layer position.",
    "Maximum strain energy falls from 87.3 % to 70.1 % of pure steel when going from 2 to 12 layers.",
    "Model validated: 1 mm mesh kept (< 1 % change with 0.75 mm), apparent modulus of 139.0 to 139.4 GPa against 139.5 GPa in theory.",
    ]},
  src:{fr:"Rapport PFA 2.",en:"Second-year project report (PFA 2)."}
},
{
  id:"robodk", cat:"sim", img:"robot-trajectoire.png", period:"01–05/2026",
  alt:{fr:"Robot Epson C3 simulé sous RoboDK avec la trajectoire d’un pion entre deux maquettes",en:"Epson C3 robot simulated in RoboDK with the trajectory of a peg between two mock-ups"},
  title:{fr:"Robot Epson C3 sous RoboDK",en:"Epson C3 robot in RoboDK"},
  tags:["RoboDK","Python","SPEL+"],
  fig:{fr:"6 axes · 9 cibles",en:"6 axes · 9 targets"},
  sum:{fr:"Simulation hors ligne du déplacement d’un pion entre deux maquettes, puis génération du programme du robot réel.",en:"Offline simulation of moving a peg between two mock-ups, then generating the real robot’s program."},
  more:{fr:[
    "Scène RoboDK : robot, pion, deux maquettes et organe terminal modélisés sous CATIA V5.",
    "Trajectoire en MoveJ (articulaire) et MoveL (linéaire) sur 9 cibles : approche, prise, dépose et retour.",
    "Programme SPEL+ pour le contrôleur RC180, généré depuis RoboDK (Python).",
    "La simulation valide l’enchaînement des mouvements ; le rapport ne chiffre pas d’écart avec la cellule réelle."],
    en:[
    "RoboDK scene: robot, peg, two mock-ups and end effector modelled in CATIA V5.",
    "MoveJ (joint) and MoveL (linear) trajectory over 9 targets: approach, pick, place and return.",
    "SPEL+ program for the RC180 controller, generated from RoboDK (Python).",
    "The simulation validates the motion sequence; the report gives no figure for the gap with the real cell."]},
  src:{fr:"TP de robotique, 2GM-A, 2025-2026.",en:"Robotics lab, 2GM-A, 2025-2026."}
},
{
  id:"cnc", cat:"sim", img:null, period:"2024–2025",
  title:{fr:"Simulation d’usinage sur machine CNC",en:"CNC machining simulation"},
  tags:["CATIA V5","CNC","Programmation CN"],
  fig:{fr:"Machines 3, 4 et 5 axes",en:"3-, 4- and 5-axis machines"},
  sum:{fr:"De la machine-outil au programme CN : étudier, modéliser, planifier puis simuler l’usinage d’une pièce.",en:"From machine tool to CNC program: study, model, plan and simulate the machining of a part."},
  more:{fr:[
    "Étude des machines-outils à 3, 4 et 5 axes.",
    "Modélisation d’une machine 3 axes et d’une machine 5 axes sous CATIA.",
    "Planification du processus de fabrication de la pièce.",
    "Génération et simulation des trajectoires d’outil et des programmes CN."],
    en:[
    "Study of 3-, 4- and 5-axis machine tools.",
    "Modelling of a 3-axis and a 5-axis machine in CATIA.",
    "Planning of the part’s manufacturing process.",
    "Generation and simulation of tool paths and CNC programs."]},
  src:{fr:"ENSIT, 2024-2025.",en:"ENSIT, 2024-2025."}
},
{
  id:"pao", cat:"sim", img:"bielle-3d.png", period:"2025–2026",
  alt:{fr:"Bielle forgée modélisée sous CATIA V5",en:"Forged connecting rod modelled in CATIA V5"},
  title:{fr:"Forgeage et moulage sous CATIA V5",en:"Forging and sand casting in CATIA V5"},
  tags:["CATIA V5","Forgeage","Moulage"],
  fig:{fr:"Bielle forgée · mors moulé",en:"Forged rod · cast clamp jaw"},
  sum:{fr:"Conception de pièces forgées et moulées : dépouilles, congés, surépaisseurs, plan de joint et moule en sable.",en:"Design of forged and cast parts: draft, fillets, machining allowances, parting line and sand mould."},
  more:{fr:[
    "TP1 : galet en acier C35, dépouilles de 3° et 6°, congés de 0,5 à 1,5 mm.",
    "TP2 : bielle forgée, congés de 1 mm, plan de joint, matrices d’estampage et mise en plan.",
    "TP3 : moulage en sable d’un mors de serre-joint, 14 surépaisseurs, noyau de 0,24 kg, masselottes H/D = 2, chenal de 20 × 40 mm."],
    en:[
    "Lab 1: C35 steel roller, 3° and 6° draft, 0.5 to 1.5 mm fillets.",
    "Lab 2: forged connecting rod, 1 mm fillets, parting line, forging dies and drawing.",
    "Lab 3: sand casting of a clamp jaw, 14 machining allowances, 0.24 kg core, risers with H/D = 2, 20 × 40 mm runner."]},
  src:{fr:"Comptes rendus de TP1, TP2 et TP3 de PAO, 2025-2026.",en:"Computer-aided process labs 1 to 3, 2025-2026."},
  gallery:["moule-sable.png"]
},
{
  id:"cuve", cat:"sim", img:"cuve-catia.png", period:"CATIA V5",
  alt:{fr:"Modèle 3D d’une cuve de régulation avec nervures radiales",en:"3D model of a flow-control tank with radial ribs"},
  title:{fr:"Cuve de régulation d’eaux pluviales",en:"Stormwater flow-control tank"},
  tags:["CATIA V5","Modélisation 3D"],
  fig:{fr:"Ø1 500 mm · col Ø745 mm",en:"Ø1,500 mm · neck Ø745 mm"},
  sum:{fr:"Modélisation 3D d’une cuve à nervures radiales d’après un plan constructeur de 1 500 L.",en:"3D model of a ribbed tank from a manufacturer’s 1,500 L drawing."},
  more:{fr:[
    "Corps bombé de Ø1 500 mm et 1 725 mm de haut, col cylindrique de Ø745 mm, raccords de Ø110 mm.",
    "Fonction étudiée : limiter le débit de rejet au réseau pluvial en cas d’orage (vanne calibrée de 0,75 à 2,5 l/s et pompe à flotteur)."],
    en:[
    "Domed body Ø1,500 mm and 1,725 mm tall, cylindrical neck Ø745 mm, Ø110 mm connections.",
    "Function studied: limit the discharge into the storm network during a downpour (valve calibrated from 0.75 to 2.5 l/s and float pump)."]},
  src:{fr:"Modèle CATIA V5 personnel ; dimensions d’un plan constructeur, fonction d’après la fiche produit.",en:"Own CATIA V5 model; dimensions from a manufacturer drawing, function from the product sheet."}
},
{
  id:"tamis", cat:"sim", img:"tamis-3d-card.png", period:"2024–2025",
  alt:{fr:"Deux vues 3D du tamis de sable avec moteur, bielle-manivelle et châssis",en:"Two 3D views of the sand sieve with motor, crank-rod and frame"},
  title:{fr:"Tamis de sable vibrant à bielle-manivelle",en:"Vibrating sand sieve with crank-rod"},
  tags:["SolidWorks","Analyse fonctionnelle","AMDEC"],
  fig:{fr:"Cahier des charges : course 20 à 50 mm · 2 à 5 Hz",en:"Specification: stroke 20–50 mm · 2–5 Hz"},
  sum:{fr:"Conception d’un tamis motorisé dont le va-et-vient horizontal remplace le tamisage à la main.",en:"Design of a motorised sieve whose horizontal back-and-forth replaces hand sieving."},
  more:{fr:[
    "Analyse fonctionnelle : FS1 tamiser le sable brut (50 %), FS2 déchets dans des seaux (30 %), FS3 régler et contrôler (10 %), FS4 se stabiliser (10 %).",
    "Maille interchangeable de 2 ou 5 mm, pente de 5 à 10°.",
    "AMDEC de cinq composants, carter et arrêt d’urgence.",
    ],
    en:[
    "Functional analysis: FS1 sieve raw sand (50 %), FS2 waste into buckets (30 %), FS3 adjust and control (10 %), FS4 stay stable (10 %).",
    "Interchangeable 2 or 5 mm mesh, 5 to 10° slope.",
    "FMEA of five components, guard and emergency stop.",
    ]},
  src:{fr:"Rapport de projet d’ingénierie des systèmes, 2024-2025.",en:"Systems engineering project report, 2024-2025."}
},
{
  id:"aquacatch", cat:"ent", img:"chart-aquacatch.png", period:"2026–2027",
  alt:{fr:"Résultat annuel d’AquaCatch selon le nombre de sites équipés : seuil de rentabilité à 7 sites",en:"AquaCatch annual result by number of sites equipped: break-even at 7 sites"},
  title:{fr:"AquaCatch : business plan d’une start-up",en:"AquaCatch: start-up business plan"},
  tags:["Business plan","Étude financière","SARL","Startup Act"],
  fig:{fr:"Seuil de rentabilité : 7 sites par an",en:"Break-even: 7 sites a year"},
  sum:{fr:"Pièges flottants à déchets fabriqués en Tunisie pour oueds, canaux et ports : étude de marché, financière et juridique.",en:"Floating waste traps made in Tunisia for wadis, canals and ports: market, financial and legal study."},
  more:{fr:[
    "Projet d’entrepreneuriat du cours Création d’Entreprise (ENSIT, 3GM Productique). Mon rôle : technique et production (conception des filets et barrages, fabrication, installation, SAV, contrôle qualité).",
    "Offre tout-en-un : capter, retirer puis valoriser les déchets flottants avant la mer, avec fabrication locale, installation et entretien. Prix de travail : environ 14 000 TND par site la première année (8 000 d’installation et 6 000 d’entretien).",
    "Marché : ports en priorité, puis municipalités, zones industrielles (site pilote) et hôtels (prescripteurs). Hypothèse de 60 prospects qualifiés et de 6 à 15 sites équipés en 12 mois, 10 au scénario central.",
    "Finance : lancement de 24 500 TND (12 000 d’apport des associés, 12 500 de prêt à environ 409 TND par mois). Marge de 6 200 TND par site (44 %) pour 39 600 TND de charges fixes par an, donc seuil à 6,4 soit 7 sites ; résultat de +22 400 TND à 10 sites.",
    "Trésorerie : besoin en fonds de roulement d’environ 19 500 TND (37 000 sans acompte), couvert par un acompte de 40 %, un pilote payé à 30 jours et une ligne de 15 000 TND.",
    "Juridique : SARL ; autorisations d’exploitation à confirmer ; label Startup Act possible mais non acquis, aucune aide n’est comptée dans le financement.",
    "Prix, taux de conversion et chiffre d’affaires sont des hypothèses de travail, à valider par entretiens, devis et pilote."],
    en:[
    "Entrepreneurship project for the Business Creation course (ENSIT, 3GM Production). My role: technical and production (design of nets and booms, manufacturing, installation, after-sales, quality control).",
    "All-in-one offer: capture, remove, then recover floating waste before it reaches the sea, with local manufacturing, installation and maintenance. Working price: about 14,000 TND per site in year one (8,000 installation and 6,000 maintenance).",
    "Market: ports first, then municipalities, industrial zones (pilot site) and hotels (prescribers). Assumption of 60 qualified prospects and 6 to 15 sites equipped in 12 months, 10 in the central scenario.",
    "Finance: 24,500 TND launch budget (12,000 partner contribution, 12,500 loan at about 409 TND a month). Margin of 6,200 TND per site (44 %) against 39,600 TND of fixed costs a year, so break-even at 6.4, i.e. 7 sites; result of +22,400 TND at 10 sites.",
    "Cash: working-capital need of about 19,500 TND (37,000 without a deposit), covered by a 40 % deposit, a pilot paid at 30 days and a 15,000 TND credit line.",
    "Legal: limited liability company (SARL); operating permits to be confirmed; Startup Act label possible but not guaranteed, no subsidy is counted in the financing.",
    "Prices, conversion rate and revenue are working assumptions, to be validated through interviews, quotes and a pilot."]},
  src:{fr:"Présentation AquaCatch, ENSIT, Création d’Entreprise, 2026/2027. Graphique recalculé à partir des chiffres de la présentation.",en:"AquaCatch presentation, ENSIT, Business Creation, 2026/2027. Chart recomputed from the presentation figures."}
},
{
  id:"sndp", cat:"stage", img:"sndp-synoptique.png", period:"08/06 – 08/07/2026",
  alt:{fr:"Synoptique fonctionnel du skid de pompage",en:"Functional diagram of the pumping skid"},
  title:{fr:"SNDP AGIL : skid de pompage pour le soutage",en:"SNDP AGIL: pumping skid for ship bunkering"},
  tags:["Stage technicien","Pompe centrifuge","ATEX","Dimensionnement"],
  fig:{fr:"Moteur proposé : 18,5 kW",en:"Proposed motor: 18.5 kW"},
  sum:{fr:"Étude fonctionnelle et dimensionnement d’un skid de pompage de gasoil (50 m³/h sous 65 m) à la station Marina Bizerte.",en:"Functional study and sizing of a diesel pumping skid (50 m³/h at 65 m) at the Marina Bizerte station."},
  more:{fr:[
    "Analyse fonctionnelle APTE : 3 fonctions de service, 7 exigences, cahier des charges.",
    "Vérification de la base d’étude : Δp = 5,36 bar, puissance hydraulique 7,44 kW, puissance à l’arbre 10,9 kW (13,2 kW dans la consultation), couple 36 N·m ; moteur de 18,5 kW, marge d’environ 40 %.",
    "Points à clarifier avec la SNDP : refoulement de 7 bar non atteint avec 65 m, marge de NPSH de 0,2 m sur la courbe de la consultation.",
    "Réseau supposé de 13 à 24 m pour 65 m fournis : la vanne de régulation devrait absorber 40 à 52 m. Aux lois de similitude, à 80 % de vitesse le débit tombe à 80 %, la hauteur à 64 % et la puissance à 51 %.",
    "Équipements, instrumentation, sécurité (arrêt d’urgence ≤ 0,5 s, soupape sous 16 barg), accouplement présélectionné à 91 N·m et programme d’essais.",
    "Étude préliminaire : calculs analytiques, longueurs supposées, relevé du site à faire."],
    en:[
    "APTE functional analysis: 3 service functions, 7 requirements, functional specification.",
    "Check of the design basis: Δp = 5.36 bar, hydraulic power 7.44 kW, shaft power 10.9 kW (13.2 kW in the tender), torque 36 N·m; 18.5 kW motor, about 40 % margin.",
    "Points to clarify with SNDP: 7 bar discharge not reached with 65 m, NPSH margin of only 0.2 m on the tender curve.",
    "Assumed network of 13 to 24 m for 65 m delivered: the control valve would absorb 40 to 52 m. By similarity laws, at 80 % speed flow falls to 80 %, head to 64 % and power to 51 %.",
    "Equipment, instrumentation, safety (emergency stop ≤ 0.5 s, relief valve below 16 barg), coupling pre-selected at 91 N·m and test programme.",
    "Preliminary study: analytical calculations, assumed lengths, site survey still to do."]},
  src:{fr:"Rapport de stage technicien, 3GM Productique, 2025-2026.",en:"Technician internship report, 3GM Production, 2025-2026."},
  gallery:["sndp-implantation.png","sndp-reseau.png"]
},
{
  id:"steg", cat:"stage", img:"steg-transfo.jpg", period:"2024–2025",
  alt:{fr:"Transformateur de puissance dans un poste électrique extérieur",en:"Power transformer in an outdoor electrical substation"},
  title:{fr:"STEG : poste de transport électrique",en:"STEG: electrical transmission substation"},
  tags:["Stage d’initiation","HTB / HTA","Maintenance"],
  fig:{fr:"4 semaines · 12 postes · 6 zones",en:"4 weeks · 12 substations · 6 zones"},
  sum:{fr:"Découverte de l’exploitation, de la maintenance et du contrôle des systèmes de protection d’une base de transport.",en:"Introduction to the operation, maintenance and protection-system control of a transmission base."},
  more:{fr:[
    "Base de Transport Nord-Est (BTNE) de la STEG : 6 zones, 12 postes, unités d’exploitation, de maintenance des ouvrages et de contrôle système.",
    "Postes classiques et blindés : transformateur de puissance, régleur en charge, disjoncteur, sectionneurs, jeux de barres, TC et TP, parafoudres.",
    "Systèmes de protection : travées de lignes HTB, travées de transformateurs (relais Buchholz), jeux de barres et départs HTA, auxiliaires.",
    ],
    en:[
    "STEG North-East Transmission Base (BTNE): 6 zones, 12 substations, operations, asset maintenance and system control units.",
    "Conventional and gas-insulated substations: power transformer, on-load tap changer, circuit breaker, disconnectors, busbars, current and voltage transformers, surge arresters.",
    "Protection systems: HV line bays, transformer bays (Buchholz relay), MV busbars and feeders, auxiliaries.",
    ]},
  src:{fr:"Rapport de stage d’initiation, 1re Génie Mécanique, 2024-2025. Photos issues du rapport.",en:"Introductory internship report, 1st-year Mechanical Engineering, 2024-2025. Photos taken from the report."},
  gallery:["steg-jdb.jpg"]
}
];


/* ---------- Fiches de détail : images supplémentaires ---------- */
window.GALLERY = {
  "logistique-inverse": ["li-reseau.png","li-etapes.png","li-pertes.png","li-robustesse.png"],
  "flowshop": ["fs-methode.png","fs-outils.png","fs-makespan.png","fs-ecarts.png","fs-choix.png"],
  "smed": ["smed-vsm.png","smed-yamazumi.png","smed-capacite.png","smed-simpy.png"],
  "iso": ["iso-pdca.png"],
  "abaqus": ["abq-montage.jpg","abq-flexion.jpg","abq-energie.png","abq-energie-config.png"],
  "robodk": ["robot-reel.jpg","robot-scene.jpg","robot-maquette.jpg"],
  "pao": ["pao-galet.jpg","pao-matrices.jpg","pao-bielle-plan.png","moule-sable.png","pao-moule.jpg","pao-mors-plan.png"],
  "tamis": ["tamis-principe.jpg","tamis-bielle.jpg","tamis-plan.png","tamis-pieuvre.png"],
  "sndp": ["sndp-implantation.png","sndp-reseau.png","sndp-besoin.png","sndp-pieuvre.png"],
  "steg": ["steg-jdb.jpg","steg-tc.jpg","steg-armoire.jpg","steg-reseau.jpg"]
};

/* ---------- Fiches de détail : problématique, approche, résultats ---------- */
window.DETAILS = {
"logistique-inverse": {
  prob:{fr:"Où ouvrir des centres de tri et de traitement pour un réseau de logistique inverse qui coûte peu, valorise beaucoup de déchets et résiste aux pannes ?",
        en:"Where should sorting and processing centres be opened for a reverse-logistics network that costs little, recovers a lot of waste and withstands disruptions?"},
  app:{fr:["Réseau à trois niveaux sur données synthétiques générées avec une graine fixe : 20 points de collecte, 12 centres de tri et 8 centres de traitement candidats ; collecte minimale de 85 % (hypothèse).", "PLNE bi-objectif (coût minimisé, tonnes valorisées maximisées) : 356 variables dont 20 décisions ouvrir/fermer, 53 contraintes ; écrit avec PuLP et résolu avec HiGHS (CBC restait bloqué sous Windows).", "Méthode ε-contrainte, qui retrouve des compromis que la somme pondérée manque (exemple à trois centres).", "Réseau robuste : surcoût limité à 8 %, 21 pannes possibles ; les scénarios S3 (région) et S4 (deux pannes) ne servent qu’au test. Validation sur 12 instances ; code public sur GitHub, 4 tests réussis."],
       en:["Three-tier network on synthetic data generated with a fixed seed: 20 collection points, 12 candidate sorting centres and 8 candidate processing centres; minimum collection of 85 % (assumption).", "Bi-objective MILP (minimise cost, maximise recovered tonnes): 356 variables including 20 open/close decisions, 53 constraints; written with PuLP and solved with HiGHS (CBC hung on Windows).", "ε-constraint method, which finds compromises that the weighted sum misses (three-centre example).", "Robust network: extra cost capped at 8 %, 21 possible failures; scenarios S3 (region) and S4 (two failures) are used only for testing. Validated on 12 instances; public code on GitHub, 4 passing tests."]},
  res:{fr:["Front de 15 solutions en quelques secondes : de 2,84 M€ (6 129 t) à 4,65 M€ (11 460 t) ; une tonne de plus coûte environ 128 € au début du front et 1 100 € à la fin.", "Compromis n°12 : 10 318 t (90 % du maximum) pour 3,90 M€ (84 % du coût maximal).", "Réseau le moins cher (3 centres de tri, 2 de traitement) : perte moyenne de 39,2 % sur 5 scénarios de panne, 53,2 % avec deux pannes. Réseau robuste (4 centres de tri, +3,3 % de coût) : 20,7 %.", "Sur 12 instances : surcoût moyen de 5,45 % et perte de capacité réduite de 35,8 % en moyenne, avec de fortes différences d’une instance à l’autre (2,2 % à 68,4 %)."],
       en:["Front of 15 solutions in a few seconds: from €2.84 M (6,129 t) to €4.65 M (11,460 t); one more tonne costs about €128 at the start of the front and €1,100 at the end.", "Compromise no. 12: 10,318 t (90 % of the maximum) for €3.90 M (84 % of the maximum cost).", "Cheapest network (3 sorting centres, 2 processing): average loss of 39.2 % over 5 disruption scenarios, 53.2 % with two failures. Robust network (4 sorting centres, +3.3 % cost): 20.7 %.", "Across 12 instances: average extra cost of 5.45 % and capacity loss reduced by 35.8 % on average, with large differences between instances (2.2 % to 68.4 %)."]},
  prob:{fr:"Concevoir un réseau à trois niveaux (points de collecte, centres de tri, centres de traitement) qui minimise les coûts, maximise la valorisation des déchets et résiste aux pannes.",
       en:"Design a three-tier network (collection points, sorting centres, processing centres) that minimises cost, maximises waste recovery and withstands disruptions."},
  meth:{fr:["PLNE", "Optimisation bi-objectif", "Méthode ε-contrainte", "Front de Pareto", "Analyse de résilience", "Optimisation robuste"],
       en:["MILP", "Bi-objective optimisation", "ε-constraint method", "Pareto front", "Resilience analysis", "Robust optimisation"]},
  tools:{fr:["Python", "PuLP", "HiGHS", "CBC", "NumPy", "pandas", "Matplotlib", "pytest", "VS Code", "Git", "GitHub"],
       en:["Python", "PuLP", "HiGHS", "CBC", "NumPy", "pandas", "Matplotlib", "pytest", "VS Code", "Git", "GitHub"]},
  kw:{fr:["Reverse Logistics", "Supply Chain Optimization", "Facility Location", "Multi-objective Optimization", "Pareto Front", "Robust Optimization", "Network Design", "Resilience"],
       en:["Reverse Logistics", "Supply Chain Optimization", "Facility Location", "Multi-objective Optimization", "Pareto Front", "Robust Optimization", "Network Design", "Resilience"]},
  kpi:{fr:[["40 nœuds", "20 collecte · 12 tri · 8 traitement"], ["15", "Solutions de Pareto"], ["10 318 t · 3,90 M€", "Solution de compromis n°12"], ["39,2 % → 20,7 %", "Perte moyenne de capacité, 5 scénarios de panne (+3,3 % de coût)"], ["−36 % · +5,45 %", "Perte de capacité et surcoût moyens sur 12 instances"]],
       en:[["40 nodes", "20 collection · 12 sorting · 8 processing"], ["15", "Pareto solutions"], ["10,318 t · €3.90 M", "Compromise solution no. 12"], ["39.2 % → 20.7 %", "Average capacity loss, 5 disruption scenarios (+3.3 % cost)"], ["−36 % · +5.45 %", "Average capacity loss and extra cost over 12 instances"]]},
  note:{fr:"Données synthétiques générées par programme : les résultats illustrent la méthode, pas un cas d’entreprise réel.",
       en:"Synthetic data generated by program: results illustrate the method, not a real company case."},
  link:"https://github.com/forkan-chrigui/logistique-inverse"
},
"erp": {
  prob:{fr:"Comment paramétrer un ERP de production et planifier les besoins (MRP) pour limiter les ruptures sans multiplier les achats ?",
        en:"How can a production ERP be configured and requirements planned (MRP) to limit stock-outs without multiplying purchases?"},
  app:{fr:["Cas d’école avec des données fictives : paramétrage de l’ERP Prélude (50 articles, 58 liens de nomenclature sur 3 niveaux, 10 gammes de 24 opérations).","Calcul du MRP sur 12 semaines : besoins nets, jalonnement, ordres de fabrication et d’achat.","Comparaison de 9 scénarios d’approvisionnement."],
       en:["Textbook case with fictitious data: Prélude ERP set-up (50 items, 58 BOM links over 3 levels, 10 routings with 24 operations).","12-week MRP run: net requirements, scheduling, manufacturing and purchase orders.","Comparison of 9 supply scenarios."]},
  res:{fr:["Simulation Python de 1 000 tirages aléatoires sur données fictives (entreprise de mobilier métallique) : le scénario S0 subit 104 ruptures article-semaine sur 600.","Le scénario S7 (couverture de 2 semaines sur les achats longs délais et les sous-ensembles, plus 0,5 semaine de stock de sécurité sur les produits finis) les réduit de 46,3 %, pour +4,1 k€ sur 12 semaines.","Les ordres d’achat passent de 328 à 196 et les ordres de fabrication de 102 à 73 avec les lots regroupés.","Limites : données fictives, délais fixes, capacité infinie, aucun coût de rupture chiffré."],
       en:["Python simulation of 1,000 random draws on fictitious data (metal-furniture company): the S0 baseline suffers 104 item-week stock-outs out of 600.","Scenario S7 (2-week coverage on long-lead purchases and subassemblies, plus half a week of safety stock on finished goods) cuts them by 46.3 % for +€4.1 k over 12 weeks.","Purchase orders fall from 328 to 196 and manufacturing orders from 102 to 73 with grouped lots.","Limits: fictitious data, fixed lead times, infinite capacity, no stock-out cost quantified."]},
  meth:{fr:["MRP (calcul des besoins)", "Nomenclatures et gammes", "Jalonnement", "Stock de sécurité et couverture", "Simulation de 1 000 tirages aléatoires", "Comparaison de 9 scénarios"],
       en:["MRP (requirements planning)", "Bills of materials and routings", "Scheduling", "Safety stock and coverage", "Simulation of 1,000 random draws", "Comparison of 9 scenarios"]},
  tools:{fr:["ERP Prélude", "Python"],
       en:["Prélude ERP", "Python"]},
  kw:{fr:["ERP", "MRP", "Production Planning", "Inventory Management", "Monte Carlo Simulation", "Bill of Materials", "Scenario Analysis"],
       en:["ERP", "MRP", "Production Planning", "Inventory Management", "Monte Carlo Simulation", "Bill of Materials", "Scenario Analysis"]},
  kpi:{fr:[["−46,3 %", "Ruptures article-semaine, scénario S7 contre S0"], ["104 / 600", "Ruptures article-semaine du scénario S0"], ["328 → 196", "Ordres d’achat"], ["102 → 73", "Ordres de fabrication (lots regroupés)"], ["+4,1 k€", "Surcoût du scénario S7 sur 12 semaines"]],
       en:[["−46.3 %", "Item-week stock-outs, scenario S7 vs S0"], ["104 / 600", "Item-week stock-outs of scenario S0"], ["328 → 196", "Purchase orders"], ["102 → 73", "Manufacturing orders (grouped lots)"], ["+€4.1 k", "Extra cost of scenario S7 over 12 weeks"]]},
  note:{fr:"Cas d’école, données fictives (entreprise de mobilier métallique). Limites : délais fixes, capacité infinie, aucun coût de rupture chiffré.",
       en:"Textbook case, fictitious data (metal-furniture company). Limits: fixed lead times, infinite capacity, no stock-out cost quantified."}
},
"flowshop": {
  prob:{fr:"Parmi la programmation par contraintes (CP), la PLNE et l’apprentissage par renforcement (Q-learning), laquelle ordonne le mieux les tâches d’un flow shop de permutation pour minimiser le temps total (makespan) ?",
        en:"Among constraint programming (CP), MILP and reinforcement learning (Q-learning), which schedules jobs best in a permutation flow shop to minimise total time (makespan)?"},
  app:{fr:["Flow shop de permutation : les tâches passent sur les mêmes machines, dans le même ordre ; objectif : minimiser le makespan.", "Modèles CP et PLNE (variables 0/1 d’ordre et grand nombre N) écrits en OPL et résolus avec IBM ILOG CPLEX Optimization Studio.", "Q-learning en Python (NumPy, pandas) : étude d’un dépôt GitHub public et comparaison de sa version de base avec une version à classes à exploration décroissante.", "Deux instances générées au hasard : 20 tâches × 5 machines et 50 × 5, une seule par taille ; PLNE limitée à 1 800 s."],
       en:["Permutation flow shop: jobs go through the same machines in the same order; goal: minimise the makespan.", "CP and MILP models (0/1 ordering variables and a big-N constant) written in OPL and solved with IBM ILOG CPLEX Optimization Studio.", "Q-learning in Python (NumPy, pandas): study of a public GitHub repository and comparison of its basic version with a class-based version with decaying exploration.", "Two randomly generated instances: 20 jobs × 5 machines and 50 × 5, one per size; MILP limited to 1,800 s."]},
  res:{fr:["CP : environ 1 s sur les deux instances (makespan 1 312 puis 2 658, optimum prouvé sur 50×5).", "PLNE : meilleur makespan sur 20×5 (1 265), mais limite de 1 800 s atteinte et gaps de 47,34 % et 78,45 % ; 2 660 sur 50×5.", "Q-learning : 0,05 s et 0,73 s, mais 9,1 % et 7,3 % de plus que le meilleur makespan (entraînement non compté).", "Conclusion du rapport : la CP offre le meilleur compromis. Limites : une instance par taille, et un gap de la CP sur 20×5 à revérifier."],
       en:["CP: about 1 s on both instances (makespan 1,312 then 2,658, proven optimal on 50×5).", "MILP: best makespan on 20×5 (1,265), but 1,800 s limit reached and gaps of 47.34 % and 78.45 %; 2,660 on 50×5.", "Q-learning: 0.05 s and 0.73 s, but 9.1 % and 7.3 % above the best makespan (training not counted).", "Report’s conclusion: CP offers the best compromise. Limits: one instance per size, and the CP gap on 20×5 needs rechecking."]},
  prob:{fr:"Dans un atelier, l’ordre de passage des tâches sur des machines en série change le temps total de fabrication (makespan). Objectif : trouver le meilleur ordre et comparer trois familles de méthodes, en qualité de solution et en temps de calcul.",
       en:"In a workshop, the order in which jobs go through machines in series changes total completion time (makespan). Goal: find the best sequence and compare three families of methods on solution quality and computation time."},
  meth:{fr:["Programmation par contraintes (CP)", "Programmation linéaire en variables mixtes (MIP)", "Apprentissage par renforcement (Q-learning)"],
       en:["Constraint Programming (CP)", "Mixed Integer Programming (MIP)", "Reinforcement Learning (Q-learning)"]},
  tools:{fr:["Python", "OPL", "IBM ILOG CPLEX Optimization Studio", "CP Optimizer", "CPLEX Optimizer", "NumPy", "pandas", "Matplotlib", "GitHub"],
       en:["Python", "OPL", "IBM ILOG CPLEX Optimization Studio", "CP Optimizer", "CPLEX Optimizer", "NumPy", "pandas", "Matplotlib", "GitHub"]},
  kw:{fr:["Production Scheduling", "Flow Shop", "Makespan Minimization", "Operations Research", "Mathematical Optimization", "Constraint Programming", "Mixed Integer Programming", "Reinforcement Learning"],
       en:["Production Scheduling", "Flow Shop", "Makespan Minimization", "Operations Research", "Mathematical Optimization", "Constraint Programming", "Mixed Integer Programming", "Reinforcement Learning"]},
  kpi:{fr:[["1 312 · 2 658", "Makespan CP (20×5 · 50×5)"], ["1,04 s · 1,33 s", "Temps de calcul CP"], ["1 265", "Meilleur makespan MIP sur 20×5, sans preuve d’optimalité en 1 800 s"], ["0,05 s · 0,73 s", "Temps du RL, avec +9,1 % et +7,3 % sur le meilleur makespan"]],
       en:[["1,312 · 2,658", "CP makespan (20×5 · 50×5)"], ["1.04 s · 1.33 s", "CP computation time"], ["1,265", "Best MIP makespan on 20×5, no optimality proof within 1,800 s"], ["0.05 s · 0.73 s", "RL time, with +9.1 % and +7.3 % over the best makespan"]]},
  note:{fr:"Deux instances (20×5 et 50×5, une seule par taille). Conclusion : la CP offre le meilleur compromis entre qualité de solution et temps de calcul.",
       en:"Two instances (20×5 and 50×5, one per size). Conclusion: CP offers the best compromise between solution quality and computation time."}
},
"smed": {
  prob:{fr:"Le changement de série du goulet CNC d’un atelier d’usinage dure 45 minutes et limite la production de toute la ligne : comment le réduire sans investissement lourd, et quel gain de capacité en attendre ?",
        en:"The changeover on the CNC bottleneck of a machining shop takes 45 minutes and limits the whole line: how can it be cut without heavy investment, and what capacity gain can be expected?"},
  app:{fr:["Cas d’étude : durées de référence (45 → 30 min, 353 → 383 pièces par jour). Aucune mesure ni modification dans un atelier réel.", "VSM, décomposition en 11 tâches (détail illustratif), classement interne/externe et Yamazumi ; 9 min de tâches externes étaient faites machine arrêtée.", "Trois actions peu coûteuses : outils préparés sur chariot avant l’arrêt (−6 min), programme et documents prêts avant l’arrêt (−3 min), préréglage des outils hors machine (−6 min) ; 5S, ECRS, fiche standard et check-list.", "Calcul de capacité (T − n × C) / tc, puis simulation SimPy sans hasard et sur 200 journées avec variabilité."],
       en:["Case study: reference durations (45 → 30 min, 353 → 383 parts a day). No measurement or change in a real workshop.", "VSM, breakdown into 11 tasks (illustrative detail), internal/external classification and Yamazumi; 9 min of external tasks were done with the machine stopped.", "Three low-cost actions: tools prepared on a trolley before stopping (−6 min), program and documents ready before stopping (−3 min), tool presetting off the machine (−6 min); 5S, ECRS, standard sheet and checklist.", "Capacity calculation (T − n × C) / tc, then SimPy simulation without randomness and over 200 days with variability."]},
  res:{fr:["Changement : 45 → 30 min (−33 %). Capacité : 353 → 383 pièces par jour (+8,5 %) avec 2 changements par jour.", "Plus on change de série, plus le gain grandit : +3,8 % avec 1 changement par jour, +22,8 % avec 4.", "SimPy sur 200 jours : 352,8 → 382,7 pièces par jour, gain de 30,0 pièces positif chaque jour.", "Limites : détail des tâches, temps disponible (443 min) et temps de cycle sont des valeurs d’illustration ; gain à confirmer par un chronométrage en atelier."],
       en:["Changeover: 45 → 30 min (−33 %). Capacity: 353 → 383 parts a day (+8.5 %) with 2 changeovers a day.", "The more often the line changes over, the bigger the gain: +3.8 % with 1 changeover a day, +22.8 % with 4.", "SimPy over 200 days: 352.8 → 382.7 parts a day, gain of 30.0 parts, positive every day.", "Limits: task detail, available time (443 min) and cycle time are illustrative values; gain to be confirmed by timing in a real workshop."]},
  prob:{fr:"Sur une machine CNC qui est le goulet d’étranglement d’un atelier d’usinage, chaque changement de série immobilise la machine 45 minutes et limite toute la ligne. Objectif : réduire ce temps d’arrêt sans investissement lourd et chiffrer le gain de capacité.",
       en:"On a CNC machine that is the bottleneck of a machining shop, each changeover stops the machine for 45 minutes and limits the whole line. Goal: cut this downtime without heavy investment and quantify the capacity gain."},
  meth:{fr:["SMED", "VSM", "Yamazumi", "Lean Manufacturing", "5S", "ECRS", "Simulation à événements discrets"],
       en:["SMED", "VSM", "Yamazumi", "Lean Manufacturing", "5S", "ECRS", "Discrete-event simulation"]},
  tools:{fr:["Python", "SimPy"],
       en:["Python", "SimPy"]},
  kw:{fr:["Lean Manufacturing", "Amélioration continue", "Réduction des temps d’arrêt", "Analyse des processus", "Gestion des goulets d’étranglement", "Simulation"],
       en:["Lean Manufacturing", "Continuous improvement", "Downtime reduction", "Process analysis", "Bottleneck management", "Simulation"]},
  kpi:{fr:[["45 → 30 min", "Temps de changement de série"], ["−33 %", "Temps d’arrêt machine (cas d’étude)"], ["353 → 383", "Pièces par jour"], ["+8,5 %", "Capacité de production"], ["200 jours", "Simulés avec SimPy"]],
       en:[["45 → 30 min", "Changeover time"], ["−33 %", "Machine downtime (case study)"], ["353 → 383", "Parts per day"], ["+8.5 %", "Production capacity"], ["200 days", "Simulated with SimPy"]]},
  note:{fr:"Cas d’étude : durées de référence. Résultats issus d’une analyse et d’une simulation, pas d’une intervention réelle en atelier.",
       en:"Case study: reference durations. Results come from analysis and simulation, not from a real workshop intervention."}
},
"iso": {
  prob:{fr:"Comment comprendre la norme ISO 9001 puis la mettre en place dans une entreprise de production de jus de fraise (entreprise fictive) ?",
        en:"How can ISO 9001 be understood and then implemented in a strawberry-juice production company (fictional)?"},
  app:{fr:["Cartographie des processus (management, réalisation, support).","Processus de production en 5 activités, avec acteurs, ressources et indicateurs.","Procédure de préparation des fraises (PRC.PRE.01), logigramme et fiches d’enregistrement."],
       en:["Process map (management, realisation, support).","Production process in 5 activities, with actors, resources and KPIs.","Strawberry preparation procedure (PRC.PRE.01), flowchart and record forms."]},
  res:{fr:["3 indicateurs de suivi : non-conformité du jus, efficacité des machines d’extraction, non-conformité des emballages.","Procédure de mise en place de la norme (PRC.ELA.01) en 9 étapes, de l’engagement de la direction à l’audit de certification."],
       en:["3 monitoring KPIs: juice non-conformity rate, extraction machine efficiency, packaging non-conformity rate.","Standard implementation procedure (PRC.ELA.01) in 9 steps, from management commitment to the certification audit."]},
  meth:{fr:["Approche processus", "Cartographie des processus", "Indicateurs de performance (KPI)", "Cycle PDCA", "Procédures documentées", "Logigramme"],
       en:["Process approach", "Process mapping", "Performance indicators (KPI)", "PDCA cycle", "Documented procedures", "Flowchart"]},
  tools:{fr:[],
       en:[]},
  kw:{fr:["ISO 9001", "Quality Management", "Process Approach", "KPI", "PDCA", "Quality Procedures"],
       en:["ISO 9001", "Quality Management", "Process Approach", "KPI", "PDCA", "Quality Procedures"]},
  kpi:{fr:[["3", "Familles de processus : management, réalisation, support"], ["5", "Activités du processus de production"], ["3", "Indicateurs de suivi"], ["9 étapes", "Procédure de mise en place (PRC.ELA.01)"]],
       en:[["3", "Process families: management, realisation, support"], ["5", "Activities in the production process"], ["3", "Monitoring KPIs"], ["9 steps", "Implementation procedure (PRC.ELA.01)"]]},
  note:{fr:"Entreprise fictive de production de jus de fraise.",
       en:"Fictional strawberry-juice production company."}
},
"abaqus": {
  prob:{fr:"Comment le nombre et l’ordre des couches d’une plaque acier-aluminium à gradient fonctionnel (FGM) changent-ils sa rigidité et son énergie de déformation en flexion 3 points et en traction ?",
        en:"How do the number and order of layers in a steel-aluminium functionally graded plate (FGM) change its stiffness and strain energy in 3-point bending and tension?"},
  app:{fr:["Plaques de 2 à 12 couches, avec empilements alternés et symétriques comparés.","Modèles éléments finis sous Abaqus/Standard, en flexion 3 points et en traction.","Validation du modèle : maillage de 1 mm retenu (variation inférieure à 1 % avec 0,75 mm), comparaison à la loi des mélanges.",],
       en:["Plates from 2 to 12 layers, with alternating and symmetric stackings compared.","Finite-element models in Abaqus/Standard, in 3-point bending and tension.","Model validation: 1 mm mesh kept (less than 1 % change with 0.75 mm), comparison with the rule of mixtures.",]},
  res:{fr:["Module apparent de 139,0 à 139,4 GPa pour 139,5 GPa en théorie : écart inférieur à 0,4 % avec la loi des mélanges.","L’énergie de déformation maximale passe de 87,3 % à 70,1 % de celle de l’acier pur quand on passe de 2 à 12 couches.","En flexion, la position des couches compte : les empilements alternés et symétriques donnent des résultats différents."],
       en:["Apparent modulus of 139.0 to 139.4 GPa against 139.5 GPa in theory: less than 0.4 % from the rule of mixtures.","Maximum strain energy falls from 87.3 % to 70.1 % of pure steel when going from 2 to 12 layers.","In bending, layer position matters: alternating and symmetric stackings give different results."]},
  meth:{fr:["Éléments finis", "Flexion 3 points", "Traction", "Loi des mélanges", "Étude de convergence du maillage", "Comparaison d’empilements"],
       en:["Finite-element analysis", "3-point bending", "Tension", "Rule of mixtures", "Mesh convergence study", "Stacking comparison"]},
  tools:{fr:["Abaqus/Standard"],
       en:["Abaqus/Standard"]},
  kw:{fr:["Finite Element Analysis", "FGM", "Functionally Graded Materials", "Strain Energy", "Mesh Convergence", "Layered Plates"],
       en:["Finite Element Analysis", "FGM", "Functionally Graded Materials", "Strain Energy", "Mesh Convergence", "Layered Plates"]},
  kpi:{fr:[["< 0,4 %", "Écart du module apparent avec la loi des mélanges (139,0 à 139,4 pour 139,5 GPa)"], ["87,3 → 70,1 %", "Énergie de déformation maximale, en % de l’acier pur, de 2 à 12 couches"], ["2 à 12", "Couches comparées"], ["1 mm", "Maillage retenu (variation < 1 % avec 0,75 mm)"]],
       en:[["< 0.4 %", "Gap between apparent modulus and rule of mixtures (139.0 to 139.4 vs 139.5 GPa)"], ["87.3 → 70.1 %", "Maximum strain energy, as % of pure steel, from 2 to 12 layers"], ["2 to 12", "Layers compared"], ["1 mm", "Mesh kept (< 1 % change with 0.75 mm)"]]},
  note:{fr:"Résultats issus de simulations numériques.",
       en:"Results come from numerical simulations."}
},
"robodk": {
  prob:{fr:"Comment valider hors ligne le déplacement d’un pion entre deux maquettes avec un robot Epson C3 à 6 axes, avant de programmer le robot réel ?",
        en:"How can the motion of a peg between two mock-ups by a 6-axis Epson C3 robot be validated offline before programming the real robot?"},
  app:{fr:["Scène RoboDK : robot, pion, deux maquettes et organe terminal modélisés sous CATIA V5.","Trajectoire en MoveJ (articulaire) et MoveL (linéaire) sur 9 cibles : approche, prise, dépose et retour.","Programme SPEL+ pour le contrôleur RC180, généré depuis RoboDK (Python)."],
       en:["RoboDK scene: robot, peg, two mock-ups and end effector modelled in CATIA V5.","MoveJ (joint) and MoveL (linear) trajectory over 9 targets: approach, pick, place and return.","SPEL+ program for the RC180 controller, generated from RoboDK (Python)."]},
  res:{fr:["La simulation valide l’enchaînement des mouvements.","Le rapport ne chiffre pas d’écart avec la cellule réelle."],
       en:["The simulation validates the motion sequence.","The report gives no figure for the gap with the real cell."]},
  meth:{fr:["Simulation hors ligne", "Programmation hors ligne", "Mouvements MoveJ (articulaire) et MoveL (linéaire)", "Génération du programme robot"],
       en:["Offline simulation", "Offline programming", "MoveJ (joint) and MoveL (linear) motions", "Robot program generation"]},
  tools:{fr:["RoboDK", "CATIA V5", "Python", "SPEL+"],
       en:["RoboDK", "CATIA V5", "Python", "SPEL+"]},
  kw:{fr:["Robotics", "Offline Programming", "Robot Simulation", "Trajectory Planning", "Epson C3", "6-axis Robot"],
       en:["Robotics", "Offline Programming", "Robot Simulation", "Trajectory Planning", "Epson C3", "6-axis Robot"]},
  kpi:{fr:[["6 axes", "Robot Epson C3"], ["9 cibles", "Approche, prise, dépose et retour"], ["MoveJ + MoveL", "Mouvements articulaires et linéaires"], ["RC180", "Contrôleur visé par le programme SPEL+ généré"]],
       en:[["6 axes", "Epson C3 robot"], ["9 targets", "Approach, pick, place and return"], ["MoveJ + MoveL", "Joint and linear motions"], ["RC180", "Controller targeted by the generated SPEL+ program"]]},
  note:{fr:"La simulation valide l’enchaînement des mouvements ; aucun écart chiffré avec la cellule réelle n’est mesuré.",
       en:"The simulation validates the motion sequence; no gap with the real cell is measured."}
},
"cnc": {
  prob:{fr:"Comment passer d’une machine-outil à un programme CN : étudier, modéliser, planifier puis simuler l’usinage d’une pièce ?",
        en:"How do you go from a machine tool to a CNC program: study, model, plan and then simulate the machining of a part?"},
  app:{fr:["Étude des machines-outils à 3, 4 et 5 axes.","Modélisation d’une machine 3 axes et d’une machine 5 axes sous CATIA.","Planification du processus de fabrication de la pièce."],
       en:["Study of 3-, 4- and 5-axis machine tools.","Modelling of a 3-axis and a 5-axis machine in CATIA.","Planning of the part’s manufacturing process."]},
  res:{fr:["Génération et simulation des trajectoires d’outil et des programmes CN."],
       en:["Generation and simulation of tool paths and CNC programs."]},
  meth:{fr:["Étude des machines-outils 3, 4 et 5 axes", "Modélisation de machines", "Planification du processus de fabrication", "Génération et simulation des trajectoires d’outil"],
       en:["Study of 3-, 4- and 5-axis machine tools", "Machine modelling", "Manufacturing process planning", "Tool path generation and simulation"]},
  tools:{fr:["CATIA V5"],
       en:["CATIA V5"]},
  kw:{fr:["CNC Machining", "Multi-axis Machining", "CNC Programming", "Tool Path Simulation", "Process Planning", "CAD/CAM"],
       en:["CNC Machining", "Multi-axis Machining", "CNC Programming", "Tool Path Simulation", "Process Planning", "CAD/CAM"]},
  kpi:{fr:[["3 · 4 · 5 axes", "Machines-outils étudiées"], ["2", "Machines modélisées (3 axes et 5 axes)"], ["CN", "Programmes générés et simulés"]],
       en:[["3 · 4 · 5 axes", "Machine tools studied"], ["2", "Machines modelled (3-axis and 5-axis)"], ["CNC", "Programs generated and simulated"]]},
  note:{fr:"Aucun indicateur chiffré pour ce projet.",
       en:"No quantified indicator for this project."}
},
"pao": {
  prob:{fr:"Comment concevoir une pièce forgée ou moulée qu’on peut démouler et usiner : dépouilles, congés, surépaisseurs, plan de joint ?",
        en:"How do you design a forged or cast part that can be demoulded and machined: draft, fillets, machining allowances, parting line?"},
  app:{fr:["TP1 : galet en acier C35, dépouilles de 3° et 6°, congés de 0,5 à 1,5 mm.","TP2 : bielle forgée, congés de 1 mm, plan de joint, matrices d’estampage et mise en plan.","TP3 : moulage en sable d’un mors de serre-joint sous CATIA V5."],
       en:["Lab 1: C35 steel roller, 3° and 6° draft, 0.5 to 1.5 mm fillets.","Lab 2: forged connecting rod, 1 mm fillets, parting line, forging dies and drawing.","Lab 3: sand casting of a clamp jaw in CATIA V5."]},
  res:{fr:["TP3 : 14 surépaisseurs, noyau de 0,24 kg, masselottes H/D = 2, chenal de 20 × 40 mm.","Pièces, matrices et moule modélisés, avec les mises en plan de la bielle et du mors."],
       en:["Lab 3: 14 machining allowances, 0.24 kg core, risers with H/D = 2, 20 × 40 mm runner.","Parts, dies and mould modelled, with drawings of the rod and the jaw."]},
  meth:{fr:["Conception pour le forgeage", "Conception pour le moulage", "Dépouilles, congés et surépaisseurs", "Plan de joint", "Matrices d’estampage", "Mise en plan"],
       en:["Design for forging", "Design for casting", "Draft, fillets and machining allowances", "Parting line", "Forging dies", "Technical drawing"]},
  tools:{fr:["CATIA V5"],
       en:["CATIA V5"]},
  kw:{fr:["CAD", "Forging Design", "Casting Design", "Draft Angles", "Parting Line", "Die Design"],
       en:["CAD", "Forging Design", "Casting Design", "Draft Angles", "Parting Line", "Die Design"]},
  kpi:{fr:[["3 TP", "Galet, bielle forgée, mors de serre-joint moulé"], ["14", "Surépaisseurs d’usinage (TP3)"], ["0,24 kg", "Noyau (TP3)"], ["H/D = 2", "Masselottes (TP3)"], ["20 × 40 mm", "Chenal (TP3)"]],
       en:[["3 labs", "Roller, forged rod, cast clamp jaw"], ["14", "Machining allowances (lab 3)"], ["0.24 kg", "Core (lab 3)"], ["H/D = 2", "Risers (lab 3)"], ["20 × 40 mm", "Runner (lab 3)"]]},
  note:{fr:"Pièces, matrices et moule modélisés, avec les mises en plan de la bielle et du mors.",
       en:"Parts, dies and mould modelled, with drawings of the rod and the jaw."}
},
"cuve": {
  prob:{fr:"Comment limiter le débit de rejet des eaux pluviales vers le réseau en cas d’orage ?",
        en:"How can the discharge of rainwater into the network be limited during a downpour?"},
  app:{fr:["Modélisation 3D sous CATIA V5 d’une cuve de 1 500 L à nervures radiales, d’après un plan constructeur.","Fonction étudiée, d’après la fiche d’un autre modèle de cuve de régulation (1 000 L) : vanne calibrée de 0,75 à 2,5 l/s et pompe à flotteur. La cuve modélisée (1 500 L) et cette fiche ne sont pas le même produit."],
       en:["3D model in CATIA V5 of a 1,500 L ribbed tank, from a manufacturer’s drawing.","Function studied, from the datasheet of another regulation tank model (1,000 L): valve calibrated from 0.75 to 2.5 l/s and float pump. The modelled tank (1,500 L) and that datasheet are not the same product."]},
  res:{fr:["Corps bombé de Ø1 500 mm et 1 725 mm de haut, col cylindrique de Ø745 mm, raccords de Ø110 mm."],
       en:["Domed body Ø1,500 mm and 1,725 mm tall, cylindrical neck Ø745 mm, Ø110 mm connections."]},
  meth:{fr:["Modélisation 3D d’après un plan constructeur", "Étude de la fonction de régulation de débit"],
       en:["3D modelling from a manufacturer’s drawing", "Study of the flow-regulation function"]},
  tools:{fr:["CATIA V5"],
       en:["CATIA V5"]},
  kw:{fr:["3D Modelling", "Stormwater Management", "Rainwater Retention", "Flow Regulation", "Product Design"],
       en:["3D Modelling", "Stormwater Management", "Rainwater Retention", "Flow Regulation", "Product Design"]},
  kpi:{fr:[["1 500 L", "Cuve à nervures radiales modélisée"], ["Ø1 500 × 1 725 mm", "Corps bombé"], ["Ø745 mm", "Col cylindrique"], ["Ø110 mm", "Raccords"]],
       en:[["1,500 L", "Ribbed tank modelled"], ["Ø1,500 × 1,725 mm", "Domed body"], ["Ø745 mm", "Cylindrical neck"], ["Ø110 mm", "Connections"]]},
  note:{fr:"La fonction de régulation est décrite d’après la fiche d’un modèle de 1 000 L, différent du modèle de 1 500 L modélisé.",
       en:"The regulation function is described from the datasheet of a 1,000 L model, different from the 1,500 L model that was modelled."}
},
"tamis": {
  prob:{fr:"Comment remplacer le tamisage du sable à la main par un tamis motorisé qui fait un va-et-vient horizontal ?",
        en:"How can hand sieving of sand be replaced by a motorised sieve with a horizontal back-and-forth motion?"},
  app:{fr:["Analyse fonctionnelle : FS1 tamiser le sable brut (50 %), FS2 déchets dans des seaux (30 %), FS3 régler et contrôler (10 %), FS4 se stabiliser (10 %).","Conception sous SolidWorks d’un système bielle-manivelle.",],
       en:["Functional analysis: FS1 sieve raw sand (50 %), FS2 waste into buckets (30 %), FS3 adjust and control (10 %), FS4 stay stable (10 %).","Design in SolidWorks of a crank-rod system.",]},
  res:{fr:["Le rapport s’arrête à la conception : aucun prototype ni essai chiffré.","Cahier des charges technique : course de 20 à 50 mm à 2 à 5 Hz, maille interchangeable (2 mm pour le sable fin, 5 mm pour le mortier), pente de 5 à 10°.","AMDEC de cinq composants, carter obligatoire et arrêt d’urgence."],
       en:["The report stops at design: no prototype and no measured test.","Technical specification: stroke of 20 to 50 mm at 2 to 5 Hz, interchangeable mesh (2 mm for fine sand, 5 mm for mortar), 5 to 10° slope.","FMEA of five components, mandatory guard and emergency stop."]},
  meth:{fr:["Analyse fonctionnelle", "Cahier des charges technique", "Système bielle-manivelle", "AMDEC (FMEA)"],
       en:["Functional analysis", "Technical specification", "Crank-rod mechanism", "FMEA"]},
  tools:{fr:["SolidWorks"],
       en:["SolidWorks"]},
  kw:{fr:["Mechanical Design", "Functional Analysis", "FMEA", "Crank-Rod Mechanism", "Design Specification"],
       en:["Mechanical Design", "Functional Analysis", "FMEA", "Crank-Rod Mechanism", "Design Specification"]},
  kpi:{fr:[["20 à 50 mm", "Course visée du va-et-vient"], ["2 à 5 Hz", "Fréquence visée"], ["2 mm · 5 mm", "Mailles interchangeables (sable fin, mortier)"], ["5", "Composants étudiés par AMDEC"]],
       en:[["20 to 50 mm", "Target stroke"], ["2 to 5 Hz", "Target frequency"], ["2 mm · 5 mm", "Interchangeable meshes (fine sand, mortar)"], ["5", "Components studied by FMEA"]]},
  note:{fr:"Le rapport s’arrête à la conception : valeurs du cahier des charges, ni prototype ni essai chiffré.",
       en:"The report stops at design: specification values, no prototype and no measured test."}
},
"aquacatch": {
  prob:{fr:"Comment capter et valoriser les déchets flottants des oueds, canaux et ports avant qu’ils n’atteignent la mer, avec un modèle économique viable en Tunisie ?",
        en:"How can floating waste in wadis, canals and ports be captured and recovered before it reaches the sea, with a viable business model in Tunisia?"},
  app:{fr:["Projet du cours Création d’Entreprise (ENSIT, 3GM Productique). Mon rôle : technique et production (conception des filets et barrages, fabrication, installation, SAV, contrôle qualité).","Offre tout-en-un : capter, retirer puis valoriser les déchets flottants, avec fabrication locale, installation et entretien, pour environ 14 000 TND par site la première année.","Marché : ports en priorité, puis municipalités, zones industrielles (site pilote) et hôtels (prescripteurs).","Forme juridique : SARL ; autorisations d’exploitation à confirmer."],
       en:["Project for the Business Creation course (ENSIT, 3GM Production). My role: technical and production (design of nets and booms, manufacturing, installation, after-sales, quality control).","All-in-one offer: capture, remove, then recover floating waste, with local manufacturing, installation and maintenance, for about 14,000 TND per site in year one.","Market: ports first, then municipalities, industrial zones (pilot site) and hotels (prescribers).","Legal form: limited liability company (SARL); operating permits to be confirmed."]},
  res:{fr:["Seuil de rentabilité à 7 sites par an : marge de 6 200 TND par site pour 39 600 TND de charges fixes, et +22 400 TND à 10 sites.","Lancement de 24 500 TND (12 000 d’apport, 12 500 de prêt) ; besoin en fonds de roulement d’environ 19 500 TND, couvert par un acompte de 40 %, un pilote payé à 30 jours et une ligne de 15 000 TND.","Label Startup Act possible mais non acquis : aucune aide n’est comptée.","Prix, taux de conversion et chiffre d’affaires sont des hypothèses de travail, à valider par entretiens, devis et pilote."],
       en:["Break-even at 7 sites a year: margin of 6,200 TND per site against 39,600 TND of fixed costs, and +22,400 TND at 10 sites.","24,500 TND launch budget (12,000 contribution, 12,500 loan); working-capital need of about 19,500 TND, covered by a 40 % deposit, a pilot paid at 30 days and a 15,000 TND credit line.","Startup Act label possible but not guaranteed: no subsidy is counted.","Prices, conversion rate and revenue are working assumptions, to be validated through interviews, quotes and a pilot."]},
  meth:{fr:["Business plan", "Étude de marché", "Étude financière (seuil de rentabilité, financement, trésorerie)", "Forme juridique"],
       en:["Business plan", "Market study", "Financial study (break-even, financing, cash flow)", "Legal form"]},
  tools:{fr:[],
       en:[]},
  kw:{fr:["Entrepreneurship", "Business Plan", "Break-even Analysis", "Financial Study", "Startup Act", "Waste Recovery"],
       en:["Entrepreneurship", "Business Plan", "Break-even Analysis", "Financial Study", "Startup Act", "Waste Recovery"]},
  kpi:{fr:[["7 sites par an", "Seuil de rentabilité"], ["6 200 TND", "Marge par site"], ["24 500 TND", "Budget de lancement"], ["≈ 19 500 TND", "Besoin en fonds de roulement"], ["+22 400 TND", "Résultat à 10 sites par an"]],
       en:[["7 sites a year", "Break-even"], ["6,200 TND", "Margin per site"], ["24,500 TND", "Launch budget"], ["≈ 19,500 TND", "Working-capital need"], ["+22,400 TND", "Result at 10 sites a year"]]},
  note:{fr:"Prix, taux de conversion et chiffre d’affaires sont des hypothèses de travail, à valider par entretiens, devis et pilote.",
       en:"Prices, conversion rate and revenue are working assumptions, to be validated through interviews, quotes and a pilot."}
},
"sndp": {
  prob:{fr:"Dimensionner un skid de pompage de gasoil (50 m³/h sous 65 m) pour le soutage des navires à la station Marina Bizerte : transférer le gasoil du camion-citerne vers les soutes, à débit maîtrisé et en sécurité.",
        en:"Size a diesel pumping skid (50 m³/h at 65 m) for ship bunkering at the Marina Bizerte station: transfer diesel from the tanker truck to the ship’s tanks at a controlled flow rate and safely."},
  app:{fr:["Analyse fonctionnelle APTE : 3 fonctions de service, 7 exigences, cahier des charges.","Vérification de la base d’étude : Δp = 5,36 bar, puissance hydraulique 7,44 kW, puissance à l’arbre 10,9 kW (13,2 kW dans la consultation), couple 36 N·m.","Réseau supposé de 13 à 24 m ; aux lois de similitude, à 80 % de vitesse le débit tombe à 80 %, la hauteur à 64 % et la puissance à 51 %.","Équipements, instrumentation, sécurité (arrêt d’urgence ≤ 0,5 s, soupape sous 16 barg), accouplement présélectionné à 91 N·m et programme d’essais."],
       en:["APTE functional analysis: 3 service functions, 7 requirements, functional specification.","Check of the design basis: Δp = 5.36 bar, hydraulic power 7.44 kW, shaft power 10.9 kW (13.2 kW in the tender), torque 36 N·m.","Assumed network of 13 to 24 m; by similarity laws, at 80 % speed flow falls to 80 %, head to 64 % and power to 51 %.","Equipment, instrumentation, safety (emergency stop ≤ 0.5 s, relief valve below 16 barg), coupling pre-selected at 91 N·m and test programme."]},
  res:{fr:["Moteur de 18,5 kW proposé, avec une marge d’environ 40 % par rapport aux 13,2 kW de la consultation.","Points à clarifier avec la SNDP : refoulement de 7 bar non atteint avec 65 m, marge de NPSH de 0,2 m sur la courbe de la consultation.","La vanne de régulation devrait absorber 40 à 52 m des 65 m fournis.","Étude préliminaire : calculs analytiques, longueurs supposées, relevé du site à faire."],
       en:["18.5 kW motor proposed, with about 40 % margin over the 13.2 kW of the tender.","Points to clarify with SNDP: 7 bar discharge not reached with 65 m, NPSH margin of only 0.2 m on the tender curve.","The control valve would absorb 40 to 52 m of the 65 m delivered.","Preliminary study: analytical calculations, assumed lengths, site survey still to do."]},
  meth:{fr:["Analyse fonctionnelle APTE", "Dimensionnement hydraulique", "Lois de similitude", "Choix du moteur et de l’accouplement", "Sécurité et instrumentation"],
       en:["APTE functional analysis", "Hydraulic sizing", "Similarity laws", "Motor and coupling selection", "Safety and instrumentation"]},
  tools:{fr:[],
       en:[]},
  kw:{fr:["Centrifugal Pump", "Pump Sizing", "ATEX", "Fluid Mechanics", "Bunkering", "Functional Analysis"],
       en:["Centrifugal Pump", "Pump Sizing", "ATEX", "Fluid Mechanics", "Bunkering", "Functional Analysis"]},
  kpi:{fr:[["18,5 kW", "Moteur proposé, environ 40 % de marge sur les 13,2 kW de la consultation"], ["50 m³/h · 65 m", "Point de fonctionnement visé"], ["5,36 bar", "Δp calculée"], ["10,9 kW", "Puissance à l’arbre"], ["0,2 m", "Marge de NPSH sur la courbe de la consultation"]],
       en:[["18.5 kW", "Motor proposed, about 40 % margin over the 13.2 kW of the tender"], ["50 m³/h · 65 m", "Target operating point"], ["5.36 bar", "Calculated Δp"], ["10.9 kW", "Shaft power"], ["0.2 m", "NPSH margin on the tender curve"]]},
  note:{fr:"Étude préliminaire : calculs analytiques, longueurs supposées, relevé du site à faire.",
       en:"Preliminary study: analytical calculations, assumed lengths, site survey still to do."}
},
"steg": {
  prob:{fr:"Comprendre comment une base de transport d’électricité exploite, entretient et protège ses postes.",
        en:"Understand how an electricity transmission base operates, maintains and protects its substations."},
  app:{fr:["Base de Transport Nord-Est (BTNE) de la STEG : 6 zones, 12 postes, unités d’exploitation, de maintenance des ouvrages et de contrôle système.","Postes classiques et blindés : transformateur de puissance, régleur en charge, disjoncteur, sectionneurs, jeux de barres, TC et TP, parafoudres."],
       en:["STEG North-East Transmission Base (BTNE): 6 zones, 12 substations, operations, asset maintenance and system control units.","Conventional and gas-insulated substations: power transformer, on-load tap changer, circuit breaker, disconnectors, busbars, current and voltage transformers, surge arresters."]},
  res:{fr:["Systèmes de protection étudiés : travées de lignes HTB, travées de transformateurs (relais Buchholz), jeux de barres et départs HTA, auxiliaires.","Stage d’initiation de 4 semaines."],
       en:["Protection systems studied: HV line bays, transformer bays (Buchholz relay), MV busbars and feeders, auxiliaries.","4-week introductory internship."]},
  meth:{fr:["Exploitation des postes", "Maintenance des ouvrages", "Contrôle système", "Systèmes de protection"],
       en:["Substation operation", "Asset maintenance", "System control", "Protection systems"]},
  tools:{fr:[],
       en:[]},
  kw:{fr:["High Voltage Substations", "HTB / HTA", "Power System Protection", "Maintenance", "Power Transformer", "Buchholz Relay"],
       en:["High Voltage Substations", "HV / MV", "Power System Protection", "Maintenance", "Power Transformer", "Buchholz Relay"]},
  kpi:{fr:[["4 semaines", "Stage d’initiation"], ["6 zones", "Base de Transport Nord-Est"], ["12 postes", "Postes de la base"], ["4", "Systèmes de protection étudiés"]],
       en:[["4 weeks", "Introductory internship"], ["6 zones", "North-East Transmission Base"], ["12", "Substations of the base"], ["4", "Protection systems studied"]]},
  note:{fr:"Stage d’initiation : aucun indicateur de performance chiffré.",
       en:"Introductory internship: no quantified performance indicator."}
}
};
