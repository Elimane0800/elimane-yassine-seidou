
export default function ActivityModal({ activity, onClose, language = 'fr' }) {
  if (!activity) return null;

  const labels = {
    fr: { role: "Mon rôle :", close: "Fermer", link: "Voir le site web" },
    en: { role: "My role :", close: "Close", link: "Visit website" }
  };
  const t = labels[language];

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
      zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px', boxSizing: 'border-box'
    }}>
      <div style={{
        background: '#fff', border: '3px solid #000', borderRadius: '16px',
        width: '100%', maxWidth: '650px', maxHeight: '90vh', overflow: 'hidden',
        position: 'relative', boxShadow: '8px 8px 0 #000',
        display: 'flex', flexDirection: 'column'
      }}>
        
        {/* Bouton Fermer */}
        <button onClick={onClose} title={t.close} style={{
          position: 'absolute', top: '15px', right: '15px',
          width: '36px', height: '36px', border: '2px solid #000', borderRadius: '50%',
          background: '#fff', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px',
          zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '2px 2px 0 #000'
        }}>✕</button>

        <div style={{ overflowY: 'auto', width: '100%', height: '100%' }}>
          
          {/* Image de couverture */}
          <div style={{ width: '100%', background: '#f5f5f5', borderBottom: '3px solid #000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img 
              key={activity.coverImage} 
              src={activity.coverImage} 
              alt={activity.title} 
              style={{ display: 'block', width: '100%', maxHeight: '300px', objectFit: 'contain' }}
              onError={(e) => { e.target.style.display = 'none' }}
            />
          </div>

          <div style={{ padding: '30px' }}>
            
            {/* 📍 NOUVELLE SECTION MÉTA : Alignement badge à gauche, Infos (Date/Lieu) à droite */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
              <span style={{ background: '#000', color: '#fff', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {activity.type}
              </span>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#444' }}>
                  🗓 {activity.date}
                </span>
                {activity.location && (
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#777' }}>
                    📍 {activity.location}
                  </span>
                )}
              </div>
            </div>

            {/* Titre */}
            <h2 style={{ fontSize: '28px', fontWeight: '900', margin: '0 0 15px 0', lineHeight: '1.2', letterSpacing: '-0.5px' }}>
              {activity.title}
            </h2>

            {/* Rôle */}
            {activity.role && (
              <div style={{ display: 'inline-block', border: '2px solid #000', borderRadius: '8px', padding: '8px 12px', marginBottom: '20px', background: '#fdf2e9' }}>
                <span style={{ fontSize: '12px', fontWeight: '500', color: '#555', marginRight: '6px' }}>{t.role}</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#000' }}>{activity.role}</span>
              </div>
            )}

            {/* Contenu textuel */}
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#222', fontWeight: '500', textAlign: 'justify', margin: '0 0 24px 0', whiteSpace: 'pre-line' }}>
              {activity.content}
            </p>

            {/* Bouton de lien externe */}
            {activity.link && (
              <div style={{ marginTop: '10px', marginBottom: '20px' }}>
                <a 
                  href={activity.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ 
                    display: 'inline-block', padding: '10px 20px', background: '#000', 
                    color: '#fff', textDecoration: 'none', fontWeight: 'bold', 
                    borderRadius: '8px', fontSize: '14px', border: '2px solid #000' 
                  }}
                >
                  🔗 {t.link}
                </a>
              </div>
            )}

            {/* Liste des Tags */}
            {activity.tags && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', borderTop: '2px dashed #ccc', paddingTop: '20px' }}>
                {activity.tags.map((tag, i) => (
                  <span key={i} style={{ fontSize: '12px', fontWeight: '700', color: '#555', background: '#eee', padding: '6px 12px', borderRadius: '8px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}