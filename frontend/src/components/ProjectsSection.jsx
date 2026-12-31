import { useState, useEffect } from 'react'
import { translations } from '../translations' // Importation globale

/* ── Navigation flottante localisée ── */
function FloatingNav({ onNavigate, currentSection, language }) {
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const text = translations[language].projectsSection
  const navItems = translations[language].academic.navSections

  useEffect(() => {
    const container = document.getElementById('projects-scroll-container')
    if (!container) return
    const handleScroll = () => setShowScrollTop(container.scrollTop > 150)
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    const container = document.getElementById('projects-scroll-container')
    if (container) container.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{
      position: 'sticky', top: '10px', zIndex: 50,
      display: 'flex', justifyContent: 'flex-end', gap: '8px',
      marginBottom: '12px', pointerEvents: 'none',
    }}>
      <div style={{ display: 'flex', gap: '8px', pointerEvents: 'all' }}>
        {showScrollTop && (
          <button onClick={scrollToTop} title={text.scrollTopTitle} style={{
            width: '36px', height: '36px', border: '2px solid #000',
            borderRadius: '50%', background: '#fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}>↑</button>
        )}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setNavOpen(o => !o)} title={text.navDropdownTitle} style={{
            width: '36px', height: '36px', border: '2px solid #000',
            borderRadius: '50%', background: navOpen ? '#000' : '#fff',
            color: navOpen ? '#fff' : '#000', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}>≡</button>
          {navOpen && (
            <div style={{
              position: 'absolute', top: '44px', right: 0,
              background: '#fff', border: '2px solid #000', borderRadius: '12px',
              overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              minWidth: '240px', zIndex: 200,
            }}>
              {navItems.map(sec => (
                <button key={sec.id} onClick={() => { onNavigate(sec.id); setNavOpen(false) }} style={{
                  width: '100%', padding: '11px 16px', textAlign: 'left',
                  border: 'none', background: sec.id === currentSection ? '#000' : 'transparent',
                  color: sec.id === currentSection ? '#fff' : '#000',
                  fontSize: '13px', fontWeight: 'bold', cursor: 'pointer',
                  borderBottom: '1px solid #eee', transition: 'background 0.15s',
                }}>{sec.label}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProjectsSection({ onNavigate, language }) {
  const text = translations[language].projectsSection

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', width: '100%',
      overflow: 'hidden', boxSizing: 'border-box',
      padding: '10px 10px 0 10px',
    }}>
      <FloatingNav onNavigate={onNavigate} currentSection="projets" language={language} />

      <div
        id="projects-scroll-container"
        style={{ flex: 1, overflowY: 'auto', paddingRight: '6px', paddingBottom: '20px' }}
      >
        {/* ── Titre ── */}
        <div style={{ borderBottom: '3px solid #000', paddingBottom: '12px', marginBottom: '28px' }}>
          <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>
            {text.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#555', margin: '6px 0 0 0', fontWeight: '500' }}>
            {text.subtitle}
          </p>
        </div>

        {/* ── Blocs Projets ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {text.projects.map((proj, i) => (
            <div key={i} 
              style={{
                border: '2px solid #000', borderRadius: '14px',
                padding: '18px 20px', background: '#fff',
                transition: 'box-shadow 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
              onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: '800', color: '#666', letterSpacing: '0.5px' }}>
                  {proj.date}
                </span>
              </div>

              <div style={{ fontSize: '18px', fontWeight: '900', marginBottom: '6px', lineHeight: '1.2' }}>
                {proj.title}
              </div>

              <div style={{ fontSize: '12px', color: '#000', marginBottom: '12px', fontWeight: '700' }}>
                📍 {proj.context} <span style={{ color: '#aaa', margin: '0 6px' }}>|</span> 👤 {proj.role}
              </div>

              <div style={{ fontSize: '13px', color: '#333', lineHeight: '1.5', marginBottom: '16px' }}>
                {proj.description}
              </div>

              {/* Stack Technique */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {proj.techs.map((tech, j) => (
                  <span key={j} style={{
                    fontSize: '10px', fontWeight: '800', padding: '4px 10px',
                    border: '1.5px solid #000', borderRadius: '20px',
                    background: '#f9f9f9', color: '#000'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

              {proj.link && (
                <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{
                  fontSize: '12px', fontWeight: '700', color: '#000', 
                  textDecoration: 'underline', display: 'inline-block'
                }}>
                  {text.viewProject}
                </a>
              )}
            </div>
          ))}
        </div>

        <style>{`
          #projects-scroll-container::-webkit-scrollbar { width: 5px; }
          #projects-scroll-container::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        `}</style>
      </div>
    </div>
  )
}