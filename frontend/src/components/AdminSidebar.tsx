import { useNavigate } from 'react-router-dom'

// ─── Props ────────────────────────────────────────────────────────────────────

interface AdminSidebarProps {
  activeItem:
    | 'Dashboard'
    | 'Students'
    | 'Payments & Finance'
    | 'Hostel'
    | 'Results'
    | 'Document Requests'
    | 'Staff'
    | 'Settings'
    | 'Audit Log'
  documentRequestCount?: number
}

// ─── Nav config ───────────────────────────────────────────────────────────────

const NAV_SECTIONS = [
  {
    label: 'OVERVIEW',
    items: [
      { icon: '⊞', label: 'Dashboard',  path: '/admin/dashboard' },
      { icon: '👥', label: 'Students',   path: '/admin/students'  },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { icon: '💳', label: 'Payments & Finance',  path: '/admin/payments'           },
      { icon: '🏠', label: 'Hostel',              path: '/admin/hostel'              },
      { icon: '📊', label: 'Results',             path: '/admin/results'             },
      { icon: '📄', label: 'Document Requests',   path: '/admin/document-requests'   },
      { icon: '🧑‍🏫', label: 'Staff',             path: '/admin/staff'               },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { icon: '⚙️', label: 'Settings',  path: '/admin/settings'   },
      { icon: '📋', label: 'Audit Log', path: '/admin/audit-log'  },
    ],
  },
] as const

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdminSidebar({
  activeItem,
  documentRequestCount = 0,
}: AdminSidebarProps) {
  const navigate = useNavigate()

  return (
    <aside style={{
      width: 220,
      background: '#0D3B11',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: 0, left: 0, bottom: 0,
      zIndex: 100,
    }}>

      {/* ── Brand ── */}
      <div style={{
        padding: '1.1rem 1rem',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, flexShrink: 0,
        }}>🎓</div>
        <div>
          <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Ronik Polytechnic</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginTop: 1 }}>Admin Portal</div>
        </div>
      </div>

      {/* ── Nav sections ── */}
      <div style={{ flex: 1, paddingTop: 6, paddingBottom: 6, overflowY: 'auto' }}>
        {NAV_SECTIONS.map(section => (
          <div key={section.label}>
            {/* Section label */}
            <div style={{
              fontSize: 9.5, fontWeight: 700,
              color: 'rgba(255,255,255,0.28)',
              textTransform: 'uppercase', letterSpacing: '0.08em',
              padding: '12px 1rem 4px',
            }}>
              {section.label}
            </div>

            {/* Section items */}
            {section.items.map(item => {
              const isActive = item.label === activeItem
              const isDocReq = item.label === 'Document Requests'
              const badge = isDocReq && documentRequestCount > 0
                ? documentRequestCount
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
                      (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.07)'
                  }}
                  onMouseLeave={e => {
                    if (!isActive)
                      (e.currentTarget as HTMLDivElement).style.background = 'transparent'
                  }}
                >
                  <span style={{ fontSize: 15, width: 20, textAlign: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span style={{
                    fontSize: 13, flex: 1,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
                    fontWeight: isActive ? 500 : 400,
                  }}>
                    {item.label}
                  </span>
                  {badge !== null && (
                    <span style={{
                      background: '#C62828', color: '#fff',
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
        ))}
      </div>

      {/* ── User block / logout ── */}
      <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div
          onClick={() => navigate('/login')}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.07)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.background = 'transparent'
          }}
        >
          {/* Avatar */}
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            color: '#fff', fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>DA</div>

          {/* Name & role */}
          <div style={{ flex: 1 }}>
            <div style={{ color: '#fff', fontSize: 12, fontWeight: 500 }}>Dr. Afolabi</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginTop: 1 }}>
              Registrar · Super Admin
            </div>
          </div>

          {/* Logout arrow */}
          <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)' }}>→</span>
        </div>
      </div>

    </aside>
  )
}