import { useEffect, useState, type CSSProperties } from 'react'

const SLIDES = [
  { src: '/images/students.jpg', label: 'Our students' },
  { src: '/images/graduation.jpg', label: 'Our campus' },
  { src: '/images/campus.jpg', label: 'Our community' },
]

const STATS = [
  { value: '20+', label: 'Years' },
  { value: '5,000+', label: 'Alumni' },
  { value: '15+', label: 'Programmes' },
]

const GLASS: CSSProperties = {
  background: 'rgba(255,255,255,0.10)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1px solid rgba(255,255,255,0.18)',
}

export default function LoginShowcase() {
  const [active, setActive] = useState(0)

  // Auto-advance; resets whenever a dot is clicked
  useEffect(() => {
    const id = setInterval(() => setActive(i => (i + 1) % SLIDES.length), 5000)
    return () => clearInterval(id)
  }, [active])

  return (
    <div style={{ flex: 1.1, position: 'relative', overflow: 'hidden', background: '#0D3B12', minHeight: '100vh' }}>

      {/* Background photos */}
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt=""
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover',
            opacity: i === active ? 1 : 0,
            transform: i === active ? 'scale(1.08)' : 'scale(1)',
            transition: 'opacity 1.2s ease, transform 7s ease-out',
          }}
        />
      ))}

      {/* Green overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, rgba(27,94,32,0.88) 0%, rgba(14,60,20,0.55) 45%, rgba(8,35,12,0.94) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1, minHeight: '100vh',
        padding: '2.5rem', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>

        {/* Brand pill */}
        <div style={{
          ...GLASS, alignSelf: 'flex-start',
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 18px 8px 8px', borderRadius: 40,
        }}>
          <img
            src="/logo.png"
            alt="Ronik Polytechnic logo"
            style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'contain', background: '#fff', padding: 2 }}
          />
          <div>
            <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>Ronik Polytechnic</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>Ejigbo, Lagos</div>
          </div>
        </div>

        {/* Headline */}
        <div>
          <div style={{ color: 'var(--gold)', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14 }}>
            Student &amp; Staff Portal
          </div>
          <h1 style={{ color: '#fff', fontSize: 38, lineHeight: 1.15, fontWeight: 700, margin: '0 0 14px', maxWidth: 440 }}>
            Where excellence meets opportunity.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14, lineHeight: 1.6, margin: '0 0 22px', maxWidth: 400 }}>
            Pay fees, register courses, book hostels and check your results, all in one secure place.
          </p>

          {/* Slide indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {SLIDES.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setActive(i)}
                aria-label={s.label}
                style={{
                  width: i === active ? 28 : 8, height: 8, borderRadius: 4,
                  border: 'none', cursor: 'pointer', padding: 0,
                  background: i === active ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
                  transition: 'all 0.3s',
                }}
              />
            ))}
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, marginLeft: 8 }}>
              {SLIDES[active].label}
            </span>
          </div>
        </div>

        {/* Mission + stats */}
        <div>
          <div style={{ ...GLASS, borderRadius: 14, padding: '1rem 1.25rem', marginBottom: 12 }}>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
              Our mission
            </div>
            <div style={{ color: '#fff', fontSize: 13, lineHeight: 1.5, fontStyle: 'italic' }}>
              "Empowering excellence through quality education and innovation."
            </div>
          </div>

          <div style={{ ...GLASS, borderRadius: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', padding: '0.85rem 0' }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{
                textAlign: 'center',
                borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.15)',
              }}>
                <div style={{ color: 'var(--gold)', fontSize: 18, fontWeight: 700 }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 10, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}