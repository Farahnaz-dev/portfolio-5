import { MapPin, Briefcase } from 'lucide-react'

export default function Profile({ name, title, bio, photo, isDark }) {
  const sectionBg   = isDark ? '#0F172A' : '#F0F7FF'
  const cardBg      = isDark ? '#1E293B' : '#FFFFFF'
  const textColor   = isDark ? '#E2E8F0' : '#1E293B'
  const mutedColor  = isDark ? '#94A3B8' : '#64748B'
  const borderColor = isDark ? '#334155' : '#E2E8F0'

  return (
    <section style={{ background: sectionBg, padding: '5rem 1.5rem' }}>
      <div style={{
        maxWidth: '900px', margin: '0 auto',
        display: 'flex', gap: '3rem', alignItems: 'center',
        flexWrap: 'wrap', justifyContent: 'center',
      }}>

        <div className="animate-fade-in float-animation" style={{ flexShrink: 0 }}>
          <div style={{
            width: '180px', height: '180px', borderRadius: '50%',
            overflow: 'hidden', border: '4px solid #2563EB',
            boxShadow: '0 0 0 8px rgba(37,99,235,0.12)',
          }}>
            <img
              src={photo}
              alt={name + ' profile photo'}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div className="animate-fade-in-up delay-200" style={{ flex: 1, minWidth: '280px' }}>
          <div style={{
            backgroundColor: cardBg, borderRadius: '20px',
            padding: '2rem', border: '1px solid ' + borderColor,
            boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.06)',
          }}>
            
            <h2 style={{ fontFamily:'Caveat, cursive', fontSize:'2.2rem', fontWeight:700, color:textColor, marginBottom:'0.25rem' }}>
              {name}
            </h2>

            
            <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', marginBottom:'1rem' }}>
              <Briefcase size={15} color="#2563EB" />
              <p style={{ color:'#2563EB', fontWeight:700, fontSize:'1rem' }}>{title}</p>
            </div>

            <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', marginBottom:'1.25rem' }}>
              <MapPin size={14} color={mutedColor} />
              <span style={{ color:mutedColor, fontSize:'0.85rem' }}>Available for opportunities</span>
            </div>

          
            <p style={{ color:mutedColor, fontSize:'1rem', lineHeight:1.8 }}>{bio}</p>
          </div>
        </div>
      </div>
    </section>
  )
}