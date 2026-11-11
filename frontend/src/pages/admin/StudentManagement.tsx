import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

// TODO: connect to API
const STUDENTS = [
  { id: 1, name: 'Samuel Adebayo',   matric: 'RON/ND/2023/0142',  dept: 'Computer Science',    programme: 'ND',  status: 'Active',    fees: 'Outstanding' },
  { id: 2, name: 'Chisom Okafor',    matric: 'RON/ND/2023/0089',  dept: 'Electrical Eng.',     programme: 'ND',  status: 'Active',    fees: 'Paid'        },
  { id: 3, name: 'Biodun Adeyemi',   matric: 'RON/HND/2022/0311', dept: 'Civil Engineering',   programme: 'HND', status: 'Active',    fees: 'Paid'        },
  { id: 4, name: 'Fatima Musa',      matric: 'RON/ND/2024/0012',  dept: 'Business Admin.',     programme: 'ND',  status: 'Active',    fees: 'Paid'        },
  { id: 5, name: 'Emeka Nwosu',      matric: 'RON/HND/2023/0198', dept: 'Mechanical Eng.',     programme: 'HND', status: 'Suspended', fees: 'Outstanding' },
  { id: 6, name: 'Aisha Bello',      matric: 'RON/ND/2023/0204',  dept: 'Computer Science',    programme: 'ND',  status: 'Active',    fees: 'Paid'        },
  { id: 7, name: 'Tunde Ogunleye',   matric: 'RON/HND/2022/0094', dept: 'Accountancy',         programme: 'HND', status: 'Active',    fees: 'Paid'        },
  { id: 8, name: 'Ngozi Eze',        matric: 'RON/ND/2024/0057',  dept: 'Mass Communication',  programme: 'ND',  status: 'Active',    fees: 'Outstanding' },
]

const DETAIL_ACTIONS = [
  { label: 'View full profile', icon: '👤', color: 'var(--text)' },
  { label: 'Payment history',   icon: '💳', color: 'var(--text)' },
  { label: 'View results',      icon: '📊', color: 'var(--text)' },
  { label: 'Suspend account',   icon: '🚫', color: 'var(--red)'  },
]

function statusBadge(status: string) {
  const styles: Record<string, React.CSSProperties> = {
    Active:    { background: 'var(--green-light)', color: 'var(--green)' },
    Suspended: { background: 'var(--red-bg)',       color: 'var(--red)'   },
  }
  return (
    <span style={{
      ...styles[status],
      fontSize: 11, fontWeight: 600,
      padding: '3px 10px', borderRadius: 20, display: 'inline-block',
    }}>{status}</span>
  )
}

function feesBadge(fees: string) {
  const isOutstanding = fees === 'Outstanding'
  return (
    <span style={{
      background: isOutstanding ? 'var(--gold-bg)' : 'var(--green-light)',
      color: isOutstanding ? 'var(--gold-mid)' : 'var(--green)',
      fontSize: 11, fontWeight: 600,
      padding: '3px 10px', borderRadius: 20, display: 'inline-block',
    }}>{fees}</span>
  )
}

