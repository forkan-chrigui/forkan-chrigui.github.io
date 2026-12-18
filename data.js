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
    "hero.lead":"Je relie la <b>modélisation</b> et la <b>production</b> : optimisation (PLNE, CP), méthodes Lean et simulation 3D, <b>du calcul jusqu’à l’atelier</b>.",
    "hero.cta1":"Voir les projets","hero.cv":"Voir le CV","hero.cta2":"Me contacter",
    "sec.interests":"Domaines d’intérêt","sec.good":"Ce que je fais de mieux",
    "stat.1":"solutions de Pareto calculées en moins de 90 s (logistique inverse)",
    "stat.2":"de temps de changement de série grâce au SMED (45 → 30 min)",
    "stat.3":"de ruptures de composants évitées dans la simulation ERP (scénario S7)",
    "sec.timeline":"Parcours","sec.timeline.sub":"De la première année d’ingénieur à aujourd’hui, à l’ENSIT.",
    "lang.t":"Langues",
    "sec.projects":"Projets","sec.projects.sub":"Ouvrez un projet pour découvrir la problématique, l’approche et les résultats.","row.hint":"Survolez pour mettre en pause","row.hint.touch":"Faites glisser pour parcourir",
    "sec.stages":"Stages en entreprise","sec.stages.sub":"Deux expériences de terrain : un stage technicien sur un skid de pompage et un stage d’initiation en poste de transport électrique.",
    "sec.skills":"Compétences","sec.cert":"Certifications et formations en ligne",
    "cert.1":"formation en ligne, SAP Learning","cert.2":"formation en ligne, Alison, score 96 %","cert.3":"certification, The Knights of Safety Academy",
    "sec.contact":"Contact","sec.contact.sub":"Un stage, un PFE ou une question sur un projet ? Écrivez-moi : je réponds volontiers.",
    "foot":"Portfolio d’ingénieur, ENSIT","foot.top":"Haut de page ↑",
    "detail":"Voir le détail","source":"Source","prev":"Précédent","next":"Suivant",
    "cat.opt":"Optimisation","cat.prod":"Production et qualité","cat.sim":"Simulation et CAO","cat.ent":"Entrepreneuriat","cat.stage":"Stage"
  },
  en: {
    "nav.timeline":"Journey","nav.projects":"Projects","nav.stages":"Internships","nav.skills":"Skills","nav.contact":"Contact",
    "hero.tag":"Hello! From model to shop floor.","hero.title":"Meet","hero.open":"ENSIT · Tunis · Mechanical engineering, 3GM Production",
    "hero.lead":"I connect <b>modelling</b> and <b>production</b>: optimisation (MILP, CP), Lean methods and 3D simulation, <b>from calculation to the shop floor</b>.",
    "hero.cta1":"View projects","hero.cv":"View CV","hero.cta2":"Contact me",
    "sec.interests":"Areas of interest","sec.good":"What I do best",
    "stat.1":"Pareto solutions computed in under 90 s (reverse logistics)",
    "stat.2":"changeover time cut with SMED (45 → 30 min)",
    "stat.3":"component stock-outs avoided in the ERP simulation (scenario S7)",
    "sec.timeline":"Journey","sec.timeline.sub":"From the first engineering year to today, at ENSIT.",
    "lang.t":"Languages",
    "sec.projects":"Projects","sec.projects.sub":"Open a project to discover the problem, the approach and the results.","row.hint":"Hover to pause","row.hint.touch":"Swipe to browse",
    "sec.stages":"Internships","sec.stages.sub":"Two field experiences: a technician internship on a pumping skid and an introductory internship in an electrical transmission substation.",
    "sec.skills":"Skills","sec.cert":"Certifications and online courses",
    "cert.1":"online course, SAP Learning","cert.2":"online course, Alison, score 96 %","cert.3":"certification, The Knights of Safety Academy",
    "sec.contact":"Contact","sec.contact.sub":"An internship, a final-year project or a question about a project? Write to me, I’m happy to answer.",
    "foot":"Engineer’s portfolio, ENSIT","foot.top":"Back to top ↑",
    "detail":"See details","source":"Source","prev":"Previous","next":"Next",
    "cat.opt":"Optimisation","cat.prod":"Production and quality","cat.sim":"Simulation and CAD","cat.ent":"Entrepreneurship","cat.stage":"Internship"
  }
};

