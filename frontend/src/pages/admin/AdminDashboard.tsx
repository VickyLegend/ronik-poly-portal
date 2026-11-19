import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'
import { useAuth } from '../../context/AuthContext'
import { apiFetch } from '../../lib/api'

// TODO: connect to API
const REVENUE = [
  { label: 'Today',         value: '₦1,275,000'  },
  { label: 'This week',     value: '₦6,420,000'  },
  { label: 'This semester', value: '₦48,350,000' },
  { label: 'Platform fees', value: '₦1,423,500'  },
]

const STAT_CARDS = [
  { label: 'Total students',       value: String(totalStudents), sub: 'active enrolments',          color: 'var(--text)',  alert: false },
  { label: 'Fees collected',       value: '94%',   sub: 'of expected this semester',  color: 'var(--green)', alert: false },
  { label: 'Hostel occupancy',     value: '87%',   sub: 'across all 4 blocks',        color: 'var(--green)', alert: false },
  { label: 'Pending doc requests', value: '7',     sub: 'awaiting processing',        color: 'var(--gold)',  alert: true  },
]

// TODO: connect to API
const TRANSACTIONS = [
  { name: 'Chisom Okafor',    matric: 'RON/ND/2023/0089', type: 'School fees',    time: '9:14 AM',  amount: '₦85,000' },
  { name: 'Biodun Adeyemi',   matric: 'RON/HND/2022/0311', type: 'Hostel — Blk B', time: '9:02 AM',  amount: '₦24,000' },
  { name: 'Fatima Musa',      matric: 'RON/ND/2024/0012',  type: 'Acceptance fee', time: '8:47 AM',  amount: '₦35,000' },
  { name: 'Emeka Nwosu',      matric: 'RON/HND/2023/0198', type: 'School fees',    time: '8:31 AM',  amount: '₦85,000' },
  { name: 'Aisha Bello',      matric: 'RON/ND/2023/0204',  type: 'Course reg.',    time: '8:15 AM',  amount: '₦5,000'  },
]

const HOSTEL_BLOCKS = [
  { name: 'Block A', total: 60, occupied: 54 },
  { name: 'Block B', total: 60, occupied: 50 },
  { name: 'Block C', total: 48, occupied: 38 },
  { name: 'Block D', total: 48, occupied: 44 },
]

const QUICK_ACTIONS = [
  { label: 'Add student',       icon: '➕', path: '/admin/students'          },
  { label: 'Manual allocation', icon: '🏠', path: '/admin/hostel'            },
  { label: 'Doc requests',      icon: '📄', path: '/admin/document-requests' },
  { label: 'Settings',          icon: '⚙️', path: '/admin/settings'          },
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    apiFetch('/admin/stats/')
      .then((data: any) => setStats(data))
      .catch(() => {})
  }, [])

  const firstName   = user?.first_name ?? ''
  const lastName    = user?.last_name  ?? ''
  const initials    = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
  const totalStudents = stats?.total_students ?? '—'

  function getGreeting() {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Dashboard" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{`${getGreeting()}, ${firstName} 👋`}</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              2024/2025 · 1st Semester · Ronik Polytechnic
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <span style={{
              background: 'var(--green-light)', color: 'var(--green)',
              fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
            }}>Super Admin</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }>{initials}</div>
          </div>
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Revenue hero banner */}
          <div style={{
            background: '#0D3B11', borderRadius: 12,
            padding: '1.5rem 2rem', marginBottom: '1.5rem',
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
          }}>
            {REVENUE.map((item, i) => (
              <div key={item.label} style={{
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                paddingLeft: i > 0 ? '1rem' : 0,
              }}>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginBottom: 6 }}>
                  {item.label}
                </div>
                <div style={{
                  color: i === 3 ? 'var(--gold)' : '#fff',
                  fontSize: 22, fontWeight: 700, lineHeight: 1,
                }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Stat cards */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12, marginBottom: '1.5rem',
          }}>
            {STAT_CARDS.map(card => (
              <div key={card.label} style={{
                background: card.alert ? 'var(--gold-bg)' : '#fff',
                border: `1px solid ${card.alert ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius: 12, padding: '1.1rem 1.25rem',
              }}>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 8 }}>
                  {card.label}
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: card.color, lineHeight: 1 }}>
                  {card.value}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Bottom grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>

            {/* Live transactions */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Live transactions — today
              </div>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '1fr 160px 130px 80px 100px',
                  padding: '10px 16px', borderBottom: '1px solid var(--border)',
                  fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
                }}>
                  <span>Student</span>
                  <span>Matric</span>
                  <span>Type</span>
                  <span>Time</span>
                  <span style={{ textAlign: 'right' }}>Amount</span>
                </div>
                {TRANSACTIONS.map((tx, i) => (
                  <div key={i} style={{
                    display: 'grid', gridTemplateColumns: '1fr 160px 130px 80px 100px',
                    padding: '12px 16px', borderBottom: '1px solid var(--border)',
                    alignItems: 'center',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: 'var(--green-light)', color: 'var(--green)',
                        fontSize: 10, fontWeight: 700,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {tx.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{tx.name}</span>
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{tx.matric}</span>
                    <span style={{ fontSize: 12, color: 'var(--text2)' }}>{tx.type}</span>
                    <span style={{ fontSize: 12, color: 'var(--text3)' }}>{tx.time}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)', textAlign: 'right' }}>
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Hostel occupancy */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                  Hostel occupancy
                </div>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {HOSTEL_BLOCKS.map(block => {
                    const pct = Math.round((block.occupied / block.total) * 100)
                    const barColor = pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--green)' : 'var(--gold)'
                    return (
                      <div key={block.name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 500 }}>{block.name}</span>
                          <span style={{ fontSize: 11, color: 'var(--text2)' }}>
                            {block.occupied}/{block.total} · {pct}%
                          </span>
                        </div>
                        <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', width: `${pct}%`,
                            background: barColor, borderRadius: 3,
                          }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quick actions */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                  Quick actions
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {QUICK_ACTIONS.map(action => (
                    <div
                      key={action.label}
                      onClick={() => navigate(action.path)}
                      style={{
                        background: '#fff', border: '1px solid var(--border)',
                        borderRadius: 10, padding: '12px',
                        cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 6,
                      }}
                      onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--green)'}
                      onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'}
                    >
                      <span style={{ fontSize: 20 }}>{action.icon}</span>
                      <span style={{ fontSize: 12, fontWeight: 500 }}>{action.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}