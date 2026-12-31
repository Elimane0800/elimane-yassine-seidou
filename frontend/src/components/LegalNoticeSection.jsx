import { translations } from '../translations'

const email = 'elimane.seidou@ip-paris.fr'

const copy = {
  fr: {
    close: 'Fermer et revenir à la page précédente',
    editor: 'Éditeur et directeur de la publication',
    host: 'Hébergement',
    hostCountry: 'États-Unis',
    phone: 'Téléphone',
    contact: 'Contact',
    navigation: 'Navigation et cookies',
    navigationText: "Ce portfolio est un site statique. Il ne contient ni formulaire, ni compte utilisateur, ni outil de mesure d’audience. Aucun cookie de suivi n’est déposé par le portfolio. Les interactions avec l’avatar sont effectuées localement dans le navigateur, sans enregistrement.",
    services: 'Services externes',
    github: "GitHub Pages enregistre les adresses IP des visiteurs à des fins de sécurité.",
    githubLink: 'Confidentialité GitHub',
    fonts: 'Les polices utilisées par ce site sont chargées depuis Google Fonts, ce qui entraîne des requêtes techniques vers les serveurs de Google.',
    fontsLink: 'Confidentialité Google',
    emails: 'Contact par e-mail',
    emailsText: "Les coordonnées et messages envoyés volontairement à l’éditeur sont utilisés pour répondre aux demandes, sur la base de son intérêt légitime à gérer les échanges. Ils sont conservés pendant la durée nécessaire à leur traitement.",
    rights: 'Vos droits',
    rightsText: "Pour exercer vos droits concernant vos données personnelles ou les photographies d’activités publiées, contactez l’éditeur à l’adresse suivante :",
    complaint: 'Vous pouvez également adresser une réclamation à la',
  },
  en: {
    close: 'Close and return to the previous page',
    editor: 'Website editor and publication director',
    host: 'Hosting',
    hostCountry: 'United States',
    phone: 'Phone',
    contact: 'Contact',
    navigation: 'Browsing and cookies',
    navigationText: 'This portfolio is a static website. It has no forms, user accounts or audience analytics. The portfolio does not set tracking cookies. Avatar interactions take place locally in your browser without being recorded.',
    services: 'External services',
    github: 'GitHub Pages logs visitors’ IP addresses for security purposes.',
    githubLink: 'GitHub Privacy Statement',
    fonts: 'The site loads fonts from Google Fonts, which results in technical requests to Google servers.',
    fontsLink: 'Google Privacy Policy',
    emails: 'Email contact',
    emailsText: 'Contact details and messages voluntarily sent to the editor are used to respond to enquiries, based on the legitimate interest in managing correspondence. They are retained for as long as needed to handle the exchange.',
    rights: 'Your rights',
    rightsText: 'To exercise your personal data rights or raise a request concerning published activity photographs, contact the editor at the following address:',
    complaint: 'You may also lodge a complaint with the',
  },
}

export default function LegalNoticeSection({ section, language, onClose }) {
  const text = copy[language]
  const heading = translations[language].footer[section]
  const linkStyle = { color: '#000', textDecoration: 'underline', overflowWrap: 'anywhere' }
  const subtitleStyle = { fontSize: '16px', fontWeight: '900', marginBottom: '6px' }

  return (
    <section style={{ width: '100%', height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', padding: '10px 10px 20px', color: '#000' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', borderBottom: '3px solid #000', marginBottom: '24px', paddingBottom: '12px', flexShrink: 0 }}>
        <h1 style={{ fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: '900', lineHeight: 1.15, margin: 0, letterSpacing: '-1px' }}>{heading}</h1>
        <button type="button" aria-label={text.close} title={text.close} onClick={onClose} style={{ width: '36px', height: '36px', border: '2px solid #000', borderRadius: '50%', background: '#fff', color: '#000', cursor: 'pointer', fontWeight: '900', fontSize: '16px', flexShrink: 0 }}>
          ✕
        </button>
      </header>

      <div style={{ minHeight: 0, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '14px', lineHeight: '1.65', paddingRight: '6px' }}>
        {section === 'legal' ? (
          <>
            <div>
              <h2 style={subtitleStyle}>{text.editor}</h2>
              <p>Elimane Yassine Seidou</p>
              <a style={linkStyle} href={`mailto:${email}`}>{email}</a>
            </div>
            <div>
              <h2 style={subtitleStyle}>{text.host}</h2>
              <p>GitHub Pages — GitHub, Inc.</p>
              <p>88 Colin P. Kelly Jr. Street<br />San Francisco, CA 94107<br />{text.hostCountry}</p>
              <p>{text.phone} <a style={linkStyle} href="tel:+14154486673">+1 415 448 6673</a></p>
              <a style={linkStyle} href="https://pages.github.com/" target="_blank" rel="noopener noreferrer">pages.github.com</a>
            </div>
          </>
        ) : (
          <>
            <div>
              <h2 style={subtitleStyle}>{text.navigation}</h2>
              <p>{text.navigationText}</p>
            </div>
            <div>
              <h2 style={subtitleStyle}>{text.services}</h2>
              <p>{text.github} <a style={linkStyle} href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">{text.githubLink}</a>.</p>
              <p style={{ marginTop: '8px' }}>{text.fonts} <a style={linkStyle} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{text.fontsLink}</a>.</p>
            </div>
            <div>
              <h2 style={subtitleStyle}>{text.emails}</h2>
              <p>{text.emailsText}</p>
            </div>
            <div>
              <h2 style={subtitleStyle}>{text.rights}</h2>
              <p>{text.rightsText} <a style={linkStyle} href={`mailto:${email}`}>{email}</a>.</p>
              <p>{text.complaint} <a style={linkStyle} href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
