import { useState } from 'react'
import StudentSidebar from '../../components/StudentSidebar'

// TODO: connect to API
const STUDENT = {
  firstName: 'Samuel',
  lastName: 'Adebayo',
  matric: 'RON/ND/2023/0142',
  email: 'samuel.adebayo@students.ronikpoly.edu.ng',
  phone: '08034567890',
  dob: '14 March 2003',
  gender: 'Male',
  stateOfOrigin: 'Ogun State',
  department: 'Computer Science',
  programme: 'ND',
  level: 'Year 1',
  session: '2024/2025',
  guardian: 'Mr. Adebayo Festus',
  guardianPhone: '08098765432',
  address: '12 Adekunle Street, Abeokuta, Ogun State',
}

type TabId = 'personal' | 'password' | 'notifications'

// ─── Reusable field row ────────────────────────────────────────────────────────

function Field({
  label, value, editable, editing, onChange,
}: {
  label: string
  value: string
  editable?: boolean
  editing: boolean
  onChange?: (v: string) => void
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 500 }}>{label}</label>
      {editing && editable ? (
        <input
          value={value}
          onChange={e => onChange?.(e.target.value)}
          style={{
            border: '1px solid var(--green)', borderRadius: 6,
            padding: '8px 10px', fontSize: 13, background: '#fff',
            outline: 'none',
          }}
        />
      ) : (
        <div style={{
          padding: '8px 10px', fontSize: 13,
          background: editing && !editable ? 'var(--surface2)' : 'var(--surface2)',
          borderRadius: 6, border: '1px solid var(--border)',
          color: editable ? 'var(--text)' : 'var(--text2)',
        }}>
          {value}
        </div>
      )}
    </div>
  )
}

