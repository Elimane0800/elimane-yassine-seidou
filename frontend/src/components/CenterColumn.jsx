import { useState, useEffect } from 'react'

export default function CenterColumn({ onNavigate, language = 'fr' }) {
  const [hoveredCta, setHoveredCta] = useState(null)
  const [activeImg, setActiveImg] = useState('A')

  // 1. Suivi de la souris pour l'avatar interactif
  useEffect(() => {
    const handleMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth
      const ny = e.clientY / window.innerHeight

      const X_LEFT = 0.35
      const X_RIGHT = 0.65
      const Y_TOP = 0.33
      const Y_BOTTOM = 0.67

      const col = nx < X_LEFT ? 0 : nx > X_RIGHT ? 2 : 1
      const row = ny < Y_TOP ? 0 : ny > Y_BOTTOM ? 2 : 1

      const GRID = [
        ['F', 'F', 'E'],
        ['C', 'A', 'B'],
        ['G', 'H', 'D'],
      ]

      setActiveImg(GRID[row][col])
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // 🌍 Dictionnaire interne pour le Ticker (Bandeau défilant)
  const tickerTagsDict = {
    fr: [
      'IA Neurosymbolique', 'Software Engineering',
      'Computing Continuum', 'Machine Learning',
      'Deep Learning', 'Cloud-Edge-IoT', 'NLP', 'FastAPI',
    ],
    en: [
      'Neurosymbolic AI', 'Software Engineering',
      'Computing Continuum', 'Machine Learning',
      'Deep Learning', 'Cloud-Edge-IoT', 'NLP', 'FastAPI',
    ]
  }

  // 🌍 Dictionnaire interne pour les Boutons d'Action (CTAs)
  const ctaItemsDict = {
    fr: [
      { id: 'parcours',     title: 'Explorer mon parcours',              subtitle: 'Présentation rapide ou détaillée' },
      { id: 'experiences',  title: 'Mes expériences Professionnelles',    subtitle: null },
      { id: 'articles',     title: 'Articles Scientifiques & Distinctions', subtitle: null },
      { id: 'projets',      title: 'Explorer mes projets',               subtitle: 'Choix techniques et architecture' },
    ],
    en: [
      { id: 'parcours',     title: 'Explore my background',              subtitle: 'Brief or detailed overview' },
      { id: 'experiences',  title: 'Professional Experience',            subtitle: null },
      { id: 'articles',     title: 'Scientific Papers & Awards',         subtitle: null },
      { id: 'projets',      title: 'Explore my projects',                subtitle: 'Technical choices and architecture' },
    ]
  }

  // Sélection des données selon la langue
  const tickerTags = tickerTagsDict[language] || tickerTagsDict.fr
  const ctaItems = ctaItemsDict[language] || ctaItemsDict.fr

  const avatarImages = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      overflow: 'hidden',
      padding: '10px 10px 0 10px'
    }}>

      {/* 1. AVATAR */}
      <div style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 0,
      }}>
        {avatarImages.map((imgName) => (
          <img
            key={imgName}
            src={`${import.meta.env.BASE_URL}${imgName}.png`}
            alt={`Avatar ${imgName}`}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              opacity: activeImg === imgName ? 1 : 0,
              transition: 'opacity 0.06s ease',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
        ))}
      </div>

      {/* 2. NOM */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(24px, 3vw, 42px)',
        fontWeight: '900',
        color: '#000000',
        textAlign: 'center',
        letterSpacing: '-1px',
        lineHeight: '1.1',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        marginTop: '10px'
      }}>
        Elimane Yassine SEIDOU
      </div>

      {/* 3. TICKER */}
      <div style={{
        width: '100%',
        overflow: 'hidden',
        padding: '10px 0',
        borderTop: '2px solid #000',
        borderBottom: '2px solid #000',
        margin: '15px 0',
        flexShrink: 0,
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
      }}>
        <div style={{
          display: 'flex',
          width: 'max-content',
          animation: 'ticker 25s linear infinite',
        }}>
          {[0, 1].map((i) => (
            <span key={i} style={{ display: 'flex', gap: '30px', paddingRight: '30px' }}>
              {tickerTags.map((tag, idx) => (
                <span key={idx} style={{
                  fontSize: '13px',
                  fontWeight: 'bold',
                  color: '#000',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase'
                }}>
                  {tag} <span style={{ marginLeft: '15px' }}>/</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 4. BOUTONS CTA */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '15px',
        width: '100%',
        maxWidth: '600px',
        flexShrink: 0,
        marginBottom: '10px'
      }}>
        {ctaItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate && onNavigate(item.id)}
            onMouseEnter={() => setHoveredCta(item.id)}
            onMouseLeave={() => setHoveredCta(null)}
            style={{
              background: hoveredCta === item.id
                ? 'linear-gradient(135deg, #000, #333)'
                : 'linear-gradient(135deg, #e8d5d5, #f3e8e5)',
              border: 'none',
              borderRadius: '60px',
              padding: '18px 15px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: hoveredCta === item.id
                ? '0 8px 20px rgba(0,0,0,0.15)'
                : '0 4px 10px rgba(0,0,0,0.05)',
              transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '75px'
            }}
          >
            <div style={{
              fontSize: '14px',
              fontWeight: 'bold',
              color: hoveredCta === item.id ? '#fff' : '#000',
              lineHeight: '1.2'
            }}>
              {item.title}
            </div>
            {item.subtitle && (
              <div style={{
                fontSize: '9px',
                color: hoveredCta === item.id ? '#ccc' : '#555',
                marginTop: '4px',
                fontWeight: '400'
              }}>
                {item.subtitle}
              </div>
            )}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}