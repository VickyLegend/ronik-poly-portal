import { useState, useEffect } from 'react'
import Logo from '../../components/Logo'
import { useAuth } from '../../context/AuthContext'
import { staffApi } from '../../lib/api'

const myCourses = [
  { code: 'CSC 101', name: 'Introduction to Computing', units: 3, students: 45, programme: 'ND Year 1', status: 'not-uploaded' },
  { code: 'CSC 103', name: 'Computer Hardware Fundamentals', units: 2, students: 45, programme: 'ND Year 1', status: 'draft' },
  { code: 'CSC 201', name: 'Data Structures & Algorithms', units: 3, students: 52, programme: 'ND Year 2', status: 'submitted' },
  { code: 'CSC 203', name: 'Database Management Systems', units: 3, students: 41, programme: 'ND Year 2', status: 'published' },
]

const initialScores = [
  { matric: 'RON/ND/2023/0142', name: 'Adebayo Samuel', score: 78 },
  { matric: 'RON/ND/2023/0143', name: 'Okafor Chisom', score: 91 },
  { matric: 'RON/ND/2023/0144', name: 'Balogun Taiwo', score: 65 },
  { matric: 'RON/ND/2023/0145', name: 'Lawal Fatima', score: 85 },
  { matric: 'RON/ND/2023/0146', name: 'Nwosu Emeka', score: 43 },
  { matric: 'RON/ND/2023/0147', name: 'Animashaun Folake', score: 72 },
]

const getGrade = (score: number) => {
  if (score >= 70) return 'A'
  if (score >= 60) return 'B'
  if (score >= 50) return 'C'
  if (score >= 45) return 'D'
  return 'F'
}

const getGP = (score: number) => {
  if (score >= 70) return 4.0
  if (score >= 60) return 3.0
  if (score >= 50) return 2.0
  if (score >= 45) return 1.0
  return 0.0
}

const gradeColor = (grade: string) => {
  if (grade === 'A') return { bg: '#E8F5E9', color: 'var(--green)' }
  if (grade === 'B') return { bg: '#E3F2FD', color: '#1565C0' }
  if (grade === 'C') return { bg: '#FFF8E1', color: '#E65100' }
  if (grade === 'D') return { bg: '#FFF3E0', color: '#BF360C' }
  return { bg: 'var(--red-bg)', color: 'var(--red)' }
}

const statusInfo = (s: string) => {
  if (s === 'not-uploaded') return { label: 'Not uploaded', bg: 'var(--red-bg)', color: 'var(--red)' }
  if (s === 'draft') return { label: 'Draft — not submitted', bg: 'var(--gold-bg)', color: 'var(--gold-mid)' }
  if (s === 'submitted') return { label: 'Submitted — awaiting HOD', bg: '#E3F2FD', color: '#1565C0' }
  return { label: 'Published', bg: '#E8F5E9', color: 'var(--green)' }
}

