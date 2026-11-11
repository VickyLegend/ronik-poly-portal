import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

// ─── Dummy data ───────────────────────────────────────────────────────────────

const STAT_CARDS = [
  { label: 'Total staff',  value: '24', sub: 'active staff members', color: '#1B5E20' },
  { label: 'Lecturers',    value: '18', sub: 'teaching staff',        color: '#1565C0' },
  { label: 'Admin staff',  value: '6',  sub: 'non-teaching staff',    color: '#6A1B9A' },
]

type StaffStatus = 'Active' | 'On Leave' | 'Suspended'

interface StaffMember {
  id: string
  name: string
  department: string
  role: string
  status: StaffStatus
  courses: number
  email: string
  phone: string
  joined: string
  initials: string
}

const STAFF_LIST: StaffMember[] = [
  { id: 'RON/STAFF/2019/042', name: 'Dr. Salau Kareem',    department: 'Computer Science',   role: 'Lecturer',          status: 'Active',    courses: 4, email: 's.kareem@ronikpolytechnic.edu.ng',    phone: '08012345678', joined: 'Sep 2019', initials: 'SK' },
  { id: 'RON/STAFF/2017/011', name: 'Dr. Afolabi Taiwo',   department: 'Administration',     role: 'Registrar',         status: 'Active',    courses: 0, email: 'a.taiwo@ronikpolytechnic.edu.ng',     phone: '08098765432', joined: 'Jan 2017', initials: 'AT' },
  { id: 'RON/STAFF/2020/058', name: 'Mrs. Funke Adeyemi',  department: 'Electrical Eng.',    role: 'Senior Lecturer',   status: 'Active',    courses: 3, email: 'f.adeyemi@ronikpolytechnic.edu.ng',   phone: '08023456789', joined: 'Mar 2020', initials: 'FA' },
  { id: 'RON/STAFF/2021/063', name: 'Mr. Chukwu Emeka',    department: 'Computer Science',   role: 'Lecturer',          status: 'Active',    courses: 3, email: 'c.emeka@ronikpolytechnic.edu.ng',     phone: '08034567890', joined: 'Aug 2021', initials: 'CE' },
  { id: 'RON/STAFF/2018/029', name: 'Dr. Hauwa Musa',      department: 'Business Admin.',    role: 'HOD',               status: 'Active',    courses: 2, email: 'h.musa@ronikpolytechnic.edu.ng',      phone: '08045678901', joined: 'Jun 2018', initials: 'HM' },
  { id: 'RON/STAFF/2022/074', name: 'Mr. Tunde Olatunji',  department: 'Accounts',           role: 'Bursar',            status: 'Active',    courses: 0, email: 't.olatunji@ronikpolytechnic.edu.ng',  phone: '08056789012', joined: 'Feb 2022', initials: 'TO' },
  { id: 'RON/STAFF/2019/038', name: 'Mrs. Ngozi Obi',      department: 'Mechanical Eng.',    role: 'Senior Lecturer',   status: 'On Leave',  courses: 2, email: 'n.obi@ronikpolytechnic.edu.ng',       phone: '08067890123', joined: 'Nov 2019', initials: 'NO' },
  { id: 'RON/STAFF/2023/091', name: 'Mr. Biodun Fasanya',  department: 'Computer Science',   role: 'Lecturer',          status: 'Active',    courses: 2, email: 'b.fasanya@ronikpolytechnic.edu.ng',   phone: '08078901234', joined: 'Jan 2023', initials: 'BF' },
]

const STATUS_STYLE: Record<StaffStatus, { bg: string; color: string }> = {
  Active:    { bg: '#E8F5E9', color: '#1B5E20' },
  'On Leave':{ bg: '#FFF8E1', color: '#E65100' },
  Suspended: { bg: '#FFEBEE', color: '#B71C1C' },
}

