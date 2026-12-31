import { useState, useEffect } from 'react'
import { translations } from '../translations' // Importation globale
import InstitutionLogo from './InstitutionLogo'

// Flèche navigation fixe avec dictionnaire de langue intégré
function FloatingNav({ onNavigate, currentSection, language }) {
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const text = translations[language].academic

  useEffect(() => {
    const container = document.getElementById('academic-scroll-container')
    if (!container) return
    const handleScroll = () => setShowScrollTop(container.scrollTop > 150)
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    const container = document.getElementById('academic-scroll-container')
    if (container) container.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{
      position: 'sticky',
      top: '10px',
      zIndex: 50,
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '8px',
      marginBottom: '12px',
      pointerEvents: 'none'
    }}>
      <div style={{ display: 'flex', gap: '8px', pointerEvents: 'all' }}>
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            title={text.scrollTopTitle}
            style={{
              width: '36px', height: '36px',
              border: '2px solid #000',
              borderRadius: '50%',
              background: '#fff',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              transition: 'all 0.2s',
            }}
          >
            ↑
          </button>
        )}

        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNavOpen(o => !o)}
            title={text.navDropdownTitle}
            style={{
              width: '36px', height: '36px',
              border: '2px solid #000',
              borderRadius: '50%',
              background: navOpen ? '#000' : '#fff',
              color: navOpen ? '#fff' : '#000',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              transition: 'all 0.2s',
            }}
          >
            ≡
          </button>
          {navOpen && (
            <div style={{
              position: 'absolute',
              top: '44px',
              right: 0,
              background: '#fff',
              border: '2px solid #000',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              minWidth: '240px',
              zIndex: 200
            }}>
              {text.navSections.map(sec => (
                <button
                  key={sec.id}
                  onClick={() => { onNavigate(sec.id); setNavOpen(false) }}
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    textAlign: 'left',
                    border: 'none',
                    background: sec.id === currentSection ? '#000' : 'transparent',
                    color: sec.id === currentSection ? '#fff' : '#000',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee',
                    transition: 'background 0.15s'
                  }}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Bloc Diplômes internationalisé
function DiplomeBlock({ level, items, language }) {
  const text = translations[language].academic
  return (
    <div
      style={{ marginBottom: '40px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '900', margin: 0, letterSpacing: '-0.5px' }}>
          {level}
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {items.map((item, i) => (
          <div key={i} style={{
            border: '2px solid #000',
            borderRadius: '16px',
            padding: '20px 24px',
            background: '#fff',
            position: 'relative',
            transition: 'box-shadow 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
              <InstitutionLogo logo={item.logo} label={item.institution} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#666', marginBottom: '6px', letterSpacing: '0.5px' }}>
                  {item.years}
                </div>
                <div style={{ fontSize: '17px', fontWeight: '900', marginBottom: '4px' }}>
                  {item.institution}
                </div>
                {item.city && (
                  <div style={{ fontSize: '12px', color: '#555' }}>
                    📍 {item.city}
                  </div>
                )}
              </div>
            </div>

            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '6px', lineHeight: '1.4' }}>
              {item.degree}
            </div>

            {item.memoire && (
              <div style={{
                fontSize: '12px',
                color: '#444',
                fontStyle: 'italic',
                borderLeft: '3px solid #000',
                paddingLeft: '10px',
                marginTop: '8px',
                lineHeight: '1.5'
              }}>
                {text.labelMemoire}{item.memoire}
              </div>
            )}

            {item.these && (
              <div style={{
                fontSize: '12px',
                color: '#444',
                fontStyle: 'italic',
                borderLeft: '3px solid #000',
                paddingLeft: '10px',
                marginTop: '8px',
                lineHeight: '1.5'
              }}>
                {text.labelSujet}{item.these}
              </div>
            )}

            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  marginTop: '10px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#000',
                  textDecoration: 'underline',
                  letterSpacing: '0.3px'
                }}
              >
                {text.viewThesis}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// Bloc Certifications internationalisé
function CertifBlock({ deliverer, logo, certs, language }) {
  const text = translations[language].academic
  return (
    <div
      style={{ marginBottom: '28px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '900', margin: 0 }}>{deliverer}</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {certs.map((cert, i) => (
          <div key={i} style={{
            border: '2px solid #000',
            borderRadius: '12px',
            padding: '14px 18px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            transition: 'box-shadow 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            <InstitutionLogo logo={logo} label={deliverer} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: '700', lineHeight: '1.3', marginBottom: '3px' }}>
                {cert.title}
              </div>
              <div style={{ fontSize: '11px', color: '#666', fontWeight: '600' }}>
                {text.issuedIn} {cert.date}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AcademicSection({ onNavigate, language }) {
  const text = translations[language].academic

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      overflow: 'hidden',
      padding: '10px 10px 0 10px',
      boxSizing: 'border-box',
    }}>
      <FloatingNav onNavigate={onNavigate} currentSection="parcours" language={language} />

      <div
        id="academic-scroll-container"
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingRight: '6px',
          paddingBottom: '20px',
        }}
      >
        <div style={{
          borderBottom: '3px solid #000',
          paddingBottom: '12px',
          marginBottom: '30px'
        }}>
          <h1 style={{
            fontSize: 'clamp(20px, 2.5vw, 32px)',
            fontWeight: '900',
            margin: 0,
            letterSpacing: '-1px',
            lineHeight: '1.1'
          }}>
            {text.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#555', margin: '6px 0 0 0', fontWeight: '500' }}>
            {text.subtitle}
          </p>
        </div>

        {text.diplomes.map(d => (
          <DiplomeBlock
            key={d.level}
            level={d.level}
            items={d.items}

            language={language}
          />
        ))}

        <div style={{
          borderTop: '3px solid #000',
          borderBottom: '1px solid #000',
          padding: '12px 0',
          margin: '10px 0 28px 0'
        }}>
          <h1 style={{
            fontSize: 'clamp(20px, 2.5vw, 32px)',
            fontWeight: '900',
            margin: 0,
            letterSpacing: '-1px',
          }}>
            {text.certificationsTitle}
          </h1>
        </div>

        {text.certifications.map(c => (
          <CertifBlock
            key={c.deliverer}
            deliverer={c.deliverer}
            logo={c.logo}
            certs={c.certs}

            language={language}
          />
        ))}

        <style>{`
          #academic-scroll-container::-webkit-scrollbar { width: 5px; }
          #academic-scroll-container::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        `}</style>
      </div>
    </div>
  )
}
