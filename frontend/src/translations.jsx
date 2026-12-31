// src/translations.js

export const translations = {
  fr: {
    left: {
      phd: 'Doctorant',
      skillsTitle: 'Compétences',
      contactLabel: 'Me contacter par e-mail',
      domains: [
        'Intelligence Artificielle (IA)',
        'Business Process',
        'Computing Continuum (Cloud-Edge-IoT)'
      ]
    },
    right: {
      cvButton: "Télécharge mon CV ➔",
      activityTitle: "Historique d'activités",
    },
    researchDashboard: {
      title: 'Indicateurs scientifiques',
      metric: 'Indicateur',
      total: 'Total',
      publications: 'Publications',
      citations: 'Citations',
      sources: 'Sources',
    },
    mobile: {
      thesisHeader: "Doctorat CIFRE à l'Institut Polytechnique de Paris en collaboration avec Devoteam.",
      introText: "Salut et bienvenue, je me nomme Elimane et je suis Doctorant CIFRE en IA appliquée à l’ingénierie des processus métiers et au continuum informatique (Cloud-Edge-IoT).",
      ctaText: "N'hésite pas à parcourir mon portfolio et à me contacter par e-mail ou via mes profils publics.",
      menuTitle: "Menu",
      navHome: "🏠 Accueil",
      navBackground: "🎓 Parcours & Certifications",
      navExp: "💼 Expériences Pro",
      navArticles: "📄 Articles & Distinctions",
      navProjects: "🛠️ Projets",
      navSocials: "🌐 Mes profils publics",
      navContact: "✉️ Contactez-moi",
      navCV: "📄 Voir mon CV",
    },
    footer: {
      rights: "© 2026 Elimane Yassine SEIDOU — Tous droits réservés",
      privacy: "Politique de confidentialité (RGPD)",
      legal: "Mentions légales"
    },
    academic: {
      title: "Parcours académique",
      subtitle: "Défiler vers le bas pour explorer",
      certificationsTitle: "Certifications",
      viewThesis: "Voir sur theses.fr →",
      issuedIn: "Émise en",
      labelMemoire: "Mémoire : ",
      labelSujet: "Sujet : ",
      scrollTopTitle: "Revenir en haut",
      navDropdownTitle: "Naviguer vers une section",
      navSections: [
        { id: 'home', label: '🏠 Accueil' },
        { id: 'parcours', label: '🎓 Parcours & Certifications' },
        { id: 'experiences', label: '💼 Expériences Professionnelles' },
        { id: 'articles', label: '📄 Articles & Distinctions' },
        { id: 'projets', label: '🛠️ Projets' },
      ],
      diplomes: [
        {
          level: 'Doctorat',
          items: [
            {
              years: '2025 – 2028',
              institution: 'Institut Polytechnique de Paris',
              logo: 'ipparis',
              city: 'Palaiseau, France',
              degree: 'Doctorat CIFRE en Informatique',
              these: 'Des besoins métier au déploiement sur le continuum informatique : traduction automatisée et sélection des ressources',
              link: 'https://theses.fr/s432303?domaine=theses'
            }
          ]
        },
        {
          level: 'Masters',
          items: [
            {
              years: '2023 – 2025',
              institution: 'Conservatoire National des Arts et Métiers',
              logo: 'cnam',
              city: 'Paris, France',
              degree: "Master en Traitement de l'Information et exploitation des données — TRIED",
              memoire: "Du prompt engineering à l'activation engineering - explicabilité, incertitude et optimisation des très petits modèles de langages"
            },
            {
              years: '2023 – 2025',
              institution: 'Nexa Digital School (ex IA School)',
              logo: 'nexa',
              city: 'Boulogne-Billancourt, France',
              degree: 'Master en Intelligence Artificielle et Management',
              memoire: "Explicabilité, incertitude et optimisation des très petits modèles de langages pour une Intelligence Artificielle souveraine, frugale et embarquée"
            }
          ]
        },
        {
          level: 'Licences',
          items: [
            {
              years: '2022 – 2023',
              institution: 'Université de Rouen Normandie',
              logo: 'rouen',
              city: 'Saint-Étienne-du-Rouvray, France',
              degree: 'Licence 3 en Mathématiques Fondamentales'
            },
            {
              years: '2018 – 2021',
              institution: "École Nationale d'Économie Appliquée et de Management",
              logo: 'eneam',
              city: 'Cotonou, Bénin',
              degree: 'Licence en Statistiques Économiques',
              memoire: "Analyse des déterminants des performances sportives d'une équipe de basketball : cas de la NBA"
            }
          ]
        }
      ],
      certifications: [
        {
          deliverer: 'IBM',
          logo: 'ibm',
          certs: [
            { title: "Certification Professionnelle en Ingénierie d'IA", date: 'mars 2024' },
            { title: "Certification Professionnelle en IA Appliquée", date: 'février 2024' },
          ]
        },
        {
          deliverer: 'Udemy',
          logo: 'udemy',
          certs: [
            { title: 'Practical Knowledge Modelling: Ontology Development 101', date: 'avril 2026' },
            { title: 'Maîtriser les LLM avec LangChain', date: 'mars 2025' },
          ]
        },
        {
          deliverer: 'Lund University',
          logo: 'lund',
          certs: [
            { title: 'Intelligence Artificielle : Éthique et Défis Sociétaux', date: 'décembre 2023' },
          ]
        },
        {
          deliverer: 'MC Internationale',
          logo: 'mc',
          certs: [
            { title: 'Maîtrise de cérémonie, modération de conférence et art oratoire', date: 'février 2022' },
          ]
        }
      ]
    },
    articlesSection: {
      title: "Articles Scientifiques",
      subtitle: "Publications de recherche et contributions académiques",
      section2Title: "Distinctions & Prix",
      viewPublication: "Voir la publication →",
      btnCopy: "Copier la citation",
      btnCopied: "Citation copiée !",
      btnUnavailable: "Citation indisponible",
      issuerLabel: "Émis par",
      scrollTopTitle: "Revenir en haut",
      navDropdownTitle: "Naviguer",
      articles: [
        {
          title: "What SLA Can I Commit To? Guaranteeable Service-Level Envelopes for Composite Applications across the IoT-Edge-Cloud Continuum",
          authors: "Jeremy Mechouche, Ralph Bou Nader, Elimane Yassine Seidou",
          venue: "ACM MAIOT’26 — Workshop on Middleware for Autonomous AIoT Systems in the Computing Continuum — Tarragona, Espagne",
          status: "Publié",
          link: "https://dl.acm.org/doi/abs/10.1145/3861039.3862795",
          description: "Une étude des niveaux de service (SLA) pouvant être garantis pour des applications composites réparties sur le continuum IoT-Edge-Cloud, afin de déterminer les engagements de qualité de service réalisables.",
          citation: "Jeremy Mechouche, Ralph BOU Nader, and Elimane Yassine Seidou. 2026. What SLA Can I Commit To? Guaranteeable Service-Level Envelopes for Composite Applications across the IoT-Edge-Cloud Continuum. In Proceedings of the 2026 ACM Workshop on Middleware for Autonomous AIoT Systems in the Computing Continuum (MAIOT'26). Association for Computing Machinery, New York, NY, USA, 1–6. https://doi.org/10.1145/3861039.3862795",
        },
        {
          title: 'BPACC: A Business Process Aware Architecture for Intent-Based Orchestration Across the Compute Continuum',
          authors: 'Elimane Yassine Seidou, Jeremy Mechouche, Walid Gaaloul',
          venue: 'IEEE SSE 2026 (Rang B) — Sydney, Australie',
          status: 'Publié',
          link: 'https://ieeexplore.ieee.org/abstract/document/11664959',
          description: "Une architecture traduisant automatiquement les intentions métiers (BPMN) en déploiements Cloud-Edge-IoT autonomes, tout en introduisant une garantie de conformité qui bloque par conception toute exécution invalide (ex: RGPD)",
          citation: "E. Y. Seidou, J. Mechouche and W. Gaaloul, \"BPACC: A Business Process Aware Architecture for Intent-Based Orchestration Across the Compute Continuum,\" 2026 IEEE International Conference on Software Services Engineering (SSE), Sydney, Australia, 2026, pp. 225-235, doi: 10.1109/SSE72781.2026.00032.",
        },
        {
          title: 'A Hybrid Approach for Intent-Driven Recommendation of CEI Orchestration Frameworks',
          authors: 'Chaimaa Zidane, Hayet Brabra, Imen Jerbi, Elimane Yassine Seidou, Ali Nour Eldin, Mohamed Sellami, Walid Gaaloul',
          venue: 'IEEE CLOUD 2026 (Rang B) — Sydney, Australie',
          status: 'Publié',
          link: 'https://ieeexplore.ieee.org/abstract/document/11662451',
          description: "Une approche hybride combinant LLM et Graphes de Connaissances (KG) pour la recommandation de frameworks d'orchestration dans le continuum Cloud-Edge-IoT, offrant une sélection transparente et justifiée selon les intentions de l'utilisateur.",
          citation: "C. Zidane et al., \"A Hybrid Approach for Intent-Driven Recommendation of CEI Orchestration Frameworks,\" 2026 IEEE 19th International Conference on Cloud Computing (CLOUD), Sydney, Australia, 2026, pp. 1-11, doi: 10.1109/CLOUD72782.2026.00011.",
        },
        {
          title: 'ReGA: Zero-Overhead Graph Alignment for Structural Hallucination Detection Without Generation',
          authors: 'Valentin Noël, Elimane Yassine Seidou',
          venue: 'WWW 2026/GLOW Workshop — Dubaï, Émirats arabes unis',
          status: 'Publié',
          link: 'https://doi.org/10.1145/3774905.3794657',
          description: "Un framework traitant la détection d'hallucinations comme un alignement sémantique et une vérification structurelle, offrant une vitesse 70 à 88 fois supérieure pour l'auto-raffinement en temps réel.",
          citation: 'Noël, Valentin, and Elimane Yassine Seidou. "ReGA: Zero-Overhead Graph Alignment for Structural Hallucination Detection Without Generation." Companion Proceedings of the ACM Web Conference 2026. 2026.',
        },
        {
          title: 'HalluGraph: Auditable Hallucination Detection for Legal RAG Systems via Knowledge Graph Alignment',
          authors: 'Valentin NOËL, Elimane Yassine SEIDOU, Charly Ken CAPO-CHICHI, Ghanem AMARI',
          venue: 'AAAI 2026/AILaw Workshop — Singapour',
          status: 'Publié',
          link: 'https://openreview.net/pdf?id=2B2C7rTWmE',
          description: "Une approche quantifiant les hallucinations via l'alignement structurel de graphes de connaissances, assurant la transparence et la traçabilité requises pour les systèmes RAG juridiques.",
          citation: 'Valentin, N. O. Ë. L., Elimane Yassine Seidou, Charly Ken Capo-Chichi, and Ghanem Amari. "HalluGraph: Auditable Hallucination Detection for Legal RAG Systems via Knowledge Graph Alignment." In Bridge between Artificial Intelligence and Law. 2025.',
        },
        {
          title: 'Reassessing the Role of Prompt Engineering for Small-Scale Language Models',
          authors: 'Valentin Noël, Elimane Yassine Seidou',
          venue: 'LLM fails Workshop 2025 (IDS Mannheim) — Mannheim, Allemagne',
          status: 'Publié',
          link: 'https://www.ids-mannheim.de/fileadmin/lexik/llmfails_abstracts/13_Reassessing_the_Role_of_Prompt_Engineering_for_Small-Scale_Language_Models.pdf',
          description: "Une étude démontrant que les prompts complexes pénalisent les petits modèles de langage (SLMs) et proposant une méthode Dense Context-Aware CoT (DCACoT) plus compacte et performante.",
          citation: null
        }
      ],
      distinctions: [
        {
          title: 'Best Presentation Award',
          issuer: 'AAAI 2026',
          date: 'Janvier 2026',
          context: 'Associé à Devoteam'
        },
        {
          title: 'Best use of AI/ML API Prize',
          issuer: 'Lablab.ai Hackathon',
          date: 'Mai 2025',
          context: 'Projet "Ghost Agent" (Agent autonome d\'intelligence économique)'
        },
        {
          title: '2ème place - Hackathon Intelligence Artificielle',
          issuer: 'IA School',
          date: 'Février 2025',
          context: 'Projet "Mariable" (Web scraping & RAG)'
        },
        {
          title: '2ème place - Pro Geek Challenge (Data Processing)',
          issuer: 'Geek-S2P',
          date: 'Août 2021',
          context: 'Associé à Université d\'Abomey-Calavi'
        }
      ]
    },
    experiencesSection: {
      title: "Expériences professionnelles",
      subtitle: "Les plus récentes en premier",
      section2Title: "Expériences associatives",
      scrollTopTitle: "Revenir en haut",
      navDropdownTitle: "Naviguer",
      entreprises: [
        {
          nom: 'Devoteam',
          logo: 'devoteam',
          secteur: 'Conseil Informatique',
          postes: [
            {
              periode: '2025 – 2028',
              titre: 'Doctorant CIFRE — IA, Processus Métier & Continuum Informatique',
              departement: 'Recherche & Innovation',
              equipe: 'Autonomous Cloud',
              lieu: 'Levallois-Perret, France',
              missions: [
                'Sujet de thèse : Des besoins métier au déploiement sur le continuum informatique : traduction automatisée et sélection des ressources',
                "Développement d'un agent LLM d'Infrastructure-as-Code pour la recommandation de services cloud basés sur le budget (FinOps)",
                "Implémentation d'un système de contrôle automatique basé sur LangGraph pour robot Pepper de Softbank Robotics pour un cas d'usage de qualification de visiteurs lors de salons tech",
              ],
              competences: ['Business Process Management', 'Agents IA', 'DevOps', 'Cloud Based Robotics'],
            },
            {
              periode: '2024 – 2025',
              titre: 'Assistant de Recherche en Intelligence Artificielle',
              departement: 'Recherche & Innovation',
              equipe: 'Future of Work',
              lieu: 'Levallois-Perret, France',
              missions: [
                "Projet IMPACT (Intelligent Management Project and Agility Companion Tool) : recherches sur l'IA appliquée à la gestion de projets",
                "Réduction de 51 % des hallucinations et amélioration de 27 % de l'adhérence au contexte grâce à l'analyse d'impact des prompts et à la conception de fonctions d'analyse de performances des LLM",
              ],
              competences: ['Machine Learning', 'Deep Learning', 'Explicabilité', 'Optimisation des modèles', 'Interprétabilité mécanistique', 'Software Engineering', 'DevOps'],
            },
          ],
        },
        {
          nom: 'Sanofi',
          logo: 'sanofi',
          secteur: 'Healthcare — Manufacturing & Supply Chain',
          postes: [
            {
              periode: '2023 – 2024',
              titre: 'Spécialiste en Intelligence Artificielle',
              departement: 'Manufacturing & Supply Chain',
              equipe: 'Innovation Digitale',
              lieu: 'Neuilly-sur-Seine, France',
              missions: [
                "Reprise et finalisation du projet de déploiement de HoloLens 2 sur 13 sites industriels",
                "Automatisation du rapport d'absentéisme pour l'équipe RH",
                "Déploiement d'une application pour la détection de risques de sûreté pour l'équipe HSE",
              ],
              competences: ['Power BI', 'Excel', 'Power Automate', 'Power Apps', 'SharePoint', 'Power Virtual Agent', 'Python'],
            },
          ],
        },
        {
          nom: 'MTN Bénin',
          logo: 'mtn',
          secteur: 'Télécommunications — Marketing',
          postes: [
            {
              periode: '2021 – 2022',
              titre: 'Développeur Business Intelligence',
              departement: 'Marketing',
              equipe: 'Business Intelligence',
              lieu: 'Cotonou, Bénin',
              missions: [
                'Vérification de la qualité des données',
                'Audits techniques de vérification des rapports de prestataires externes',
                "Analyse de sentiments d'abonnés sur les réseaux sociaux",
              ],
              competences: ['SQL (PL/SQL)', 'Excel Avancé', 'Tableaux croisés dynamiques', 'Dashboard interactif', 'Langage R', 'Modélisation statistique'],
            },
          ],
        },
      ],
      associations: [
        {
          organisation: 'iSHEERO',
          logo: 'isheero',
          role: "Membre des commissions Cas d'Usage et Formation",
          periode: 'Mai 2024 – Décembre 2024',
          domaine: 'Sciences & Technologie',
          description: null,
        },
        {
          organisation: 'Rotaract Club Cotonou Phare',
          logo: 'rotaract',
          role: 'Responsable des protocoles',
          periode: 'Juin 2022 – Sept. 2023 · 1 an 4 mois',
          domaine: 'Aide humanitaire',
          description: 'Support à la communication interne',
        },
        {
          organisation: 'Geek-S2P',
          role: 'Support à la communication interne',
          periode: 'Janv. 2019 – Déc. 2021 · 3 ans',
          domaine: 'Formation',
          description: null,
        },
      ]
    },
    projectsSection: {
      title: "Projets techniques",
      subtitle: "Agents autonomes, RAG, Deep Learning et Applications Métier",
      viewProject: "Voir le projet →",
      scrollTopTitle: "Revenir en haut",
      navDropdownTitle: "Naviguer",
      projects: [
        {
          title: 'ARIA - Autonomous Report Intelligence Analyst',
          date: 'Février 2026',
          context: 'Lablab.ai Hackathon',
          role: 'AI Scientist',
          description: "Développement d'un agent IA autonome spécialisé dans l'analyse de rapports d'activité. ARIA ingère des données hétérogènes (CSV, PDF, JSON, APIs), identifie automatiquement le domaine métier, extrait les KPIs et applique la méthodologie TRIZ pour fournir des recommandations stratégiques, le tout sans hallucination et avec une traçabilité complète.",
          techs: ['NVIDIA', 'OpenAI', 'LangChain', 'Claude Code', 'Gemini AI', 'Chroma'],
          link: 'https://lablab.ai/ai-hackathons/complete-ai-agent-hackathon/the-boondocks/aria-autonomous-report-intelligence-analyst'
        },
        {
          title: "Du Prompt engineering à l'activation engineering : Explicabilité, Incertitude et Optimisation des VSLM",
          date: '2025',
          context: 'Mémoire Master 2 TRIED (CNAM) / Devoteam R&I',
          role: 'AI Researcher',
          description: "Projet de recherche visant à pallier le manque de fiabilité et la propension aux hallucinations des très petits modèles de langage (VSLM). Après l'analyse de l'impact des stratégies de prompting (Zero-Shot, CoT, etc.), un pipeline d'Activation Steering (pilotage des activations internes via PCA) a été développé. Cette méthode s'est avérée systématiquement supérieure au prompting classique pour contrôler et orienter le comportement du modèle.",
          techs: ['PyTorch', 'Transformers', 'Activation Steering', 'PCA/t-SNE', 'VSLM'],
          link: null
        },
        {
          title: 'Sentinel.AI',
          date: 'Juillet 2025',
          context: 'Lablab.ai Hackathon (PanamIA Vultr Track)',
          role: 'AI Scientist',
          description: "Solution de surveillance proactive transformant les caméras passives en sentinelles intelligentes. Architecture multi-agents (Vidéo, Audio, Déduction) orchestrée pour comprendre le contexte d'un incident et alerter automatiquement les services d'urgence via SMS avec une description enrichie.",
          techs: ['Groq', 'Llama 3', 'Mistral AI', 'LangGraph', 'FastAPI', 'React', 'Twilio'],
          link: 'https://lablab.ai/ai-hackathons/raise-your-hack/panamia-vultr-track/sentinelai'
        },
        {
          title: 'Ghost Agent',
          date: 'Mai 2025',
          context: 'Lablab.ai Hackathon (Team DEVOTEAM)',
          role: 'AI Scientist',
          description: "Agent autonome d'intelligence économique et d'analyse stratégique. Le système collecte des données publiques (Web Scraping, LinkedIn), utilise un RAG avancé pour analyser la dynamique du marché et génère des recommandations actionnables, réduisant des semaines d'analyse à quelques minutes.",
          techs: ['Mistral AI', 'LangChain', 'ChromaDB', 'FastAPI', 'React', 'TypeScript'],
          link: 'https://lablab.ai/ai-hackathons/execute-ai-genesis/devoteam/ghost-agent'
        },
        {
          title: 'Chess Scenario Generation & RL Framework',
          date: '2025',
          context: 'Projet de Recherche Académique',
          role: 'Développeur & AI Researcher',
          description: "Entraînement d'un Auto-Encodeur Variationnel Conditionnel (CVAE) sur des parties de grands maîtres pour générer des positions d'échecs valides selon la phase de jeu. L'espace latent a ensuite été intégré comme objectif dans un environnement d'apprentissage par renforcement (TD3 & Double DQN).",
          techs: ['Python', 'Jupyter', 'CVAE', 'Deep RL (TD3 / DQN)'],
          link: 'https://github.com/Elimane0800/Chess_Scenario_Generation_with_Conditional_generative_models_and_Reinforcement_Learning_with_Agents'
        },
        {
          title: 'Text Generation with RNN (Multiplicative Method)',
          date: '2025',
          context: 'Projet de Recherche',
          role: 'Développeur',
          description: "Étude comparative sur la génération de texte via réseaux de neurones récurrents (GRU, minGRU, LRU). Exploration d'une méthode multiplicative pour optimiser la modélisation des dépendances à long terme dans les séquences textuelles.",
          techs: ['Python', 'RNN', 'GRU', 'LRU', 'minGRU'],
          link: 'https://github.com/Elimane0800/Text-generation-with-RNN-application-of-the-multiplicative-method-on-GRU-LRU-and-minGRU'
        },
        {
          title: 'SafeAI - Centralisation des données de risques HSE',
          date: 'Août 2024',
          context: 'Projet M1 (Opella / ex-Sanofi CHC)',
          role: 'Développeur Low-Code & IA',
          description: "Développement d'une application métier multilingue pour la remontée d'informations de sécurité industrielle (HSE). Intégration de modèles GPT-3.5 via AI Builder pour classifier automatiquement les incidents et générer des titres à partir des descriptions, optimisant ainsi l'expérience utilisateur et la fiabilité des données.",
          techs: ['Power Apps', 'Power Automate', 'SharePoint', 'AI Builder', 'GPT-3.5'],
          link: null
        }
      ]
    }
  },
  
  en: {
    left: {
      phd: 'PhD Student',
      skillsTitle: 'Skills & Expertise',
      contactLabel: 'Contact me by email',
      domains: [
        'Artificial Intelligence (AI)',
        'Business Process Management',
        'Computing Continuum (Cloud-Edge-IoT)'
      ]
    },
    right: {
      cvButton: "Download my CV ➔",
      activityTitle: "Activity History",
    },
    researchDashboard: {
      title: 'Research metrics',
      metric: 'Metric',
      total: 'Total',
      publications: 'Publications',
      citations: 'Citations',
      sources: 'Sources',
    },
    mobile: {
      thesisHeader: "CIFRE PhD Candidate at Institut Polytechnique de Paris in collaboration with Devoteam.",
      introText: "Hi and welcome, my name is Elimane and I am a CIFRE PhD Student in AI applied to business process engineering and the computing continuum (Cloud-Edge-IoT).",
      ctaText: "Feel free to explore my portfolio and reach out to me by email or via my public profiles.",
      menuTitle: "Navigation Menu",
      navHome: "🏠 Home",
      navBackground: "🎓 Background & Certs",
      navExp: "💼 Professional Experience",
      navArticles: "📄 Papers & Awards",
      navProjects: "🛠️ Projects",
      navSocials: "🌐 Public Profiles",
      navContact: "✉️ Contact Me",
      navCV: "📄 View my CV",
    },
    footer: {
      rights: "© 2026 Elimane Yassine SEIDOU — All rights reserved",
      privacy: "Privacy Policy (GDPR)",
      legal: "Legal Notice"
    },
    academic: {
      title: "Academic Background",
      subtitle: "Scroll down to explore",
      certificationsTitle: "Certifications",
      viewThesis: "View on theses.fr →",
      issuedIn: "Issued in",
      labelMemoire: "Master's Thesis: ",
      labelSujet: "Topic: ",
      scrollTopTitle: "Scroll to top",
      navDropdownTitle: "Navigate to a section",
      navSections: [
        { id: 'home', label: '🏠 Home' },
        { id: 'parcours', label: '🎓 Background & Certs' },
        { id: 'experiences', label: '💼 Professional Experience' },
        { id: 'articles', label: '📄 Papers & Awards' },
        { id: 'projets', label: '🛠️ Projects' },
      ],
      diplomes: [
        {
          level: "PhD",
          items: [
            {
              years: '2025 – 2028',
              institution: 'Institut Polytechnique de Paris',
              logo: 'ipparis',
              city: 'Palaiseau, France',
              degree: 'CIFRE PhD in Computer Science',
              these: 'From business requirements to deployment on the computing continuum: automated translation and resource selection',
              link: 'https://theses.fr/s432303?domaine=theses'
            }
          ]
        },
        {
          level: "Master's Degrees",
          items: [
            {
              years: '2023 – 2025',
              institution: 'Conservatoire National des Arts et Métiers',
              logo: 'cnam',
              city: 'Paris, France',
              degree: 'Master in Information Processing and Data Exploitation — TRIED',
              memoire: 'From prompt engineering to activation engineering - explainability, uncertainty and optimization of ultra-small language models'
            },
            {
              years: '2023 – 2025',
              institution: 'Nexa Digital School (ex IA School)',
              logo: 'nexa',
              city: 'Boulogne-Billancourt, France',
              degree: 'Master in Artificial Intelligence and Management',
              memoire: 'Explainability, uncertainty and optimization of ultra-small language models for sovereign, frugal, and embedded Artificial Intelligence'
            }
          ]
        },
        {
          level: "Bachelor's Degrees",
          items: [
            {
              years: '2022 – 2023',
              institution: 'Université de Rouen Normandie',
              logo: 'rouen',
              city: 'Saint-Étienne-du-Rouvray, France',
              degree: "Bachelor's Degree (3rd Year) in Fundamental Mathematics"
            },
            {
              years: '2018 – 2021',
              institution: "École Nationale d'Économie Appliquée et de Management",
              logo: 'eneam',
              city: 'Cotonou, Benin',
              degree: "Bachelor's Degree in Economic Statistics",
              memoire: "Analysis of the determinants of a basketball team's athletic performance: the NBA case study"
            }
          ]
        }
      ],
      certifications: [
        {
          deliverer: 'IBM',
          logo: 'ibm',
          certs: [
            { title: 'AI Engineering Professional Certificate', date: 'March 2024' },
            { title: 'Applied AI Professional Certificate', date: 'February 2024' },
          ]
        },
        {
          deliverer: 'Udemy',
          logo: 'udemy',
          certs: [
            { title: 'Practical Knowledge Modelling: Ontology Development 101', date: 'April 2026' },
            { title: 'Mastering LLMs with LangChain', date: 'March 2025' },
          ]
        },
        {
          deliverer: 'Lund University',
          logo: 'lund',
          certs: [
            { title: 'Artificial Intelligence: Ethics and Societal Challenges', date: 'December 2023' },
          ]
        },
        {
          deliverer: 'MC Internationale',
          logo: 'mc',
          certs: [
            { title: 'Master of Ceremonies, Conference Moderation and Public Speaking', date: 'February 2022' },
          ]
        }
      ]
    },
    articlesSection: {
      title: "Scientific Papers",
      subtitle: "Research publications and academic contributions",
      section2Title: "Awards & Distinctions",
      viewPublication: "View publication →",
      btnCopy: "Copy citation",
      btnCopied: "Citation copied!",
      btnUnavailable: "Citation unavailable",
      issuerLabel: "Issued by",
      scrollTopTitle: "Scroll to top",
      navDropdownTitle: "Navigate",
      articles: [
        {
          title: "What SLA Can I Commit To? Guaranteeable Service-Level Envelopes for Composite Applications across the IoT-Edge-Cloud Continuum",
          authors: "Jeremy Mechouche, Ralph Bou Nader, Elimane Yassine Seidou",
          venue: "ACM MAIOT’26 — Workshop on Middleware for Autonomous AIoT Systems in the Computing Continuum — Tarragona, Spain",
          status: "Published",
          link: "https://dl.acm.org/doi/abs/10.1145/3861039.3862795",
          description: "A study of the service-level agreements (SLAs) that can be guaranteed for composite applications distributed across the IoT-Edge-Cloud continuum, to identify achievable quality-of-service commitments.",
          citation: "Jeremy Mechouche, Ralph BOU Nader, and Elimane Yassine Seidou. 2026. What SLA Can I Commit To? Guaranteeable Service-Level Envelopes for Composite Applications across the IoT-Edge-Cloud Continuum. In Proceedings of the 2026 ACM Workshop on Middleware for Autonomous AIoT Systems in the Computing Continuum (MAIOT'26). Association for Computing Machinery, New York, NY, USA, 1–6. https://doi.org/10.1145/3861039.3862795",
        },
        {
          title: 'BPACC: A Business Process Aware Architecture for Intent-Based Orchestration Across the Compute Continuum',
          authors: 'Elimane Yassine Seidou, Jeremy Mechouche, Walid Gaaloul',
          venue: 'IEEE SSE 2026 (Rank B) — Sydney, Australia',
          status: 'Published',
          link: 'https://ieeexplore.ieee.org/abstract/document/11664959',
          description: "An architecture automatically translating business intents (BPMN) into autonomous Cloud-Edge-IoT deployments, while introducing a compliance guarantee that blocks invalid executions by design (e.g., GDPR).",
          citation: "E. Y. Seidou, J. Mechouche and W. Gaaloul, \"BPACC: A Business Process Aware Architecture for Intent-Based Orchestration Across the Compute Continuum,\" 2026 IEEE International Conference on Software Services Engineering (SSE), Sydney, Australia, 2026, pp. 225-235, doi: 10.1109/SSE72781.2026.00032.",
        },
        {
          title: 'A Hybrid Approach for Intent-Driven Recommendation of CEI Orchestration Frameworks',
          authors: 'Chaimaa Zidane, Hayet Brabra, Imen Jerbi, Elimane Yassine Seidou, Ali Nour Eldin, Mohamed Sellami, Walid Gaaloul',
          venue: 'IEEE CLOUD 2026 (Rank B) — Sydney, Australia',
          status: 'Published',
          link: 'https://ieeexplore.ieee.org/abstract/document/11662451',
          description: "A hybrid approach combining LLMs and Knowledge Graphs (KG) for orchestration framework recommendation in the Cloud-Edge-IoT continuum, delivering transparent and intent-aligned justifications.",
          citation: "C. Zidane et al., \"A Hybrid Approach for Intent-Driven Recommendation of CEI Orchestration Frameworks,\" 2026 IEEE 19th International Conference on Cloud Computing (CLOUD), Sydney, Australia, 2026, pp. 1-11, doi: 10.1109/CLOUD72782.2026.00011.",
        },
        {
          title: 'ReGA: Zero-Overhead Graph Alignment for Structural Hallucination Detection Without Generation',
          authors: 'Valentin Noël, Elimane Yassine Seidou',
          venue: 'WWW 2026/GLOW Workshop — Dubai, UAE',
          status: 'Published',
          link: 'https://doi.org/10.1145/3774905.3794657',
          description: "A framework treating hallucination detection as semantic alignment and structural verification, delivering a 70 to 88x speedup for real-time self-refinement without generation.",
          citation: 'Noël, Valentin, and Elimane Yassine Seidou. "ReGA: Zero-Overhead Graph Alignment for Structural Hallucination Detection Without Generation." Companion Proceedings of the ACM Web Conference 2026. 2026.',
        },
        {
          title: 'HalluGraph: Auditable Hallucination Detection for Legal RAG Systems via Knowledge Graph Alignment',
          authors: 'Valentin NOËL, Elimane Yassine SEIDOU, Charly Ken CAPO-CHICHI, Ghanem AMARI',
          venue: 'AAAI 2026/AILaw Workshop — Singapore',
          status: 'Published',
          link: 'https://openreview.net/pdf?id=2B2C7rTWmE',
          description: "An approach quantifying hallucinations via structural alignment of knowledge graphs, ensuring the transparency and auditability required for legal RAG systems.",
          citation: 'Valentin, N. O. Ë. L., Elimane Yassine Seidou, Charly Ken Capo-Chichi, and Ghanem Amari. "HalluGraph: Auditable Hallucination Detection for Legal RAG Systems via Knowledge Graph Alignment." In Bridge between Artificial Intelligence and Law. 2025.',
        },
        {
          title: 'Reassessing the Role of Prompt Engineering for Small-Scale Language Models',
          authors: 'Valentin Noël, Elimane Yassine Seidou',
          venue: 'LLM fails Workshop 2025 (IDS Mannheim) — Mannheim, Germany',
          status: 'Published',
          link: 'https://www.ids-mannheim.de/fileadmin/lexik/llmfails_abstracts/13_Reassessing_the_Role_of_Prompt_Engineering_for_Small-Scale_Language_Models.pdf',
          description: "A study demonstrating that complex prompts penalize small language models (SLMs) and proposing a more compact and performant Dense Context-Aware CoT (DCACoT) method.",
          citation: null
        }
      ],
      distinctions: [
        {
          title: 'Best Presentation Award',
          issuer: 'AAAI 2026',
          date: 'January 2026',
          context: 'Associated with Devoteam'
        },
        {
          title: 'Best use of AI/ML API Prize',
          issuer: 'Lablab.ai Hackathon',
          date: 'May 2025',
          context: 'Project "Ghost Agent" (Autonomous competitive intelligence agent)'
        },
        {
          title: '2nd Place - Artificial Intelligence Hackathon',
          issuer: 'IA School',
          date: 'February 2025',
          context: 'Project "Mariable" (Web scraping & RAG)'
        },
        {
          title: '2nd Place - Pro Geek Challenge (Data Processing)',
          issuer: 'Geek-S2P',
          date: 'August 2021',
          context: 'Associated with University of Abomey-Calavi'
        }
      ]
    },
    experiencesSection: {
      title: "Professional Experience",
      subtitle: "Most recent first",
      section2Title: "Volunteer & Leadership Experience",
      scrollTopTitle: "Scroll to top",
      navDropdownTitle: "Navigate",
      entreprises: [
        {
          nom: 'Devoteam',
          logo: 'devoteam',
          secteur: 'IT Consulting',
          postes: [
            {
              periode: '2025 – 2028',
              titre: 'CIFRE PhD Student — AI, Business Processes & Computing Continuum',
              departement: 'Research & Innovation',
              equipe: 'Autonomous Cloud',
              lieu: 'Levallois-Perret, France',
              missions: [
                'PhD Subject: From business requirements to deployment on the computing continuum: automated translation and resource selection',
                "Developed an Infrastructure-as-Code LLM agent for cloud service recommendations based on budget limits (FinOps)",
                "Implemented an automatic control system based on LangGraph for Softbank Robotics' Pepper robot to handle visitor qualification at tech expos",
              ],
              competences: ['Business Process Management', 'AI Agents', 'DevOps', 'Cloud Based Robotics'],
            },
            {
              periode: '2024 – 2025',
              titre: 'Artificial Intelligence Research Assistant',
              departement: 'Research & Innovation',
              equipe: 'Future of Work',
              lieu: 'Levallois-Perret, France',
              missions: [
                "IMPACT Project (Intelligent Management Project and Agility Companion Tool): Research on AI applied to project management",
                "Reduced hallucinations by 51% and improved context adherence by 27% through prompt impact analysis and engineering LLM performance monitoring functions",
              ],
              competences: ['Machine Learning', 'Deep Learning', 'Explainability', 'Model Optimization', 'Mechanistic Interpretability', 'Software Engineering', 'DevOps'],
            },
          ],
        },
        {
          nom: 'Sanofi',
          logo: 'sanofi',
          secteur: 'Healthcare — Manufacturing & Supply Chain',
          postes: [
            {
              periode: '2023 – 2024',
              titre: 'Artificial Intelligence Specialist',
              departement: 'Manufacturing & Supply Chain',
              equipe: 'Digital Innovation',
              lieu: 'Neuilly-sur-Seine, France',
              missions: [
                "Took over and finalized the deployment project of HoloLens 2 across 13 industrial sites",
                "Automated absenteeism reporting for the HR team",
                "Deployed an application for safety hazard detection for the HSE team",
              ],
              competences: ['Power BI', 'Excel', 'Power Automate', 'Power Apps', 'SharePoint', 'Power Virtual Agent', 'Python'],
            },
          ],
        },
        {
          nom: 'MTN Bénin',
          logo: 'mtn',
          secteur: 'Telecommunications — Marketing',
          postes: [
            {
              periode: '2021 – 2022',
              titre: 'Business Intelligence Developer',
              departement: 'Marketing',
              equipe: 'Business Intelligence',
              lieu: 'Cotonou, Benin',
              missions: [
                'Data quality assurance and validation',
                "Technical audits to verify external vendors' reporting delivery",
                "Subscriber sentiment analysis on social media channels",
              ],
              competences: ['SQL (PL/SQL)', 'Advanced Excel', 'Pivot Tables', 'Interactive Dashboards', 'R Language', 'Statistical Modeling'],
            },
          ],
        },
      ],
      associations: [
        {
          organisation: 'iSHEERO',
          logo: 'isheero',
          role: 'Member of the Use Case and Training committees',
          periode: 'May 2024 – December 2024',
          domaine: 'Science & Technology',
          description: null,
        },
        {
          organisation: 'Rotaract Club Cotonou Phare',
          logo: 'rotaract',
          role: 'Protocol Officer',
          periode: 'June 2022 – Sept. 2023 · 1 year 4 months',
          domaine: 'Humanitarian Aid',
          description: 'Internal communication support',
        },
        {
          organisation: 'Geek-S2P',
          role: 'Internal communication support',
          periode: 'Jan. 2019 – Dec. 2021 · 3 years',
          domaine: 'Training',
          description: null,
        },
      ]
    },
    projectsSection: {
      title: "Technical Projects",
      subtitle: "Autonomous Agents, RAG, Deep Learning, and Business Applications",
      viewProject: "View project →",
      scrollTopTitle: "Scroll to top",
      navDropdownTitle: "Navigate",
      projects: [
        {
          title: 'ARIA - Autonomous Report Intelligence Analyst',
          date: 'February 2026',
          context: 'Lablab.ai Hackathon',
          role: 'AI Scientist',
          description: "Autonomous AI agent specializing in activity report analysis. ARIA ingests heterogeneous data (CSV, PDF, JSON, APIs), automatically identifies the business domain, extracts KPIs, and applies the TRIZ methodology to deliver strategic recommendations, ensuring zero hallucinations and complete traceability.",
          techs: ['NVIDIA', 'OpenAI', 'LangChain', 'Claude Code', 'Gemini AI', 'Chroma'],
          link: 'https://lablab.ai/ai-hackathons/complete-ai-agent-hackathon/the-boondocks/aria-autonomous-report-intelligence-analyst'
        },
        {
          title: "From Prompt Engineering to Activation Engineering: Explainability, Uncertainty, and Optimization of VSLMs",
          date: '2025',
          context: "Master's Thesis TRIED (CNAM) / Devoteam R&I",
          role: 'AI Researcher',
          description: "Research project aimed at addressing the unreliability and hallucination tendencies of Very Small Language Models (VSLMs). Following an impact analysis of prompting strategies (Zero-Shot, CoT, etc.), an Activation Steering pipeline (controlling internal activations via PCA) was developed. This approach consistently outperformed traditional prompting for controlling and guiding model behavior.",
          techs: ['PyTorch', 'Transformers', 'Activation Steering', 'PCA/t-SNE', 'VSLM'],
          link: null
        },
        {
          title: 'Sentinel.AI',
          date: 'July 2025',
          context: 'Lablab.ai Hackathon (PanamIA Vultr Track)',
          role: 'AI Scientist',
          description: "Proactive surveillance solution transforming passive cameras into smart sentinels. A multi-agent architecture (Video, Audio, Deduction) orchestrated to comprehend incident context and automatically alert emergency services via SMS with an enriched description.",
          techs: ['Groq', 'Llama 3', 'Mistral AI', 'LangGraph', 'FastAPI', 'React', 'Twilio'],
          link: 'https://lablab.ai/ai-hackathons/raise-your-hack/panamia-vultr-track/sentinelai'
        },
        {
          title: 'Ghost Agent',
          date: 'May 2025',
          context: 'Lablab.ai Hackathon (Team DEVOTEAM)',
          role: 'AI Scientist',
          description: "Autonomous corporate intelligence and strategic analysis agent. The system collects public data (Web Scraping, LinkedIn), utilizes advanced RAG to analyze market dynamics, and generates actionable recommendations, reducing weeks of analysis to mere minutes.",
          techs: ['Mistral AI', 'LangChain', 'ChromaDB', 'FastAPI', 'React', 'TypeScript'],
          link: 'https://lablab.ai/ai-hackathons/execute-ai-genesis/devoteam/ghost-agent'
        },
        {
          title: 'Chess Scenario Generation & RL Framework',
          date: '2025',
          context: 'Academic Research Project',
          role: 'Developer & AI Researcher',
          description: "Training a Conditional Variational Autoencoder (CVAE) on grandmaster games to generate valid chess positions based on the game phase. The latent space was then integrated as an objective within a Deep Reinforcement Learning environment (TD3 & Double DQN).",
          techs: ['Python', 'Jupyter', 'CVAE', 'Deep RL (TD3 / DQN)'],
          link: 'https://github.com/Elimane0800/Chess_Scenario_Generation_with_Conditional_generative_models_and_Reinforcement_Learning_with_Agents'
        },
        {
          title: 'Text Generation with RNN (Multiplicative Method)',
          date: '2025',
          context: 'Research Project',
          role: 'Developer',
          description: "Comparative study on text generation via recurrent neural networks (RNNs: GRU, minGRU, LRU). Exploration of a multiplicative method to optimize long-term dependency modeling within textual sequences.",
          techs: ['Python', 'RNN', 'GRU', 'LRU', 'minGRU'],
          link: 'https://github.com/Elimane0800/Text-generation-with-RNN-application-of-the-multiplicative-method-on-GRU-LRU-and-minGRU'
        },
        {
          title: 'SafeAI - HSE Risk Data Centralization',
          date: 'August 2024',
          context: 'M1 Project (Opella / ex-Sanofi CHC)',
          role: 'Low-Code & AI Developer',
          description: "Development of a multilingual business application for reporting health, safety, and environment (HSE) risks. Integration of GPT-3.5 models via AI Builder to automatically classify incidents and generate titles from descriptions, optimizing user experience and data reliability.",
          techs: ['Power Apps', 'Power Automate', 'SharePoint', 'AI Builder', 'GPT-3.5'],
          link: null
        }
      ]
    }
  }
};