const AVATAR_COLORS = ['#1B5E20','#1565C0','#6A1B9A','#B71C1C','#E65100','#004D40','#1A237E','#880E4F']

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdminStaff() {
  const [selectedId, setSelectedId] = useState<string | null>(STAFF_LIST[0].id)
  const selected = STAFF_LIST.find(s => s.id === selectedId) ?? null

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F7FA' }}>

      <AdminSidebar activeItem="Staff" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Staff Management</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>Manage teaching and non-teaching staff</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button style={{
              height: 36, padding: '0 16px',
              borderRadius: 7, border: 'none',
              background: '#1B5E20', color: '#fff',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
            }}>
              + Add Staff
            </button>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>DA</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A1A' }}>Dr. Afolabi</div>
              <div style={{ fontSize: 10, color: '#888' }}>Registrar · Super Admin</div>
            </div>
          </div>
        </header>

        {/* Body */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
            {STAT_CARDS.map(card => (
              <div key={card.label} style={{
                background: '#fff', borderRadius: 10,
                border: '1px solid #E0E0E0',
                padding: '1.1rem 1.25rem',
              }}>
                <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
                  {card.label}
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, color: card.color, marginBottom: 4 }}>
                  {card.value}
                </div>
                <div style={{ fontSize: 11, color: '#AAA' }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Two-panel layout */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>

            {/* Staff table */}
            <div style={{
              flex: 1, background: '#fff', borderRadius: 10,
              border: '1px solid #E0E0E0', overflow: 'hidden',
            }}>
              <div style={{
                padding: '0.875rem 1.25rem', borderBottom: '1px solid #E0E0E0',
                fontSize: 13, fontWeight: 600, color: '#333',
              }}>
                All Staff ({STAFF_LIST.length})
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #E0E0E0' }}>
                      {['Name', 'Department', 'Role', 'Status', 'Courses', 'Action'].map(h => (
                        <th key={h} style={{
                          padding: '9px 14px', textAlign: 'left',
                          fontWeight: 600, color: '#555', fontSize: 12, whiteSpace: 'nowrap',
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {STAFF_LIST.map((s, i) => {
                      const isSelected = s.id === selectedId
                      return (
                        <tr
                          key={s.id}
                          onClick={() => setSelectedId(s.id)}
                          style={{
                            borderBottom: '1px solid #F0F0F0',
                            background: isSelected ? '#F1F8E9' : (i % 2 === 0 ? '#fff' : '#FAFAFA'),
                            cursor: 'pointer',
                            transition: 'background 0.1s',
                          }}
                        >
                          <td style={{ padding: '10px 14px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{
                                width: 28, height: 28, borderRadius: '50%',
                                background: AVATAR_COLORS[i % AVATAR_COLORS.length],
                                color: '#fff', fontSize: 10, fontWeight: 700,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                              }}>{s.initials}</div>
                              <span style={{ fontWeight: 500, color: '#1A1A1A' }}>{s.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '10px 14px', color: '#555' }}>{s.department}</td>
                          <td style={{ padding: '10px 14px', color: '#555' }}>{s.role}</td>
                          <td style={{ padding: '10px 14px' }}>
                            <span style={{
                              padding: '3px 9px', borderRadius: 20,
                              fontSize: 11, fontWeight: 600,
                              background: STATUS_STYLE[s.status].bg,
                              color: STATUS_STYLE[s.status].color,
                            }}>{s.status}</span>
                          </td>
                          <td style={{ padding: '10px 14px', color: '#555', textAlign: 'center' }}>
                            {s.courses > 0 ? s.courses : '—'}
                          </td>
                          <td style={{ padding: '10px 14px' }}>
                            <button
                              onClick={e => { e.stopPropagation(); setSelectedId(s.id) }}
                              style={{
                                padding: '4px 12px', borderRadius: 6,
                                border: '1px solid #E0E0E0', background: '#fff',
                                fontSize: 12, color: '#555', cursor: 'pointer',
                              }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detail panel */}
            {selected && (
              <div style={{
                width: 280, flexShrink: 0,
                background: '#fff', borderRadius: 10,
                border: '1px solid #E0E0E0',
                overflow: 'hidden',
              }}>
                {/* Header */}
                <div style={{
                  background: '#1B5E20', padding: '1.25rem',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.25)',
                    color: '#fff', fontSize: 18, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{selected.initials}</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{selected.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>{selected.role}</div>
                  </div>
                  <span style={{
                    padding: '3px 12px', borderRadius: 20,
                    fontSize: 11, fontWeight: 600,
                    background: STATUS_STYLE[selected.status].bg,
                    color: STATUS_STYLE[selected.status].color,
                  }}>{selected.status}</span>
                </div>

                {/* Info rows */}
                <div style={{ padding: '1rem 1.1rem' }}>
                  {[
                    { label: 'Staff ID',    value: selected.id        },
                    { label: 'Department',  value: selected.department },
                    { label: 'Email',       value: selected.email     },
                    { label: 'Phone',       value: selected.phone     },
                    { label: 'Joined',      value: selected.joined    },
                    { label: 'Courses',     value: selected.courses > 0 ? `${selected.courses} assigned` : 'None' },
                  ].map(row => (
                    <div key={row.label} style={{
                      display: 'flex', flexDirection: 'column', gap: 2,
                      paddingBottom: 10, marginBottom: 10,
                      borderBottom: '1px solid #F0F0F0',
                    }}>
                      <span style={{ fontSize: 10, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {row.label}
                      </span>
                      <span style={{ fontSize: 12, color: '#333', wordBreak: 'break-all' }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* Action buttons */}
                <div style={{ padding: '0 1.1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button style={{
                    width: '100%', height: 34, borderRadius: 7,
                    border: 'none', background: '#1B5E20', color: '#fff',
                    fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  }}>Edit Profile</button>
                  <button style={{
                    width: '100%', height: 34, borderRadius: 7,
                    border: '1px solid #E0E0E0', background: '#fff', color: '#555',
                    fontSize: 13, cursor: 'pointer',
                  }}>Reset Password</button>
                  <button style={{
                    width: '100%', height: 34, borderRadius: 7,
                    border: '1px solid #FFCDD2', background: '#FFF5F5', color: '#B71C1C',
                    fontSize: 13, cursor: 'pointer',
                  }}>Suspend Account</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}