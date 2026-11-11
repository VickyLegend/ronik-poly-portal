import { useState } from 'react'
import StudentSidebar from '../../components/StudentSidebar'

// TODO: connect to API
const ALL_COURSES = [
  { code: 'CSC101', title: 'Intro to Computing',       units: 3, type: 'Compulsory', lecturer: 'Dr. Salau',     preSelected: true  },
  { code: 'CSC103', title: 'Computer Hardware',         units: 2, type: 'Compulsory', lecturer: 'Mr. Eze',       preSelected: true  },
  { code: 'MTH101', title: 'Mathematics I',             units: 3, type: 'Compulsory', lecturer: 'Dr. Bello',     preSelected: true  },
  { code: 'GST101', title: 'Communication English',     units: 2, type: 'Compulsory', lecturer: 'Mrs. Akinwale', preSelected: true  },
  { code: 'CSC105', title: 'Intro to Programming',      units: 4, type: 'Compulsory', lecturer: 'Dr. Salau',     preSelected: true  },
  { code: 'PHY101', title: 'General Physics I',         units: 4, type: 'Compulsory', lecturer: 'Dr. Okafor',    preSelected: true  },
  { code: 'ENT101', title: 'Entrepreneurship Studies',  units: 2, type: 'Elective',   lecturer: 'Mr. Adeyemi',   preSelected: false },
  { code: 'CSC107', title: 'Digital Logic Design',      units: 2, type: 'Elective',   lecturer: 'Dr. Ibrahim',   preSelected: false },
]

const MAX_UNITS = 24

