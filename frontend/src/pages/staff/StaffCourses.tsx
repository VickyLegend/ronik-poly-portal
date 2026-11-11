import { useNavigate } from 'react-router-dom'
import StaffSidebar from '../../components/StaffSidebar'

// ─── Dummy data ───────────────────────────────────────────────────────────────

type ResultStatus = 'Not Uploaded' | 'Draft Saved' | 'Awaiting HOD' | 'Published'

interface Course {
  code: string
  title: string
  units: number
  students: number
  programme: string
  status: ResultStatus
}

const COURSES: Course[] = [
  { code: 'CSC 101', title: 'Introduction to Computing',  units: 3, students: 45, programme: 'ND Computer Science',  status: 'Published'    },
  { code: 'CSC 103', title: 'Computer Hardware',          units: 2, students: 45, programme: 'ND Computer Science',  status: 'Awaiting HOD' },
  { code: 'CSC 201', title: 'Data Structures',            units: 3, students: 38, programme: 'HND Computer Science', status: 'Draft Saved'  },
  { code: 'CSC 203', title: 'Operating Systems',          units: 2, students: 38, programme: 'HND Computer Science', status: 'Not Uploaded' },
]

const STATUS_STYLE: Record<ResultStatus, { bg: string; color: string; label: string }> = {
  'Not Uploaded': { bg: '#F5F5F5', color: '#888',    label: 'Not Uploaded' },
  'Draft Saved':  { bg: '#E3F2FD', color: '#1565C0', label: 'Draft Saved'  },
  'Awaiting HOD': { bg: '#FFF8E1', color: '#E65100', label: 'Awaiting HOD' },
  'Published':    { bg: '#E8F5E9', color: '#1B5E20', label: 'Published'    },
}

const UNIT_COLOR = '#1565C0'

// ─── Component ────────────────────────────────────────────────────────────────

export default function StaffCourses() {
  const navigate = useNavigate()

  const totalStudents = COURSES.reduce((sum, c) => sum + c.students, 0)
  const totalUnits    = COURSES.reduce((sum, c) => sum + c.units, 0)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F7FA' }}>

      <StaffSidebar activeItem="My Courses" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>My Courses</div>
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

        {/* Body */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Summary strip */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            {[
              { label: 'Courses assigned', value: COURSES.length,  color: '#1B5E20' },
              { label: 'Total students',   value: totalStudents,    color: '#1565C0' },
              { label: 'Total units',      value: totalUnits,       color: '#6A1B9A' },
              { label: 'Results pending',  value: COURSES.filter(c => c.status === 'Not Uploaded' || c.status === 'Draft Saved').length, color: '#E65100' },
            ].map(s => (
              <div key={s.label} style={{
                background: '#fff', border: '1px solid #E0E0E0',
                borderRadius: 8, padding: '0.75rem 1.1rem',
                display: 'flex', alignItems: 'center', gap: 10, flex: 1,
              }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</span>
                <span style={{ fontSize: 12, color: '#888' }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Course cards grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {COURSES.map(course => {
              const st = STATUS_STYLE[course.status]
              const canUpload = course.status === 'Not Uploaded' || course.status === 'Draft Saved'

              return (
                <div key={course.code} style={{
                  background: '#fff', borderRadius: 10,
                  border: '1px solid #E0E0E0',
                  overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                }}>
                  {/* Card header strip */}
                  <div style={{
                    background: '#1B5E20', padding: '1rem 1.25rem',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                  }}>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' }}>
                        {course.code}
                      </div>
                      <div style={{ color: '#fff', fontSize: 15, fontWeight: 600, marginTop: 3, lineHeight: 1.3 }}>
                        {course.title}
                      </div>
                    </div>
                    {/* Unit badge */}
                    <div style={{
                      background: 'rgba(255,255,255,0.18)',
                      borderRadius: 8, padding: '4px 10px',
                      textAlign: 'center', flexShrink: 0, marginLeft: 12,
                    }}>
                      <div style={{ color: '#fff', fontSize: 16, fontWeight: 700, lineHeight: 1 }}>{course.units}</div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 9, marginTop: 2 }}>UNITS</div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: '1rem 1.25rem', flex: 1 }}>
                    {/* Info row */}
                    <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
                      <div>
                        <div style={{ fontSize: 10, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>Students</div>
                        <div style={{ fontSize: 18, fontWeight: 700, color: UNIT_COLOR }}>{course.students}</div>
                      </div>
                      <div style={{ width: 1, background: '#F0F0F0' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 10, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>Programme</div>
                        <div style={{ fontSize: 12, color: '#333', fontWeight: 500 }}>{course.programme}</div>
                      </div>
                    </div>

                    {/* Result status */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: 10, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Result Status</div>
                        <span style={{
                          padding: '4px 10px', borderRadius: 20,
                          fontSize: 11, fontWeight: 600,
                          background: st.bg, color: st.color,
                        }}>
                          {st.label}
                        </span>
                      </div>

                      {/* Upload button */}
                      <button
                        onClick={() => navigate('/staff/upload-results')}
                        disabled={!canUpload}
                        style={{
                          padding: '7px 16px', borderRadius: 7,
                          border: canUpload ? 'none' : '1px solid #E0E0E0',
                          background: canUpload ? '#1B5E20' : '#F5F5F5',
                          color: canUpload ? '#fff' : '#BBB',
                          fontSize: 12, fontWeight: 500,
                          cursor: canUpload ? 'pointer' : 'default',
                          transition: 'opacity 0.15s',
                        }}
                      >
                        {course.status === 'Draft Saved' ? 'Continue Upload' : 'Upload Results'}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}