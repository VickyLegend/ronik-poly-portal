import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'
import { useAuth } from '../../context/AuthContext'
import { studentApi } from '../../lib/api'

interface StudentProfile {
  matric_number: string
  department:    string
  programme:     string
  entry_year:    string
  user: {
    first_name: string
    last_name:  string
    email:      string
  }
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [profile, setProfile] = useState<StudentProfile | null>(null)

  useEffect(() => {
    studentApi.getProfile()
      .then((data: any) => setProfile(data))
      .catch(() => {})
  }, [])

  // Use profile data if loaded, fall back to auth context user while loading
  const firstName = profile?.user.first_name ?? user?.first_name ?? ''
  const lastName  = profile?.user.last_name  ?? user?.last_name  ?? ''
  const matric    = profile?.matric_number   ?? '—'
  const dept      = profile?.department      ?? '—'
  const initials  = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Dashboard" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{getGreeting()}, {firstName} 👋</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              {profile?.entry_year ?? '—'} · {matric} · {dept}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <div
              onClick={logout}
              title="Log out"
              style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--green)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >{initials || '?'}</div>
          </div>
        </header>

        {/* Alert banner */}
        <div style={{ background: 'var(--gold-bg)', borderBottom: '1px solid var(--gold)', padding: '10px 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>⚠️</span>
            <span style={{ fontSize: 13, color: 'var(--gold-text)', fontWeight: 500 }}>School fees due 15 Nov 2025</span>
            <span style={{ fontSize: 12, color: 'var(--gold-mid)' }}>— pay now to avoid course registration block</span>
          </div>
          <button onClick={() => navigate('/student/pay-fees')} style={{ background: 'var(--gold)', color: 'var(--gold-text)', border: 'none', borderRadius: 'var(--radius)', padding: '6px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Pay now →</button>
        </div>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
            {[
              { label: 'Current CGPA',       value: '3.72',           sub: 'out of 4.00 · Upper credit',  color: 'var(--green)' },
              { label: 'Courses registered',  value: '6',              sub: 'this semester · 18 units',    color: 'var(--text)'  },
              { label: 'Hostel',              value: 'Block A · Rm 12', sub: 'Active · Paid',              color: 'var(--text)', small: true },
              { label: 'Pending payments',    value: '1',              sub: 'school fees outstanding',     color: 'var(--red)'   },
            ].map(card => (
              <div key={card.label} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.1rem 1.25rem' }}>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{card.label}</div>
                <div style={{ fontSize: (card as any).small ? 15 : 26, fontWeight: 700, color: card.color, lineHeight: 1 }}>{card.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Bottom grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>

            {/* Payment history */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Payment history</div>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 90px', padding: '10px 16px', borderBottom: '1px solid var(--border)', fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase' }}>
                  <span>Description</span><span>Date</span><span>Ref</span><span style={{ textAlign: 'right' }}>Amount</span>
                </div>
                {[
                  { name: 'Acceptance fee',      date: '12 Sep 2024', ref: 'FLW-001234', amount: '₦35,000', paid: true  },
                  { name: 'Hostel — Block A',    date: '14 Sep 2024', ref: 'FLW-001289', amount: '₦24,000', paid: true  },
                  { name: 'Course reg. fee',     date: '20 Sep 2024', ref: 'FLW-001301', amount: '₦5,000',  paid: true  },
                  { name: 'School fees 2024/25', date: 'Due 15 Nov',  ref: '—',          amount: '₦85,000', paid: false },
                ].map(row => (
                  <div key={row.name} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 90px', padding: '12px 16px', borderBottom: '1px solid var(--border)', alignItems: 'center', background: row.paid ? '#fff' : '#FFFDF0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: row.paid ? 'var(--green-light)' : '#FFF3CD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{row.paid ? '✓' : '⏳'}</div>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{row.name}</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text2)' }}>{row.date}</span>
                    <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{row.ref}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, textAlign: 'right', color: row.paid ? 'var(--green)' : 'var(--gold-mid)' }}>{row.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Quick actions</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { icon: '💳', label: 'Pay fees',  sub: 'School, hostel & more', path: '/student/pay-fees'  },
                  { icon: '🏠', label: 'Hostel',    sub: 'Book your room',        path: '/student/hostel'    },
                  { icon: '📊', label: 'Results',   sub: 'Calculate your GPA',    path: '/student/results'   },
                  { icon: '📄', label: 'Documents', sub: 'Request & reprint',     path: '/student/documents' },
                  { icon: '📖', label: 'Courses',   sub: 'Register courses',      path: '/student/courses'   },
                  { icon: '👤', label: 'Profile',   sub: 'Update your details',   path: '/student/profile'   },
                ].map(action => (
                  <div key={action.label} onClick={() => navigate(action.path)} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1rem', cursor: 'pointer' }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{action.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{action.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>{action.sub}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}
