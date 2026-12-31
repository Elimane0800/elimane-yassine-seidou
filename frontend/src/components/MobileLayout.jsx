import { useState, useEffect } from 'react'
import { translations } from '../translations'
import ResearchDashboard from './ResearchDashboard'
import LegalFooterLinks from './LegalFooterLinks'

export default function MobileLayout({ activeSection, onNavigate, renderContent, language, setLanguage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showSocials, setShowSocials] = useState(false)
  const [isCVOpen, setIsCVOpen] = useState(false) // <-- NOUVEL ÉTAT POUR LE LECTEUR PDF
  const [coverIndex, setCoverIndex] = useState(1)

  const tickerTags = [
    'IA Neurosymbolique', 'Software Engineering',
    'Computing Continuum', 'Machine Learning',
    'Deep Learning', 'Cloud-Edge-IoT', 'NLP', 'FastAPI',
  ]

  const text = translations[language].mobile

  useEffect(() => {
    if (activeSection !== 'home') return;
    const interval = setInterval(() => {
      setCoverIndex(prev => prev >= 5 ? 1 : prev + 1)
    }, 3000)
    return () => clearInterval(interval)
  }, [activeSection])

  const menuBtnStyle = {
    width: '100%', padding: '16px 20px', textAlign: 'left', 
    background: '#fff', border: '2px solid #000', borderRadius: '12px', 
    fontSize: '16px', fontWeight: '900', cursor: 'pointer',
    boxShadow: '4px 4px 0 #000', marginBottom: '12px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
  }

  const handleNavigation = (sectionId) => {
    onNavigate(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', boxSizing: 'border-box', position: 'relative', overflow: 'hidden', background: '#fff' }}>
      
      {/* 1. Menu Burger */}
      <button onClick={() => setIsMenuOpen(true)} style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100, background: '#fff', border: '2px solid #000', borderRadius: '8px', fontSize: '24px', cursor: 'pointer', padding: '4px 10px', color: '#000', boxShadow: '2px 2px 0 #000' }}>
        ☰
      </button>

      {/* 🌐 Sélecteur de Langue */}
      <div style={{ position: 'absolute', top: '22px', right: '20px', zIndex: 100, display: 'flex', gap: '2px', border: '2px solid #000', borderRadius: '20px', padding: '2px', background: '#fff' }}>
        <button onClick={() => setLanguage('fr')} style={{ padding: '4px 8px', border: 'none', borderRadius: '16px', fontSize: '10px', fontWeight: '900', cursor: 'pointer', background: language === 'fr' ? '#000' : 'transparent', color: language === 'fr' ? '#fff' : '#000', transition: 'all 0.15s' }}>FR</button>
        <button onClick={() => setLanguage('en')} style={{ padding: '4px 8px', border: 'none', borderRadius: '16px', fontSize: '10px', fontWeight: '900', cursor: 'pointer', background: language === 'en' ? '#000' : 'transparent', color: language === 'en' ? '#fff' : '#000', transition: 'all 0.15s' }}>EN</button>
      </div>

      {/* 2. Contenu Dynamique */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', paddingTop: activeSection === 'home' ? '0' : '70px' }}>
        {activeSection === 'home' ? (
          <div style={{ display: 'flex', flexDirection: 'column', padding: '20px' }}>
            
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', marginTop: '60px', width: '100%' }}>
              <div style={{ position: 'absolute', bottom: '50%', left: '50%', transform: 'translateX(-50%)', width: '100vw', height: '100%', zIndex: 0, overflow: 'hidden' }}>
                <img key={coverIndex} src={`${import.meta.env.BASE_URL}covers_${coverIndex}.jpg`} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => e.target.style.display = 'none'} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} />
              </div>
              <img src={`${import.meta.env.BASE_URL}A.png`} alt="Avatar Elimane" style={{ width: '250px', height: '250px', objectFit: 'contain', zIndex: 1, position: 'relative' }} />
            </div>

            <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '900', color: '#000', textAlign: 'center', letterSpacing: '-1px', lineHeight: '1.1', marginTop: '15px' }}>
              Elimane Yassine SEIDOU
            </div>

            <div style={{ width: '100%', overflow: 'hidden', padding: '12px 0', borderTop: '2px solid #000', borderBottom: '2px solid #000', margin: '20px 0', flexShrink: 0, WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
              <div style={{ display: 'flex', width: 'max-content', animation: 'ticker 25s linear infinite' }}>
                {[0, 1].map((i) => (
                  <span key={i} style={{ display: 'flex', gap: '30px', paddingRight: '30px' }}>
                    {tickerTags.map((tag, idx) => (
                      <span key={idx} style={{ fontSize: '13px', fontWeight: 'bold', color: '#000', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>{tag} <span style={{ marginLeft: '15px' }}>/</span></span>
                    ))}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '80px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: '900', color: 'black', margin: 0, textAlign: 'center', lineHeight: '1.3' }}>
                {text.thesisHeader}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 'bold', lineHeight: '1.6', color: 'black', margin: 0, textAlign: 'justify' }}>
                {text.introText}
                <br /><br />
                {text.ctaText}
              </p>
              <a href="mailto:elimane.seidou@ip-paris.fr" style={{ color: '#000', fontWeight: 'bold', textAlign: 'center', overflowWrap: 'anywhere' }}>
                elimane.seidou@ip-paris.fr
              </a>
              <ResearchDashboard language={language} />
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {renderContent()}
          </div>
        )}
      </div>

      <footer style={{ borderTop: '1px solid #e0e0e0', padding: '10px 15px', display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
        <LegalFooterLinks language={language} activeSection={activeSection} onNavigate={onNavigate} />
      </footer>

      {/* PDF VIEWER POUR MOBILE */}
      {isCVOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#fff', zIndex: 10000, display: 'flex', flexDirection: 'column' }}>
          {/* En-tête du PDF Viewer */}
          <div style={{ padding: '15px 20px', borderBottom: '3px solid #000', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f5f5f5' }}>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '900', letterSpacing: '-0.5px' }}>
              {language === 'fr' ? 'Mon CV' : 'My Resume'}
            </h2>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              {/* Bouton de secours pour télécharger */}
              <a href={`${import.meta.env.BASE_URL}cv.pdf`} download="CV_Elimane.pdf" style={{ color: '#000', fontWeight: 'bold', textDecoration: 'none', border: '2px solid #000', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                {language === 'fr' ? 'Télécharger' : 'Download'}
              </a>
              {/* Bouton fermer */}
              <button onClick={() => setIsCVOpen(false)} style={{ background: '#000', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            </div>
          </div>
          
          {/* Zone d'affichage du PDF */}
          <div style={{ flex: 1, background: '#e0e0e0', overflow: 'hidden' }}>
            <object data={`${import.meta.env.BASE_URL}cv.pdf`} type="application/pdf" width="100%" height="100%" style={{ display: 'block' }}>
              {/* Fallback si le navigateur mobile ne supporte pas l'affichage direct */}
              <div style={{ padding: '40px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '50px' }}>📄</span>
                <p style={{ fontFamily: 'var(--font-body)', fontWeight: 'bold', fontSize: '15px', color: '#333' }}>
                  {language === 'fr' ? "L'aperçu direct est bloqué par ce navigateur." : "Direct preview is blocked by this browser."}
                </p>
                <a href={`${import.meta.env.BASE_URL}cv.pdf`} download="CV_Elimane.pdf" style={{ display: 'inline-block', marginTop: '10px', padding: '12px 20px', background: '#000', color: '#fff', textDecoration: 'none', fontWeight: 'bold', borderRadius: '8px', border: '2px solid #000' }}>
                  {language === 'fr' ? "Télécharger le CV au format PDF" : "Download Resume as PDF"}
                </a>
              </div>
            </object>
          </div>
        </div>
      )}

      {/* ==== MENU PRINCIPAL MOBILE ==== */}
      {isMenuOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#fff', zIndex: 9999, padding: '20px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '3px solid #000', paddingBottom: '15px', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>{text.menuTitle}</h2>
            <button onClick={() => setIsMenuOpen(false)} style={{ width: '40px', height: '40px', background: '#000', color: '#fff', border: 'none', borderRadius: '50%', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer' }}>✕</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '40px' }}>
            <button style={menuBtnStyle} onClick={() => handleNavigation('home')}>{text.navHome}</button>
            <button style={menuBtnStyle} onClick={() => handleNavigation('parcours')}>{text.navBackground}</button>
            <button style={menuBtnStyle} onClick={() => handleNavigation('experiences')}>{text.navExp}</button>
            <button style={menuBtnStyle} onClick={() => handleNavigation('articles')}>{text.navArticles}</button>
            <button style={menuBtnStyle} onClick={() => handleNavigation('projets')}>{text.navProjects}</button>

            {/* Accordéon Profils Publics */}
            <div style={{ marginTop: '10px' }}>
              <button onClick={() => setShowSocials(!showSocials)} style={{...menuBtnStyle, background: showSocials ? '#f5f5f5' : '#fff'}}>
                <span>{text.navSocials}</span>
                <span>{showSocials ? '▲' : '▼'}</span>
              </button>
              {showSocials && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 0 16px 16px', borderLeft: '3px solid #000', marginLeft: '16px', marginBottom: '12px' }}>
                  <a href="https://www.linkedin.com/in/elimane1100/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', fontWeight: 'bold', color: '#000', textDecoration: 'none' }}>→ LinkedIn</a>
                  <a href="https://github.com/Elimane0800" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', fontWeight: 'bold', color: '#000', textDecoration: 'none' }}>→ GitHub</a>
                  <a href="https://dblp.org/pid/424/5098.html" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', fontWeight: 'bold', color: '#000', textDecoration: 'none' }}>→ DBLP</a>
                  <a href="https://www.instagram.com/yassine_elimane/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', fontWeight: 'bold', color: '#000', textDecoration: 'none' }}>→ Instagram</a>
                </div>
              )}
            </div>

            <a style={{...menuBtnStyle, background: '#000', color: '#fff', boxSizing: 'border-box', textDecoration: 'none'}} onClick={() => setIsMenuOpen(false)} href="mailto:elimane.seidou@ip-paris.fr">{text.navContact}</a>
            
            {/* BOUTON CV MODIFIÉ QUI OUVRE LE LECTEUR PDF */}
            <button style={menuBtnStyle} onClick={() => { setIsCVOpen(true); setIsMenuOpen(false) }}>{text.navCV}</button>
          </div>
        </div>
      )}

      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  )
}
