import { useState } from 'react'
import StudentSidebar from '../../components/StudentSidebar'

// TODO: connect to API
const SEMESTER_RESULTS = [
  { code: 'CSC101', title: 'Intro to Computing',   units: 3, score: 78 },
  { code: 'CSC103', title: 'Computer Hardware',     units: 2, score: 65 },
  { code: 'MTH101', title: 'Mathematics I',          units: 3, score: 52 },
  { code: 'GST101', title: 'Communication English',  units: 2, score: 71 },
  { code: 'CSC105', title: 'Intro to Programming',   units: 4, score: 88 },
  { code: 'PHY101', title: 'General Physics I',      units: 4, score: 60 },
]

const CGPA_HISTORY = [
  { semester: '2023/24 · 1st', gpa: 3.50, units: 18 },
  { semester: '2023/24 · 2nd', gpa: 3.65, units: 20 },
  { semester: '2024/25 · 1st', gpa: 3.82, units: 18 },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getGrade(score: number): { letter: string; points: number } {
  if (score >= 70) return { letter: 'A', points: 4.0 }
  if (score >= 60) return { letter: 'B', points: 3.0 }
  if (score >= 50) return { letter: 'C', points: 2.0 }
  if (score >= 45) return { letter: 'D', points: 1.0 }
  return { letter: 'F', points: 0.0 }
}

function gradeColor(letter: string): string {
  if (letter === 'A') return 'var(--green)'
  if (letter === 'B') return '#1565C0'
  if (letter === 'C') return '#E65100'
  if (letter === 'D') return '#6D4C41'
  return 'var(--red)'
}

function calcGPA(courses: { units: number; score: number }[]): number {
  const totalUnits = courses.reduce((s, c) => s + c.units, 0)
  const weightedPoints = courses.reduce((s, c) => s + c.units * getGrade(c.score).points, 0)
  return totalUnits ? Math.round((weightedPoints / totalUnits) * 100) / 100 : 0
}

// ─── Component ────────────────────────────────────────────────────────────────

type TabId = '1st' | '2nd' | 'cgpa'

export default function Results() {
  const [activeTab, setActiveTab] = useState<TabId>('1st')

  // GPA calculator state
  const [calcScores, setCalcScores] = useState<Record<string, string>>({})

  const gpa = calcGPA(SEMESTER_RESULTS)

  const calcCourses = SEMESTER_RESULTS.map(c => ({
    ...c,
    score: calcScores[c.code] !== undefined ? Number(calcScores[c.code]) : c.score,
  }))
  const hypotheticalGPA = calcGPA(calcCourses)

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Results" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Results & GPA</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              2024/2025 · RON/ND/2023/0142 · Computer Science
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'var(--green)', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>AS</div>
          </div>
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* CGPA hero */}
          <div style={{
            background: 'var(--green)', borderRadius: 12,
            padding: '1.25rem 1.75rem', marginBottom: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '3rem',
          }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, marginBottom: 4 }}>
                Cumulative GPA
              </div>
              <div style={{ color: '#fff', fontSize: 36, fontWeight: 700, lineHeight: 1 }}>
                3.72
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 }}>
                Upper Credit · out of 4.00
              </div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.15)', alignSelf: 'stretch' }} />
            {[
              { label: 'Semesters completed', value: '3' },
              { label: 'Total units passed',  value: '56' },
              { label: 'Programme',           value: 'ND Year 1' },
            ].map(item => (
              <div key={item.label}>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 4 }}>
                  {item.label}
                </div>
                <div style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Tab switcher */}
          <div style={{
            display: 'flex', gap: 4, marginBottom: '1.25rem',
            borderBottom: '1px solid var(--border)', paddingBottom: 0,
          }}>
            {(['1st', '2nd', 'cgpa'] as TabId[]).map(tab => {
              const label = tab === 'cgpa' ? 'CGPA History' : `${tab} Semester`
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '8px 16px', fontSize: 13, fontWeight: activeTab === tab ? 600 : 400,
                    color: activeTab === tab ? 'var(--green)' : 'var(--text2)',
                    borderBottom: activeTab === tab ? '2px solid var(--green)' : '2px solid transparent',
                    marginBottom: -1,
                  }}
                >{label}</button>
              )
            })}
          </div>

          {/* ── 1st Semester ── */}
          {activeTab === '1st' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>

              {/* Results table */}
              <div>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  {/* Table header */}
                  <div style={{
                    display: 'grid', gridTemplateColumns: '90px 1fr 60px 60px 60px 80px',
                    padding: '10px 16px', borderBottom: '1px solid var(--border)',
                    fontSize: 11, color: 'var(--text3)',
                    background: 'var(--surface2)',
                  }}>
                    <span>Code</span>
                    <span>Course title</span>
                    <span style={{ textAlign: 'center' }}>Units</span>
                    <span style={{ textAlign: 'center' }}>Score</span>
                    <span style={{ textAlign: 'center' }}>Grade</span>
                    <span style={{ textAlign: 'right' }}>Grade pts</span>
                  </div>

                  {SEMESTER_RESULTS.map(course => {
                    const { letter, points } = getGrade(course.score)
                    return (
                      <div key={course.code} style={{
                        display: 'grid', gridTemplateColumns: '90px 1fr 60px 60px 60px 80px',
                        padding: '13px 16px', borderBottom: '1px solid var(--border)',
                        alignItems: 'center',
                      }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)', fontFamily: 'monospace' }}>
                          {course.code}
                        </span>
                        <span style={{ fontSize: 13 }}>{course.title}</span>
                        <span style={{ fontSize: 13, textAlign: 'center', color: 'var(--text2)' }}>{course.units}</span>
                        <span style={{ fontSize: 13, textAlign: 'center', fontWeight: 600 }}>{course.score}</span>
                        <span style={{ textAlign: 'center' }}>
                          <span style={{
                            display: 'inline-block', fontSize: 12, fontWeight: 700,
                            color: gradeColor(letter),
                            background: letter === 'A' ? 'var(--green-light)' : letter === 'F' ? 'var(--red-bg)' : '#F5F5F5',
                            borderRadius: 4, padding: '2px 8px',
                          }}>{letter}</span>
                        </span>
                        <span style={{ fontSize: 13, textAlign: 'right', color: 'var(--text2)' }}>
                          {(points * course.units).toFixed(1)}
                        </span>
                      </div>
                    )
                  })}

                  {/* GPA row */}
                  <div style={{
                    display: 'grid', gridTemplateColumns: '90px 1fr 60px 60px 60px 80px',
                    padding: '12px 16px', background: 'var(--green-light)',
                    alignItems: 'center',
                  }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', gridColumn: '1 / 3' }}>
                      Semester GPA
                    </span>
                    <span style={{ fontSize: 13, textAlign: 'center', fontWeight: 600 }}>18</span>
                    <span />
                    <span />
                    <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)', textAlign: 'right' }}>
                      {gpa.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right panel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

                {/* GPA calculator */}
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.1rem 1.25rem' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>GPA calculator</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12, lineHeight: 1.5 }}>
                    Override scores to see how your GPA changes.
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {SEMESTER_RESULTS.map(c => (
                      <div key={c.code} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 11, color: 'var(--text2)', width: 52, fontFamily: 'monospace' }}>
                          {c.code}
                        </span>
                        <input
                          type="number" min={0} max={100}
                          placeholder={String(c.score)}
                          value={calcScores[c.code] ?? ''}
                          onChange={e => setCalcScores(prev => ({ ...prev, [c.code]: e.target.value }))}
                          style={{
                            flex: 1, border: '1px solid var(--border)', borderRadius: 6,
                            padding: '5px 8px', fontSize: 12, background: 'var(--surface2)',
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Hypothetical result */}
                  <div style={{
                    marginTop: 14, padding: '10px 12px',
                    background: 'var(--green-light)', borderRadius: 8,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500 }}>
                      {Object.keys(calcScores).length > 0 ? 'Projected GPA' : 'Current GPA'}
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--green)' }}>
                      {hypotheticalGPA.toFixed(2)}
                    </span>
                  </div>
                  {Object.keys(calcScores).length > 0 && (
                    <button
                      onClick={() => setCalcScores({})}
                      style={{
                        marginTop: 8, width: '100%', background: 'none',
                        border: '1px solid var(--border)', borderRadius: 6,
                        padding: '6px', fontSize: 12, color: 'var(--text2)', cursor: 'pointer',
                      }}
                    >Reset</button>
                  )}
                </div>

                {/* CGPA summary */}
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.1rem 1.25rem' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>CGPA summary</div>
                  {CGPA_HISTORY.map((row, i) => (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '7px 0', borderBottom: i < CGPA_HISTORY.length - 1 ? '1px solid var(--border)' : 'none',
                    }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>{row.semester}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)' }}>{row.units} units</div>
                      </div>
                      <span style={{
                        fontSize: 14, fontWeight: 700,
                        color: row.gpa >= 3.5 ? 'var(--green)' : row.gpa >= 2.5 ? '#1565C0' : 'var(--red)',
                      }}>{row.gpa.toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={{
                    marginTop: 10, padding: '10px 0 0',
                    borderTop: '2px solid var(--border)',
                    display: 'flex', justifyContent: 'space-between',
                  }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>Cumulative GPA</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--green)' }}>3.72</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ── 2nd Semester ── */}
          {activeTab === '2nd' && (
            <div style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: 12,
              padding: '3rem', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: 32 }}>📋</span>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Results not yet published</div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>
                2nd semester results will appear here once released by the registrar.
              </div>
            </div>
          )}

          {/* ── CGPA History ── */}
          {activeTab === 'cgpa' && (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 100px 100px 160px',
                padding: '10px 20px', borderBottom: '1px solid var(--border)',
                fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
              }}>
                <span>Semester</span>
                <span style={{ textAlign: 'center' }}>Units</span>
                <span style={{ textAlign: 'center' }}>GPA</span>
                <span style={{ textAlign: 'right' }}>Classification</span>
              </div>
              {CGPA_HISTORY.map((row, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '1fr 100px 100px 160px',
                  padding: '14px 20px', borderBottom: '1px solid var(--border)',
                  alignItems: 'center',
                }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{row.semester}</span>
                  <span style={{ fontSize: 13, textAlign: 'center', color: 'var(--text2)' }}>{row.units}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, textAlign: 'center', color: 'var(--green)' }}>
                    {row.gpa.toFixed(2)}
                  </span>
                  <span style={{ fontSize: 12, textAlign: 'right', color: 'var(--text2)' }}>
                    {row.gpa >= 3.5 ? 'Upper Credit' : row.gpa >= 2.5 ? 'Lower Credit' : 'Pass'}
                  </span>
                </div>
              ))}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 100px 100px 160px',
                padding: '14px 20px', background: 'var(--green-light)', alignItems: 'center',
              }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>Cumulative GPA</span>
                <span style={{ fontSize: 13, textAlign: 'center', fontWeight: 600, color: 'var(--green)' }}>56</span>
                <span style={{ fontSize: 16, fontWeight: 700, textAlign: 'center', color: 'var(--green)' }}>3.72</span>
                <span style={{ fontSize: 13, textAlign: 'right', fontWeight: 600, color: 'var(--green)' }}>Upper Credit</span>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}