export default function StudentManagement() {
  const [search, setSearch] = useState('')
  const [programmeFilter, setProgrammeFilter] = useState('All')
  const [deptFilter, setDeptFilter] = useState('All')
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const departments = ['All', ...Array.from(new Set(STUDENTS.map(s => s.dept)))]

  const filtered = STUDENTS.filter(s => {
    const matchSearch = search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.matric.toLowerCase().includes(search.toLowerCase())
    const matchProg = programmeFilter === 'All' || s.programme === programmeFilter
    const matchDept = deptFilter === 'All' || s.dept === deptFilter
    return matchSearch && matchProg && matchDept
  })

  const selected = STUDENTS.find(s => s.id === selectedId) ?? null

  const ndCount  = STUDENTS.filter(s => s.programme === 'ND').length
  const hndCount = STUDENTS.filter(s => s.programme === 'HND').length
  const outstanding = STUDENTS.filter(s => s.fees === 'Outstanding').length

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Students" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Student management</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              View, search, filter and manage all enrolled students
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
            }}>DA</div>
          </div>
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
            {[
              { label: 'Total students',    value: STUDENTS.length, sub: 'enrolled 2024/2025',      color: 'var(--text)',  alert: false },
              { label: 'ND students',        value: ndCount,         sub: 'National Diploma',        color: 'var(--text)',  alert: false },
              { label: 'HND students',       value: hndCount,        sub: 'Higher National Diploma', color: 'var(--text)',  alert: false },
              { label: 'Outstanding fees',   value: outstanding,     sub: 'students with balance',   color: 'var(--gold)',  alert: true  },
            ].map(card => (
              <div key={card.label} style={{
                background: card.alert ? 'var(--gold-bg)' : '#fff',
                border: `1px solid ${card.alert ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius: 12, padding: '1.1rem 1.25rem',
              }}>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 8 }}>{card.label}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: card.color, lineHeight: 1 }}>{card.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Main content — table + detail panel */}
          <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 280px' : '1fr', gap: 16 }}>

            {/* Table section */}
            <div>
              {/* Search + filters toolbar */}
              <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                <input
                  type="text"
                  placeholder="Search by name or matric…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{
                    flex: 1, border: '1px solid var(--border)', borderRadius: 8,
                    padding: '8px 12px', fontSize: 13, background: '#fff',
                  }}
                />
                <select
                  value={programmeFilter}
                  onChange={e => setProgrammeFilter(e.target.value)}
                  style={{
                    border: '1px solid var(--border)', borderRadius: 8,
                    padding: '8px 12px', fontSize: 13, background: '#fff', cursor: 'pointer',
                  }}
                >
                  {['All', 'ND', 'HND'].map(p => <option key={p}>{p}</option>)}
                </select>
                <select
                  value={deptFilter}
                  onChange={e => setDeptFilter(e.target.value)}
                  style={{
                    border: '1px solid var(--border)', borderRadius: 8,
                    padding: '8px 12px', fontSize: 13, background: '#fff', cursor: 'pointer',
                    minWidth: 160,
                  }}
                >
                  {departments.map(d => <option key={d}>{d}</option>)}
                </select>
                <button style={{
                  background: '#fff', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '8px 16px', fontSize: 13,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  ⬇ Export
                </button>
              </div>

              {/* Student table */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '1fr 170px 100px 90px 100px 70px',
                  padding: '10px 16px', borderBottom: '1px solid var(--border)',
                  fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
                }}>
                  <span>Name / Matric</span>
                  <span>Department</span>
                  <span>Programme</span>
                  <span>Status</span>
                  <span>Fees</span>
                  <span />
                </div>

                {filtered.length === 0 && (
                  <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text2)', fontSize: 13 }}>
                    No students match your search.
                  </div>
                )}

                {filtered.map(student => {
                  const isSelected = selectedId === student.id
                  return (
                    <div
                      key={student.id}
                      style={{
                        display: 'grid', gridTemplateColumns: '1fr 170px 100px 90px 100px 70px',
                        padding: '13px 16px', borderBottom: '1px solid var(--border)',
                        alignItems: 'center', cursor: 'pointer',
                        background: isSelected ? 'var(--green-light)' : '#fff',
                        transition: 'background 0.1s',
                      }}
                      onClick={() => setSelectedId(isSelected ? null : student.id)}
                      onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)' }}
                      onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = '#fff' }}
                    >
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{student.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace', marginTop: 1 }}>{student.matric}</div>
                      </div>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>{student.dept}</span>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>{student.programme}</span>
                      <span>{statusBadge(student.status)}</span>
                      <span>{feesBadge(student.fees)}</span>
                      <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500, textAlign: 'right' }}>
                        View →
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Detail panel */}
            {selected && (
              <div style={{ position: 'sticky', top: 76, alignSelf: 'start' }}>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  {/* Panel header */}
                  <div style={{
                    padding: '1rem 1.25rem',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>Student detail</span>
                    <button
                      onClick={() => setSelectedId(null)}
                      style={{
                        background: 'none', border: 'none', fontSize: 16,
                        cursor: 'pointer', color: 'var(--text3)', lineHeight: 1,
                      }}
                    >×</button>
                  </div>

                  {/* Avatar + name */}
                  <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: '50%',
                      background: 'var(--green)', color: '#fff',
                      fontSize: 18, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 10px',
                    }}>
                      {selected.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{selected.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace', marginTop: 2 }}>{selected.matric}</div>
                    <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 6 }}>
                      {statusBadge(selected.status)}
                      {feesBadge(selected.fees)}
                    </div>
                  </div>

                  {/* Info rows */}
                  <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { label: 'Department',  value: selected.dept        },
                      { label: 'Programme',   value: selected.programme   },
                      { label: 'Session',     value: '2024/2025'          },
                    ].map(row => (
                      <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12, color: 'var(--text2)' }}>{row.label}</span>
                        <span style={{ fontSize: 12, fontWeight: 500 }}>{row.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {DETAIL_ACTIONS.map(action => (
                      <button
                        key={action.label}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          background: action.color === 'var(--red)' ? 'var(--red-bg)' : 'var(--surface2)',
                          border: `1px solid ${action.color === 'var(--red)' ? '#FFCDD2' : 'var(--border)'}`,
                          borderRadius: 8, padding: '9px 12px',
                          fontSize: 12, fontWeight: 500, color: action.color, cursor: 'pointer',
                          width: '100%', textAlign: 'left',
                        }}
                      >
                        <span>{action.icon}</span>
                        <span>{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}