// Phrases qui s’écrivent sous le nom
window.TYPED = {
  fr: ["Élève ingénieur en génie mécanique & productique","Optimisation et recherche opérationnelle","Lean manufacturing et qualité","Simulation et conception 3D"],
  en: ["Mechanical & production engineering student","Optimisation and operations research","Lean manufacturing and quality","Simulation and 3D design"]
};

window.INTERESTS = {
  fr: ["Supply chain et ERP","Optimisation et recherche opérationnelle","Lean manufacturing","Simulation numérique et CAO","Robotique industrielle","Qualité et ISO 9001","Maintenance industrielle","Entrepreneuriat"],
  en: ["Supply chain and ERP","Optimisation and operations research","Lean manufacturing","Numerical simulation and CAD","Industrial robotics","Quality and ISO 9001","Industrial maintenance","Entrepreneurship"]
};

window.STRENGTHS = {
  fr: [
    ["Modéliser et optimiser","PLNE, programmation par contraintes et Python : 15 solutions de Pareto en moins de 90 s."],
    ["Améliorer un flux de production","SMED, VSM et simulation : changement de série ramené de 45 à 30 minutes."],
    ["Dimensionner une installation","Skid de pompage chez SNDP AGIL : pompe, moteur de 18,5 kW, instrumentation et sécurité."],
    ["Concevoir et simuler en 3D","CATIA V5, Abaqus et RoboDK, du plan au modèle validé."]
  ],
  en: [
    ["Model and optimise","MILP, constraint programming and Python: 15 Pareto solutions in under 90 s."],
    ["Improve a production flow","SMED, VSM and simulation: changeover cut from 45 to 30 minutes."],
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
  fig:{fr:"15 solutions en moins de 90 s",en:"15 solutions in under 90 s"},
  sum:{fr:"Réseau à 3 échelons (40 nœuds) modélisé en PLNE bi-objectif : coût minimisé, tonnage valorisé maximisé.",en:"A 3-tier network (40 nodes) modelled as a bi-objective MILP: minimise cost, maximise recovered tonnage."},
  more:{fr:[
    "Réseau de 20 points de collecte, 12 centres de tri et 8 centres de traitement.",
    "Méthode ε-contrainte : 15 solutions de Pareto en moins de 90 s. Passer de la solution n°1 à la n°15 coûte +64 % et valorise +87 % de tonnage ; le compromis n°12 valorise 10 318 t pour 3,90 M€.",
    "Robustesse testée sur 5 scénarios de panne : avec +3,3 % de coût, la perte de capacité moyenne passe de 39,2 % à 20,7 %.",
    "Sur 12 jeux de données, la perte moyenne baisse de 35,8 % pour +5,45 % de coût."],
    en:[
    "Network of 20 collection points, 12 sorting centres and 8 processing centres.",
    "ε-constraint method: 15 Pareto solutions in under 90 s. Going from solution 1 to 15 costs +64 % and recovers +87 % more tonnage; compromise no. 12 recovers 10,318 t for €3.90 M.",
    "Robustness tested on 5 disruption scenarios: with +3.3 % cost, average capacity loss falls from 39.2 % to 20.7 %.",
    "Across 12 datasets, average loss drops by 35.8 % for +5.45 % cost."]},
  src:{fr:"Rapport de projet : logistique inverse.",en:"Project report: reverse logistics."}
},
{
  id:"erp", cat:"opt", img:"chart-erp.png", period:"01–05/2026",
  alt:{fr:"Ruptures de composants évitées pour huit scénarios, le scénario S7 est le meilleur",en:"Component stock-outs avoided across eight scenarios, with S7 the best"},
  title:{fr:"ERP Prélude et calcul MRP",en:"Prélude ERP and MRP calculation"},
  tags:["ERP Prélude","MRP","Scénarios"],
  fig:{fr:"46,3 % de ruptures évitées",en:"46.3 % fewer stock-outs"},
  sum:{fr:"Paramétrage d’un ERP de production (50 articles) et calcul du MRP sur 12 semaines, comparé sur 9 scénarios.",en:"Set-up of a production ERP (50 items) and a 12-week MRP run, compared across 9 scenarios."},
  more:{fr:[
    "50 articles, nomenclatures à 3 niveaux, 10 gammes et ordres associés.",
    "MRP sur 12 semaines : besoins nets, jalonnement, ordres de fabrication et d’achat.",
    "Le scénario S7 (achats groupés et stock de sécurité de 0,5 semaine sur les produits finis) évite 46,3 % des ruptures de composants pour +4,1 k€ sur 12 semaines.",
    "Les ordres d’achat passent de 328 à 196 avec les lots regroupés."],
    en:[
    "50 items, 3-level bills of materials, 10 routings and associated orders.",
    "12-week MRP: net requirements, scheduling, manufacturing and purchase orders.",
    "Scenario S7 (grouped purchases plus half a week of safety stock on finished goods) avoids 46.3 % of component stock-outs for +€4.1 k over 12 weeks.",
    "Purchase orders fall from 328 to 196 with grouped lots."]},
  src:{fr:"Rapport de configuration ERP Prélude et calcul MRP.",en:"Prélude ERP configuration and MRP report."}
},
{
  id:"flowshop", cat:"opt", img:"chart-flowshop.png", period:"02–05/2025",
  alt:{fr:"Temps de calcul de quatre méthodes d’ordonnancement sur 50 tâches et 5 machines",en:"Computation time of four scheduling methods on 50 jobs and 5 machines"},
  title:{fr:"Flow shop : CP, PLNE et Q-learning",en:"Flow shop: CP, MILP and Q-learning"},
  tags:["CPLEX","PLNE","CP","Q-learning","Python"],
  fig:{fr:"CP : 15,8 s contre 47,2 s en PLNE",en:"CP: 15.8 s vs 47.2 s with MILP"},
  sum:{fr:"Ordonnancement de permutation (makespan) résolu en PLNE et en programmation par contraintes, comparé à un agent Q-learning et à NEH.",en:"Permutation flow shop (makespan) solved with MILP and constraint programming, compared with a Q-learning agent and NEH."},
  more:{fr:[
    "Instances de 20 et 50 tâches sur 5 machines, 10 instances par taille, sous IBM CPLEX.",
    "Sur 50 tâches : PLNE par positions 47,2 s, CP 15,8 s (optimum dans les deux cas), Q-learning 8,0 s à 4,9 % de l’optimum, NEH 0,08 s à 0,2 %.",
    "Un gap de 68 % affiché par le modèle Big-M est trompeur : sa solution est à 8 % de l’optimum, c’est la borne qui est faible."],
    en:[
    "Instances of 20 and 50 jobs on 5 machines, 10 instances per size, solved with IBM CPLEX.",
    "On 50 jobs: position-based MILP 47.2 s, CP 15.8 s (optimal in both cases), Q-learning 8.0 s at 4.9 % from optimum, NEH 0.08 s at 0.2 %.",
    "The 68 % gap shown by the Big-M model is misleading: its solution is 8 % from the optimum, it is the bound that is weak."]},
  src:{fr:"Rapport flow shop CP, PLNE et Q-learning.",en:"Flow shop report: CP, MILP and Q-learning."}
},
{
  id:"smed", cat:"prod", img:"chart-smed.png", period:"10–12/2025",
  alt:{fr:"Diagramme en cascade du changement de série de 45 à 30 minutes",en:"Waterfall chart of the changeover from 45 to 30 minutes"},
  title:{fr:"SMED : changement de série de 45 à 30 min",en:"SMED: changeover from 45 to 30 min"},
  tags:["SMED","VSM","Yamazumi","SimPy"],
  fig:{fr:"−33 % de temps de changement",en:"−33 % changeover time"},
  sum:{fr:"Analyse du changement de série du goulet (CNC) et séparation des opérations internes et externes.",en:"Analysis of the bottleneck (CNC) changeover, separating internal and external operations."},
  more:{fr:[
    "11 tâches chronométrées, séparation interne/externe, VSM et Yamazumi.",
    "Trois gains : outils préparés avant l’arrêt (−6 min), programme prêt avant l’arrêt (−3 min), réglage hors machine (−6 min).",
    "Le changement passe de 45 à 30 minutes ; la capacité passe de 353 à 383 pièces par jour (+8,5 %).",
    "Simulation SimPy sur 200 jours : 352,8 → 382,7 pièces par jour en moyenne."],
    en:[
    "11 timed tasks, internal/external separation, VSM and Yamazumi.",
    "Three gains: tools prepared before stopping (−6 min), program ready before stopping (−3 min), off-machine setting (−6 min).",
    "Changeover drops from 45 to 30 minutes; capacity rises from 353 to 383 parts a day (+8.5 %).",
    "SimPy simulation over 200 days: 352.8 → 382.7 parts a day on average."]},
  src:{fr:"Fiche de synthèse SMED.",en:"SMED summary sheet."}
},
{
  id:"iso", cat:"prod", img:"iso-carto.png", period:"2024–2025",
  alt:{fr:"Cartographie des processus d’une entreprise fictive de jus de fraise",en:"Process map of a fictional strawberry-juice company"},
  title:{fr:"ISO 9001 : projet de fin d’année",en:"ISO 9001: end-of-year project"},
  tags:["ISO 9001","Processus","KPI","PDCA"],
  fig:{fr:"3 indicateurs · procédure en 9 étapes",en:"3 KPIs · 9-step procedure"},
  sum:{fr:"Comprendre la norme ISO 9001 puis l’appliquer à une entreprise fictive de production de jus de fraise.",en:"Understand ISO 9001, then apply it to a fictional strawberry-juice company."},
  more:{fr:[
    "Projet de fin d’année en binôme (Soudana Nour Elhouda), encadré par le Dr Moez Bellamine.",
    "Cartographie des processus (management, réalisation, support) et processus de production en 5 activités avec acteurs, ressources et 3 indicateurs : non-conformité du jus, efficacité des machines d’extraction, non-conformité des emballages.",
    "Procédure de préparation des fraises (PRC.PRE.01), logigramme et fiches d’enregistrement.",
    "Procédure de mise en place de la norme (PRC.ELA.01) en 9 étapes, de l’engagement de la direction à l’audit de certification."],
    en:[
    "End-of-year project in a pair (Soudana Nour Elhouda), supervised by Dr Moez Bellamine.",
    "Process map (management, realisation, support) and a production process in 5 activities with actors, resources and 3 KPIs: juice non-conformity rate, extraction machine efficiency, packaging non-conformity rate.",
    "Strawberry preparation procedure (PRC.PRE.01), flowchart and record forms.",
    "Standard implementation procedure (PRC.ELA.01) in 9 steps, from management commitment to the certification audit."]},
  src:{fr:"Rapport de projet de fin d’année, 1re Génie Mécanique, 2024-2025.",en:"End-of-year project report, 1st-year Mechanical Engineering, 2024-2025."}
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
    "PFA 2 en binôme (Mariem Jlili), encadré par le Pr Najjar Walid."],
    en:[
    "Alternating and symmetric stackings compared: bending is sensitive to layer position.",
    "Maximum strain energy falls from 87.3 % to 70.1 % of pure steel when going from 2 to 12 layers.",
    "Model validated: 1 mm mesh kept (< 1 % change with 0.75 mm), apparent modulus of 139.0 to 139.4 GPa against 139.5 GPa in theory.",
    "Second-year project in a pair (Mariem Jlili), supervised by Pr Najjar Walid."]},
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
  src:{fr:"TP de robotique, 2GM-A, Pr Moez Bellamine, 2025-2026.",en:"Robotics lab, 2GM-A, Pr Moez Bellamine, 2025-2026."}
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
  id:"tamis", cat:"sim", img:"tamis-3d.png", period:"2024–2025",
  alt:{fr:"Deux vues 3D du tamis de sable avec moteur, bielle-manivelle et châssis",en:"Two 3D views of the sand sieve with motor, crank-rod and frame"},
  title:{fr:"Tamis de sable vibrant à bielle-manivelle",en:"Vibrating sand sieve with crank-rod"},
  tags:["SolidWorks","Analyse fonctionnelle","AMDEC"],
  fig:{fr:"Course 20 à 50 mm · 2 à 5 Hz",en:"Stroke 20–50 mm · 2–5 Hz"},
  sum:{fr:"Conception d’un tamis motorisé dont le va-et-vient horizontal remplace le tamisage à la main.",en:"Design of a motorised sieve whose horizontal back-and-forth replaces hand sieving."},
  more:{fr:[
    "Analyse fonctionnelle : FS1 tamiser le sable brut (50 %), FS2 déchets dans des seaux (30 %), FS3 régler et contrôler (10 %), FS4 se stabiliser (10 %).",
    "Maille interchangeable de 2 ou 5 mm, pente de 5 à 10°.",
    "AMDEC de cinq composants, carter et arrêt d’urgence.",
    "Projet en binôme (Mariem Jlili), 1GM."],
    en:[
    "Functional analysis: FS1 sieve raw sand (50 %), FS2 waste into buckets (30 %), FS3 adjust and control (10 %), FS4 stay stable (10 %).",
    "Interchangeable 2 or 5 mm mesh, 5 to 10° slope.",
    "FMEA of five components, guard and emergency stop.",
    "Pair project (Mariem Jlili), 1st year."]},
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
    "Projet d’entrepreneuriat du cours Création d’Entreprise (ENSIT, 3GM Productique), en équipe de trois : Forkan Chrigui, Farah Hammami, Fatma Trabelsi. Mon rôle : technique et production (conception des filets et barrages, fabrication, installation, SAV, contrôle qualité).",
    "Offre tout-en-un : capter, retirer puis valoriser les déchets flottants avant la mer, avec fabrication locale, installation et entretien. Prix de travail : environ 14 000 TND par site la première année (8 000 d’installation et 6 000 d’entretien).",
    "Marché : ports en priorité, puis municipalités, zones industrielles (site pilote) et hôtels (prescripteurs). Hypothèse de 60 prospects qualifiés et de 6 à 15 sites équipés en 12 mois, 10 au scénario central.",
    "Finance : lancement de 24 500 TND (12 000 d’apport des associés, 12 500 de prêt à environ 409 TND par mois). Marge de 6 200 TND par site (44 %) pour 39 600 TND de charges fixes par an, donc seuil à 6,4 soit 7 sites ; résultat de +22 400 TND à 10 sites.",
    "Trésorerie : besoin en fonds de roulement d’environ 19 500 TND (37 000 sans acompte), couvert par un acompte de 40 %, un pilote payé à 30 jours et une ligne de 15 000 TND.",
    "Juridique : SARL à trois associés ; autorisations d’exploitation à confirmer ; label Startup Act possible mais non acquis, aucune aide n’est comptée dans le financement.",
    "Prix, taux de conversion et chiffre d’affaires sont des hypothèses de l’équipe, à valider par entretiens, devis et pilote."],
    en:[
    "Entrepreneurship project for the Business Creation course (ENSIT, 3GM Production), in a team of three: Forkan Chrigui, Farah Hammami, Fatma Trabelsi. My role: technical and production (design of nets and booms, manufacturing, installation, after-sales, quality control).",
    "All-in-one offer: capture, remove, then recover floating waste before it reaches the sea, with local manufacturing, installation and maintenance. Working price: about 14,000 TND per site in year one (8,000 installation and 6,000 maintenance).",
    "Market: ports first, then municipalities, industrial zones (pilot site) and hotels (prescribers). Assumption of 60 qualified prospects and 6 to 15 sites equipped in 12 months, 10 in the central scenario.",
    "Finance: 24,500 TND launch budget (12,000 partner contribution, 12,500 loan at about 409 TND a month). Margin of 6,200 TND per site (44 %) against 39,600 TND of fixed costs a year, so break-even at 6.4, i.e. 7 sites; result of +22,400 TND at 10 sites.",
    "Cash: working-capital need of about 19,500 TND (37,000 without a deposit), covered by a 40 % deposit, a pilot paid at 30 days and a 15,000 TND credit line.",
    "Legal: limited liability company (SARL) with three partners; operating permits to be confirmed; Startup Act label possible but not guaranteed, no subsidy is counted in the financing.",
    "Prices, conversion rate and revenue are team assumptions, to be validated through interviews, quotes and a pilot."]},
  src:{fr:"Présentation AquaCatch, ENSIT, Création d’Entreprise, 2026/2027. Graphique recalculé à partir des chiffres de la présentation.",en:"AquaCatch presentation, ENSIT, Business Creation, 2026/2027. Chart recomputed from the presentation figures."}
},
{
  id:"sndp", cat:"stage", img:"sndp-synoptique.png", period:"08/06 – 08/07/2026",
  alt:{fr:"Synoptique fonctionnel du skid de pompage",en:"Functional diagram of the pumping skid"},
  title:{fr:"SNDP AGIL : skid de pompage pour le soutage",en:"SNDP AGIL: pumping skid for ship bunkering"},
  tags:["Stage technicien","Pompe centrifuge","ATEX","Dimensionnement"],
  fig:{fr:"Moteur retenu : 18,5 kW",en:"Selected motor: 18.5 kW"},
  sum:{fr:"Étude fonctionnelle et dimensionnement d’un skid de pompage de gasoil (50 m³/h sous 65 m) à la station Marina Bizerte.",en:"Functional study and sizing of a diesel pumping skid (50 m³/h at 65 m) at the Marina Bizerte station."},
  more:{fr:[
    "Analyse fonctionnelle APTE : 3 fonctions de service, 7 exigences, cahier des charges.",
    "Vérification de la base d’étude : Δp = 5,36 bar, puissance hydraulique 7,44 kW, puissance à l’arbre 10,9 kW (13,2 kW dans la consultation), couple 36 N·m ; moteur de 18,5 kW, marge d’environ 40 %.",
    "Points à clarifier avec la SNDP : refoulement de 7 bar non atteint avec 65 m, marge de NPSH de 0,2 m sur la courbe de la consultation.",
    "Réseau supposé de 13 à 24 m pour 65 m fournis : la vanne de régulation devrait absorber 40 à 52 m. Aux lois de similitude, à 80 % de vitesse le débit tombe à 80 %, la hauteur à 64 % et la puissance à 51 %.",
    "Équipements, instrumentation, sécurité (arrêt d’urgence ≤ 0,5 s, soupape sous 16 barg), accouplement présélectionné à 91 N·m et programme d’essais.",
    "Étude préliminaire : calculs analytiques, longueurs supposées, relevé du site à faire. Encadrant : M. Aymen Gdouda."],
    en:[
    "APTE functional analysis: 3 service functions, 7 requirements, functional specification.",
    "Check of the design basis: Δp = 5.36 bar, hydraulic power 7.44 kW, shaft power 10.9 kW (13.2 kW in the tender), torque 36 N·m; 18.5 kW motor, about 40 % margin.",
    "Points to clarify with SNDP: 7 bar discharge not reached with 65 m, NPSH margin of only 0.2 m on the tender curve.",
    "Assumed network of 13 to 24 m for 65 m delivered: the control valve would absorb 40 to 52 m. By similarity laws, at 80 % speed flow falls to 80 %, head to 64 % and power to 51 %.",
    "Equipment, instrumentation, safety (emergency stop ≤ 0.5 s, relief valve below 16 barg), coupling pre-selected at 91 N·m and test programme.",
    "Preliminary study: analytical calculations, assumed lengths, site survey still to do. Supervisor: Mr Aymen Gdouda."]},
  src:{fr:"Rapport de stage technicien, 2e Génie Mécanique, 2025-2026.",en:"Technician internship report, 2nd-year Mechanical Engineering, 2025-2026."},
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
    "Encadrant : Mr Chebbi Mohammed."],
    en:[
    "STEG North-East Transmission Base (BTNE): 6 zones, 12 substations, operations, asset maintenance and system control units.",
    "Conventional and gas-insulated substations: power transformer, on-load tap changer, circuit breaker, disconnectors, busbars, current and voltage transformers, surge arresters.",
    "Protection systems: HV line bays, transformer bays (Buchholz relay), MV busbars and feeders, auxiliaries.",
    "Supervisor: Mr Chebbi Mohammed."]},
  src:{fr:"Rapport de stage d’initiation, 1re Génie Mécanique, 2024-2025. Photos issues du rapport.",en:"Introductory internship report, 1st-year Mechanical Engineering, 2024-2025. Photos taken from the report."},
  gallery:["steg-jdb.jpg"]
}
];
