import { useState, useMemo } from 'react'
import StaffSidebar from '../../components/StaffSidebar'

// ─── Types & helpers ─────────────────────────────────────────────────────────

interface Student {
  sn: number
  name: string
  matric: string
  score: number
}

function getGrade(score: number): { letter: string; points: number } {
  if (score >= 70) return { letter: 'A', points: 4.0 }
  if (score >= 60) return { letter: 'B', points: 3.0 }
  if (score >= 50) return { letter: 'C', points: 2.0 }
  if (score >= 45) return { letter: 'D', points: 1.0 }
  return { letter: 'F', points: 0.0 }
}

const GRADE_COLOR: Record<string, { color: string; bg: string }> = {
  A: { color: '#1B5E20', bg: '#E8F5E9' },
  B: { color: '#1565C0', bg: '#E3F2FD' },
  C: { color: '#6A1B9A', bg: '#F3E5F5' },
  D: { color: '#E65100', bg: '#FFF3E0' },
  F: { color: '#B71C1C', bg: '#FFEBEE' },
}

const COURSES = [
  { code: 'CSC 101', title: 'Introduction to Computing' },
  { code: 'CSC 103', title: 'Computer Hardware'         },
  { code: 'CSC 201', title: 'Data Structures'           },
  { code: 'CSC 203', title: 'Operating Systems'         },
]

