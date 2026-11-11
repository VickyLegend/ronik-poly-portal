import { useState, useMemo } from 'react'
import StaffSidebar from '../../components/StaffSidebar'

// ─── Types & dummy data ───────────────────────────────────────────────────────

type CourseCode = 'CSC 101' | 'CSC 103' | 'CSC 201' | 'CSC 203'
type ResultStatus = 'Uploaded' | 'Pending' | 'Not uploaded'

interface Student {
  id: number
  name: string
  matric: string
  programme: string
  course: CourseCode
  attendance: number
  result: ResultStatus
}

const TABS: ('All' | CourseCode)[] = ['All', 'CSC 101', 'CSC 103', 'CSC 201', 'CSC 203']

const STUDENTS: Student[] = [
  // CSC 101 — Published
  { id: 1,  name: 'Chisom Okafor',  matric: 'RON/ND/2023/0089',  programme: 'ND Computer Science',  course: 'CSC 101', attendance: 92, result: 'Uploaded'     },
  { id: 2,  name: 'Fatima Musa',    matric: 'RON/ND/2024/0012',  programme: 'ND Computer Science',  course: 'CSC 101', attendance: 88, result: 'Uploaded'     },
  { id: 3,  name: 'Tunde Olawale',  matric: 'RON/ND/2024/0088',  programme: 'ND Computer Science',  course: 'CSC 101', attendance: 71, result: 'Uploaded'     },
  { id: 4,  name: 'Aisha Bello',    matric: 'RON/ND/2023/0204',  programme: 'ND Computer Science',  course: 'CSC 101', attendance: 54, result: 'Uploaded'     },
  // CSC 103 — Awaiting HOD
  { id: 5,  name: 'Musa Ibrahim',   matric: 'RON/ND/2022/0319',  programme: 'ND Computer Science',  course: 'CSC 103', attendance: 95, result: 'Uploaded'     },
  { id: 6,  name: 'Seun Adebisi',   matric: 'RON/ND/2023/0156',  programme: 'ND Computer Science',  course: 'CSC 103', attendance: 80, result: 'Uploaded'     },
  { id: 7,  name: 'Adebayo Samuel', matric: 'RON/ND/2024/0031',  programme: 'ND Computer Science',  course: 'CSC 103', attendance: 66, result: 'Uploaded'     },
  { id: 8,  name: 'Halima Yusuf',   matric: 'RON/ND/2024/0067',  programme: 'ND Computer Science',  course: 'CSC 103', attendance: 58, result: 'Uploaded'     },
  // CSC 201 — Draft
  { id: 9,  name: 'Biodun Adeyemi', matric: 'RON/HND/2022/0311', programme: 'HND Computer Science', course: 'CSC 201', attendance: 90, result: 'Pending'      },
  { id: 10, name: 'Emeka Nwosu',    matric: 'RON/HND/2023/0198', programme: 'HND Computer Science', course: 'CSC 201', attendance: 77, result: 'Pending'      },
  { id: 11, name: 'Ngozi Achebe',   matric: 'RON/HND/2023/0071', programme: 'HND Computer Science', course: 'CSC 201', attendance: 63, result: 'Pending'      },
  { id: 12, name: 'Kemi Alabi',     matric: 'RON/HND/2023/0122', programme: 'HND Computer Science', course: 'CSC 201', attendance: 84, result: 'Pending'      },
  // CSC 203 — Not submitted
  { id: 13, name: 'Grace Eze',      matric: 'RON/HND/2024/0045', programme: 'HND Computer Science', course: 'CSC 203', attendance: 73, result: 'Not uploaded' },
  { id: 14, name: 'Ibrahim Lawal',  matric: 'RON/HND/2024/0093', programme: 'HND Computer Science', course: 'CSC 203', attendance: 49, result: 'Not uploaded' },
  { id: 15, name: 'Funke Ojo',      matric: 'RON/HND/2022/0254', programme: 'HND Computer Science', course: 'CSC 203', attendance: 86, result: 'Not uploaded' },
]

const RESULT_STYLE: Record<ResultStatus, { bg: string; color: string }> = {
  'Uploaded':     { bg: '#E8F5E9', color: '#1B5E20' },
  'Pending':      { bg: '#FFF8E1', color: '#B26A00' },
  'Not uploaded': { bg: '#FFEBEE', color: '#B71C1C' },
}

function attendanceColor(pct: number): string {
  if (pct >= 75) return '#1B5E20'
  if (pct >= 60) return '#E6A100'
  return '#B71C1C'
}

