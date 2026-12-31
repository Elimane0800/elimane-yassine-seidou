import { useState, useEffect } from 'react'
import { translations } from '../translations' // Importation globale

/* ── Citation Button Localisé ── */
function CitationButton({ citation, disabled, disabledMessage, labels }) {
  const [copied, setCopied] = useState(false)
  const [hovered, setHovered] = useState(false)

  const handleCopy = () => {
    if (disabled) return
    navigator.clipboard.writeText(citation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}
    >
      <button 
        onClick={handleCopy}
        style={{
          marginTop: '10px',
          padding: '6px 12px',
          background: disabled ? '#f0f0f0' : '#000',
          color: disabled ? '#999' : '#fff',
          border: disabled ? '2px solid #ccc' : '2px solid #000',
          borderRadius: '20px',
          fontSize: '11px',
          fontWeight: 'bold',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'all 0.2s',
        }}
      >
        <span>{disabled ? '⏳' : copied ? '✅' : '📋'}</span>
        {copied ? labels.btnCopied : disabled ? labels.btnUnavailable : labels.btnCopy}
      </button>

      {hovered && disabled && (
        <div style={{
          position: 'absolute', top: '-36px', left: '50%',
          transform: 'translateX(-50%)', background: '#000', color: '#fff',
          fontSize: '11px', fontWeight: '500', padding: '6px 10px',
          borderRadius: '6px', whiteSpace: 'nowrap', zIndex: 100,
          pointerEvents: 'none',
        }}>
          {disabledMessage}
          <div style={{
            position: 'absolute', top: '100%', left: '50%',
            transform: 'translateX(-50%)', border: '4px solid transparent',
            borderTopColor: '#000',
          }} />
        </div>
      )}
    </div>
  )
}

/* ── Navigation flottante Localisée ── */
function FloatingNav({ onNavigate, currentSection, language }) {
  const [navOpen, setNavOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const text = translations[language].articlesSection
  const navItems = translations[language].academic.navSections

  useEffect(() => {
    const container = document.getElementById('articles-scroll-container')
    if (!container) return
    const handleScroll = () => setShowScrollTop(container.scrollTop > 150)
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    const container = document.getElementById('articles-scroll-container')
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

/* ── Formatage du nom de l'auteur en gras ── */
function formatAuthors(authorsText) {
  const regex = /(Elimane Yassine Seidou)/i;
  const parts = authorsText.split(regex);
  
  return parts.map((part, index) => 
    regex.test(part) ? (
      <span key={index} style={{ color: '#000', fontWeight: '900' }}>
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function ArticlesSection({ onNavigate, language }) {
  const text = translations[language].articlesSection

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', width: '100%',
      overflow: 'hidden', boxSizing: 'border-box',
      padding: '10px 10px 0 10px',
    }}>
      <FloatingNav onNavigate={onNavigate} currentSection="articles" language={language} />

      <div
        id="articles-scroll-container"
        style={{ flex: 1, overflowY: 'auto', paddingRight: '6px', paddingBottom: '20px' }}
      >
        {/* ── Titre partie 1 ── */}
        <div style={{ borderBottom: '3px solid #000', paddingBottom: '12px', marginBottom: '28px' }}>
          <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>
            {text.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#555', margin: '6px 0 0 0', fontWeight: '500' }}>
            {text.subtitle}
          </p>
        </div>

        {/* ── Blocs Articles ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {text.articles.map((art, i) => (
            <div key={i} 
              style={{
                border: '2px solid #000', borderRadius: '14px',
                padding: '18px 20px', background: '#fff',
                transition: 'box-shadow 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
              onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <span style={{ 
                  fontSize: '11px', fontWeight: '800', 
                  color: art.status.toLowerCase().includes('coming') ? '#e67e22' : '#27ae60', 
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                  background: art.status.toLowerCase().includes('coming') ? '#fdf2e9' : '#eafaf1',
                  padding: '4px 8px', borderRadius: '4px', border: '1px solid currentColor'
                }}>
                  {art.status}
                </span>
              </div>

              <div style={{ fontSize: '16px', fontWeight: '900', marginBottom: '8px', lineHeight: '1.3' }}>
                {art.title}
              </div>

              <div style={{ fontSize: '12px', color: '#555', marginBottom: '8px', fontWeight: '600' }}>
                👥 {formatAuthors(art.authors)}
              </div>
              
              <div style={{ fontSize: '12px', color: '#000', marginBottom: '12px', fontWeight: '700' }}>
                📍 {art.venue}
              </div>

              <div style={{ fontSize: '12px', color: '#333', lineHeight: '1.5', borderLeft: '3px solid #000', paddingLeft: '10px' }}>
                {art.description}
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px', flexWrap: 'wrap' }}>
                <a href={art.link} target="_blank" rel="noopener noreferrer" style={{
                  fontSize: '12px', fontWeight: '700', color: '#000', 
                  textDecoration: 'underline', marginTop: '10px', display: 'inline-block'
                }}>
                  {text.viewPublication}
                </a>
                
                {art.citation !== undefined && (
                  <CitationButton 
                    citation={art.citation} 
                    disabled={!art.citation} 
                    disabledMessage={art.citationDisabledMsg}
                    labels={text}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── Séparateur + titre partie 2 ── */}
        <div style={{ borderTop: '3px solid #000', borderBottom: '1px solid #000', padding: '12px 0', margin: '32px 0 24px 0' }}>
          <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', margin: 0, letterSpacing: '-1px' }}>
            {text.section2Title}
          </h1>
        </div>

        {/* ── Blocs Distinctions ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {text.distinctions.map((dist, i) => (
            <div key={i} 
              style={{
                border: '2px solid #000', borderRadius: '12px',
                padding: '16px', background: '#fff',
                display: 'flex', gap: '14px', alignItems: 'center',
                transition: 'box-shadow 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '4px 4px 0 #000'}
              onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{
                width: '40px', height: '40px', border: '2px solid #000',
                borderRadius: '50%', flexShrink: 0, background: '#f5f5f5',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px'
              }}>🏆</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14px', fontWeight: '900', lineHeight: '1.2', marginBottom: '4px' }}>
                  {dist.title}
                </div>
                <div style={{ fontSize: '12px', color: '#333', fontWeight: '700', marginBottom: '2px' }}>
                  {text.issuerLabel} {dist.issuer} <span style={{ color: '#888', fontWeight: '500' }}>· {dist.date}</span>
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  {dist.context}
                </div>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          #articles-scroll-container::-webkit-scrollbar { width: 5px; }
          #articles-scroll-container::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        `}</style>
      </div>
    </div>
  )
}