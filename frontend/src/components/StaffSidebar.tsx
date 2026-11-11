import { useNavigate } from 'react-router-dom'

// ─── Props ────────────────────────────────────────────────────────────────────

interface StaffSidebarProps {
  activeItem: 'Dashboard' | 'My Courses' | 'Upload Results' | 'My Students' | 'Result Status' | 'My Profile'
  pendingPayments?: number
}

// ─── Nav config ───────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { icon: '⊞', label: 'Dashboard', path: '/student/dashboard' },
  { icon: '💳', label: 'Payments',  path: '/student/pay-fees'  },
  { icon: '🏠', label: 'Hostel',    path: '/student/hostel'    },
  { icon: '📖', label: 'Courses',   path: '/student/courses'   },
  { icon: '📊', label: 'Results',   path: '/student/results'   },
  { icon: '📄', label: 'Documents', path: '/student/documents' },
  { icon: '👤', label: 'Profile',   path: '/student/profile'   },
] as const

// type NavLabel = typeof NAV_ITEMS[number]['label']

// ─── Component ────────────────────────────────────────────────────────────────

export default function StudentSidebar({
  activeItem,
  pendingPayments = 0,
}: StaffSidebarProps) {
  const navigate = useNavigate()

  return (
    <aside style={{
      width: 220,
      background: '#1B5E20',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: 0, left: 0, bottom: 0,
      zIndex: 100,
    }}>

      {/* ── Brand ── */}
      <div style={{
        padding: '1.1rem 1rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(255,255,255,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, flexShrink: 0,
        }}>🎓</div>
        <div>
          <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Ronik Polytechnic</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, marginTop: 1 }}>Student Portal</div>
        </div>
      </div>

      {/* ── Nav items ── */}
      <div style={{ flex: 1, paddingTop: 8 }}>
        {NAV_ITEMS.map(item => {
          const isActive = item.label === activeItem
          const badge = item.label === 'Payments' && pendingPayments > 0
            ? pendingPayments
            : null

          return (
            <div
              key={item.label}
              onClick={() => navigate(item.path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 1rem', margin: '1px 8px',
                borderRadius: 8, cursor: 'pointer',
                background: isActive ? 'rgba(255,255,255,0.18)' : 'transparent',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => {
                if (!isActive)
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.08)'
              }}
              onMouseLeave={e => {
                if (!isActive)
                  (e.currentTarget as HTMLDivElement).style.background = 'transparent'
              }}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>
                {item.icon}
              </span>
              <span style={{
                fontSize: 13, flex: 1,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
                fontWeight: isActive ? 500 : 400,
              }}>
                {item.label}
              </span>
              {badge !== null && (
                <span style={{
                  background: '#F9A825', color: '#3E2000',
                  fontSize: 10, fontWeight: 700,
                  padding: '2px 7px', borderRadius: 10,
                }}>
                  {badge}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* ── User block / logout ── */}
      <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div
          onClick={() => navigate('/login')}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.08)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.background = 'transparent'
          }}
        >
          {/* Avatar */}
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)',
            color: '#fff', fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>AS</div>

          {/* Name & dept */}
          <div style={{ flex: 1 }}>
            <div style={{ color: '#fff', fontSize: 12, fontWeight: 500 }}>Adebayo Samuel</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, marginTop: 1 }}>ND1 · Computer Science</div>
          </div>

          {/* Logout arrow */}
          <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)' }}>→</span>
        </div>
      </div>

    </aside>
  )
}