// ─── Toggle switch ─────────────────────────────────────────────────────────────

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: 40, height: 22, borderRadius: 11,
        background: on ? 'var(--green)' : 'var(--border2)',
        cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3,
        left: on ? 21 : 3,
        width: 16, height: 16, borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Profile() {
  const [activeTab, setActiveTab] = useState<TabId>('personal')

  // Personal info state
  const [editing, setEditing] = useState(false)
  const [info, setInfo] = useState(STUDENT)
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setEditing(false)
    setTimeout(() => setSaved(false), 2500)
  }

  // Password state
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSaved, setPwSaved] = useState(false)

  function handlePasswordUpdate() {
    if (!pw.current) { setPwError('Enter your current password.'); return }
    if (pw.next.length < 8) { setPwError('New password must be at least 8 characters.'); return }
    if (pw.next !== pw.confirm) { setPwError('New passwords do not match.'); return }
    setPwError('')
    setPwSaved(true)
    setPw({ current: '', next: '', confirm: '' })
    setTimeout(() => setPwSaved(false), 2500)
  }

  // Notifications state
  const [notifs, setNotifs] = useState({
    email: true,
    sms: false,
    payments: true,
    results: true,
  })

  function toggle(key: keyof typeof notifs) {
    setNotifs(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const tabs: { id: TabId; label: string }[] = [
    { id: 'personal',      label: 'Personal info'    },
    { id: 'password',      label: 'Change password'  },
    { id: 'notifications', label: 'Notifications'    },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Profile" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>My profile</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              Samuel Adebayo · RON/ND/2023/0142 · Computer Science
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

          {/* Avatar + name hero */}
          <div style={{
            background: '#fff', border: '1px solid var(--border)',
            borderRadius: 12, padding: '1.5rem',
            display: 'flex', alignItems: 'center', gap: 20,
            marginBottom: '1.5rem',
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'var(--green)', color: '#fff',
              fontSize: 22, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>AS</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Samuel Adebayo</div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>
                RON/ND/2023/0142 · ND Year 1 · Computer Science · 2024/2025
              </div>
            </div>
          </div>

          {/* Tab switcher */}
          <div style={{
            display: 'flex', gap: 4, marginBottom: '1.5rem',
            borderBottom: '1px solid var(--border)',
          }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '8px 16px', fontSize: 13,
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  color: activeTab === tab.id ? 'var(--green)' : 'var(--text2)',
                  borderBottom: activeTab === tab.id ? '2px solid var(--green)' : '2px solid transparent',
                  marginBottom: -1,
                }}
              >{tab.label}</button>
            ))}
          </div>

          {/* ── Personal Info ── */}
          {activeTab === 'personal' && (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Personal details</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {saved && (
                    <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500 }}>✓ Saved</span>
                  )}
                  {editing ? (
                    <>
                      <button
                        onClick={() => { setEditing(false); setInfo(STUDENT) }}
                        style={{
                          background: 'none', border: '1px solid var(--border)',
                          borderRadius: 6, padding: '6px 14px', fontSize: 12, cursor: 'pointer',
                        }}
                      >Cancel</button>
                      <button
                        onClick={handleSave}
                        style={{
                          background: 'var(--green)', color: '#fff',
                          border: 'none', borderRadius: 6,
                          padding: '6px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                        }}
                      >Save changes</button>
                    </>
                  ) : (
                    <button
                      onClick={() => setEditing(true)}
                      style={{
                        background: 'none', border: '1px solid var(--border)',
                        borderRadius: 6, padding: '6px 14px', fontSize: 12, cursor: 'pointer',
                      }}
                    >Edit</button>
                  )}
                </div>
              </div>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Section: Identity */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                    Identity
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                    <Field label="First name"   value={info.firstName}  editable editing={editing} onChange={v => setInfo(p => ({ ...p, firstName: v }))} />
                    <Field label="Last name"    value={info.lastName}   editable editing={editing} onChange={v => setInfo(p => ({ ...p, lastName: v }))} />
                    <Field label="Date of birth" value={info.dob}       editing={editing} />
                    <Field label="Gender"        value={info.gender}    editing={editing} />
                    <Field label="State of origin" value={info.stateOfOrigin} editable editing={editing} onChange={v => setInfo(p => ({ ...p, stateOfOrigin: v }))} />
                  </div>
                </div>

                {/* Section: Contact */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                    Contact
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Field label="Email"  value={info.email}  editable editing={editing} onChange={v => setInfo(p => ({ ...p, email: v }))} />
                    <Field label="Phone"  value={info.phone}  editable editing={editing} onChange={v => setInfo(p => ({ ...p, phone: v }))} />
                    <div style={{ gridColumn: '1 / -1' }}>
                      <Field label="Home address" value={info.address} editable editing={editing} onChange={v => setInfo(p => ({ ...p, address: v }))} />
                    </div>
                  </div>
                </div>

                {/* Section: Academic */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                    Academic
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
                    <Field label="Matric number" value={info.matric}     editing={editing} />
                    <Field label="Department"    value={info.department} editing={editing} />
                    <Field label="Programme"     value={info.programme}  editing={editing} />
                    <Field label="Level"         value={info.level}      editing={editing} />
                  </div>
                </div>

                {/* Section: Guardian */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                    Next of kin / Guardian
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Field label="Guardian name"  value={info.guardian}      editable editing={editing} onChange={v => setInfo(p => ({ ...p, guardian: v }))} />
                    <Field label="Guardian phone" value={info.guardianPhone} editable editing={editing} onChange={v => setInfo(p => ({ ...p, guardianPhone: v }))} />
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ── Change Password ── */}
          {activeTab === 'password' && (
            <div style={{ maxWidth: 460 }}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>
                  Change password
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {(['current', 'next', 'confirm'] as const).map(key => {
                    const labels = { current: 'Current password', next: 'New password', confirm: 'Confirm new password' }
                    return (
                      <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 500 }}>
                          {labels[key]}
                        </label>
                        <input
                          type="password"
                          value={pw[key]}
                          onChange={e => { setPw(p => ({ ...p, [key]: e.target.value })); setPwError('') }}
                          placeholder={key === 'next' ? 'At least 8 characters' : ''}
                          style={{
                            border: `1px solid ${pwError && !pw[key] ? 'var(--red)' : 'var(--border)'}`,
                            borderRadius: 6, padding: '9px 10px', fontSize: 13,
                          }}
                        />
                      </div>
                    )
                  })}

                  {pwError && (
                    <div style={{ fontSize: 12, color: 'var(--red)', background: 'var(--red-bg)', borderRadius: 6, padding: '8px 12px' }}>
                      {pwError}
                    </div>
                  )}
                  {pwSaved && (
                    <div style={{ fontSize: 12, color: 'var(--green)', background: 'var(--green-light)', borderRadius: 6, padding: '8px 12px' }}>
                      ✓ Password updated successfully.
                    </div>
                  )}

                  <button
                    onClick={handlePasswordUpdate}
                    style={{
                      background: 'var(--green)', color: '#fff',
                      border: 'none', borderRadius: 8,
                      padding: '10px', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 4,
                    }}
                  >Update password</button>
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {activeTab === 'notifications' && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>
                  Notification preferences
                </div>
                <div style={{ padding: '0.5rem 0' }}>
                  {[
                    { key: 'email',    label: 'Email alerts',           sub: 'Receive important updates to your registered email' },
                    { key: 'sms',      label: 'SMS alerts',             sub: 'Get text messages for time-sensitive notifications' },
                    { key: 'payments', label: 'Payment confirmations',  sub: 'Be notified whenever a payment is processed' },
                    { key: 'results',  label: 'Result notifications',   sub: 'Know when new results are published by the registrar' },
                  ].map((item, i, arr) => (
                    <div key={item.key} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '1rem 1.5rem',
                      borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                    }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--text2)' }}>{item.sub}</div>
                      </div>
                      <Toggle
                        on={notifs[item.key as keyof typeof notifs]}
                        onChange={() => toggle(item.key as keyof typeof notifs)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}