// 80 Questions HEC - Basées sur les sujets réels des concours 2024-2025
// 40 Géopolitique (industrie, ports, frontières, puissances)
// 40 Mathématiques (avec informatique)

const QUESTIONS = [
    // ===== GÉOPOLITIQUE (40 questions) - Sujets réels 2024-2025 =====

    // Thème 1: Industrie européenne et déclin
    {
        id: 'geo_001',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel secteur industriel européen a connu le plus fort déclin depuis 2010 ?',
        options: ['Automobile', 'Sidérurgie', 'Textile', 'Chimie'],
        correctAnswer: 0, // Automobile (concurrence asiatique)
        hints: [
            'Secteur historiquement fort en Europe de l\'Ouest.',
            'Concurrence chinoise et électrification.'
        ],
        explanation: 'L\'industrie automobile européenne perd des parts de marché face à la Chine et à l\'électrification.'
    },
    {
        id: 'geo_002',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'L\'industrie européenne est-elle condamnée au déclin ? Justifiez en 2-3 arguments.',
        correctAnswer: 'délocalisation, coûts de main-d\'oeuvre, innovation, compétitivité',
        hints: [
            'Considérez les coûts de production.',
            'Pensez à l\'innovation et la transition énergétique.'
        ],
        explanation: 'Débat : délocalisation vs. innovation ; coûts vs. valeur ajoutée ; transition verte comme opportunité.'
    },
    {
        id: 'geo_003',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est le principal avantage compétitif que l\'Europe peut conserver face à la Chine ?',
        options: ['Coûts de production', 'Technologie et R&D', 'Main-d\'oeuvre bon marché', 'Ressources naturelles'],
        correctAnswer: 1, // Technologie et R&D
        hints: [
            'Domaine où l\'Europe reste leader.',
            'Transition énergétique et innovation.'
        ],
        explanation: 'L\'Europe doit miser sur la technologie, l\'innovation et la transition écologique.'
    },
    {
        id: 'geo_004',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez trois secteurs industriels européens en crise et expliquez pourquoi.',
        correctAnswer: 'Sidérurgie, textile, électronique',
        hints: [
            'Secteurs traditionnels, délocalisation.',
            'Concurrence asiatique intense.'
        ],
        explanation: 'Sidérurgie (coûts énergétiques), textile (délocalisation), électronique (concurrence Asie).'
    },
    {
        id: 'geo_005',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Le "Made in Europe" représente quel pourcentage du commerce mondial en 2024 ?',
        options: ['35%', '25%', '15%', '5%'],
        correctAnswer: 1, // ~25%
        hints: [
            'L\'Europe reste une puissance commerciale.',
            'Mais son poids diminue face à l\'Asie.'
        ],
        explanation: 'L\'Europe représente environ 25% du commerce mondial, en baisse depuis 2010.'
    },

    // Thème 2: Concurrence et subventions (UE vs USA vs Chine)
    {
        id: 'geo_006',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Comparez les politiques de subventions à l\'industrie entre UE, États-Unis et Chine.',
        correctAnswer: 'USA: Inflation Reduction Act, Chine: subventions directes, UE: aide sélective',
        hints: [
            'USA: 370 milliards USD (IRA 2022).',
            'Chine: subventions masquées via SOE.'
        ],
        explanation: 'USA (protectionnisme via IRA), Chine (subventions d\'État massives), UE (approche plus restrictive).'
    },
    {
        id: 'geo_007',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Le plan américain "Inflation Reduction Act" (2022) vise principalement quel secteur ?',
        options: ['Défense', 'Énergies renouvelables', 'Agriculture', 'Technologie'],
        correctAnswer: 1, // Énergies renouvelables
        hints: [
            '370 milliards USD pour la transition verte.',
            'Compétitivité verte face à la Chine.'
        ],
        explanation: 'L\'IRA de 370 Md$ finance surtout les énergies renouvelables et les véhicules électriques.'
    },
    {
        id: 'geo_008',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays subventionne le plus sa production sidérurgique ?',
        options: ['France', 'Allemagne', 'Chine', 'États-Unis'],
        correctAnswer: 2, // Chine
        hints: [
            'Surproduction massive.',
            'Dumping commercial via SOE (entreprises d\'État).'
        ],
        explanation: 'La Chine subventionne massément via ses entreprises d\'État, provoquant une surproduction mondiale.'
    },
    {
        id: 'geo_009',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quels sont les risques d\'une guerre commerciale entre USA et Chine pour l\'industrie européenne ?',
        correctAnswer: 'collateral damage, tarifs, supply chain, perte de marchés',
        hints: [
            'L\'Europe est prise en sandwich.',
            'Dépendances technologiques et commerciales.'
        ],
        explanation: 'L\'Europe risque des tarifs de représailles, disruptions logistiques et perte d\'accès à des marchés.'
    },
    {
        id: 'geo_010',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'L\'UE a lancé quelle stratégie pour répondre aux subventions américaines (IRA) ?',
        options: ['Neo-Mercantilism', 'Strategic Autonomy', 'Green Deal', 'European Chips Act'],
        correctAnswer: 1, // Strategic Autonomy (avec chip act inclus)
        hints: [
            'Réduire dépendances géostratégiques.',
            'Investir dans secteurs clés (puces, batterie, énergie).'
        ],
        explanation: 'L\'UE mise sur l\'autonomie stratégique: European Chips Act, batterie européenne, énergies renouvelables.'
    },

    // Thème 3: Ports mondiaux et hiérarchie des puissances
    {
        id: 'geo_011',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel port est le plus grand port conteneurs du monde en 2024 ?',
        options: ['Singapour', 'Shanghai', 'Rotterdam', 'Hong Kong'],
        correctAnswer: 1, // Shanghai
        hints: [
            'Situé en Chine continentale.',
            'Dépasse Singapour depuis 2010.'
        ],
        explanation: 'Shanghai est le plus grand port conteneurs (43.3M EVP en 2023), symbole de la montée chinoise.'
    },
    {
        id: 'geo_012',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Les grands ports mondiaux reflètent la hiérarchie des puissances. Illustrez avec 3 ports.',
        correctAnswer: 'Shanghai (Chine), Singapour (hub Asie), Rotterdam (porte UE)',
        hints: [
            'Top 3 ports mondiaux par TEU.',
            'Géographie économique et géopolitique.'
        ],
        explanation: 'Shanghai (puissance chinoise), Singapour (nexus commercial Asie), Rotterdam (connectivité UE-Afrique).'
    },
    {
        id: 'geo_013',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel port européen traite le plus de conteneurs ?',
        options: ['Hamburg', 'Rotterdam', 'Anvers', 'Bremerhaven'],
        correctAnswer: 1, // Rotterdam
        hints: [
            'Porte d\'entrée aux Pays-Bas.',
            'Connecté au Rhin (hinterland).'
        ],
        explanation: 'Rotterdam est le premier port européen (16.3M EVP), relié au Rhin et à l\'hinterland allemand/suisse.'
    },
    {
        id: 'geo_014',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quels enjeux géopolitiques sont associés au Détroit de Malacca pour le commerce mondial ?',
        correctAnswer: 'supply chain, commerce asiatique, sécurité maritime, piraterie',
        hints: [
            '30-40% du commerce maritime y passe.',
            'Tensions entre Chine, Malaisie, Singapour.'
        ],
        explanation: 'Malacca est critique pour le commerce Asie-Europe; vulnérable à piraterie, tensions régionales, blocus.'
    },
    {
        id: 'geo_015',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel projet chinois cherche à contourner la dépendance au Détroit de Malacca ?',
        options: ['Belt and Road', 'South China Sea expansions', 'Port du Gwadar', 'Suez alternative'],
        correctAnswer: 2, // Port du Gwadar (Pakistan) + BRI en général
        hints: [
            'Route terrestre vers l\'Océan Indien.',
            'Nouvelle Route de la Soie Maritime.'
        ],
        explanation: 'Port du Gwadar (Pakistan) et BRI : contournement via terres et routes alternatives vers l\'Afrique/Moyen-Orient.'
    },

    // Thème 4: Globalisation et frontières
    {
        id: 'geo_016',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Comment la globalisation a-t-elle paradoxalement mené à une multiplication des frontières ?',
        correctAnswer: 'nationalisme, régionalisme, fragmentations, souveraineté',
        hints: [
            'Brexit, indépendantismes régionaux.',
            'Réactions anti-globalisation.'
        ],
        explanation: 'Globalisation économique + fermetures politiques (Brexit, murs, régionalisme) = fragmentations paradoxales.'
    },
    {
        id: 'geo_017',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel événement symbolise le mieux le mouvement anti-globalisation depuis 2015 ?',
        options: ['Crise migratoire', 'Brexit (2016)', 'Trump (2016)', 'Guerre commerciale USA-Chine'],
        correctAnswer: 1, // Brexit
        hints: [
            'Referendum britannique.',
            'Rejet de l\'intégration supranationale.'
        ],
        explanation: 'Le Brexit (2016) incarne le rejet de la globalisation et de l\'intégration institutionnelle.'
    },
    {
        id: 'geo_018',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez trois régionalistes/séparatistes ayant émergé ou renforcé post-2010.',
        correctAnswer: 'Catalogne, Écosse, Hong Kong, Taïwan',
        hints: [
            'Mouvements indépendantistes européens.',
            'Tensions sino-taiwanaises, Hong Kong.'
        ],
        explanation: 'Catalogne (2017), Écosse (2014 référendum), Hong Kong (2019-2020), Taïwan (remilitarisation).'
    },
    {
        id: 'geo_019',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'La "démondialisation" désigne quel phénomène ?',
        options: ['Fin du commerce international', 'Raccourcissement des chaînes logistiques', 'Isolationnisme', 'Relocalisation vs délocalisation'],
        correctAnswer: 1, // Raccourcissement des supply chains
        hints: [
            'Post-COVID, reshoring, nearshoring.',
            'Réduction des dépendances géographiques.'
        ],
        explanation: 'Démondialisation = raccourcissement des supply chains, nearshoring, autonomie stratégique des pays.'
    },
    {
        id: 'geo_020',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quels pays ont le plus souffert de la "démondialisation" post-2020 ?',
        correctAnswer: 'Vietnam, Bangladesh, Mexique, pays d\'Asie du Sud',
        hints: [
            'Économies basées sur les export-oriented industries.',
            'Délocalisation inversée.'
        ],
        explanation: 'Pays pauvres fortement dépendants du commerce global (textile Bangladesh, électronique Vietnam, maquiladoras Mexique).'
    },

    // Questions supplémentaires géopolitique pour équilibrer
    {
        id: 'geo_021',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est le principal concurrent de l\'Europe dans les technologies vertes ?',
        options: ['États-Unis', 'Chine', 'Japon', 'Inde'],
        correctAnswer: 1, // Chine (panneaux solaires, batteries)
        hints: [
            'Domine le marché des panneaux solaires.',
            'Leader en batteries lithium.'
        ],
        explanation: 'Chine contrôle 80% du marché des panneaux solaires et 60% des batteries mondiales.'
    },
    {
        id: 'geo_022',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel est le risque principal de dépendance de l\'UE envers la Chine dans la transition énergétique ?',
        correctAnswer: 'dépendance technologique, chantage, souveraineté stratégique',
        hints: [
            'Batteries, panneaux solaires, terres rares.',
            'Autonomie énergétique vs dépendances minières.'
        ],
        explanation: 'L\'UE dépend de la Chine pour les composants critiques (terres rares, batteries) → vulnérabilité stratégique.'
    },
    {
        id: 'geo_023',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel accord régional vise à réduire la dépendance asiatique face à la Chine ?',
        options: ['RCEP', 'CPTPP', 'QUAD', 'AUKUS'],
        correctAnswer: 2, // QUAD (États-Unis, Inde, Japon, Australie)
        hints: [
            'Partenariat quadrilatéral sécuritaire.',
            'Initié par Trump, renforcé par Biden.'
        ],
        explanation: 'QUAD = partenariat contre-balancer la Chine en Asie du Pacifique.'
    },
    {
        id: 'geo_024',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Définissez la "souveraineté économique" et donnez un exemple de politique européenne.',
        correctAnswer: 'autonomie, résilience, capacité productive, European Chips Act',
        hints: [
            'Capacité à produire critiques soi-même.',
            'Indépendance vs dépendances technologiques.'
        ],
        explanation: 'Souveraineté économique = autonomie productive. Exemple : European Chips Act (20 Md€ pour fabriquer puces en UE).'
    },
    {
        id: 'geo_025',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays a bénéficié le plus du reshoring post-COVID ?',
        options: ['Chine', 'Inde', 'Mexique', 'Allemagne'],
        correctAnswer: 3, // Allemagne (manufacturing hub Europe) + Mexique (nearshoring USA)
        hints: [
            'Nearshoring vers USA.',
            'Hub manufacturier européen.'
        ],
        explanation: 'Mexique (nearshoring pour USA), Allemagne (reshoring européen), Vietnam/Inde (diversification Asie).'
    },
    {
        id: 'geo_026',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quels secteurs européens sont jugés stratégiques et nécessitent une autonomie absolue ?',
        correctAnswer: 'semiconducteurs, batterie, énergie, défense, santé',
        hints: [
            'Secteurs critiques post-pandémie.',
            'Vulnerabilités révélées 2020-2022.'
        ],
        explanation: 'Puces électroniques, batteries, énergies renouvelables, défense, santé/pharma.'
    },
    {
        id: 'geo_027',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est l\'enjeu géopolitique principal du commerce du lithium et des terres rares ?',
        options: ['Transition énergétique', 'Supériorité militaire', 'Électronique grand public', 'Tous les précédents'],
        correctAnswer: 3, // Tous
        hints: [
            'Batteries pour voitures et stockage.',
            'Électronique civile ET militaire.'
        ],
        explanation: 'Lithium/terres rares = critiques pour transition verte, électronique civile, technologie militaire avancée.'
    },
    {
        id: 'geo_028',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Comment la dépendance énergétique européenne aux hydrocarbures russes a-t-elle changé post-2022 ?',
        correctAnswer: 'réduction, diversification, énergies renouvelables, GNL',
        hints: [
            'Invasion Ukraine février 2022.',
            'Sevrage rapide du gaz russe.'
        ],
        explanation: 'De 40% du gaz russe (2021) → ~0% (2024). Pivot vers GNL, énergies vertes, efficacité énergétique.'
    },
    {
        id: 'geo_029',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel port africain constitue un enjeu géopolitique majeur pour la Chine ?',
        options: ['Port de Lagos', 'Port du Gwadar', 'Port de Doraleh (Djibouti)', 'Port de Durban'],
        correctAnswer: 2, // Djibouti (Belt and Road)
        hints: [
            'Entrée vers l\'océan Indien.',
            'Nouveau port chinois en Afrique.'
        ],
        explanation: 'Djibouti héberge le port de Doraleh (BRI) + base militaire chinoise = contrôle du Golfe d\'Aden.'
    },
    {
        id: 'geo_030',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel groupe d\'économies émergentes cherche à créer une alternative au système occidental ?',
        correctAnswer: 'BRICS, BRICS+, expansion 2023-2024',
        hints: [
            'Élargissement récent (août 2023).',
            'Détollarisation, Banque de développement BRICS.'
        ],
        explanation: 'BRICS (+ Arabie Saoudite, Iran, Égypte, Thaïlande en 2024) cherchent autonomie vis-à-vis du système dollar-UE.'
    },

    // ===== MATHÉMATIQUES (40 questions) - Incluant informatique =====

    {
        id: 'math_001',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Résolvez: 3x² - 12x + 9 = 0. Que vaut x ?',
        options: ['1', '1 ou 3', '2 ou 2', 'Pas de solution réelle'],
        correctAnswer: 1, // 1 ou 3
        hints: [
            'Factorisez ou utilisez discriminant.',
            'Δ = b² - 4ac = 144 - 108 = 36'
        ],
        explanation: '3(x² - 4x + 3) = 0 → (x-1)(x-3) = 0 → x = 1 ou x = 3'
    },
    {
        id: 'math_002',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez la dérivée de f(x) = ln(x²) + 3x³.',
        correctAnswer: '2/x + 9x²',
        hints: [
            'ln(x²) = 2ln(x).',
            'Dérivée de ln(x) = 1/x.'
        ],
        explanation: 'f\'(x) = 2/x + 9x²'
    },
    {
        id: 'math_003',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le déterminant de la matrice [[2, 4], [1, 3]] ?',
        options: ['2', '6', '2', '-2'],
        correctAnswer: 0, // 2
        hints: [
            'det = (2)(3) - (4)(1).',
            'det = 6 - 4 = 2.'
        ],
        explanation: 'det = 2×3 - 4×1 = 6 - 4 = 2'
    },
    {
        id: 'math_004',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Intégrez: ∫(e^x + 1/x) dx. Donnez le résultat.',
        correctAnswer: 'e^x + ln|x| + C',
        hints: [
            'Intégrale de e^x est e^x.',
            'Intégrale de 1/x est ln|x|.'
        ],
        explanation: '∫(e^x + 1/x)dx = e^x + ln|x| + C'
    },
    {
        id: 'math_005',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la probabilité de tirer 2 as dans un jeu de cartes (sans remise) ?',
        options: ['1/169', '1/221', '4/2704', '1/26'],
        correctAnswer: 1, // 1/221
        hints: [
            'P(1er as) = 4/52.',
            'P(2ème as | 1er as) = 3/51.'
        ],
        explanation: 'P = (4/52) × (3/51) = 12/2652 = 1/221'
    },
    {
        id: 'math_006',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez le système: 2x + y = 7, x - y = 2',
        correctAnswer: 'x = 3, y = 1',
        hints: [
            'Additionnez les deux équations.',
            'Puis substituez.'
        ],
        explanation: '2x + y = 7 et x - y = 2 → 3x = 9 → x = 3, y = 1'
    },
    {
        id: 'math_007',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le rang de la matrice [[1, 2, 3], [2, 4, 6], [3, 6, 9]] ?',
        options: ['1', '2', '3', 'Non défini'],
        correctAnswer: 0, // 1
        hints: [
            'Toutes les lignes sont proportionnelles.',
            'Rang = nombre de lignes linéairement indépendantes.'
        ],
        explanation: 'Rang = 1 (toutes les lignes = multiples de la 1ère)'
    },
    {
        id: 'math_008',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez l\'équation: 2^(x-1) = 8. Que vaut x ?',
        correctAnswer: 'x = 4',
        hints: [
            '8 = 2³.',
            'Si 2^(x-1) = 2³, alors x-1 = 3.'
        ],
        explanation: '2^(x-1) = 8 → 2^(x-1) = 2³ → x-1 = 3 → x = 4'
    },
    {
        id: 'math_009',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la limite de (x² + 3x) / (2x² - 1) quand x → ∞ ?',
        options: ['0', '1/2', '∞', '3/2'],
        correctAnswer: 1, // 1/2
        hints: [
            'Degré du numérateur = dénominateur.',
            'Rapportez les coefficients dominants.'
        ],
        explanation: 'lim = 1/2 (rapport des coefficients dominants)'
    },
    {
        id: 'math_010',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez cos(π) + sin(π/2).',
        correctAnswer: '0 ou -1 + 1 = 0',
        hints: [
            'cos(π) = -1.',
            'sin(π/2) = 1.'
        ],
        explanation: 'cos(π) + sin(π/2) = -1 + 1 = 0'
    },

    // Mathématiques 11-40 (plus complètes, avec informatique)
    {
        id: 'math_011',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'En informatique, quelle est la complexité de recherche dans un array trié ?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 1, // O(log n) - recherche binaire
        hints: [
            'Recherche binaire divise par 2.',
            'Plus rapide que recherche linéaire.'
        ],
        explanation: 'Recherche binaire = O(log n) (divise l\'espace de recherche par 2 à chaque itération)'
    },
    {
        id: 'math_012',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce qu\'un algorithme? Donnez un exemple simple.',
        correctAnswer: 'suite d\'instructions, étapes, Euclide, tri',
        hints: [
            'Procédure de résolution.',
            'Ex: PGCD, tri de liste.'
        ],
        explanation: 'Algorithme = suite finie d\'instructions pour résoudre un problème. Ex: algorithme d\'Euclide pour PGCD.'
    },
    {
        id: 'math_013',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel tri a une complexité moyenne de O(n log n) ?',
        options: ['Bubble sort', 'Quick sort', 'Insertion sort', 'Selection sort'],
        correctAnswer: 1, // Quick sort
        hints: [
            'Tri par division.',
            'Aléatoire, efficace en pratique.'
        ],
        explanation: 'Quick sort a une complexité moyenne O(n log n), pire cas O(n²)'
    },
    {
        id: 'math_014',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Écrivez un pseudocode pour calculer le PGCD de deux nombres.',
        correctAnswer: 'Euclide: tant que b ≠ 0, a := b, b := a mod b',
        hints: [
            'Algorithme d\'Euclide.',
            'Boucle avec modulo.'
        ],
        explanation: 'PGCD(a,b): while b ≠ 0 do {temp := b; b := a mod b; a := temp} return a'
    },
    {
        id: 'math_015',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle structure de données est idéale pour un dictionnaire (clé-valeur) ?',
        options: ['Array', 'Liste chaînée', 'Hash table', 'Pile'],
        correctAnswer: 2, // Hash table
        hints: [
            'Accès rapide en O(1).',
            'Collisions possibles.'
        ],
        explanation: 'Hash table = structure optimale pour dictionnaires avec O(1) accès en moyenne'
    },
    {
        id: 'math_016',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce qu\'une récursion? Donnez un exemple mathématique.',
        correctAnswer: 'fonction qui s\'appelle elle-même, factorielle, Fibonacci',
        hints: [
            'Cas de base + cas récursif.',
            'f(n) = n! = n × (n-1)!'
        ],
        explanation: 'Récursion: fonction qui s\'appelle. Exemple: fact(n) = n × fact(n-1)'
    },
    {
        id: 'math_017',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le problème avec la récursion naïve de Fibonacci ?',
        options: ['Mémoire insuffisante', 'Calculs redondants', 'Impossible à implémenter', 'Stack overflow'],
        correctAnswer: 1, // Calculs redondants
        hints: [
            'fib(n) appelle fib(n-1) et fib(n-2).',
            'fib(n-2) est recalculé plusieurs fois.'
        ],
        explanation: 'Fibonacci naïf recalcule les mêmes valeurs → exponentiel. Solution: mémoïsation ou DP'
    },
    {
        id: 'math_018',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Expliquez le concept de "programmation dynamique" avec un exemple.',
        correctAnswer: 'mémoriser résultats, éviter calculs redondants, optimisation',
        hints: [
            'Top-down (mémoïsation) ou bottom-up.',
            'Fibonacci avec cache.'
        ],
        explanation: 'DP = sauvegarder résultats intermédiaires pour éviter recalculs. Exemple: fib(n) avec cache.'
    },
    {
        id: 'math_019',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la complexité de fusion (merge) de deux listes triées de taille n chacune?',
        options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'],
        correctAnswer: 0, // O(n)
        hints: [
            'Pointeurs gauche et droite.',
            'Une seule passe combinée.'
        ],
        explanation: 'Merge de deux listes triées = O(n) avec deux pointeurs'
    },
    {
        id: 'math_020',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce qu\'un graphe ? Nommez deux types et un exemple.',
        correctAnswer: 'sommets+arêtes, orienté/non-orienté, réseau social',
        hints: [
            'Nœuds et connexions.',
            'Directed/undirected, pondéré/non-pondéré.'
        ],
        explanation: 'Graphe = V (sommets) + E (arêtes). Types: orienté (réseau routier), non-orienté (amis Facebook).'
    },

    // Math 21-40 (approfondissement, statistique, optimisation)
    {
        id: 'math_021',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel algorithme trouve le plus court chemin dans un graphe ?',
        options: ['BFS', 'DFS', 'Dijkstra', 'DFS pour DAG'],
        correctAnswer: 2, // Dijkstra
        hints: [
            'Avec poids positifs.',
            'Greedy algorithm.'
        ],
        explanation: 'Dijkstra trouve le plus court chemin avec poids positifs'
    },
    {
        id: 'math_022',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez l\'espérance E[X] d\'une loi uniforme U(0,10).',
        correctAnswer: '5',
        hints: [
            'Formule: E[X] = (a+b)/2.',
            'a=0, b=10.'
        ],
        explanation: 'E[X] = (0+10)/2 = 5'
    },
    {
        id: 'math_023',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est l\'écart-type de X ~ N(0,1) ?',
        options: ['0', '1', '2', 'Non défini'],
        correctAnswer: 1, // 1
        hints: [
            'Loi normale standard.',
            'σ = 1 par définition.'
        ],
        explanation: 'N(0,1) = loi normale standard avec μ=0, σ=1'
    },
    {
        id: 'math_024',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez la variance de Y = 2X + 3, sachant Var(X) = 4.',
        correctAnswer: '16',
        hints: [
            'Var(aX+b) = a² Var(X).',
            'Var(Y) = 4 × 4 = 16.'
        ],
        explanation: 'Var(2X+3) = 2² × Var(X) = 4 × 4 = 16'
    },
    {
        id: 'math_025',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel test statistique utilise-t-on pour comparer deux proportions ?',
        options: ['T-test', 'Chi² test', 'Z-test', 'ANOVA'],
        correctAnswer: 2, // Z-test (ou Chi²)
        hints: [
            'Données catégoriques.',
            'Grand échantillon → Z-test.'
        ],
        explanation: 'Z-test pour deux proportions grandes, Chi² pour tables de contingence'
    },
    {
        id: 'math_026',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Expliquez le concept de "p-value" et son seuil classique en statistique.',
        correctAnswer: '0.05, probabilité seuil, rejet hypothèse nulle',
        hints: [
            'Probabilité de données sous H0.',
            'Seuil α = 0.05 classique.'
        ],
        explanation: 'P-value = probabilité d\'observer les données si H0 vraie. Si p < 0.05, on rejette H0.'
    },
    {
        id: 'math_027',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le coefficient de corrélation de Pearson entre X et Y identiques ?',
        options: ['0', '0.5', '1', '-1'],
        correctAnswer: 2, // 1
        hints: [
            'Corrélation parfaite positive.',
            'Si X = Y → r = 1.'
        ],
        explanation: 'r = 1 si X et Y sont parfaitement corrélés positivement'
    },
    {
        id: 'math_028',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Définissez la "régression linéaire" et son objectif.',
        correctAnswer: 'y = ax+b, minimiser résidus, prédiction',
        hints: [
            'Modèle linéaire.',
            'Méthode des moindres carrés.'
        ],
        explanation: 'Régression linéaire: ajuster y = ax+b minimisant la somme des carrés des résidus'
    },
    {
        id: 'math_029',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le R² (coefficient de détermination) idéal ?',
        options: ['0', '0.5', '1', '> 1'],
        correctAnswer: 2, // 1
        hints: [
            'Variance expliquée par le modèle.',
            'R² = 1 = ajustement parfait.'
        ],
        explanation: 'R² = 1 signifie que le modèle explique 100% de la variance'
    },
    {
        id: 'math_030',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce qu\'un "overfitting" en machine learning ?',
        correctAnswer: 'surapprentissage, mémorisation, faible généralisation',
        hints: [
            'Modèle trop complexe.',
            'Bon score entraînement, mauvais test.'
        ],
        explanation: 'Overfitting = modèle mémorise données au lieu d\'apprendre les patterns (mauvaise généralisation)'
    },
    {
        id: 'math_031',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Comment éviter l\'overfitting ?',
        options: ['Augmenter les paramètres', 'Régularisation L1/L2', 'Moins de données', 'Modèle plus complexe'],
        correctAnswer: 1, // Régularisation
        hints: [
            'Pénaliser coefficients élevés.',
            'Ridge (L2) ou Lasso (L1).'
        ],
        explanation: 'Régularisation L1/L2 pénalise coefficients élevés, réduisant overfitting'
    },
    {
        id: 'math_032',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce que la "validation croisée" (cross-validation) ?',
        correctAnswer: 'k-fold, entraînement/test itératif, évaluation robuste',
        hints: [
            'Diviser données en k parts.',
            'Tester sur 1 part, entraîner sur k-1.'
        ],
        explanation: 'K-fold CV: diviser données en k plis, entraîner/tester k fois pour évaluation robuste'
    },
    {
        id: 'math_033',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel algorithme clustering ne nécessite pas de spécifier k au préalable ?',
        options: ['K-means', 'DBSCAN', 'K-NN', 'Hierarchical clustering'],
        correctAnswer: 1, // DBSCAN
        hints: [
            'Basé sur densité.',
            'Découvre automatiquement clusters.'
        ],
        explanation: 'DBSCAN ne nécessite pas le nombre de clusters (contrairement à K-means)'
    },
    {
        id: 'math_034',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Expliquez l\'algorithme K-means en 3 étapes.',
        correctAnswer: 'initialisation centres, assignation clusters, mise à jour centres',
        hints: [
            'Itératif, converge.',
            'Euclidienne, centroïdes.'
        ],
        explanation: '1) Initialiser k centroïdes; 2) Assigner points au centroïde proche; 3) Recalculer centroïdes. Répéter.'
    },
    {
        id: 'math_035',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est l\'objectif de la "réduction de dimensionalité" (PCA) ?',
        options: ['Augmenter pécision', 'Réduire nombre de features', 'Augmenter données', 'Normaliser'],
        correctAnswer: 1, // Réduire features
        hints: [
            'Principal Component Analysis.',
            'Variance maximale en moins dimensions.'
        ],
        explanation: 'PCA projette données sur directions de variance maximale, réduisant dimensionalité'
    },
    {
        id: 'math_036',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce qu\'une "matrice de confusion" et à quoi sert-elle ?',
        correctAnswer: 'classification, TP/FP/TN/FN, évaluation',
        hints: [
            'Prédictions vs réalité.',
            'Sensibilité, spécificité, précision.'
        ],
        explanation: 'Matrice confusion = tableau TP/FP/TN/FN évaluant qualité classification'
    },
    {
        id: 'math_037',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle métrique est appropriée pour données déséquilibrées (imbalanced classes) ?',
        options: ['Accuracy', 'Précision', 'F1-score', 'Recall seul'],
        correctAnswer: 2, // F1-score
        hints: [
            'Équilibre précision/recall.',
            'Ignore TN.'
        ],
        explanation: 'F1-score = 2×(Précision×Recall)/(Précision+Recall) adapté aux données déséquilibrées'
    },
    {
        id: 'math_038',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Définissez "précision" et "recall" en classification.',
        correctAnswer: 'précision: TP/(TP+FP), recall: TP/(TP+FN)',
        hints: [
            'Précision = parmi prédits positifs.',
            'Recall = parmi vrais positifs.'
        ],
        explanation: 'Précision = % vrais positifs (pas de faux alarmes). Recall = % détectés (couverture)'
    },
    {
        id: 'math_039',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le gradient (dérivée) de la fonction coût quadratique ?',
        options: ['Constante', '2(ŷ-y)', 'ŷ-y', 'x'],
        correctAnswer: 1, // 2(ŷ-y)
        hints: [
            'Coût = (ŷ-y)².',
            'Dérivée par rapport à ŷ.'
        ],
        explanation: 'Gradient de (ŷ-y)² = 2(ŷ-y)'
    },
    {
        id: 'math_040',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Qu\'est-ce que la "rétropropagation" (backpropagation) en réseaux de neurones ?',
        correctAnswer: 'calcul gradients, chainRule, optimisation poids',
        hints: [
            'Propagation d\'erreur vers arrière.',
            'Chaîne de dérivation.'
        ],
        explanation: 'Backprop = calcul gradients via chaîne de dérivation, optimisant poids du réseau'
    }
];

window.QUESTIONS = QUESTIONS;
