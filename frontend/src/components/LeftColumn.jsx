import { useState } from 'react'
import { translations } from '../translations' // Importation du fichier global

export default function LeftColumn({ language, setLanguage }) {
  const [checkedSkills, setCheckedSkills] = useState({})

  // Raccourci vers les traductions de la colonne gauche
  const text = translations[language].left

  // Liste des compétences avec bascule linguistique intégrée pour les intitulés traduits
  const allSkills = [
    { name: 'Python (PyTorch, Scikit-Learn)', cat: 'Software Engineering' },
    { name: language === 'fr' ? 'IA Générative (LLM, RAG, GAN)' : 'Generative AI (LLM, RAG, GAN)', cat: 'Intelligence Artificielle' },
    { name: 'Machine Learning & Deep Learning', cat: 'Intelligence Artificielle' },
    { name: 'LangChain & LangGraph', cat: 'Intelligence Artificielle' },
    { name: language === 'fr' ? 'Analyse Statistique Avancée' : 'Advanced Statistical Analysis', cat: 'Intelligence Artificielle' },
    { name: 'Docker & Kubernetes (KubeEdge)', cat: 'DevOps MLOps' },
    { name: 'Terraform & Ansible', cat: 'DevOps MLOps' },
    { name: 'AWS & GCP', cat: 'DevOps MLOps' },
    { name: language === 'fr' ? 'FastAPI & Architecture Microservices' : 'FastAPI & Microservices Architecture', cat: 'Software Engineering' },
    { name: 'SQL, Neo4j & Vector DB', cat: 'Software Engineering' },
    { name: language === 'fr' ? 'Gestion de projet Agile (IMPACT)' : 'Agile Project Management (IMPACT)', cat: 'Gestion de projet' },
    { name: language === 'fr' ? 'Modélisation BPMN' : 'BPMN Modeling', cat: 'Processus métiers' },
    { name: 'Ontologies (OWL)', cat: 'Processus métiers' },
    { name: language === 'fr' ? 'Robotique basée sur le Cloud (Pepper, SO-ARM100)' : 'Cloud-based Robotics (Pepper, SO-ARM100)', cat: 'Robotique' },
    { name: language === 'fr' ? 'Ollama & Optimisation de SLM' : 'Ollama & SLM Optimization', cat: 'Intelligence Artificielle' },
  ]

  const toggleSkill = (name) => {
    setCheckedSkills(prev => ({ ...prev, [name]: !prev[name] }))
  }

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', height: '100%', overflow: 'hidden', boxSizing: 'border-box', paddingTop: '6px' }}>
        
        {/* 🌐 Sélecteur de Langue Desktop */}
        <div style={{ display: 'flex', gap: '4px', alignSelf: 'flex-start', border: '2px solid #000', borderRadius: '20px', padding: '2px', background: '#fff', flexShrink: 0 }}>
          <button 
            onClick={() => setLanguage('fr')}
            style={{ padding: '4px 10px', border: 'none', borderRadius: '16px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', background: language === 'fr' ? '#000' : 'transparent', color: language === 'fr' ? '#fff' : '#000', transition: 'all 0.15s' }}
          >
            FR
          </button>
          <button 
            onClick={() => setLanguage('en')}
            style={{ padding: '4px 10px', border: 'none', borderRadius: '16px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', background: language === 'en' ? '#000' : 'transparent', color: language === 'en' ? '#fff' : '#000', transition: 'all 0.15s' }}
          >
            EN
          </button>
        </div>

        {/* 1. Icônes sociales avec vrais liens */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/elimane1100/" target="_blank" rel="noopener noreferrer"
            style={{ width: '32px', height: '32px', background: '#0077b5', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', textDecoration: 'none' }}
          >
            in
          </a>
          
          {/* GitHub */}
          <a 
            href="https://github.com/Elimane0800" target="_blank" rel="noopener noreferrer"
            style={{ width: '32px', height: '32px', background: '#181717', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', textDecoration: 'none' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>

          {/* DBLP */}
          <a 
            href="https://dblp.org/pid/424/5098.html" target="_blank" rel="noopener noreferrer"
            aria-label="DBLP" title="DBLP"
            style={{ width: '32px', height: '32px', background: '#0a0a0a', border: '1px solid #333', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', overflow: 'hidden', textDecoration: 'none' }}
          >
            <span style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '-0.5px' }}>dblp</span>
          </a>

          {/* Instagram */}
          <a 
            href="https://www.instagram.com/yassine_elimane/" target="_blank" rel="noopener noreferrer"
            style={{ width: '32px', height: '32px', background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', textDecoration: 'none' }}
          >
            <div style={{ width: '16px', height: '16px', border: '2px solid white', borderRadius: '4px' }}></div>
          </a>

          {/* Contact par e-mail */}
          <a
            href="mailto:elimane.seidou@ip-paris.fr"
            aria-label={text.contactLabel}
            style={{ width: '32px', height: '32px', border: '2px solid black', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'transparent', padding: 0, textDecoration: 'none', color: '#000', boxSizing: 'border-box' }}
          >
            ✉️
          </a>
        </div>

        <a href="mailto:elimane.seidou@ip-paris.fr" style={{ color: '#000', fontSize: '13px', fontWeight: 'bold', overflowWrap: 'anywhere' }}>
          elimane.seidou@ip-paris.fr
        </a>

        {/* 2. Titres (Traduits globalement) */}
        <div style={{ paddingTop: '4px' }}>
          <h1 style={{ fontSize: '40px', fontWeight: '900', margin: '0', lineHeight: '1.15', letterSpacing: '-1.5px' }}>
            {text.phd}
          </h1>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold', margin: '4px 0 12px 0', lineHeight: '1.2' }}>
            Institut Polytechnique<br /><span style={{ whiteSpace: 'nowrap' }}>de Paris</span><br />
            <span style={{ color: '#F8485E' }}>Devoteam</span>
          </h2>
        </div>

        {/* 3. Domaines (Traduits globalement) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {text.domains.map((domain, i) => (
            <div key={i} style={{ fontWeight: 'bold', fontSize: '15px' }}>{domain}</div>
          ))}
        </div>

        {/* 4. Compétences Section */}
        <div 
          style={{ marginTop: '5px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
        >
          <h3 style={{ fontSize: '19px', fontWeight: 'normal', marginBottom: '8px' }}>
            {text.skillsTitle}
          </h3>

          {/* Liste des competences -- flex:1 + minHeight:0 au lieu d'un maxHeight fixe en px,
              pour qu'elle occupe tout l'espace vertical disponible et s'adapte a la taille de
              l'ecran (meme logique que la liste des evenements, qui elle s'adaptait deja
              correctement). Un maxHeight fixe restait cale sur la taille d'un petit ecran et ne
              grandissait jamais sur un ecran plus grand. */}
          <div className="skills-scroll-container" style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, minHeight: 0, overflowY: 'auto' }}>
            {allSkills.map((skill) => (
              <div 
                key={skill.name} 
                onClick={() => toggleSkill(skill.name)}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}
              >
                <div style={{ 
                  width: '14px', height: '14px', border: '2px solid black', flexShrink: 0, marginTop: '4px',
                  background: checkedSkills[skill.name] ? 'black' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px'
                }}>
                  {checkedSkills[skill.name] && '✓'}
                </div>
                <span style={{ fontSize: '15px', fontWeight: checkedSkills[skill.name] ? 'bold' : '500' }}>
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .skills-scroll-container::-webkit-scrollbar { width: 6px; }
          .skills-scroll-container::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        `}</style>
      </div>
    </>
  )
}
