import { useState } from 'react'

// On gère les traductions directement ici avec un dictionnaire
const ctaItems = {
  fr: [
    {
      id: 'parcours',
      title: 'Explorer mon parcours',
      subtitle: 'Je peux te le présenter rapidement ou en détail',
      align: 'left',
    },
    {
      id: 'experiences',
      title: 'Mes expériences Professionnelles',
      subtitle: null,
      align: 'right',
    },
    {
      id: 'articles',
      title: 'Articles Scientifiques & Distinctions',
      subtitle: null,
      align: 'left',
    },
    {
      id: 'projets',
      title: 'Explorer mes projets',
      subtitle: "Tu peux me demander pourquoi j'ai fait ces choix",
      align: 'right',
    },
  ],
  en: [
    {
      id: 'parcours',
      title: 'Explore my background',
      subtitle: 'I can present it briefly or in detail',
      align: 'left',
    },
    {
      id: 'experiences',
      title: 'Professional Experience',
      subtitle: null,
      align: 'right',
    },
    {
      id: 'articles',
      title: 'Scientific Papers & Awards',
      subtitle: null,
      align: 'left',
    },
    {
      id: 'projets',
      title: 'Explore my projects',
      subtitle: 'You can ask me why I made these architectural choices',
      align: 'right',
    },
  ]
}

export default function NavCTAGrid({ onSelect, language = 'fr' }) {
  const [hovered, setHovered] = useState(null)

  // On récupère la bonne liste selon la langue active
  const currentItems = ctaItems[language] || ctaItems.fr

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      width: '100%',
      maxWidth: '760px',
      margin: '0 auto',
    }}>
      {currentItems.map((item) => (
        <button
          key={item.id}
          onMouseEnter={() => setHovered(item.id)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelect?.(item.id)}
          style={{
            background: hovered === item.id
              ? 'linear-gradient(135deg, var(--rose-moyen), var(--rose-pale))'
              : 'linear-gradient(135deg, var(--rose-pale), #ecddd8)',
            border: 'none',
            borderRadius: 'var(--radius-xl)',
            padding: '22px 28px',
            textAlign: item.align === 'left' ? 'left' : 'left',
            cursor: 'pointer',
            boxShadow: hovered === item.id ? 'var(--shadow-hover)' : 'var(--shadow-card)',
            transform: hovered === item.id ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
            transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '17px',
            fontWeight: '700',
            color: 'var(--noir-doux)',
            lineHeight: '1.3',
            marginBottom: item.subtitle ? '6px' : '0',
          }}>
            {item.title}
          </div>
          {item.subtitle && (
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: 'var(--gris-texte)',
              fontWeight: '300',
            }}>
              {item.subtitle}
            </div>
          )}
        </button>
      ))}
    </div>
  )
}