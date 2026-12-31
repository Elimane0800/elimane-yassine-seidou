// src/activities.js

export const activitiesData = {
  fr: [
    {
      id: 'visite-fudan-2026',
      title: 'Workshop — Fudan University',
      type: 'Workshop',
      date: '28 Décembre 2026',
      location: 'Fudan University (Shanghai, Chine)',
      isReadable: true,
      role: 'Intervenant',
      coverImage: `${import.meta.env.BASE_URL}activity 14.JPG`,
      content: "Lors d'un workshop organisé dans le cadre d'une visite académique à l'université Fudan de Shanghai, nous avons présenté nos travaux de recherche et échangé avec nos homologues chinois. Les discussions ont permis d'identifier des points de convergence entre la recherche fondamentale en intelligence artificielle, les systèmes agentiques et l'Agentic Service Computing, ouvrant des pistes de recherche communes.",
      link: 'https://www.fudan.edu.cn/en/',
      tags: ['Fudan University', 'Agentic AI', 'Agentic Service Computing', 'Recherche collaborative']
    },
    {
      id: 'visite-ices-harbin-2026',
      title: 'Workshop avec ICES — HIT',
      type: 'Workshop',
      date: '23 Décembre 2026',
      location: 'Harbin Institute of Technology (Harbin, Chine)',
      isReadable: true,
      role: 'Intervenant',
      coverImage: `${import.meta.env.BASE_URL}activity_13.jpg`,
      content: "Dans le cadre d'une visite académique au Harbin Institute of Technology, nous avons participé à un workshop avec l'équipe de recherche ICES (Intelligent Computing for Enterprises & Services). Les présentations de nos travaux respectifs ont permis de mettre en évidence les convergences entre nos approches et d'explorer de nouvelles perspectives autour de l'Agentic Service Computing.",
      link: 'https://encs.hit.edu.cn/2021/1224/c14651a267021/page.htm',
      tags: ['Harbin Institute of Technology', 'ICES', 'Agentic Service Computing', 'Recherche collaborative']
    },
    {
      id: 'workshop-cugb-beijing-2026',
      title: 'Workshop Agentic Service Computing — CUGB',
      type: 'Workshop',
      date: '22 Décembre 2026',
      location: 'China University of Geosciences (Beijing, Chine)',
      isReadable: true,
      role: 'Intervenant',
      coverImage: `${import.meta.env.BASE_URL}activity 12.JPG`,
      content: "Dans le cadre d'une visite académique à la China University of Geosciences de Pékin, nous avons participé à un workshop consacré à l'Agentic Service Computing. Nous y avons présenté nos travaux de recherche, tandis que nos collègues chinois ont partagé leurs propres avancées. Ces échanges scientifiques fructueux ont permis d'explorer les perspectives futures de la composition et de l'orchestration de services par des agents intelligents.",
      link: 'https://www.cugb.edu.cn/xshd/53081.jhtml',
      tags: ['CUGB', 'Agentic Service Computing', 'Service Composition', 'Recherche collaborative']
    },
    {
      id: 'workshop-must-2026',
      title: 'Workshop Projet MUST (PEPR)',
      type: 'Workshop',
      date: '02 Juin 2026',
      location: 'Télécom SudParis (Palaiseau)',
      isReadable: true,
      role: 'Intervenant & Collaborateur',
      coverImage: `${import.meta.env.BASE_URL}activity_2.png`, // Ta photo du workshop
      content: "Participation au workshop du projet national MUST (PEPR Réseaux du Futur) dédié à l'architecture de gestion de services de bout en bout. J'y ai présenté mes travaux sur BPACC (Business Process Aware Computing Continuum), récemment acceptés à la conférence internationale IEEE SSE 2026. L'intérêt marqué de la communauté pour cette présentation confirme que notre intuition initiale lors de la rédaction du papier était la bonne ! Ce workshop a également été l'occasion de voir présenter un second travail collaboratif, mené dans le cadre de la thèse d'une collègue doctorante, dont le papier a été accepté à IEEE CLOUD 2026.",
      link: 'https://anr.fr/ProjetIA-22-PEFT-0002',
      tags: ['PEPR', 'MUST', 'IEEE SSE', 'IEEE CLOUD', 'BPACC']
    },
    {
      id: 'samdoc-2026',
      title: 'Séminaire SamDoc',
      type: 'Séminaire',
      date: '28 Mai 2026',
      location: 'Télécom SudParis (Evry)',
      isReadable: true,
      role: 'Intervenant (Speaker)',
      coverImage: `${import.meta.env.BASE_URL}activity_1.jpg`, // Assure-toi que c'est la bonne photo pour SamDoc
      content: "Lors de la 6ème session du séminaire SamDoc (Samovar Doctorant) à Télécom SudParis, j'ai présenté mes travaux de thèse intitulés « From Business Needs to Deployment on the Compute Continuum: Automated Translation and Resource Selection ». J'ai pu y exposer la problématique du décalage entre les besoins métiers croissants et l'évolution des Systèmes d'Information. J'y ai détaillé notre approche en trois axes : la modélisation automatique des processus métiers à partir du langage naturel, la découverte ciblée de services techniques, et la conception d'un algorithme intelligent de sélection de ressources optimisant l'efficacité énergétique et les coûts.",
      link: 'https://samdoc.wp.imt.fr/', // <-- CORRIGÉ : URL pure
      tags: ['Thèse', 'Compute Continuum', 'SAMOVAR']
    },
    {
      id: 'seminaire-ali-ouni-2026',
      title: 'Séminaire AI4SE — Prof. Ali Ouni',
      type: 'Séminaire',
      date: '22 Mai 2026',
      location: 'Télécom SudParis (Évry)',
      isReadable: true,
      role: 'Intervenant',
      coverImage: `${import.meta.env.BASE_URL}activity_3.jpg`, // Ta photo de cette session de travail
      content: "Accueil au sein de notre laboratoire du Professeur Ali Ouni (ÉTS, Université du Québec) pour un séminaire d'envergure axé sur l'AI4SE (AI for Software Engineering). La journée a débuté par sa keynote captivante intitulée « Agentic AI in Software Engineering: From Automation Gains to Reliability Gaps ». S'en sont suivis des échanges approfondis et stimulants entre notre invité, mon directeur de thèse Walid Gaaloul, et l'ensemble de notre équipe de recherche autour des défis de l'IA agentique dans les architectures Computing Continuum. J'ai eu l'opportunité de lui présenter mes travaux de thèse, suite à quoi le Prof. Ouni nous a personnellement recommandé d'explorer la technique de l'Instance Space Analysis (ISA) pour lever nos verrous d'optimisation combinatoire.",
      tags: ['AI4SE', 'Agentic AI', 'Instance Space Analysis', 'Cloud Computing']
    },
    {
      id: 'meetup-civika-5-2026',
      title: 'Meet-up Citoyen CIVIKA (Session #5)',
      type: 'Rencontre Citoyenne',
      date: '25 Avril 2026',
      location: 'La plaine stade de France, Saint-Denis',
      isReadable: true,
      role: 'Participant Actif',
      coverImage: `${import.meta.env.BASE_URL}activity_5.jpg`, // Ta photo du meet-up Civika
      content: "Participation au 5ème Meet-up de l'association CIVIKA, une initiative strictement citoyenne et transpartisane axée sur la responsabilité collective et la contribution de la diaspora au co-développement. La problématique centrale portait sur le rôle du citoyen béninois à l'étranger dans la construction de la nation. Lors des tables rondes, mes propositions se sont concentrées sur l'opportunité de concevoir et déployer une plateforme numérique centralisée répertoriant l'ensemble des associations béninoises existantes en France. L'objectif est de structurer cet écosystème pour permettre à chacun de s'engager de manière fluide et ciblée sur la cause solidaire ou culturelle qui résonne le plus avec ses convictions.",
      tags: ['CIVIKA', 'Engagement Citoyen', 'Diaspora', 'Plateforme Numérique', 'Bénin']
    },
    {
      id: 'graphsummit-paris-2026',
      title: 'GraphSummit Paris 2026 (Neo4j)',
      type: 'Sommet / Conférence',
      date: '14 Avril 2026',
      location: 'Comet Meetings - Bourse (Paris)',
      isReadable: true,
      role: 'Participant & Atelieriste',
      coverImage: `${import.meta.env.BASE_URL}activity_4.jpg`, // Ta photo du sommet Neo4j
      link: 'https://events.neo4j.com/graphsummit-paris-2026',
      content: "Participation au GraphSummit Paris 2026, événement majeur axé sur l'apport des technologies de graphes pour bâtir des systèmes d'IA plus explicables et intelligents (GraphRAG). Lors de la présentation de Baptiste Dupré (Data Scientist chez L'Oréal Groupe) sur leur assistant de connaissances, mon intérêt s'est particulièrement porté sur la problématique de la vérification automatique des graphes de connaissances (Knowledge Graphs) générés par LLM en y appliquant des approches d'IA neuro-symbolique. La journée s'est conclue par un atelier technique immersif (« Hands-On Workshop: Go from Zero to Production with Neo4j, Aura, and AI Agents ») dédié au déploiement en production d'agents IA interconnectés à des bases de graphes.",
      tags: ['Neo4j', 'GraphRAG', 'Neurosymbolic AI', 'Knowledge Graphs', 'AI Agents']
    },
    {
      id: 'devinci-festival-2026',
      title: 'De Vinci Festival 2026',
      type: 'Salon / Démo',
      date: '26 Mars 2026',
      location: 'Pôle Léonard de Vinci — ESILV (La Défense)',
      isReadable: true,
      role: 'Exposant & Développeur Prototype',
      coverImage: `${import.meta.env.BASE_URL}activity_6.jpg`, // Ta photo du stand Pepper
      link: 'https://www.devinci.fr/evenements/devinci-festival/',
      content: "Présentation sur stand d'un prototype robotique basé sur le robot humanoïde Pepper, conçu pour interagir de façon autonome avec les visiteurs lors de salons technologiques et pallier l'indisponibilité ponctuelle des exposants humains. Déployé avec succès lors du festival, le robot remplit trois objectifs clés : interpeller activement les nouveaux arrivants, scanner leurs badges afin de récupérer intelligemment leurs informations professionnelles et académiques en ligne pour mener un échange personnalisé et convivial, et enfin enregistrer ces données en temps réel dans une base de données tout en notifiant les teneurs de stands de la présence de prospects en attente.",
      tags: ['Robotique', 'Robot Pepper', 'HRI', 'ESILV', 'Intégration Logicielle']
    },
    {
      id: 'samovar-phd-day-2026',
      title: '8ème Journée des Doctorants SAMOVAR',
      type: 'Séminaire / Poster',
      date: '19 Février 2026',
      location: 'Télécom SudParis (Évry)',
      isReadable: true,
      role: 'Présentateur Poster',
      coverImage: `${import.meta.env.BASE_URL}activity_7.jpg`, // Ta photo du poster
      link: 'https://samovar.telecom-sudparis.eu/index.php/2026/02/11/journee-doctorants-samovar-samovar-phd-day-2/',
      content: "Participation à la 8ème édition de la Journée des Doctorants (PhD Day) du laboratoire SAMOVAR au bâtiment Étoile. Cet événement annuel rassemble la communauté scientifique du laboratoire afin de favoriser les interactions fertiles entre équipes. J'y ai exposé et soutenu un poster de recherche dédié à mes travaux de thèse. Cette session m'a permis de présenter de façon synthétique les fondements de mon sujet, les verrous scientifiques identifiés ainsi que la feuille de route méthodologique que j'envisage de déployer pour mener à bien mes recherches sur le continuum de calcul.",
      tags: ['SAMOVAR', 'PhD Day', 'Poster', 'Thèse', 'Télécom SudParis']
    },
    {
      id: 'africa-day-2025',
      title: 'AFRICA Day 2025',
      type: 'Conférence / Sommet',
      date: '04 Octobre 2025',
      location: 'Sciences Po (Paris)',
      isReadable: true,
      role: 'Participant',
      coverImage: `${import.meta.env.BASE_URL}activity_8.jpg`, // Assigné selon ta demande
      link: 'https://theafricaday.com/',
      content: "Participation à l'AFRICA Day 2025 au cœur de Sciences Po Paris, un événement d'envergure célébrant l'excellence africaine et réunissant des leaders majeurs des sphères économique, scientifique et politique. Mon intérêt s'est particulièrement porté sur la table ronde intitulée « Can AI really answer African challenges? ». Ce panel de haut niveau, réunissant notamment Karim Beguir (Co-fondateur & CEO d'InstaDeep), le Prof. Frédéric Pascal (Directeur de l'institut DATAIA Paris-Saclay), Anna Martins (Sharp Vision), Franck Kié (Cyber Africa Forum) et Ndidi Okonkwo Nwuneli (CEO de ONE), a permis de débattre des opportunités concrètes, des infrastructures requises et des cadres de régulation liés au déploiement de l'IA sur le continent africain.",
      tags: ['AfricaDay', 'SciencesPo', 'AI', 'InstaDeep', 'DATAIA', 'TechAfrica']
    },
    {
      id: 'rencontre-ces-benin-2025',
      title: 'Rencontre avec le Président du CES du Bénin',
      type: 'Rencontre Citoyenne',
      date: '10 Septembre 2025',
      location: 'CESE de France (Paris)',
      isReadable: true,
      role: 'Participant',
      coverImage: `${import.meta.env.BASE_URL}activity_9.jpg`, // Ta photo de cette rencontre
      content: "Participation à la rencontre d'échange organisée par l'Ambassade du Bénin en France avec Monsieur Conrad Djotohoubo GBAGUIDI, Président du Conseil Économique et Social (CES) du Bénin, dans l'hémicycle du CESE de France. Cette consultation bilatérale visait à présenter les nouvelles orientations stratégiques du CES et à recueillir les impulsions de la diaspora. Lors de la session de dialogue ouvert, j'ai pu échanger directement avec le Président et poser mes questions concernant les perspectives, la sécurité juridique et les leviers d'investissement au Bénin dans le secteur co-existant semi-industriel et semi-artisanal, une composante clé pour l'essor de la production locale.",
      tags: ['CES', 'Bénin', 'Diaspora', 'Investissement', 'Économie']
    },
    {
      id: 'raise-hackathon-2025',
      title: 'RAISE YOUR HACK — Hackathon Officiel RAISE Summit',
      type: 'Hackathon / Compétition',
      date: '08 Juillet 2025',
      location: 'Le Carrousel du Louvre (Paris)',
      isReadable: true,
      role: 'Développeur & Participant Sélectionné',
      coverImage: `${import.meta.env.BASE_URL}activity_10.jpg`, // Ta nouvelle image
      link: 'https://lablab.ai/event/raise-your-hack',
      content: "Participation sur site au Carrousel du Louvre à la phase finale de « RAISE Your Hack », la compétition officielle du RAISE Summit 2025 (organisée par lablab.ai, Meta, Groq, Qualcomm). Au sein de cet événement hybride sélectif, j'ai conçu et implémenté le projet « sentinel.ai », en intégrant l'API d'inférence ultra-rapide de Groq couplée aux LLMs open-source Llama. Ce fut également une opportunité exceptionnelle de mentorat et d'échanges privilégiés avec des leaders de la tech, notamment Aurélien Rodriguez (Director of Foundation Model Training chez Cohere). J'ai pu lui présenter mes axes de recherche et exprimer mon intérêt marqué pour les thématiques d'explicabilité et d'interprétabilité mécanistique des grands modèles de langage.",
      tags: ['RAISE2025', 'Hackathon', 'Groq', 'Llama', 'Cohere', 'Interpretability', 'Louvre']
    },
    {
      id: 'llm-fails-2025',
      title: 'Conférence LLM Fails 2025',
      type: 'Conférence / Recherche',
      date: '09 Avril 2025',
      location: 'Leibniz-Institut für Deutsche Sprache (Mannheim)',
      isReadable: true,
      role: 'Intervenant (Speaker)',
      coverImage: `${import.meta.env.BASE_URL}activity_11.jpg`, // Affecté selon ton choix
      content: "Présentation de nos travaux de recherche intitulés « Reassessing the Role of Prompt Engineering for Small-Scale Language Models » lors de la conférence LLM Fails organisée par le Leibniz-Institut für Deutsche Sprache (IDS) à Mannheim. Cet événement constituait ma toute première conférence scientifique internationale en IA, menée dans le cadre de mon Master en IA en alternance chez Devoteam. Notre intervention s'est structurée autour de trois conclusions clés : la mise au jour de seuils de complexité des prompts déclencheurs de défaillances chez les SLM (Small Language Models), la transparence système accrue offerte par l'étude des échecs de reformulation des requêtes, et la mise en évidence d'une dépendance critique des SLM vis-à-vis des mécanismes de compression de contexte.",
      tags: ['LLMFails', 'IDS', 'Mannheim', 'PromptEngineering', 'SLM', 'Research', 'Devoteam']
    }
  ],
  en: [
    {
      id: 'visite-fudan-2026',
      title: 'Workshop — Fudan University',
      type: 'Workshop',
      date: 'December 28, 2026',
      location: 'Fudan University (Shanghai, China)',
      isReadable: true,
      role: 'Speaker',
      coverImage: `${import.meta.env.BASE_URL}activity 14.JPG`,
      content: "At a workshop held during an academic visit to Fudan University in Shanghai, we presented our research and exchanged ideas with our Chinese counterparts. Our discussions identified common ground between fundamental AI research, agentic systems and Agentic Service Computing, opening up avenues for joint research.",
      link: 'https://www.fudan.edu.cn/en/',
      tags: ['Fudan University', 'Agentic AI', 'Agentic Service Computing', 'Research Collaboration']
    },
    {
      id: 'visite-ices-harbin-2026',
      title: 'Workshop with ICES — HIT',
      type: 'Workshop',
      date: 'December 23, 2026',
      location: 'Harbin Institute of Technology (Harbin, China)',
      isReadable: true,
      role: 'Speaker',
      coverImage: `${import.meta.env.BASE_URL}activity_13.jpg`,
      content: "As part of an academic visit to Harbin Institute of Technology, we attended a workshop with the ICES research team (Intelligent Computing for Enterprises & Services). Presentations of our respective research highlighted common ground between our approaches and opened discussions on future directions in Agentic Service Computing.",
      link: 'https://encs.hit.edu.cn/2021/1224/c14651a267021/page.htm',
      tags: ['Harbin Institute of Technology', 'ICES', 'Agentic Service Computing', 'Research Collaboration']
    },
    {
      id: 'workshop-cugb-beijing-2026',
      title: 'Agentic Service Computing Workshop — CUGB',
      type: 'Workshop',
      date: 'December 22, 2026',
      location: 'China University of Geosciences (Beijing, China)',
      isReadable: true,
      role: 'Speaker',
      coverImage: `${import.meta.env.BASE_URL}activity 12.JPG`,
      content: "During an academic visit to China University of Geosciences (Beijing), we took part in a workshop on Agentic Service Computing. We presented our research while our Chinese colleagues shared their own advances. The fruitful exchanges allowed us to explore future directions in intelligent agent-based service composition and orchestration.",
      link: 'https://www.cugb.edu.cn/xshd/53081.jhtml',
      tags: ['CUGB', 'Agentic Service Computing', 'Service Composition', 'Research Collaboration']
    },
    {
      id: 'workshop-must-2026',
      title: 'MUST Project Workshop (PEPR)',
      type: 'Workshop',
      date: 'June 02, 2026',
      location: 'Télécom SudParis (Palaiseau)',
      isReadable: true,
      role: 'Speaker & Collaborator',
      coverImage: `${import.meta.env.BASE_URL}activity_2.png`,
      content: "Attended the workshop for the national MUST project (PEPR Networks of the Future) focused on end-to-end service management. I presented my research on BPACC (Business Process Aware Computing Continuum), which has been accepted at the IEEE SSE 2026 international conference. The strong interest shown by the community validates our core intuition during the paper's drafting phase! It was also a great opportunity to witness the presentation of a second collaborative work I contributed to within a PhD colleague's thesis, whose paper was accepted at IEEE CLOUD 2026.",
      tags: ['PEPR', 'MUST', 'IEEE SSE', 'IEEE CLOUD', 'BPACC']
    },
    {
      id: 'samdoc-2026', // Même ID qu'en FR
      title: 'SamDoc Seminar',
      type: 'Seminar',
      date: 'May 28, 2026',
      location: 'Télécom SudParis (Evry)',
      isReadable: true,
      role: 'Speaker',
      coverImage: `${import.meta.env.BASE_URL}activity_1.jpg`, // <-- DOIT ÊTRE LA MÊME IMAGE QU'EN FR
      content: "During the 6th session of the SamDoc (SAMOVAR PhD) seminar at Télécom SudParis, I presented my thesis work: 'From Business Needs to Deployment on the Compute Continuum: Automated Translation and Resource Selection'. The talk addressed the significant gap between evolving core business needs and IT services within the complex landscape of public, private, hybrid, edge, and fog computing.",
      link: 'https://samdoc.wp.imt.fr/', // <-- CORRIGÉ : URL pure
      tags: ['PhD', 'Compute Continuum', 'SAMOVAR']
    },
    {
      id: 'seminaire-ali-ouni-2026',
      title: 'AI4SE Seminar — Prof. Ali Ouni',
      type: 'Seminar',
      date: 'May 22, 2026',
      location: 'Télécom SudParis (Evry)',
      isReadable: true,
      role: 'Presenter',
      coverImage: `${import.meta.env.BASE_URL}activity_3.jpg`,
      content: "We welcomed Professor Ali Ouni (ÉTS, University of Quebec) to our laboratory for an inspiring research seminar on AI4SE (AI for Software Engineering). Following his keynote on 'Agentic AI in Software Engineering: From Automation Gains to Reliability Gaps', we engaged in highly productive exchanges alongside our guest, my advisor Walid Gaaloul, and our entire research team regarding agentic AI in Computing Continuum architectures. I had the privilege of presenting my own PhD thesis progress, leading to a valuable methodological recommendation from Prof. Ouni to leverage Instance Space Analysis (ISA) for our combinatorial optimization challenges.",
      tags: ['AI4SE', 'Agentic AI', 'Instance Space Analysis', 'Cloud Computing']
    },
    {
      id: 'meetup-civika-5-2026',
      title: 'CIVIKA Citizen Meet-up (Session #5)',
      type: 'Citizen Meeting',
      date: 'April 25, 2026',
      location: 'La plaine stade de France, Saint-Denis',
      isReadable: true,
      role: 'Active Participant',
      coverImage: `${import.meta.env.BASE_URL}activity_5.jpg`,
      content: "Attended the 5th Meet-up organized by the CIVIKA association, a non-partisan citizen initiative focused on collective responsibility and the diaspora's role in mutual co-development. The core debate explored how Beninese citizens abroad can actively contribute to nation-building. During the roundtables, my proposals centered on designing and launching a centralized digital platform mapping all Beninese associations operating in France. The goal is to structure this ecosystem, making it seamless for diaspora members to engage and commit to the social or cultural causes that best align with their personal values.",
      tags: ['CIVIKA', 'Citizen Engagement', 'Diaspora', 'Digital Platform', 'Benin']
    },
    {
      id: 'graphsummit-paris-2026',
      title: 'GraphSummit Paris 2026 (Neo4j)',
      type: 'Summit / Conference',
      date: 'April 14, 2026',
      location: 'Comet Meetings - Bourse (Paris)',
      isReadable: true,
      role: 'Attendee & Workshop Participant',
      coverImage: `${import.meta.env.BASE_URL}activity_4.jpg`,
      link: 'https://events.neo4j.com/graphsummit-paris-2026',
      content: "Attended GraphSummit Paris 2026, a premiere event focused on leveraging graph intelligence platform to build reliable and explainable GenAI applications (GraphRAG). During Baptiste Dupré's session (Data Scientist at L'Oréal Groupe) on structuring corporate knowledge, I was specifically interested in the automated verification of LLM-generated Knowledge Graphs using neuro-symbolic AI approaches. The summit concluded with an intensive 'Hands-On Workshop: Go from Zero to Production with Neo4j, Aura, and AI Agents' focusing on bringing graph-powered AI agents into active production systems.",
      tags: ['Neo4j', 'GraphRAG', 'Neurosymbolic AI', 'Knowledge Graphs', 'AI Agents']
    },
    {
      id: 'devinci-festival-2026',
      title: 'De Vinci Festival 2026',
      type: 'Exhibition / Demo',
      date: 'March 26, 2026',
      location: 'Pôle Léonard de Vinci — ESILV (La Défense)',
      isReadable: true,
      role: 'Exhibitor & Prototype Developer',
      coverImage: `${import.meta.env.BASE_URL}activity_6.jpg`,
      link: 'https://www.devinci.fr/evenements/devinci-festival/',
      content: "Demonstrated a robotic prototype based on the Pepper humanoid robot at a dedicated booth, designed to autonomously engage with tech exhibition visitors when human hosts are occupied. The system successfully addresses booth overcrowding by catching newcomers' attention, scanning their badges, and conducting real-time web lookups (education, background, company) to tailor a friendly and smart live interaction. It logs all gathered data directly into a database and actively notifies human exhibitors of waiting visitors.",
      tags: ['Robotics', 'Pepper Robot', 'HRI', 'ESILV', 'Software Integration']
    },
    {
      id: 'samovar-phd-day-2026',
      title: '8th SAMOVAR PhD Day',
      type: 'Seminar / Poster',
      date: 'February 19, 2026',
      location: 'Télécom SudParis (Evry)',
      isReadable: true,
      role: 'Poster Presenter',
      coverImage: `${import.meta.env.BASE_URL}activity_7.jpg`,
      link: 'https://samovar.telecom-sudparis.eu/index.php/2026/02/11/journee-doctorants-samovar-samovar-phd-day-2/',
      content: "Attended the 8th edition of the SAMOVAR PhD Day at the Étoile building, an annual landmark event bringing together around thirty doctoral students from across all research teams to foster collaborative networks. I presented a scientific poster outlining my PhD thesis topic, its core objectives, and the structured methodological roadmap I plan to follow to carry out my research on the compute continuum. The day provided a fantastic platform for fruitful discussions with the faculty jury and networking with fellow young researchers.",
      tags: ['SAMOVAR', 'PhD Day', 'Poster', 'PhD Thesis', 'Telecom SudParis']
    },
    {
      id: 'africa-day-2025',
      title: 'AFRICA Day 2025',
      type: 'Conference / Summit',
      date: 'October 04, 2025',
      location: 'Sciences Po (Paris)',
      isReadable: true,
      role: 'Attendee',
      coverImage: `${import.meta.env.BASE_URL}activity_8.jpg`,
      link: 'https://theafricaday.com/',
      content: "Attended AFRICA Day 2025 at Sciences Po Paris, a premiere event celebrating African excellence and gathering prominent leaders from economic, scientific, and political spheres. I specifically focused on the panel discussion 'Can AI really answer African challenges?'. This high-level talk, featuring Karim Beguir (Co-founder & CEO of InstaDeep), Prof. Frédéric Pascal (Director of the DATAIA Institute at Paris-Saclay), Anna Martins (Sharp Vision), Franck Kié (Cyber Africa Forum), and Ndidi Okonkwo Nwuneli (CEO of ONE), offered deep insights into the concrete opportunities, infrastructure requirements, and regulatory frameworks necessary for AI deployment across the African continent.",
      tags: ['AfricaDay', 'SciencesPo', 'AI', 'InstaDeep', 'DATAIA', 'TechAfrica']
    },
    {
      id: 'rencontre-ces-benin-2025',
      title: 'Meeting with the President of the CES of Benin',
      type: 'Citizen Meeting',
      date: 'September 10, 2025',
      location: 'CESE de France (Paris)',
      isReadable: true,
      role: 'Attendee',
      coverImage: `${import.meta.env.BASE_URL}activity_9.jpg`,
      content: "Attended the citizen dialogue organized in Paris by the Embassy of Benin in France featuring Mr. Conrad Djotohoubo GBAGUIDI, President of the Economic and Social Council (CES) of Benin, held at the Economic, Social and Environmental Council (CESE) of France. This diaspora consultation focused on showcasing the institution's newly defined missions and collecting community expectations. During the Q&A session, I had the opportunity to personally engage with the President, raising key questions regarding investment frameworks and strategic opportunities in Benin, specifically focusing on the co-existing semi-industrial and semi-artisanal sectors as crucial drivers for national local production.",
      tags: ['CES', 'Benin', 'Diaspora', 'Investment', 'Economy']
    },
    {
      id: 'raise-hackathon-2025',
      title: 'RAISE YOUR HACK — Official Hackathon of RAISE Summit',
      type: 'Hackathon / Competition',
      date: 'July 08, 2025',
      location: 'Le Carrousel du Louvre (Paris)',
      isReadable: true,
      role: 'Selected On-site Participant & Developer',
      coverImage: `${import.meta.env.BASE_URL}activity_10.jpg`,
      link: 'https://lablab.ai/event/raise-your-hack',
      content: "Participated on-site at Le Carrousel du Louvre in the final stages of 'RAISE Your Hack', the official hackathon of the RAISE Summit 2025 (hosted by lablab.ai, Meta, Groq, Qualcomm). During this highly selective hybrid event, I designed and built the project 'sentinel.ai' matching core technical requirements by integrating Groq's ultra-fast inference API with Meta's open-source Llama models. The hackathon also provided an incredible venue for top-tier mentorship and elite networking, allowing me to meet industry leaders including Aurélien Rodriguez (Director of Foundation Model Training at Cohere) to discuss my core research interests in LLM explainability and mechanistic interpretability.",
      tags: ['RAISE2025', 'Hackathon', 'Groq', 'Llama', 'Cohere', 'Interpretability', 'Louvre']
    },
    {
      id: 'llm-fails-2025',
      title: 'LLM Fails Conference 2025',
      type: 'Conference / Research',
      date: 'April 09, 2025',
      location: 'Leibniz-Institut für Deutsche Sprache (Mannheim)',
      isReadable: true,
      role: 'Speaker',
      coverImage: `${import.meta.env.BASE_URL}activity_11.jpg`,
      content: "I had the pleasure of presenting the results of our research on 'Reassessing the Role of Prompt Engineering for Small-Scale Language Models' at the LLM Fails conference hosted by the Leibniz-Institut für Deutsche Sprache (IDS) in Mannheim. This marked my very first scientific conference in AI, under the scope of my AI Master's degree in apprenticeship at Devoteam. Our presentation focused on three key findings: how model failures reveal prompt complexity thresholds for SLMs (Small Language Models), how prompt reformulation failures can actually improve system transparency, and how SLM failure highlights a critical structural dependency on context compression.",
      tags: ['LLMFails', 'IDS', 'Mannheim', 'PromptEngineering', 'SLM', 'Research', 'Devoteam']
    }
  ]
};
