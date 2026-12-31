
export default function ModeSelector({ onSelect }) {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: '48px',
    }}>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '22px',
        fontWeight: '400',
        color: 'var(--gris-texte)',
        marginBottom: '20px',
        letterSpacing: '0.3px',
      }}>
        Comment veux-tu découvrir ce profil ?
      </h1>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        {[
          { id: 'cv', label: '📋 Mode lecture (CV)', desc: 'Lecture rapide et classique' },
          { id: 'interactive', label: '✨ Mode interactif', desc: 'Exploration guidée par IA' },
        ].map(mode => (
          <button
            key={mode.id}
            onClick={() => onSelect?.(mode.id)}
            style={{
              background: mode.id === 'interactive' ? 'var(--rose-moyen)' : 'transparent',
              border: '1.5px solid var(--rose-moyen)',
              borderRadius: '50px',
              padding: '10px 24px',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: '500',
              color: mode.id === 'interactive' ? 'var(--blanc)' : 'var(--rose-fonce)',
              transition: 'all 0.2s ease',
            }}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  )
}