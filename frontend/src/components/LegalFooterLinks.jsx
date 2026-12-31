import { translations } from '../translations'

export default function LegalFooterLinks({ language, activeSection, onNavigate }) {
  const text = translations[language].footer
  const buttonStyle = {
    fontFamily: 'inherit', fontSize: '11px', color: '#777', fontWeight: '500',
    background: 'none', border: 'none', padding: 0, cursor: 'pointer',
  }

  return (
    <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
      <button type="button" style={buttonStyle} aria-current={activeSection === 'privacy' ? 'page' : undefined} onClick={() => onNavigate('privacy')}>
        {text.privacy}
      </button>
      <span aria-hidden="true" style={{ color: '#ddd' }}>|</span>
      <button type="button" style={buttonStyle} aria-current={activeSection === 'legal' ? 'page' : undefined} onClick={() => onNavigate('legal')}>
        {text.legal}
      </button>
    </div>
  )
}
