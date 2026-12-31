import { useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import LeftColumn from '../components/LeftColumn'
import CenterColumn from '../components/CenterColumn'
import RightColumn from '../components/RightColumn'
import AcademicSection from '../components/AcademicSection'
import ExperienceSection from '../components/ExperienceSection'
import ArticlesSection from '../components/ArticlesSection'
import ProjectsSection from '../components/ProjectsSection'
import MobileLayout from '../components/MobileLayout'
import ActivityModal from '../components/ActivityModal' // <-- Ajout de la modale d'activités
import LegalNoticeSection from '../components/LegalNoticeSection'
import LegalFooterLinks from '../components/LegalFooterLinks'
import { translations } from '../translations'

const SECTIONS = {
  home: 'home',
  parcours: 'parcours',
  experiences: 'experiences',
  articles: 'articles',
  projets: 'projets',
  privacy: 'privacy',
  legal: 'legal',
}

const NOTICE_SECTIONS = new Set([SECTIONS.privacy, SECTIONS.legal])

export default function HomePage() {
  const isDesktop = useMediaQuery('(min-width: 1100px)')

  // 🌐 Gestion globale de la langue ('fr' ou 'en')
  const [language, setLanguage] = useState('fr')

  const [activeSection, setActiveSection] = useState(SECTIONS.home)
  const [animating, setAnimating] = useState(false)
  const [displayedSection, setDisplayedSection] = useState(SECTIONS.home)
  const [noticeReturnSection, setNoticeReturnSection] = useState(SECTIONS.home)

  const [selectedActivity, setSelectedActivity] = useState(null)

  // Raccourci vers les traductions du footer
  const text = translations[language].footer

  const navigateTo = (sectionId) => {
    if (sectionId === activeSection || animating) return
    if (NOTICE_SECTIONS.has(sectionId)) {
      setNoticeReturnSection(NOTICE_SECTIONS.has(activeSection) ? SECTIONS.home : activeSection)
    }
    setAnimating(true)

    setTimeout(() => {
      setDisplayedSection(sectionId)
      setActiveSection(sectionId)

      setTimeout(() => {
        setAnimating(false)
      }, 50)
    }, 320)
  }

  const renderCenterContent = () => {
    switch (displayedSection) {
      case SECTIONS.parcours:
        return <AcademicSection onNavigate={navigateTo} language={language} />
      case SECTIONS.experiences:
        return <ExperienceSection onNavigate={navigateTo} language={language} />
      case SECTIONS.articles:
        return <ArticlesSection onNavigate={navigateTo} language={language} />
      case SECTIONS.projets:
        return <ProjectsSection onNavigate={navigateTo} language={language} />
      case SECTIONS.privacy:
      case SECTIONS.legal:
        return <LegalNoticeSection section={displayedSection} language={language} onClose={() => navigateTo(noticeReturnSection)} />
      default:
        return <CenterColumn onNavigate={navigateTo} language={language} />
    }
  }

  // ==== RENDU MOBILE ====
  if (!isDesktop) {
    return (
      <MobileLayout 
        activeSection={activeSection} 
        onNavigate={navigateTo} 
        renderContent={renderCenterContent}
        language={language}
        setLanguage={setLanguage}
        onActivityClick={setSelectedActivity} // Transmis au cas où l'historique est affiché sur mobile
      />
    )
  }

  // ==== RENDU DESKTOP ====
  return (
    <div style={{
      height: '100vh', width: '100vw', overflow: 'hidden', background: '#ffffff',
      display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '280px minmax(0, 1fr) 280px', gridTemplateRows: '1fr',
        gap: '30px', width: '100%', maxWidth: '1200px', flex: 1, minHeight: 0,
        padding: '40px 20px 0 20px', boxSizing: 'border-box', alignItems: 'stretch',
      }}>
        <div style={{ overflowX: 'visible', overflowY: 'hidden', height: '100%', minHeight: 0 }}>
          <LeftColumn language={language} setLanguage={setLanguage} />
        </div>

        <div style={{ overflow: 'hidden', position: 'relative', height: '100%', minHeight: 0 }}>
          <div key={displayedSection} style={{
            height: '100%', width: '100%',
            animation: animating
              ? 'slideOutUp 0.32s cubic-bezier(0.55, 0, 1, 0.45) forwards'
              : 'slideInFromBottom 0.38s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}>
            {renderCenterContent()}
          </div>
        </div>

        <div style={{ overflow: 'hidden', height: '100%', minHeight: 0 }}>
          <RightColumn
            language={language}
            onActivityClick={setSelectedActivity} // <-- NOUVEAU : On transmet la fonction à la colonne de droite
          />
        </div>
      </div>

      <footer style={{
        width: '100%', maxWidth: '1200px', padding: '10px 20px', boxSizing: 'border-box',
        borderTop: '1px solid #e0e0e0', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexShrink: 0, flexWrap: 'wrap', gap: '8px',
      }}>
        <span style={{ fontSize: '11px', color: '#777', fontWeight: '500' }}>
          {text.rights}
        </span>
        <LegalFooterLinks language={language} activeSection={activeSection} onNavigate={navigateTo} />
      </footer>

      {/* 🚀 MODALE DES ACTIVITÉS */}
      {selectedActivity && (
        <ActivityModal 
          activity={selectedActivity} 
          language={language} 
          onClose={() => setSelectedActivity(null)} 
        />
      )}
      
      <style>{`
        @keyframes slideOutUp { from { transform: translateY(0); opacity: 1; } to { transform: translateY(-60px); opacity: 0; } }
        @keyframes slideInFromBottom { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  )
}
