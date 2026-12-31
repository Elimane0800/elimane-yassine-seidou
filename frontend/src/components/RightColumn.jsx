import { translations } from '../translations'
import { activitiesData } from '../activities'
import ResearchDashboard from './ResearchDashboard'

export default function RightColumn({ language, onActivityClick }) {
  
  const text = translations[language].right

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', width: '100%', overflowX: 'hidden', overflowY: 'auto', boxSizing: 'border-box' }}>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
        {/* --- BOUTON CV TÉLÉCHARGEABLE --- */}
        <a 
          href={`${import.meta.env.BASE_URL}cv.pdf`} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ textDecoration: 'none', color: 'inherit', alignSelf: 'flex-end' }}
        >
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 'bold', color: 'black' }}>
              {text.cvButton}
            </span>
            <div style={{ width: '60px', height: '60px', border: '2px solid black', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', transition: 'transform 0.2s, background 0.2s' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
          </div>
        </a>
      </div>

      <ResearchDashboard language={language} />

      {/* --- HISTORIQUE D'ACTIVITÉS --- */}
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: '5px', flex: 1, minHeight: '180px' }}>
        <h3 style={{ fontSize: '19px', fontWeight: 'normal', marginBottom: '10px', color: 'black', flexShrink: 0 }}>
          {text.activityTitle}
        </h3>
        
        <div className="activities-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto', paddingRight: '12px', paddingBottom: '40px' }}>
          {(activitiesData[language] || activitiesData.fr).map((act) => (
            <div 
              key={`${act.id}-${language}`} 
              onClick={() => act.isReadable && onActivityClick && onActivityClick(act)} 
              style={{ 
                display: 'flex', alignItems: 'center', gap: '15px', border: '2px solid black', 
                padding: '12px', background: act.isReadable ? 'white' : '#f5f5f5', 
                cursor: act.isReadable ? 'pointer' : 'default', flexShrink: 0, 
                transition: 'transform 0.1s', opacity: act.isReadable ? 1 : 0.7 
              }}
              onMouseDown={e => { if (act.isReadable) e.currentTarget.style.transform = 'scale(0.98)' }}
              onMouseUp={e => { if (act.isReadable) e.currentTarget.style.transform = 'scale(1)' }}
            >
              
              <div style={{ width: '45px', height: '45px', border: '2px solid black', flexShrink: 0, overflow: 'hidden', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {act.coverImage ? (
                  <img 
                    src={act.coverImage} 
                    alt="" 
                    style={{display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}} 
                    onError={e => e.target.style.display='none'} 
                  />
                ) : (
                  <span style={{ fontSize: '20px', color: '#999' }}>📄</span>
                )}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                <p style={{ fontSize: '15px', fontWeight: 'bold', color: 'black', margin: 0 }}>{act.title}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: 'black' }}>{act.type}</span>
                  
                  {act.isReadable ? (
                    <svg title="Lire l'article" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.6 }}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  ) : (
                    <svg title="Article non disponible" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      <style>{`
        .activities-scroll::-webkit-scrollbar { width: 6px; }
        .activities-scroll::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
      `}</style>
    </div>
  )
}