function initials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function MyStudents() {
  const [activeTab, setActiveTab] = useState<'All' | CourseCode>('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: STUDENTS.length }
    STUDENTS.forEach(s => { map[s.course] = (map[s.course] ?? 0) + 1 })
    return map
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return STUDENTS.filter(s => {
      const matchesTab = activeTab === 'All' || s.course === activeTab
      const matchesQuery =
        q === '' ||
        s.name.toLowerCase().includes(q) ||
        s.matric.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [activeTab, query])

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F6F8' }}>

      <StaffSidebar activeItem="My Students" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* ── Topbar ── */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>My Students</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
              2024/2025 · 2nd Semester
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#1B5E20', color: '#fff',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>SK</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A1A' }}>Dr. Salau Kareem</div>
              <div style={{ fontSize: 10, color: '#888' }}>Lecturer · Comp. Science</div>
            </div>
          </div>
        </header>

        {/* ── Body ── */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Course filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {TABS.map(tab => {
              const isActive = tab === activeTab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '7px 16px', borderRadius: 20,
                    border: isActive ? '1px solid #1B5E20' : '1px solid #E0E0E0',
                    background: isActive ? '#1B5E20' : '#fff',
                    color: isActive ? '#fff' : '#555',
                    fontSize: 12, fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                >
                  {tab}
                  <span style={{
                    background: isActive ? 'rgba(255,255,255,0.22)' : '#F0F0F0',
                    color: isActive ? '#fff' : '#777',
                    fontSize: 10, fontWeight: 700,
                    padding: '1px 7px', borderRadius: 10,
                  }}>
                    {counts[tab] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', marginBottom: 16, maxWidth: 380 }}>
            <span style={{
              position: 'absolute', left: 12, top: '50%',
              transform: 'translateY(-50%)', fontSize: 13, color: '#AAA',
              pointerEvents: 'none',
            }}>🔍</span>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name or matric number..."
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '9px 12px 9px 34px',
                border: '1px solid #E0E0E0', borderRadius: 8,
                background: '#fff', fontSize: 13, color: '#1A1A1A',
                outline: 'none',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#1B5E20' }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E0E0E0' }}
            />
          </div>

          {/* Table card */}
          <div style={{
            background: '#fff', border: '1px solid #E0E0E0',
            borderRadius: 10, overflow: 'hidden',
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  {['Name', 'Matric', 'Programme', 'Attendance %', 'Result status'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left', padding: '11px 1.25rem',
                      fontSize: 10, fontWeight: 600, color: '#888',
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      borderBottom: '1px solid #E0E0E0',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{
                      padding: '2.5rem 1rem', textAlign: 'center',
                      fontSize: 13, color: '#999',
                    }}>
                      No students match your search.
                    </td>
                  </tr>
                ) : (
                  filtered.map((s, i) => {
                    const rs = RESULT_STYLE[s.result]
                    const attColor = attendanceColor(s.attendance)
                    return (
                      <tr
                        key={s.id}
                        style={{
                          borderBottom: i === filtered.length - 1 ? 'none' : '1px solid #F0F0F0',
                          transition: 'background 0.12s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#FAFCFA' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                      >
                        {/* Name */}
                        <td style={{ padding: '11px 1.25rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                              width: 30, height: 30, borderRadius: '50%',
                              background: '#E8F5E9', color: '#1B5E20',
                              fontSize: 10, fontWeight: 700, flexShrink: 0,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {initials(s.name)}
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>{s.name}</div>
                              <div style={{ fontSize: 11, color: '#AAA', marginTop: 1 }}>{s.course}</div>
                            </div>
                          </div>
                        </td>

                        {/* Matric */}
                        <td style={{ padding: '11px 1.25rem', fontSize: 12, color: '#555', fontFamily: 'monospace' }}>
                          {s.matric}
                        </td>

                        {/* Programme */}
                        <td style={{ padding: '11px 1.25rem', fontSize: 12, color: '#555' }}>
                          {s.programme}
                        </td>

                        {/* Attendance */}
                        <td style={{ padding: '11px 1.25rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 64, height: 6, borderRadius: 3,
                              background: '#EEE', overflow: 'hidden',
                            }}>
                              <div style={{
                                width: `${s.attendance}%`, height: '100%',
                                background: attColor, borderRadius: 3,
                              }} />
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 600, color: attColor }}>
                              {s.attendance}%
                            </span>
                          </div>
                        </td>

                        {/* Result status */}
                        <td style={{ padding: '11px 1.25rem' }}>
                          <span style={{
                            padding: '4px 11px', borderRadius: 20,
                            fontSize: 11, fontWeight: 600,
                            background: rs.bg, color: rs.color,
                            whiteSpace: 'nowrap',
                          }}>
                            {s.result}
                          </span>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>

            {/* Footer */}
            <div style={{
              padding: '10px 1.25rem', borderTop: '1px solid #F0F0F0',
              background: '#FAFAFA', fontSize: 11, color: '#888',
            }}>
              Showing {filtered.length} of {STUDENTS.length} students
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}