export default function StaffDashboard() {
  const { user, logout } = useAuth()
  const [staffProfile, setStaffProfile] = useState<any>(null)

  useEffect(() => {
    staffApi.getProfile()
      .then((data: any) => setStaffProfile(data))
      .catch(() => {})
  }, [])

  const firstName  = staffProfile?.user?.first_name ?? user?.first_name ?? ''
  const lastName   = staffProfile?.user?.last_name  ?? user?.last_name  ?? ''
  const department = staffProfile?.department ?? 'Department'
  const position   = staffProfile?.position   ?? 'Lecturer'
  const initials   = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()

  const [activeTab, setActiveTab] = useState<'courses' | 'upload' | 'status'>('courses')
  const [uploadCourse, setUploadCourse] = useState('CSC 101')
  const [scores, setScores] = useState(initialScores)
  const [submitted, setSubmitted] = useState(false)
  const [uploadMethod, setUploadMethod] = useState<'manual' | 'excel'>('manual')

  const avg = scores.reduce((s, r) => s + r.score, 0) / scores.length
  const highest = Math.max(...scores.map(r => r.score))
  const lowest = Math.min(...scores.map(r => r.score))
  const failures = scores.filter(r => r.score < 45).length
  const gradeDist = ['A', 'B', 'C', 'D', 'F'].map(g => ({ grade: g, count: scores.filter(r => getGrade(r.score) === g).length }))
  const maxCount = Math.max(...gradeDist.map(g => g.count), 1)

  const navItems = [
    { icon: '⊞', label: 'Dashboard', path: '/staff/dashboard', active: true },
    { icon: '📚', label: 'My Courses', path: '/staff/dashboard' },
    { icon: '📊', label: 'Upload Results', path: '/staff/dashboard', badge: '2' },
    { icon: '👥', label: 'My Students', path: '/staff/dashboard' },
    { icon: '📋', label: 'Result Status', path: '/staff/dashboard' },
    { icon: '👤', label: 'My Profile', path: '/staff/dashboard' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 220, background: 'var(--green)', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, bottom: 0 }}>
        <div style={{ padding: '1.1rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Logo size={32} />
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Ronik Polytechnic</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10 }}>Staff Portal</div>
          </div>
        </div>
        <div style={{ flex: 1, paddingTop: 8 }}>
          {navItems.map(item => (
            <div key={item.label}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 1rem', margin: '1px 8px', borderRadius: 'var(--radius)', cursor: 'pointer', background: item.active ? 'rgba(255,255,255,0.18)' : 'transparent' }}>
              <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{item.icon}</span>
              <span style={{ fontSize: 13, color: item.active ? '#fff' : 'rgba(255,255,255,0.7)', fontWeight: item.active ? 500 : 400, flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: 'var(--gold)', color: 'var(--gold-text)', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 10 }}>{item.badge}</span>}
            </div>
          ))}
        </div>
        <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials}</div>
            <div>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 500 }}>{firstName} {lastName}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10 }}>{position} · {department}</div>
            </div>
          </div>
        </div>
      </aside>

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{`Good morning, ${firstName} 👋`}</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>2024/2025 · 2nd Semester · Computer Science Dept.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 700, background: '#E3F2FD', color: '#1565C0', padding: '4px 10px', borderRadius: 20 }}>{position}</span>
            <span style={{ fontSize: 20 }}>🔔</span>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--green)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={logout}>{initials}</div>
          </div>
        </header>

        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: '1.5rem' }}>
            {[
              { icon: '📚', label: 'Courses this semester', val: 4, bg: '#E3F2FD' },
              { icon: '👥', label: 'Total students', val: 183, bg: '#E8F5E9' },
              { icon: '⏳', label: 'Results pending upload', val: 2, bg: 'var(--gold-bg)' },
              { icon: '✅', label: 'Results submitted', val: 2, bg: 'var(--bg)' },
            ].map(c => (
              <div key={c.label} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{c.val}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{c.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* HOD note */}
          <div style={{ background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: 8, padding: '10px 16px', marginBottom: '1.25rem', display: 'flex', gap: 8, fontSize: 13, color: 'var(--green)' }}>
            ✅ <span><strong>HOD approval flow active.</strong> Once you submit results, Dr. Adeyemi (HOD) reviews and approves before the Registrar publishes to students.</span>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 2, marginBottom: '1.5rem', background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: 4, width: 'fit-content' }}>
            {(['courses', 'upload', 'status'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ padding: '7px 20px', borderRadius: 7, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: activeTab === tab ? 600 : 400, background: activeTab === tab ? 'var(--green)' : 'transparent', color: activeTab === tab ? '#fff' : 'var(--text2)' }}>
                {tab === 'courses' ? 'My Courses' : tab === 'upload' ? 'Upload Results' : 'Result Status'}
              </button>
            ))}
          </div>

          {activeTab === 'courses' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 700 }}>
              {myCourses.map(course => {
                const si = statusInfo(course.status)
                return (
                  <div key={course.code} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.1rem 1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 800 }}>{course.code}</div>
                        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 1 }}>{course.name}</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, background: '#E3F2FD', color: '#1565C0' }}>{course.units} units</span>
                    </div>
                    <div style={{ display: 'flex', gap: 20, marginBottom: 10 }}>
                      {[{ lbl: 'Students', val: course.students }, { lbl: 'Programme', val: course.programme }].map(m => (
                        <div key={m.lbl}>
                          <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.lbl}</div>
                          <div style={{ fontSize: 13, fontWeight: 700, marginTop: 1 }}>{m.val}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginBottom: 10 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 5, background: si.bg, color: si.color, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{si.label}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {(course.status === 'not-uploaded' || course.status === 'draft') && (
                        <button onClick={() => { setUploadCourse(course.code); setActiveTab('upload') }}
                          style={{ padding: '7px 14px', background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                          {course.status === 'draft' ? 'Continue editing' : 'Upload Results'}
                        </button>
                      )}
                      {(course.status === 'submitted' || course.status === 'published') && (
                        <button style={{ padding: '7px 14px', background: 'none', color: '#1565C0', border: '1.5px solid #90CAF9', borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                          View {course.status === 'published' ? 'results' : 'submitted'}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {activeTab === 'upload' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16 }}>

              {/* LEFT: Score entry */}
              <div>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Upload results — {uploadCourse}</div>
                    <select value={uploadCourse} onChange={e => setUploadCourse(e.target.value)}
                      style={{ padding: '5px 10px', border: '1.5px solid var(--border)', borderRadius: 6, fontSize: 12, background: '#fff' }}>
                      {myCourses.filter(c => c.status !== 'published').map(c => <option key={c.code}>{c.code}</option>)}
                    </select>
                  </div>

                  <div style={{ padding: '1rem 1.25rem' }}>
                    {/* Info note */}
                    <div style={{ background: '#E3F2FD', borderRadius: 8, padding: '10px 14px', marginBottom: 14, display: 'flex', gap: 8, fontSize: 12, color: '#1565C0', lineHeight: 1.5 }}>
                      ℹ️ Enter each student's score out of 100. <strong>Grade and grade points are calculated automatically.</strong> You do not need to compute anything.
                    </div>

                    {/* Method tabs */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                      {(['manual', 'excel'] as const).map(m => (
                        <button key={m} onClick={() => setUploadMethod(m)}
                          style={{ flex: 1, padding: '10px', border: `1.5px solid ${uploadMethod === m ? 'var(--green)' : 'var(--border)'}`, borderRadius: 8, background: uploadMethod === m ? '#F0F7F0' : '#fff', cursor: 'pointer', textAlign: 'center' }}>
                          <div style={{ fontSize: 20, marginBottom: 4 }}>{m === 'manual' ? '⌨️' : '📊'}</div>
                          <div style={{ fontSize: 12, fontWeight: 700 }}>{m === 'manual' ? 'Enter manually' : 'Upload Excel'}</div>
                          <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>{m === 'manual' ? 'Type scores one by one' : 'Bulk upload via spreadsheet'}</div>
                        </button>
                      ))}
                    </div>

                    {uploadMethod === 'excel' ? (
                      <div style={{ border: '2px dashed #90CAF9', borderRadius: 9, padding: '28px', textAlign: 'center', background: '#F7FBFF', marginBottom: 14, cursor: 'pointer' }}>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>📂</div>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>Drop your Excel file here</div>
                        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>or <span style={{ color: '#1565C0', fontWeight: 600, cursor: 'pointer' }}>click to browse</span> · .xlsx or .csv</div>
                        <button style={{ marginTop: 10, padding: '6px 12px', background: '#E3F2FD', color: '#1565C0', border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>⬇ Download score template</button>
                      </div>
                    ) : (
                      <>
                        {/* Table header */}
                        <div style={{ display: 'grid', gridTemplateColumns: '30px 150px 1fr 60px 60px 70px', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: 4 }}>
                          <span>#</span><span>Matric No.</span><span>Name</span><span style={{ textAlign: 'center' }}>Score</span><span style={{ textAlign: 'center' }}>Grade</span><span style={{ textAlign: 'center' }}>GP</span>
                        </div>

                        {scores.map((row, i) => {
                          const grade = getGrade(row.score)
                          const gp = getGP(row.score)
                          const gc = gradeColor(grade)
                          return (
                            <div key={row.matric} style={{ display: 'grid', gridTemplateColumns: '30px 150px 1fr 60px 60px 70px', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                              <span style={{ fontSize: 11, color: 'var(--text3)' }}>{i + 1}</span>
                              <span style={{ fontSize: 11, fontWeight: 600, fontFamily: 'monospace' }}>{row.matric.replace('RON/ND/2023/', '')}</span>
                              <span style={{ fontSize: 12, fontWeight: 500 }}>{row.name}</span>
                              <input type="number" min={0} max={100} value={row.score}
                                onChange={e => setScores(scores.map((s, idx) => idx === i ? { ...s, score: parseInt(e.target.value) || 0 } : s))}
                                style={{ width: '100%', padding: '5px 8px', border: '1.5px solid var(--border)', borderRadius: 5, fontSize: 13, textAlign: 'center', fontFamily: 'inherit' }} />
                              <div style={{ textAlign: 'center' }}>
                                <span style={{ fontSize: 12, fontWeight: 800, padding: '2px 6px', borderRadius: 4, background: gc.bg, color: gc.color }}>{grade}</span>
                              </div>
                              <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--text2)' }}>{gp.toFixed(1)}</div>
                            </div>
                          )
                        })}

                        <div style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '10px 0' }}>· · · {45 - scores.length} more students · · ·</div>
                      </>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8, marginBottom: 14 }}>
                      <button style={{ padding: '8px 16px', background: 'none', border: '1.5px solid var(--border)', borderRadius: 7, fontSize: 12, fontWeight: 600, color: 'var(--text2)', cursor: 'pointer' }}>Save draft</button>
                    </div>

                    <button onClick={() => setSubmitted(true)}
                      style={{ width: '100%', padding: '12px', background: submitted ? '#43A047' : 'var(--green)', color: '#fff', border: 'none', borderRadius: 'var(--radius)', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      {submitted ? '✓ Submitted for HOD approval' : '✅ Submit results for HOD approval'}
                    </button>
                    {!submitted && <div style={{ fontSize: 11, color: 'var(--text3)', textAlign: 'center', marginTop: 8 }}>Once submitted, scores cannot be edited unless the HOD returns them to you.</div>}
                  </div>
                </div>
              </div>

              {/* RIGHT: Live summary */}
              <div>
                {/* Grading scale */}
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 14 }}>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Grading scale</div>
                  <div style={{ padding: '10px 20px' }}>
                    {[{ r: '70–100', g: 'A', gp: '4.0', ...gradeColor('A') }, { r: '60–69', g: 'B', gp: '3.0', ...gradeColor('B') }, { r: '50–59', g: 'C', gp: '2.0', ...gradeColor('C') }, { r: '45–49', g: 'D', gp: '1.0', ...gradeColor('D') }, { r: '0–44', g: 'F', gp: '0.0', ...gradeColor('F') }].map(gs => (
                      <div key={gs.g} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ fontSize: 12, color: 'var(--text2)' }}>{gs.r}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 800, padding: '2px 8px', borderRadius: 4, background: gs.bg, color: gs.color }}>{gs.g}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text2)' }}>{gs.gp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live preview */}
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 14 }}>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{uploadCourse} — preview</span>
                    <span style={{ fontSize: 11, color: 'var(--text3)' }}>{scores.length} of 45</span>
                  </div>
                  <div style={{ padding: '10px 20px' }}>
                    {[{ lbl: 'Class average', val: avg.toFixed(1) }, { lbl: 'Highest score', val: highest, green: true }, { lbl: 'Lowest score', val: lowest, red: true }, { lbl: 'Failure rate', val: `${failures} student${failures !== 1 ? 's' : ''}`, red: failures > 0 }].map(r => (
                      <div key={r.lbl} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                        <span style={{ color: 'var(--text2)' }}>{r.lbl}</span>
                        <span style={{ fontWeight: 700, color: r.green ? 'var(--green)' : r.red ? 'var(--red)' : 'var(--text)' }}>{r.val}</span>
                      </div>
                    ))}
                    {/* Grade dist */}
                    <div style={{ marginTop: 12 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Grade distribution</div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 60 }}>
                        {gradeDist.map(g => {
                          const gc = gradeColor(g.grade)
                          return (
                            <div key={g.grade} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                              <div style={{ width: '100%', background: 'var(--bg)', height: 50, display: 'flex', alignItems: 'flex-end', borderRadius: '3px 3px 0 0', overflow: 'hidden' }}>
                                <div style={{ width: '100%', height: `${(g.count / maxCount) * 100}%`, background: gc.color, minHeight: g.count > 0 ? 4 : 0 }} />
                              </div>
                              <div style={{ fontSize: 11, fontWeight: 800, color: gc.color }}>{g.grade}</div>
                              <div style={{ fontSize: 10, color: 'var(--text3)' }}>{g.count}</div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Approval pipeline */}
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Approval pipeline</div>
                  <div style={{ padding: '10px 20px' }}>
                    {[
                      { step: 'Lecturer uploads', done: submitted },
                      { step: 'HOD approves', done: false, pending: submitted },
                      { step: 'Registrar publishes', done: false },
                      { step: 'Students see results', done: false },
                    ].map((s, i) => (
                      <div key={s.step} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none', fontSize: 13 }}>
                        <span style={{ color: 'var(--text2)' }}>Step {i + 1}</span>
                        <span style={{ fontWeight: 700, color: s.done ? 'var(--green)' : s.pending ? '#1565C0' : 'var(--text3)' }}>
                          {s.step} {s.done ? '✅' : s.pending ? '⏳' : '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'status' && (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', maxWidth: 700 }}>
              <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Result status — 2024/2025 Sem 2</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 110px 150px', padding: '8px 20px', background: 'var(--bg)', fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                <span>Course</span><span style={{ textAlign: 'center' }}>Students</span><span>Submitted</span><span>Status</span>
              </div>
              {myCourses.map(course => {
                const si = statusInfo(course.status)
                return (
                  <div key={course.code} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 110px 150px', padding: '12px 20px', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{course.code}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{course.name}</div>
                    </div>
                    <div style={{ textAlign: 'center', fontSize: 13, fontWeight: 600 }}>{course.students}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)' }}>
                      {course.status === 'not-uploaded' ? '—' : course.status === 'draft' ? 'Draft only' : '12 Nov 2025'}
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 4, background: si.bg, color: si.color, width: 'fit-content' }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{si.label}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