const INITIAL_STUDENTS: Student[] = [
  { sn: 1,  name: 'Chisom Okafor',    matric: 'RON/ND/2023/0089',  score: 78 },
  { sn: 2,  name: 'Biodun Adeyemi',   matric: 'RON/HND/2022/0311', score: 65 },
  { sn: 3,  name: 'Fatima Musa',      matric: 'RON/ND/2024/0012',  score: 82 },
  { sn: 4,  name: 'Emeka Nwosu',      matric: 'RON/HND/2023/0198', score: 55 },
  { sn: 5,  name: 'Aisha Bello',      matric: 'RON/ND/2023/0204',  score: 42 },
  { sn: 6,  name: 'Tunde Olawale',    matric: 'RON/ND/2024/0088',  score: 70 },
  { sn: 7,  name: 'Grace Eze',        matric: 'RON/HND/2024/0045', score: 48 },
  { sn: 8,  name: 'Musa Ibrahim',     matric: 'RON/ND/2022/0319',  score: 91 },
  { sn: 9,  name: 'Ngozi Achebe',     matric: 'RON/HND/2023/0071', score: 60 },
  { sn: 10, name: 'Seun Adebisi',     matric: 'RON/ND/2023/0156',  score: 53 },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function UploadResults() {
  const [selectedCourse, setSelectedCourse] = useState(0)
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS)
  const [saved, setSaved] = useState(false)

  const course = COURSES[selectedCourse]

  const stats = useMemo(() => {
    const scores = students.map(s => s.score)
    const avg    = scores.reduce((a, b) => a + b, 0) / scores.length
    const high   = Math.max(...scores)
    const low    = Math.min(...scores)
    const passed = students.filter(s => s.score >= 45).length
    const dist   = { A: 0, B: 0, C: 0, D: 0, F: 0 }
    students.forEach(s => { dist[getGrade(s.score).letter as keyof typeof dist]++ })
    return { avg: avg.toFixed(1), high, low, passRate: Math.round((passed / students.length) * 100), dist }
  }, [students])

  function updateScore(sn: number, raw: string) {
    const val = Math.min(100, Math.max(0, Number(raw) || 0))
    setStudents(prev => prev.map(s => s.sn === sn ? { ...s, score: val } : s))
    setSaved(false)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F7FA' }}>

      <StaffSidebar activeItem="Upload Results" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Upload Results</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>2024/2025 · 2nd Semester</div>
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

        {/* Body */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Warning banner */}
          <div style={{
            background: '#FFF8E1', border: '1px solid #FFE082',
            borderRadius: 8, padding: '0.65rem 1rem',
            display: 'flex', alignItems: 'center', gap: 10,
            marginBottom: 20, fontSize: 13, color: '#795548',
          }}>
            <span style={{ fontSize: 16 }}>⚠️</span>
            <span>Once submitted, only the HOD can make changes to these results.</span>
          </div>

          {/* Course selector */}
          <div style={{
            background: '#fff', borderRadius: 10, border: '1px solid #E0E0E0',
            padding: '1rem 1.25rem', marginBottom: 16,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#555', flexShrink: 0 }}>
              Course:
            </label>
            <select
              value={selectedCourse}
              onChange={e => { setSelectedCourse(Number(e.target.value)); setSaved(false) }}
              style={{
                height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                fontSize: 13, padding: '0 12px', outline: 'none',
                background: '#fff', color: '#1A1A1A', cursor: 'pointer',
                fontWeight: 500, minWidth: 280,
              }}
            >
              {COURSES.map((c, i) => (
                <option key={c.code} value={i}>{c.code} — {c.title}</option>
              ))}
            </select>
            <span style={{ fontSize: 12, color: '#AAA' }}>
              {students.length} students enrolled
            </span>
          </div>

          {/* Two-panel layout */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>

            {/* Score table */}
            <div style={{
              flex: 1, background: '#fff', borderRadius: 10,
              border: '1px solid #E0E0E0', overflow: 'hidden',
            }}>
              <div style={{
                padding: '0.875rem 1.25rem', borderBottom: '1px solid #E0E0E0',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#333' }}>
                  {course.code} — {course.title}
                </span>
                {saved && (
                  <span style={{ fontSize: 12, color: '#1B5E20', display: 'flex', alignItems: 'center', gap: 4 }}>
                    ✓ Draft saved
                  </span>
                )}
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #E0E0E0' }}>
                      {['S/N', 'Student Name', 'Matric No.', 'Score (0–100)', 'Grade', 'Grade Points'].map(h => (
                        <th key={h} style={{
                          padding: '9px 14px', textAlign: 'left',
                          fontWeight: 600, color: '#555', fontSize: 12, whiteSpace: 'nowrap',
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s, i) => {
                      const { letter, points } = getGrade(s.score)
                      const gc = GRADE_COLOR[letter]
                      return (
                        <tr key={s.sn} style={{
                          borderBottom: '1px solid #F0F0F0',
                          background: i % 2 === 0 ? '#fff' : '#FAFAFA',
                        }}>
                          <td style={{ padding: '8px 14px', color: '#AAA', fontSize: 12 }}>{s.sn}</td>
                          <td style={{ padding: '8px 14px', fontWeight: 500, color: '#1A1A1A' }}>{s.name}</td>
                          <td style={{ padding: '8px 14px', color: '#666', fontFamily: 'monospace', fontSize: 12 }}>{s.matric}</td>
                          <td style={{ padding: '8px 14px' }}>
                            <input
                              type="number"
                              min={0} max={100}
                              value={s.score}
                              onChange={e => updateScore(s.sn, e.target.value)}
                              style={{
                                width: 70, height: 32, borderRadius: 6,
                                border: '1px solid #E0E0E0',
                                fontSize: 13, textAlign: 'center',
                                outline: 'none', fontWeight: 600,
                                color: s.score < 45 ? '#B71C1C' : '#1A1A1A',
                              }}
                            />
                          </td>
                          <td style={{ padding: '8px 14px' }}>
                            <span style={{
                              padding: '3px 10px', borderRadius: 20,
                              fontSize: 12, fontWeight: 700,
                              background: gc.bg, color: gc.color,
                            }}>{letter}</span>
                          </td>
                          <td style={{ padding: '8px 14px', fontWeight: 600, color: '#555' }}>
                            {points.toFixed(1)}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Action buttons */}
              <div style={{
                padding: '1rem 1.25rem', borderTop: '1px solid #E0E0E0',
                display: 'flex', gap: 10,
              }}>
                <button
                  onClick={() => setSaved(true)}
                  style={{
                    height: 38, padding: '0 20px', borderRadius: 7,
                    border: '1px solid #E0E0E0', background: '#fff',
                    color: '#333', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  }}
                >
                  💾 Save Draft
                </button>
                <button style={{
                  height: 38, padding: '0 20px', borderRadius: 7,
                  border: 'none', background: '#1B5E20',
                  color: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                }}>
                  ✅ Submit for HOD Approval
                </button>
              </div>
            </div>

            {/* Stats panel */}
            <div style={{
              width: 240, flexShrink: 0,
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>

              {/* Class stats */}
              <div style={{
                background: '#fff', borderRadius: 10, border: '1px solid #E0E0E0',
                overflow: 'hidden',
              }}>
                <div style={{
                  padding: '0.75rem 1rem', borderBottom: '1px solid #E0E0E0',
                  fontSize: 12, fontWeight: 600, color: '#333',
                }}>Class Statistics</div>
                <div style={{ padding: '0.75rem 1rem' }}>
                  {[
                    { label: 'Average',   value: stats.avg,         unit: '/100'  },
                    { label: 'Highest',   value: stats.high,        unit: '/100'  },
                    { label: 'Lowest',    value: stats.low,         unit: '/100'  },
                    { label: 'Pass rate', value: `${stats.passRate}%`, unit: ''   },
                  ].map(r => (
                    <div key={r.label} style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', paddingBottom: 8, marginBottom: 8,
                      borderBottom: '1px solid #F5F5F5',
                    }}>
                      <span style={{ fontSize: 12, color: '#888' }}>{r.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>
                        {r.value}<span style={{ fontSize: 10, color: '#AAA', fontWeight: 400 }}>{r.unit}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grade distribution */}
              <div style={{
                background: '#fff', borderRadius: 10, border: '1px solid #E0E0E0',
                overflow: 'hidden',
              }}>
                <div style={{
                  padding: '0.75rem 1rem', borderBottom: '1px solid #E0E0E0',
                  fontSize: 12, fontWeight: 600, color: '#333',
                }}>Grade Distribution</div>
                <div style={{ padding: '0.75rem 1rem' }}>
                  {(['A','B','C','D','F'] as const).map(g => {
                    const count = stats.dist[g]
                    const pct   = Math.round((count / students.length) * 100)
                    const gc    = GRADE_COLOR[g]
                    return (
                      <div key={g} style={{ marginBottom: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: gc.color }}>{g}</span>
                          <span style={{ fontSize: 11, color: '#AAA' }}>{count} student{count !== 1 ? 's' : ''}</span>
                        </div>
                        <div style={{ background: '#F0F0F0', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                          <div style={{
                            width: `${pct}%`, height: '100%',
                            background: gc.color, borderRadius: 4,
                            transition: 'width 0.3s',
                          }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}