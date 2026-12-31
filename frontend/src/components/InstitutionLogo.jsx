export default function InstitutionLogo({ logo, label }) {
  if (!logo) return null

  return (
    <img
      src={`${import.meta.env.BASE_URL}logos/${logo}.png`}
      alt={label}
      loading="lazy"
      onError={event => { event.currentTarget.style.display = 'none' }}
      style={{
        display: 'block',
        width: '76px',
        height: '54px',
        flexShrink: 0,
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '7px',
        objectFit: 'contain',
        background: logo === 'nexa' ? '#171717' : '#fff',
      }}
    />
  )
}