export default function CourseRegistration() {
  const [selected, setSelected] = useState<string[]>(
    ALL_COURSES.filter(c => c.preSelected).map(c => c.code)
  )
  const [submitted, setSubmitted] = useState(false)

  const totalUnits = ALL_COURSES
    .filter(c => selected.includes(c.code))
    .reduce((sum, c) => sum + c.units, 0)

  const unitPct = Math.min((totalUnits / MAX_UNITS) * 100, 100)
  const overLimit = totalUnits > MAX_UNITS

  function toggle(code: string) {
    if (submitted) return
    setSelected(prev =>
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    )
  }

  function remove(code: string) {
    if (submitted) return
    setSelected(prev => prev.filter(c => c !== code))
  }

  function handleSubmit() {
    if (selected.length === 0 || overLimit) return
    setSubmitted(true)
  }

  const registeredCourses = ALL_COURSES.filter(c => selected.includes(c.code))

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Courses" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff',
          borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Course Registration</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              2024/2025 Academic Session · 1st Semester
            </div>
          </div>
          {submitted && (
            <span style={{
              background: 'var(--green-light)', color: 'var(--green)',
              border: '1px solid #A5D6A7',
              borderRadius: 20, padding: '4px 14px',
              fontSize: 13, fontWeight: 600,
            }}>
              ✓ Registration submitted
            </span>
          )}
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Unit load bar */}
          <div style={{
            background: '#fff', border: '1px solid var(--border)',
            borderRadius: 12, padding: '14px 20px', marginBottom: 20,
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 10,
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Unit Load</span>
              <span style={{
                fontSize: 14, fontWeight: 700,
                color: overLimit ? 'var(--red)' : 'var(--green)',
              }}>
                {totalUnits} / {MAX_UNITS} units registered
              </span>
            </div>
            <div style={{ height: 10, background: 'var(--green-light)', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${unitPct}%`,
                background: overLimit ? 'var(--red)' : 'var(--green)',
                borderRadius: 10,
                transition: 'width 0.25s ease',
              }} />
            </div>
          </div>

          {/* Two-column layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }}>

            {/* Left — available courses table */}
            <div style={{
              background: '#fff', border: '1px solid var(--border)',
              borderRadius: 12, overflow: 'hidden',
            }}>
              <div style={{
                padding: '14px 20px', borderBottom: '1px solid var(--border)',
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>
                  Available Courses
                </span>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--surface2)' }}>
                    {['', 'Code', 'Title', 'Units', 'Type', 'Lecturer'].map(h => (
                      <th key={h} style={{
                        padding: '10px 16px', textAlign: 'left',
                        fontSize: 11, fontWeight: 600, color: 'var(--text2)',
                        borderBottom: '1px solid var(--border)',
                        textTransform: 'uppercase', letterSpacing: '0.04em',
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ALL_COURSES.map((course, i) => {
                    const isSelected = selected.includes(course.code)
                    return (
                      <tr
                        key={course.code}
                        onClick={() => toggle(course.code)}
                        style={{
                          background: isSelected
                            ? 'var(--green-light)'
                            : i % 2 === 0 ? '#fff' : 'var(--surface2)',
                          cursor: submitted ? 'default' : 'pointer',
                          transition: 'background 0.12s',
                        }}
                      >
                        {/* Checkbox */}
                        <td style={{ padding: '12px 16px', width: 36 }}>
                          <div style={{
                            width: 17, height: 17, borderRadius: 4,
                            border: `2px solid ${isSelected ? 'var(--green)' : 'var(--border2)'}`,
                            background: isSelected ? 'var(--green)' : '#fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.12s',
                          }}>
                            {isSelected && (
                              <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                                <path d="M1 3.5L3.2 5.8L8 1" stroke="#fff" strokeWidth="1.6"
                                  strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                          {course.code}
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text)' }}>
                          {course.title}
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text2)', textAlign: 'center' }}>
                          {course.units}
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={{
                            fontSize: 11, fontWeight: 600,
                            padding: '3px 10px', borderRadius: 20,
                            background: course.type === 'Compulsory' ? 'var(--green-light)' : 'var(--gold-bg)',
                            color: course.type === 'Compulsory' ? 'var(--green)' : 'var(--gold-mid)',
                          }}>
                            {course.type}
                          </span>
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text2)' }}>
                          {course.lecturer}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Right — registered summary + submit */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                background: '#fff', border: '1px solid var(--border)',
                borderRadius: 12, overflow: 'hidden',
              }}>
                {/* Panel header */}
                <div style={{
                  padding: '14px 18px',
                  background: 'var(--green)',
                  borderBottom: '1px solid var(--border)',
                }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                    Registered Courses
                  </span>
                </div>

                {/* Course list */}
                <div>
                  {registeredCourses.length === 0 ? (
                    <p style={{ padding: '16px 18px', fontSize: 13, color: 'var(--text3)', margin: 0 }}>
                      No courses selected yet.
                    </p>
                  ) : (
                    registeredCourses.map(course => (
                      <div key={course.code} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 18px', borderBottom: '1px solid var(--border)',
                      }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                            {course.code}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                            {course.title} · {course.units} units
                          </div>
                        </div>
                        {!submitted && (
                          <button
                            onClick={e => { e.stopPropagation(); remove(course.code) }}
                            style={{
                              background: 'none', border: 'none',
                              cursor: 'pointer', color: 'var(--red)',
                              fontSize: 18, lineHeight: 1, padding: '2px 4px',
                            }}
                            title="Remove"
                          >×</button>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* Total */}
                <div style={{
                  padding: '12px 18px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)' }}>Total Units</span>
                  <span style={{
                    fontSize: 17, fontWeight: 700,
                    color: overLimit ? 'var(--red)' : 'var(--green)',
                  }}>
                    {totalUnits}
                  </span>
                </div>
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={submitted || selected.length === 0 || overLimit}
                style={{
                  width: '100%', padding: '13px',
                  borderRadius: 10, border: 'none',
                  background: submitted || selected.length === 0 || overLimit
                    ? 'var(--border2)'
                    : 'var(--green)',
                  color: '#fff', fontSize: 14, fontWeight: 700,
                  cursor: submitted || selected.length === 0 || overLimit
                    ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                {submitted ? '✓ Registration Submitted' : 'Submit Registration'}
              </button>

              {overLimit && (
                <p style={{ margin: 0, fontSize: 12, color: 'var(--red)', textAlign: 'center' }}>
                  Exceeds {MAX_UNITS}-unit maximum. Remove a course to continue.
                </p>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}