import { useState, useEffect } from 'react'
import { translations } from '../translations' // Importation globale
import InstitutionLogo from './InstitutionLogo'

/* ── Navigation flottante localisée ── */
function FloatingNav({ onNavigate, currentSection, language }) {
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const text = translations[language].experiencesSection
  const navItems = translations[language].academic.navSections

  useEffect(() => {
    const container = document.getElementById('experience-scroll-container')
    if (!container) return
    const handleScroll = () => setShowScrollTop(container.scrollTop > 150)
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    const container = document.getElementById('experience-scroll-container')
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

/* ── Bloc Entreprise ── */
function EntrepriseBloc({ entreprise }) {
  return (
    <div
      style={{ marginBottom: '28px' }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        marginBottom: '14px', paddingBottom: '10px',
        borderBottom: '2px solid #000',
      }}>
        <InstitutionLogo logo={entreprise.logo} label={entreprise.nom} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '18px', fontWeight: '900', letterSpacing: '-0.3px' }}>
            {entreprise.nom}
          </div>
          <div style={{ fontSize: '12px', color: '#555', fontWeight: '500' }}>
            {entreprise.secteur}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {entreprise.postes.map((poste, i) => (
          <div key={i} style={{
            border: '2px solid #000', borderRadius: '14px',
            padding: '18px 20px', background: '#fff',
            transition: 'box-shadow 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#666', letterSpacing: '0.4px' }}>
                {poste.periode}
              </span>
              <span style={{ fontSize: '11px', color: '#888' }}>📍 {poste.lieu}</span>
            </div>

            <div style={{ fontSize: '15px', fontWeight: '900', marginBottom: '4px', lineHeight: '1.3' }}>
              {poste.titre}
            </div>

            {(poste.departement || poste.equipe) && (
              <div style={{ fontSize: '11px', color: '#666', marginBottom: '10px', fontWeight: '500' }}>
                {[poste.departement, poste.equipe].filter(Boolean).join(' · ')}
              </div>
            )}

            {poste.missions && poste.missions.length > 0 && (
              <div style={{ marginBottom: '10px' }}>
                {poste.missions.map((m, j) => (
                  <div key={j} style={{
                    display: 'flex', gap: '8px', marginBottom: '5px',
                    fontSize: '12px', lineHeight: '1.5', color: '#222',
                  }}>
                    <span style={{ flexShrink: 0, marginTop: '1px' }}>▸</span>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            )}

            {poste.competences && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
                {poste.competences.map((c, k) => (
                  <span key={k} style={{
                    fontSize: '10px', fontWeight: '700', padding: '3px 8px',
                    border: '1.5px solid #000', borderRadius: '20px',
                    background: '#f9f9f9',
                  }}>{c}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Bloc Association ── */
function AssociationBloc({ asso }) {
  return (
    <div
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '4px 4px 0 #000' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}
      style={{
        border: '2px solid #000', borderRadius: '14px',
        padding: '18px 20px', background: '#fff',
        marginBottom: '14px', transition: 'box-shadow 0.2s',
        display: 'flex', gap: '14px', alignItems: 'flex-start',
      }}
    >
      <InstitutionLogo logo={asso.logo} label={asso.organisation} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ fontSize: '15px', fontWeight: '900', lineHeight: '1.3', marginBottom: '2px' }}>
            {asso.organisation}
          </div>
        </div>

        <div style={{ fontSize: '13px', fontWeight: '700', color: '#333', marginBottom: '3px' }}>
          {asso.role}
        </div>

        <div style={{ display: 'flex', gap: '10px', fontSize: '11px', color: '#777', marginBottom: '6px', flexWrap: 'wrap' }}>
          <span>🗓 {asso.periode}</span>
          {asso.domaine && <span>· {asso.domaine}</span>}
        </div>

        {asso.description && (
          <div style={{ fontSize: '12px', color: '#444', lineHeight: '1.5' }}>
            {asso.description}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ExperienceSection({ onNavigate, language }) {
  const text = translations[language].experiencesSection

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', width: '100%',
      overflow: 'hidden', boxSizing: 'border-box',
      padding: '10px 10px 0 10px',
    }}>
      <FloatingNav onNavigate={onNavigate} currentSection="experiences" language={language} />

      <div
        id="experience-scroll-container"
        style={{ flex: 1, overflowY: 'auto', paddingRight: '6px', paddingBottom: '20px' }}
      >
        <div style={{ borderBottom: '3px solid #000', paddingBottom: '12px', marginBottom: '28px' }}>
          <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>
            {text.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#555', margin: '6px 0 0 0', fontWeight: '500' }}>
            {text.subtitle}
          </p>
        </div>

        {text.entreprises.map((e, i) => (
          <EntrepriseBloc key={i} entreprise={e} />
        ))}

        <div style={{ borderTop: '3px solid #000', borderBottom: '1px solid #000', padding: '12px 0', margin: '10px 0 24px 0' }}>
          <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>
            {text.section2Title}
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {text.associations.map((a, i) => (
            <AssociationBloc key={i} asso={a} />
          ))}
        </div>

        <style>{`
          #experience-scroll-container::-webkit-scrollbar { width: 5px; }
          #experience-scroll-container::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        `}</style>
      </div>
    </div>
  )
}
