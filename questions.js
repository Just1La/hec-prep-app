// 80 Questions HEC - Géopolitique + Mathématiques
// 40 Géopolitique + 40 Mathématiques
// Mélange de QCM et texte libre

const QUESTIONS = [
    // ===== GÉOPOLITIQUE (50 questions) =====
    {
        id: 'geo_001',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays est le premier producteur de pétrole au monde en 2024 ?',
        options: ['Arabie Saoudite', 'États-Unis', 'Russie', 'Irak'],
        correctAnswer: 1, // États-Unis
        hints: [
            'Les schistes bitumineux ont transformé la production pétrolière américaine.',
            'OPEC+ inclut les principaux producteurs pétroliers.'
        ],
        explanation: 'Les États-Unis sont devenus le premier producteur de pétrole grâce à la révolution du shale oil depuis 2015.'
    },
    {
        id: 'geo_002',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Citez trois puissances navales majeures rivalisant dans la région de la Mer de Chine Méridionale.',
        correctAnswer: 'Chine, États-Unis, Japon',
        hints: [
            'L\'une d\'elles est un rivage de l\'Asie du Pacifique.',
            'Une puissance asiatique avec 7ème puissance économique mondiale.'
        ],
        explanation: 'La Chine (contrôle via 9 traits), États-Unis (bases militaires) et Japon (contrôles îles) sont les trois puissances rivales.'
    },
    {
        id: 'geo_003',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est le gaz de schiste le plus exploité commercialement ?',
        options: ['Méthane', 'Propane', 'Éthane', 'Butane'],
        correctAnswer: 0, // Méthane
        hints: [
            'C\'est le composant principal du gaz naturel.',
            'Il représente 70-90% des réserves de gaz de schiste.'
        ],
        explanation: 'Le méthane (CH4) est le principal composé exploité dans les gaz de schiste.'
    },
    {
        id: 'geo_004',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Qui est le secrétaire général de l\'ONU depuis 2017 ?',
        options: ['Antonio Guterres', 'Ban Ki-moon', 'Kofi Annan', 'Dag Hammarskjöld'],
        correctAnswer: 0, // Antonio Guterres
        hints: [
            'Ancien premier ministre du Portugal.',
            'Élu en 2016 pour débuter en janvier 2017.'
        ],
        explanation: 'António Guterres (Portugal) est le 9ème secrétaire général de l\'ONU.'
    },
    {
        id: 'geo_005',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Définissez le concept de "pivot vers l\'Asie" en géopolitique.',
        correctAnswer: 'Réorientation de la politique étrangère américaine vers l\'Asie-Pacifique',
        hints: [
            'Politique promue par l\'administration Obama à partir de 2011.',
            'Contrebalancer l\'influence de la Chine dans la région.'
        ],
        explanation: 'C\'est la stratégie américaine de recentrage sur l\'Asie-Pacifique pour maintenir l\'équilibre des puissances face à la Chine.'
    },
    {
        id: 'geo_006',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel accord international régit le commerce mondial depuis 1995 ?',
        options: ['ONU', 'OMC', 'FMI', 'OCDE'],
        correctAnswer: 1, // OMC
        hints: [
            'Organisation créée après le GATT.',
            'Siège à Genève.'
        ],
        explanation: 'L\'Organisation Mondiale du Commerce (OMC) a remplacé le GATT en 1995.'
    },
    {
        id: 'geo_007',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel territoire disputé entre la Chine et l\'Inde fait l\'objet d\'une frontière non délimitée ?',
        correctAnswer: 'Jammu-et-Cachemire ou Ladakh',
        hints: [
            'Région au nord de l\'Inde et au sud de la Chine.',
            'Source de multiples conflits depuis 1962.'
        ],
        explanation: 'Le Jammu-et-Cachemire (dont le Ladakh) est revendiqué par la Chine et l\'Inde depuis la partition en 1947.'
    },
    {
        id: 'geo_008',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel bloc géopolitique est dirigé par Vladimir Poutine ?',
        options: ['Union Européenne', 'OTAN', 'Russie', 'BRICS'],
        correctAnswer: 2, // Russie
        hints: [
            'Président depuis 2000 (avec intermèdes).',
            'Puissance nucléaire majeure.'
        ],
        explanation: 'Vladimir Poutine est le président de la Russie depuis 2000.'
    },
    {
        id: 'geo_009',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez le conflit impliquant les Houthis et la coalition arabe menée par l\'Arabie Saoudite.',
        correctAnswer: 'Guerre au Yémen',
        hints: [
            'Conflit dans la Péninsule Arabique depuis 2014.',
            'Implique également les Émirats Arabes Unis.'
        ],
        explanation: 'La guerre au Yémen (2014-) oppose les Houthis soutenus par l\'Iran à une coalition menée par l\'Arabie Saoudite.'
    },
    {
        id: 'geo_010',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quelle est la plus grande économie du continent africain en PIB ?',
        options: ['Égypte', 'Afrique du Sud', 'Nigéria', 'Maroc'],
        correctAnswer: 2, // Nigéria
        hints: [
            'Principal producteur de pétrole africain.',
            'Pays le plus peuplé d\'Afrique.'
        ],
        explanation: 'Le Nigéria possède la plus grande économie africaine avec un PIB d\'environ 500 milliards USD.'
    },
    {
        id: 'geo_011',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel continent est le plus peuplé du monde ?',
        options: ['Afrique', 'Asie', 'Amérique', 'Europe'],
        correctAnswer: 1, // Asie
        hints: [
            'Contient la Chine et l\'Inde.',
            'Représente plus de 60% de la population mondiale.'
        ],
        explanation: 'L\'Asie est le continent le plus peuplé avec environ 4,7 milliards d\'habitants.'
    },
    {
        id: 'geo_012',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quels sont les 5 membres permanents du Conseil de Sécurité de l\'ONU ?',
        correctAnswer: 'France, Royaume-Uni, États-Unis, Russie, Chine',
        hints: [
            'Possèdent le droit de véto.',
            'Puissances victorieuses de la Seconde Guerre mondiale (sauf la Chine).'
        ],
        explanation: 'Les 5 membres permanents (P5) sont: France, Royaume-Uni, États-Unis, Russie (URSS jusqu\'en 1991) et Chine.'
    },
    {
        id: 'geo_013',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays contrôle le Détroit de Malacca stratégiquement important ?',
        options: ['Malaisie et Singapour', 'Thaïlande', 'Indonésie', 'Brunei'],
        correctAnswer: 0, // Malaisie et Singapour
        hints: [
            'Passage maritime crucial entre l\'océan Indien et la mer de Chine.',
            'Plus de 30% du commerce maritime mondial y passe.'
        ],
        explanation: 'Le Détroit de Malacca est contrôlé par la Malaisie et Singapour.'
    },
    {
        id: 'geo_014',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel régime politique est en place en Iran depuis 1979 ?',
        correctAnswer: 'République Islamique',
        hints: [
            'Nommée après la révolution dirigée par l\'Ayatollah Khomeini.',
            'Régime théocratique basé sur les préceptes islamiques.'
        ],
        explanation: 'La République Islamique d\'Iran a remplacé la monarchie en 1979 suite à la révolution.'
    },
    {
        id: 'geo_015',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Combien de pays membre compte l\'Union Européenne en 2024 ?',
        options: ['25', '27', '30', '32'],
        correctAnswer: 1, // 27 (après le Brexit)
        hints: [
            'Le Royaume-Uni a quitté en 2020.',
            'La Bulgarie et la Roumanie l\'ont rejoint en 2007.'
        ],
        explanation: 'L\'UE compte 27 États membres depuis le départ du Royaume-Uni en 2020.'
    },
    {
        id: 'geo_016',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez le conflit impliquant la Transnistrie, une région séparatiste.',
        correctAnswer: 'Moldavie ou Conflit de Moldavie',
        hints: [
            'Région entre la Moldavie et l\'Ukraine.',
            'Soutenue par la Russie depuis les années 1990.'
        ],
        explanation: 'La Transnistrie est une région séparatiste de facto soutenue par la Russie en Moldavie.'
    },
    {
        id: 'geo_017',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quelle organisation régionale regroupe les pays d\'Asie de l\'Est et du Pacifique ?',
        options: ['ASEAN', 'APEC', 'EAS', 'RCEP'],
        correctAnswer: 3, // RCEP (Regional Comprehensive Economic Partnership) - le plus récent et complet
        hints: [
            'Accord de libre-échange multilatéral signé en 2020.',
            'Remplace le TPP/CPTPP comme cadre économique régional.'
        ],
        explanation: 'Le RCEP (Partenariat Économique Régional Complet) est le plus grand accord commercial régional au monde.'
    },
    {
        id: 'geo_018',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel concept décrit la domination d\'une puissance sur une région donnée ?',
        correctAnswer: 'Hégémonie ou Domination régionale',
        hints: [
            'Terme du grec ancien (hegemon = leader).',
            'Exemple: l\'hégémonie américaine dans l\'Amérique latine.'
        ],
        explanation: 'L\'hégémonie désigne la domination ou l\'influence prépondérante d\'une puissance sur une région ou le système international.'
    },
    {
        id: 'geo_019',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays possède le plus grand nombre de centrales nucléaires ?',
        options: ['France', 'États-Unis', 'Russie', 'Japon'],
        correctAnswer: 1, // États-Unis (93 réacteurs)
        hints: [
            'Pays leader technologiquement en énergie nucléaire.',
            'La France en second, avec environ 56 réacteurs.'
        ],
        explanation: 'Les États-Unis possèdent 93 réacteurs nucléaires, le plus grand nombre au monde.'
    },
    {
        id: 'geo_020',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Définissez le concept de "soft power".',
        correctAnswer: 'Capacité à influencer d\'autres pays via la culture, l\'économie ou les valeurs plutôt que par la force',
        hints: [
            'Contraste avec le hard power (militaire).',
            'Exemple: influence culturelle américaine via Hollywood.'
        ],
        explanation: 'Le soft power est la capacité d\'un État à atteindre ses objectifs par l\'attraction et la persuasion plutôt que par la coercition.'
    },

    // Questions géopolitique 21-50
    {
        id: 'geo_021',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est le PIB nominal de la Chine en 2024 (en trillions USD) ?',
        options: ['12', '18', '24', '30'],
        correctAnswer: 1, // ~18 trillions USD
        hints: [
            '2ème puissance économique mondiale.',
            'Dépassée seulement par les États-Unis.'
        ],
        explanation: 'Le PIB de la Chine est d\'environ 18 trillions USD en 2024, la plaçant au 2ème rang mondial.'
    },
    {
        id: 'geo_022',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel pays a déclenché une invasion de l\'Ukraine en février 2022 ?',
        correctAnswer: 'Russie',
        hints: [
            'Dirigé par Vladimir Poutine.',
            'Justifié par la protection des régions du Donbass.'
        ],
        explanation: 'La Russie a lancé une invasion militaire complète de l\'Ukraine le 24 février 2022.'
    },
    {
        id: 'geo_023',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel traité international régit l\'usage des armes nucléaires ?',
        options: ['TNP', 'NPT', 'SALT', 'START'],
        correctAnswer: 1, // NPT (Non-Proliferation Treaty) / TNP en français
        hints: [
            'Entré en vigueur en 1970.',
            'Objectif: empêcher la prolifération des armes nucléaires.'
        ],
        explanation: 'Le TNP (Traité de Non-Prolifération nucléaire) est signé par 191 pays et vise à prévenir la prolifération nucléaire.'
    },
    {
        id: 'geo_024',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez les trois pays baltes membres de l\'UE et de l\'OTAN.',
        correctAnswer: 'Lituanie, Lettonie, Estonie',
        hints: [
            'Anciennement soviet, indépendants depuis 1991.',
            'Bordent la Russie et la Biélorussie.'
        ],
        explanation: 'Les trois pays baltes sont la Lituanie, la Lettonie et l\'Estonie.'
    },
    {
        id: 'geo_025',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel organisme international supervise les droits de l\'homme ?',
        options: ['ONU', 'Amnesty International', 'HCDH (ONU)', 'Cour Pénale Internationale'],
        correctAnswer: 2, // Haut-Commissariat aux Droits de l\'Homme (HCDH)
        hints: [
            'Entité de l\'ONU fondée en 1993.',
            'Siège à Genève.'
        ],
        explanation: 'Le Haut-Commissariat aux Droits de l\'Homme de l\'ONU supervise les enjeux mondiaux des droits humains.'
    },
    {
        id: 'geo_026',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel bloc de pays en développement cherche à créer une alternative au FMI et à la Banque Mondiale ?',
        correctAnswer: 'BRICS',
        hints: [
            'Acronyme: Brésil, Russie, Inde, Chine, Afrique du Sud.',
            'Fondé en 2009, élargissement en 2023-24.'
        ],
        explanation: 'Les BRICS (Brésil, Russie, Inde, Chine, Afrique du Sud) ont créé la Banque de Développement des BRICS en 2014.'
    },
    {
        id: 'geo_027',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays a le plus grand nombre de réfugiés accueillis en 2024 ?',
        options: ['Turquie', 'Liban', 'Jordanie', 'Allemagne'],
        correctAnswer: 0, // Turquie (4+ millions)
        hints: [
            'Accueil de réfugiés syriens depuis 2011.',
            'Pays frontalier de la Syrie.'
        ],
        explanation: 'La Turquie accueille plus de 4 millions de réfugiés, principalement syriens.'
    },
    {
        id: 'geo_028',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel détroit sépare la Chine et Taïwan ?',
        correctAnswer: 'Détroit de Taïwan',
        hints: [
            'Largeur d\'environ 160 km.',
            'Zone de tensions géopolitiques majeures.'
        ],
        explanation: 'Le Détroit de Taïwan sépare la Chine continentale de Taïwan (largeur: ~160 km).'
    },
    {
        id: 'geo_029',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel réseau d\'initiative lancée par la Chine relie l\'Asie, l\'Afrique et l\'Europe ?',
        options: ['Nouvelle Route de la Soie', 'Shanghai Cooperation', 'One Asia', 'Dragon Belt'],
        correctAnswer: 0, // Nouvelle Route de la Soie / Belt and Road Initiative
        hints: [
            'Lancée par Xi Jinping en 2013.',
            'Investissements massifs en infrastructures.'
        ],
        explanation: 'La Nouvelle Route de la Soie (Belt and Road Initiative) est un programme chinois d\'investissements infrastructurels géants.'
    },
    {
        id: 'geo_030',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez le conflit armé le plus meurtrier du 21ème siècle (hors invasion russe 2022).',
        correctAnswer: 'Guerre de Syrie ou Conflit syrien',
        hints: [
            'Débuté en 2011.',
            'Plus de 500 000 morts selon les estimations.'
        ],
        explanation: 'La Guerre de Syrie (2011-) a causé plus de 500 000 morts et des millions de déplacés.'
    },

    // Questions géopolitique 31-50 (variations)
    {
        id: 'geo_031',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays présente le plus grand nombre de territoires dépendants (îles/colonies) ?',
        options: ['Royaume-Uni', 'France', 'Pays-Bas', 'Danemark'],
        correctAnswer: 1, // France (Caraïbes, Réunion, Polynésie, etc.)
        hints: [
            'Possède la 2ème zone maritime mondiale.',
            'Héritages coloniaux dans le Pacifique et Caraïbes.'
        ],
        explanation: 'La France dispose de 14 territoires d\'outre-mer couvrant plus de 7 millions km² de zone maritime.'
    },
    {
        id: 'geo_032',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel accord climatique international majeur a été signé à Paris en 2015 ?',
        correctAnswer: 'Accord de Paris',
        hints: [
            'Signé lors de la COP21.',
            'Objectif: limiter le réchauffement climatique à 1.5-2°C.'
        ],
        explanation: 'L\'Accord de Paris (2015) engage les pays à réduire les émissions de CO2 pour limiter le réchauffement climatique.'
    },
    {
        id: 'geo_033',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel est le plus grand producteur de lithium au monde ?',
        options: ['Australie', 'Chili', 'Argentine', 'Chine'],
        correctAnswer: 1, // Chili
        hints: [
            'Région: Amérique du Sud, Lithium Triangle.',
            'Le Chili et l\'Argentine possèdent les plus grandes réserves.'
        ],
        explanation: 'Le Chili est le plus grand producteur de lithium, essentiel pour les batteries électriques.'
    },
    {
        id: 'geo_034',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Définissez le concept de "multilatéralisme" en relations internationales.',
        correctAnswer: 'Politique menée par plusieurs États conjointement via des institutions ou accords',
        hints: [
            'Contraste avec l\'unilatéralisme.',
            'Exemple: ONU, traités commerciaux multilatéraux.'
        ],
        explanation: 'Le multilatéralisme désigne la coordination de trois ou plus d\'États pour atteindre des objectifs communs.'
    },
    {
        id: 'geo_035',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel passage maritime est le deuxième détroit le plus important pour le commerce mondial ?',
        options: ['Détroit d\'Ormuz', 'Détroit de Malacca', 'Canal de Suez', 'Détroit de Panama'],
        correctAnswer: 0, // Détroit d\'Ormuz (30% du pétrole maritime)
        hints: [
            'Relie le Golfe Persique à la mer d\'Oman.',
            '30% du pétrole maritime y passe.'
        ],
        explanation: 'Le Détroit d\'Ormuz est le passage stratégique pour le pétrole du Golfe Persique (30% du commerce maritime).'
    },
    {
        id: 'geo_036',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel est le prix approximatif du pétrole Brent en 2024 (USD/baril) ?',
        correctAnswer: '80-90 ou environ 85',
        hints: [
            'Fluctue entre 70 et 100 USD/baril.',
            'Les tensions au Moyen-Orient l\'affectent.'
        ],
        explanation: 'Le pétrole Brent oscille autour de 80-90 USD/baril en 2024 selon les tensions géopolitiques.'
    },
    {
        id: 'geo_037',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel pays est le plus grand importateur de gaz naturel liquéfié (GNL) ?',
        options: ['Japon', 'Corée du Sud', 'Chine', 'Inde'],
        correctAnswer: 2, // Chine
        hints: [
            'Consommation massive pour l\'industrie et l\'électricité.',
            'Pays le plus peuplé à haute consommation énergétique.'
        ],
        explanation: 'La Chine est le plus grand importateur de GNL depuis 2020, dépassant le Japon.'
    },
    {
        id: 'geo_038',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Quel mouvement politique et idéologique désigne le retrait des pays du multilatéralisme ?',
        correctAnswer: 'Repli nationaliste ou Nationalisme',
        hints: [
            'Observé avec Trump, Brexit, etc.',
            'Contraste avec la globalisation.'
        ],
        explanation: 'Le nationalisme implique le retrait des engagements multilatéraux pour privilégier les intérêts nationaux.'
    },
    {
        id: 'geo_039',
        subject: 'Géopolitique',
        type: 'qcm',
        question: 'Quel bloc de pays en développement cherche une alternative aux institutions de Bretton Woods ?',
        options: ['ALBA', 'CARICOM', 'BRICS', 'MERCOSUR'],
        correctAnswer: 2, // BRICS (déjà mentionné, mais renforcer)
        hints: [
            'Organisme alternatif au FMI/Banque Mondiale.',
            'Banque de développement fondée en 2014.'
        ],
        explanation: 'Les BRICS ont créé leur propre banque de développement pour réduire la dépendance au système de Bretton Woods.'
    },
    {
        id: 'geo_040',
        subject: 'Géopolitique',
        type: 'texte',
        question: 'Nommez les trois critères principaux du triangle stratégique États-Unis-Chine-Russie.',
        correctAnswer: 'Puissance militaire, influence économique, influence politique/idéologique',
        hints: [
            'Déterminants de la géopolitique mondiale.',
            'Soft power, hard power, smart power.'
        ],
        explanation: 'Le triangle États-Unis-Chine-Russie repose sur la puissance militaire, économique et idéologique.'
    },

    // ===== MATHÉMATIQUES (50 questions) =====
    {
        id: 'math_001',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Résolvez: 2x + 5 = 13. Que vaut x ?',
        options: ['2', '4', '6', '8'],
        correctAnswer: 1, // 4
        hints: [
            'Soustrayez 5 des deux côtés.',
            'Divisez ensuite par 2.'
        ],
        explanation: '2x + 5 = 13 → 2x = 8 → x = 4'
    },
    {
        id: 'math_002',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez le discriminant de l\'équation: x² + 4x + 3 = 0',
        correctAnswer: '4',
        hints: [
            'Formule: Δ = b² - 4ac',
            'a=1, b=4, c=3'
        ],
        explanation: 'Δ = 4² - 4(1)(3) = 16 - 12 = 4'
    },
    {
        id: 'math_003',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la dérivée de f(x) = 3x² + 2x ?',
        options: ['3x + 2', '6x + 2', '9x + 2', '6x² + 2'],
        correctAnswer: 1, // 6x + 2
        hints: [
            'Dérivée de x² est 2x.',
            'Dérivée de x est 1.'
        ],
        explanation: 'f\'(x) = 6x + 2 (par la règle des puissances)'
    },
    {
        id: 'math_004',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Intégrez: ∫(2x + 3)dx',
        correctAnswer: 'x² + 3x + C',
        hints: [
            'Intégrale de 2x est x².',
            'N\'oubliez pas la constante d\'intégration.'
        ],
        explanation: '∫(2x + 3)dx = x² + 3x + C'
    },
    {
        id: 'math_005',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Calculez: (3 + 4i)(2 - i) où i² = -1',
        options: ['10 + 5i', '6 - 3i', '10 + 5i', '2 + 11i'],
        correctAnswer: 2, // 10 + 5i
        hints: [
            'Utilisez la distributivité (FOIL).',
            'N\'oubliez pas que i² = -1.'
        ],
        explanation: '(3 + 4i)(2 - i) = 6 - 3i + 8i - 4i² = 6 + 5i + 4 = 10 + 5i'
    },
    {
        id: 'math_006',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez le système: x + y = 5, 2x - y = 4',
        correctAnswer: 'x = 3, y = 2',
        hints: [
            'Additionnez les deux équations.',
            'Puis substituez pour trouver l\'autre variable.'
        ],
        explanation: 'En additionnant: 3x = 9 → x = 3. Substituez: 3 + y = 5 → y = 2'
    },
    {
        id: 'math_007',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le développement de (a + b)² ?',
        options: ['a² + b²', 'a² + 2ab + b²', 'a² + ab + b²', 'a² - 2ab + b²'],
        correctAnswer: 1, // a² + 2ab + b²
        hints: [
            'C\'est une identité remarquable.',
            'Le terme du milieu contient le produit croisé.'
        ],
        explanation: '(a + b)² = a² + 2ab + b² (identité remarquable fondamentale)'
    },
    {
        id: 'math_008',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Factoriser: x² + 5x + 6',
        correctAnswer: '(x + 2)(x + 3)',
        hints: [
            'Cherchez deux nombres qui se multiplient pour donner 6 et s\'ajoutent à 5.',
            '2 × 3 = 6 et 2 + 3 = 5.'
        ],
        explanation: 'x² + 5x + 6 = (x + 2)(x + 3)'
    },
    {
        id: 'math_009',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le résultat de log₁₀(1000) ?',
        options: ['1', '2', '3', '10'],
        correctAnswer: 2, // 3
        hints: [
            '10³ = 1000.',
            'log₁₀(x) demande: 10 à quelle puissance = x ?'
        ],
        explanation: 'log₁₀(1000) = 3 car 10³ = 1000'
    },
    {
        id: 'math_010',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez: 2ˣ = 8',
        correctAnswer: 'x = 3',
        hints: [
            '8 = 2³.',
            'Si 2ˣ = 2³, alors x = ?'
        ],
        explanation: '2ˣ = 8 → 2ˣ = 2³ → x = 3'
    },

    // Questions mathématiques 11-30
    {
        id: 'math_011',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Calculez la limite: lim(x→2) (x² + 3x)',
        options: ['4', '6', '10', '14'],
        correctAnswer: 2, // 10
        hints: [
            'Substituez simplement x = 2.',
            '2² + 3(2) = 4 + 6 = 10.'
        ],
        explanation: 'lim(x→2) (x² + 3x) = 4 + 6 = 10'
    },
    {
        id: 'math_012',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Quel est le PGCD de 24 et 36 ?',
        correctAnswer: '12',
        hints: [
            'Diviseurs de 24: 1,2,3,4,6,8,12,24.',
            'Diviseurs de 36: 1,2,3,4,6,9,12,18,36.'
        ],
        explanation: 'PGCD(24, 36) = 12'
    },
    {
        id: 'math_013',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Simplifiez: √(18)',
        options: ['3√2', '2√3', '3√3', '2√2'],
        correctAnswer: 0, // 3√2
        hints: [
            '18 = 9 × 2.',
            '√(9 × 2) = √9 × √2 = 3√2.'
        ],
        explanation: '√18 = √(9×2) = 3√2'
    },
    {
        id: 'math_014',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez: sin(π/2)',
        correctAnswer: '1',
        hints: [
            'π/2 radians = 90°.',
            'sin(90°) = ?'
        ],
        explanation: 'sin(π/2) = 1'
    },
    {
        id: 'math_015',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est l\'inverse de la matrice [[1,2],[3,4]] ?',
        options: [
            '[[-2,1],[1.5,-0.5]]',
            '[[-2,1],[1.5,-0.5]]',
            '[[1,2],[3,4]]',
            'Non inversible'
        ],
        correctAnswer: 0,
        hints: [
            'Calculez le déterminant: 1×4 - 2×3 = -2.',
            'Appliquez la formule pour les matrices 2×2.'
        ],
        explanation: 'La matrice est inversible (det = -2) → inverse = [[-2,1],[1.5,-0.5]]'
    },
    {
        id: 'math_016',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Quel est le coefficient binomial C(5,2) ?',
        correctAnswer: '10',
        hints: [
            'Formule: C(n,k) = n! / (k!(n-k)!)',
            'C(5,2) = 5! / (2!3!)'
        ],
        explanation: 'C(5,2) = 5!/(2!×3!) = (5×4)/(2×1) = 10'
    },
    {
        id: 'math_017',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'La série géométrique converge si:',
        options: ['|r| > 1', '|r| < 1', '|r| = 1', 'r > 0'],
        correctAnswer: 1, // |r| < 1
        hints: [
            'r est la raison de la progression géométrique.',
            'La condition de convergence est stricte.'
        ],
        explanation: 'Une série géométrique de raison r converge si et seulement si |r| < 1'
    },
    {
        id: 'math_018',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez: |x - 3| = 5',
        correctAnswer: 'x = 8 ou x = -2',
        hints: [
            'Cas 1: x - 3 = 5',
            'Cas 2: x - 3 = -5'
        ],
        explanation: '|x - 3| = 5 → x - 3 = ±5 → x = 8 ou x = -2'
    },
    {
        id: 'math_019',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la dérivée seconde de f(x) = x⁴ ?',
        options: ['4x³', '12x²', '4x', 'x²'],
        correctAnswer: 1, // 12x²
        hints: [
            'Première dérivée: f\'(x) = 4x³.',
            'Deuxième dérivée: f\'\'(x) = 12x².'
        ],
        explanation: 'f(x) = x⁴ → f\'(x) = 4x³ → f\'\'(x) = 12x²'
    },
    {
        id: 'math_020',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Trouvez le domaine de f(x) = 1/(x-2)',
        correctAnswer: 'ℝ \\ {2} ou tous les réels sauf 2',
        hints: [
            'Le dénominateur ne peut pas être zéro.',
            'x - 2 ≠ 0 → x ≠ 2'
        ],
        explanation: 'Le domaine est ℝ \\ {2} (tous les réels sauf 2)'
    },

    // Questions mathématiques 21-50 (variantes et approfondissements)
    {
        id: 'math_021',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Calculez la probabilité d\'obtenir deux 6 en lançant deux dés.',
        options: ['1/6', '1/36', '1/12', '2/36'],
        correctAnswer: 1, // 1/36
        hints: [
            'Événements indépendants.',
            'P(6 et 6) = P(6) × P(6) = 1/6 × 1/6.'
        ],
        explanation: 'P(deux 6) = 1/6 × 1/6 = 1/36'
    },
    {
        id: 'math_022',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez E[X] (espérance) pour une variable X ~ B(n=5, p=0.5)',
        correctAnswer: '2.5 ou 5/2',
        hints: [
            'Formule: E[X] = n × p pour une loi binomiale.',
            'n = 5, p = 0.5'
        ],
        explanation: 'E[X] = 5 × 0.5 = 2.5'
    },
    {
        id: 'math_023',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le rang de la matrice [[1,2],[2,4]] ?',
        options: ['0', '1', '2', '3'],
        correctAnswer: 1, // 1
        hints: [
            'La 2ème ligne est 2× la 1ère ligne.',
            'Les lignes sont linéairement dépendantes.'
        ],
        explanation: 'La 2ème ligne = 2 × 1ère ligne, donc le rang est 1'
    },
    {
        id: 'math_024',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez l\'équation différentielle: dy/dx = 2x',
        correctAnswer: 'y = x² + C',
        hints: [
            'Intégrez les deux côtés par rapport à x.',
            '∫2x dx = ?'
        ],
        explanation: 'dy/dx = 2x → y = ∫2x dx = x² + C'
    },
    {
        id: 'math_025',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel test utilise-t-on pour comparer deux moyennes ?',
        options: ['Test du Chi-deux', 'Test t de Student', 'Test de Mann-Whitney', 'Test F'],
        correctAnswer: 1, // Test t
        hints: [
            'Paramétrique pour des données distribuées normalement.',
            'Compare deux groupes.'
        ],
        explanation: 'Le test t de Student compare les moyennes de deux groupes.'
    },
    {
        id: 'math_026',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez cos(π/3)',
        correctAnswer: '1/2 ou 0.5',
        hints: [
            'π/3 radians = 60°.',
            'cos(60°) = ?'
        ],
        explanation: 'cos(π/3) = cos(60°) = 1/2'
    },
    {
        id: 'math_027',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Simplifiez: log(x³) - log(x)',
        options: ['log(x²)', '3log(x)', '2log(x)', 'log(3x)'],
        correctAnswer: 2, // 2log(x)
        hints: [
            'Utilisez la propriété: log(a) - log(b) = log(a/b).',
            'log(x³/x) = log(x²) = 2log(x).'
        ],
        explanation: 'log(x³) - log(x) = log(x³/x) = log(x²) = 2log(x)'
    },
    {
        id: 'math_028',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Trouvez les racines de: x² - 5x + 6 = 0',
        correctAnswer: 'x = 2 et x = 3',
        hints: [
            'Factorisez ou utilisez la formule quadratique.',
            'Deux nombres multiplicateur à 6 et additionnés à -5: -2 et -3.'
        ],
        explanation: 'x² - 5x + 6 = (x - 2)(x - 3) = 0 → x = 2 ou x = 3'
    },
    {
        id: 'math_029',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est l\'inverse de la fonction f(x) = 2x + 3 ?',
        options: ['f⁻¹(x) = (x-3)/2', 'f⁻¹(x) = x/2 - 3', 'f⁻¹(x) = 2x - 3', 'f⁻¹(x) = (x+3)/2'],
        correctAnswer: 0, // (x-3)/2
        hints: [
            'Posez y = 2x + 3 et résolvez pour x.',
            'y - 3 = 2x → x = (y-3)/2'
        ],
        explanation: 'Si f(x) = 2x + 3, alors f⁻¹(x) = (x - 3)/2'
    },
    {
        id: 'math_030',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez: ∫₀¹ 3x² dx',
        correctAnswer: '1',
        hints: [
            'Primitive de 3x²: x³.',
            'Evaluez de 0 à 1: 1³ - 0³.'
        ],
        explanation: '∫₀¹ 3x² dx = [x³]₀¹ = 1 - 0 = 1'
    },

    // Questions 31-50 (approfondissements)
    {
        id: 'math_031',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est l\'ordre de complexité de la recherche binaire ?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 1, // O(log n)
        hints: [
            'Divise par 2 à chaque étape.',
            'Sur un array de 1 million: ~20 étapes.'
        ],
        explanation: 'La recherche binaire a une complexité O(log n).'
    },
    {
        id: 'math_032',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Trouvez le vecteur normal au plan 2x + 3y - z = 5',
        correctAnswer: '(2, 3, -1)',
        hints: [
            'Les coefficients de x, y, z donnent la normale.',
            'Forme: ax + by + cz = d → normale = (a, b, c).'
        ],
        explanation: 'Le vecteur normal est (2, 3, -1), extrait des coefficients.'
    },
    {
        id: 'math_033',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la solution de: ln(x) = 2 ?',
        options: ['x = e²', 'x = 2e', 'x = e', 'x = 2'],
        correctAnswer: 0, // x = e²
        hints: [
            'ln est le logarithme naturel (base e).',
            'Si ln(x) = 2, alors x = e².'
        ],
        explanation: 'ln(x) = 2 → x = e² ≈ 7.39'
    },
    {
        id: 'math_034',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Calculez le produit scalaire des vecteurs u=(1,2) et v=(3,4)',
        correctAnswer: '11',
        hints: [
            'Formule: u·v = u₁v₁ + u₂v₂.',
            '1×3 + 2×4 = 3 + 8 = 11.'
        ],
        explanation: 'u·v = (1)(3) + (2)(4) = 3 + 8 = 11'
    },
    {
        id: 'math_035',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel test statistique s\'utilise pour tester l\'indépendance entre deux variables catégoriques ?',
        options: ['Test de corrélation', 'Test du Chi-deux', 'Test t', 'ANOVA'],
        correctAnswer: 1, // Chi-deux
        hints: [
            'Données catégoriques (pas continues).',
            'Table de contingence 2×2 ou plus.'
        ],
        explanation: 'Le test du Chi-deux (χ²) teste l\'indépendance entre variables catégoriques.'
    },
    {
        id: 'math_036',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Développez: (x - 2)³',
        correctAnswer: 'x³ - 6x² + 12x - 8',
        hints: [
            'Utilisez la formule du binôme ou le développement progressif.',
            '(x-2)² = x² - 4x + 4'
        ],
        explanation: '(x-2)³ = x³ - 3(x²)(2) + 3(x)(4) - 8 = x³ - 6x² + 12x - 8'
    },
    {
        id: 'math_037',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quel est le nombre de solutions réelles de: x³ + 1 = 0 ?',
        options: ['0', '1', '2', '3'],
        correctAnswer: 1, // 1
        hints: [
            'x³ = -1 → x = -1.',
            'Une fonction cubique a au moins une racine réelle.'
        ],
        explanation: 'x³ + 1 = 0 → x³ = -1 → x = -1 (une racine réelle)'
    },
    {
        id: 'math_038',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Quel est le gradient de f(x,y) = x² + 3xy - y² au point (1,2) ?',
        correctAnswer: '(8, 1)',
        hints: [
            '∂f/∂x = 2x + 3y.',
            '∂f/∂y = 3x - 2y.'
        ],
        explanation: 'grad f = (2x + 3y, 3x - 2y) = (2 + 6, 3 - 4) = (8, 1) au point (1,2)'
    },
    {
        id: 'math_039',
        subject: 'Mathématiques',
        type: 'qcm',
        question: 'Quelle est la distance entre les points A(1,2) et B(4,6) ?',
        options: ['5', '√13', '√34', '7'],
        correctAnswer: 0, // 5
        hints: [
            'Formule: d = √[(x₂-x₁)² + (y₂-y₁)²].',
            'd = √[(4-1)² + (6-2)²] = √[9 + 16] = √25 = 5.'
        ],
        explanation: 'd = √[(4-1)² + (6-2)²] = √[9 + 16] = √25 = 5'
    },
    {
        id: 'math_040',
        subject: 'Mathématiques',
        type: 'texte',
        question: 'Résolvez: 3log(x) = log(27)',
        correctAnswer: 'x = 3',
        hints: [
            'log(xⁿ) = n log(x).',
            'log(27) = log(3³) = 3log(3).'
        ],
        explanation: '3log(x) = log(27) → log(x³) = log(3³) → x³ = 27 → x = 3'
    }
];

window.QUESTIONS = QUESTIONS;
