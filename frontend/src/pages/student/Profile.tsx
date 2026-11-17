import { useState, useEffect } from 'react'
import StudentSidebar from '../../components/StudentSidebar'
import { useAuth } from '../../context/AuthContext'
import { studentApi, authApi, ApiError } from '../../lib/api'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProfileData {
  firstName:    string
  lastName:     string
  email:        string
  matric:       string
  department:   string
  faculty:      string
  programme:    string
  entry_year:   string
  phone:        string
  gender:       string
  stateOfOrigin: string
}

type TabId = 'personal' | 'password' | 'notifications'

// ─── Field component ──────────────────────────────────────────────────────────

function Field({ label, value, editable, editing, onChange }: {
  label:     string
  value:     string
  editable?: boolean
  editing:   boolean
  onChange?: (v: string) => void
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 500 }}>{label}</label>
      {editing && editable ? (
        <input
          value={value}
          onChange={e => onChange?.(e.target.value)}
          style={{ border: '1px solid var(--green)', borderRadius: 6, padding: '8px 10px', fontSize: 13, background: '#fff', outline: 'none' }}
        />
      ) : (
        <div style={{ padding: '8px 10px', fontSize: 13, background: 'var(--surface2)', borderRadius: 6, border: '1px solid var(--border)', color: editable ? 'var(--text)' : 'var(--text2)' }}>
          {value || '—'}
        </div>
      )}
    </div>
  )
}

// ─── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <div onClick={onChange} style={{ width: 40, height: 22, borderRadius: 11, background: on ? 'var(--green)' : 'var(--border2)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: on ? 21 : 3, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Profile() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<TabId>('personal')

  // Profile data
  const [profile, setProfile]   = useState<ProfileData | null>(null)
  const [editData, setEditData] = useState<ProfileData | null>(null)
  const [loading, setLoading]   = useState(true)
  const [editing, setEditing]   = useState(false)
  const [saving, setSaving]     = useState(false)
  const [saveError, setSaveError] = useState('')
  const [saved, setSaved]       = useState(false)

  // Password
  const [pw, setPw]         = useState({ current: '', next: '', confirm: '' })
  const [pwError, setPwError]   = useState('')
  const [pwSaving, setPwSaving] = useState(false)
  const [pwSaved, setPwSaved]   = useState(false)

  // Notifications (UI only for now)
  const [notifs, setNotifs] = useState({ email: true, sms: false, payments: true, results: true })

  // ── Load profile ────────────────────────────────────────────────────────────

  useEffect(() => {
    studentApi.getProfile()
      .then((data: any) => {
        const p: ProfileData = {
          firstName:     data.user.first_name,
          lastName:      data.user.last_name,
          email:         data.user.email,
          matric:        data.matric_number,
          department:    data.department,
          faculty:       data.faculty,
          programme:     data.programme,
          entry_year:    data.entry_year,
          phone:         data.phone        || '',
          gender:        data.gender       || '',
          stateOfOrigin: data.state_of_origin || '',
        }
        setProfile(p)
        setEditData(p)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // ── Save profile ────────────────────────────────────────────────────────────

  async function handleSave() {
    if (!editData) return
    setSaving(true)
    setSaveError('')
    try {
      await studentApi.updateProfile({
        first_name:      editData.firstName,
        last_name:       editData.lastName,
        email:           editData.email,
        phone:           editData.phone,
        state_of_origin: editData.stateOfOrigin,
      })
      setProfile(editData)
      setEditing(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      setSaveError(err instanceof ApiError ? err.message : 'Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function handleCancel() {
    setEditData(profile)
    setEditing(false)
    setSaveError('')
  }

  // ── Change password ─────────────────────────────────────────────────────────

  async function handlePasswordUpdate() {
    setPwError('')
    if (!pw.current)          { setPwError('Enter your current password.'); return }
    if (pw.next.length < 8)   { setPwError('New password must be at least 8 characters.'); return }
    if (pw.next !== pw.confirm){ setPwError('New passwords do not match.'); return }

    setPwSaving(true)
    try {
      await authApi.changePassword(pw.current, pw.next, pw.confirm)
      setPwSaved(true)
      setPw({ current: '', next: '', confirm: '' })
      setTimeout(() => setPwSaved(false), 2500)
    } catch (err) {
      setPwError(err instanceof ApiError ? err.message : 'Failed to update password.')
    } finally {
      setPwSaving(false)
    }
  }

  // ── Derived display values ──────────────────────────────────────────────────

  const displayName = profile ? `${profile.firstName} ${profile.lastName}` : user ? `${user.first_name} ${user.last_name}` : ''
  const initials    = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const tabs: { id: TabId; label: string }[] = [
    { id: 'personal',      label: 'Personal info'   },
    { id: 'password',      label: 'Change password' },
    { id: 'notifications', label: 'Notifications'   },
  ]

  // ── Loading state ───────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <StudentSidebar activeItem="Profile" pendingPayments={0} />
        <main style={{ marginLeft: 220, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ color: 'var(--text2)', fontSize: 14 }}>Loading profile…</div>
        </main>
      </div>
    )
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <StudentSidebar activeItem="Profile" pendingPayments={0} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>My profile</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              {displayName} · {profile?.matric || '—'} · {profile?.department || '—'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <div
              onClick={logout}
              title="Log out"
              style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--green)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >{initials}</div>
          </div>
        </header>

        {/* Body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Avatar hero */}
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', display: 'flex', alignItems: 'center', gap: 20, marginBottom: '1.5rem' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green)', color: '#fff', fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {initials}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{displayName}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>
                {profile?.matric} · {profile?.programme} · {profile?.department} · {profile?.entry_year}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px 16px', fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400, color: activeTab === tab.id ? 'var(--green)' : 'var(--text2)', borderBottom: activeTab === tab.id ? '2px solid var(--green)' : '2px solid transparent', marginBottom: -1 }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Personal Info ── */}
          {activeTab === 'personal' && editData && (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Personal details</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {saved && <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500 }}>✓ Saved</span>}
                  {editing ? (
                    <>
                      <button onClick={handleCancel} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 14px', fontSize: 12, cursor: 'pointer' }}>Cancel</button>
                      <button onClick={handleSave} disabled={saving} style={{ background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 12, fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1 }}>
                        {saving ? 'Saving…' : 'Save changes'}
                      </button>
                    </>
                  ) : (
                    <button onClick={() => setEditing(true)} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 14px', fontSize: 12, cursor: 'pointer' }}>Edit</button>
                  )}
                </div>
              </div>

              {saveError && (
                <div style={{ margin: '0 1.5rem', marginTop: '1rem', background: 'var(--red-bg)', color: 'var(--red)', fontSize: 12, padding: '8px 12px', borderRadius: 6 }}>{saveError}</div>
              )}

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Identity</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                    <Field label="First name"     value={editData.firstName}     editable editing={editing} onChange={v => setEditData(p => p ? { ...p, firstName: v } : p)} />
                    <Field label="Last name"      value={editData.lastName}      editable editing={editing} onChange={v => setEditData(p => p ? { ...p, lastName: v } : p)} />
                    <Field label="Gender"         value={editData.gender}        editing={editing} />
                    <Field label="State of origin" value={editData.stateOfOrigin} editable editing={editing} onChange={v => setEditData(p => p ? { ...p, stateOfOrigin: v } : p)} />
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Contact</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Field label="Email" value={editData.email} editable editing={editing} onChange={v => setEditData(p => p ? { ...p, email: v } : p)} />
                    <Field label="Phone" value={editData.phone} editable editing={editing} onChange={v => setEditData(p => p ? { ...p, phone: v } : p)} />
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Academic</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
                    <Field label="Matric number" value={editData.matric}      editing={editing} />
                    <Field label="Department"    value={editData.department}  editing={editing} />
                    <Field label="Programme"     value={editData.programme}   editing={editing} />
                    <Field label="Entry year"    value={editData.entry_year}  editing={editing} />
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ── Change Password ── */}
          {activeTab === 'password' && (
            <div style={{ maxWidth: 460 }}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Change password</div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {(['current', 'next', 'confirm'] as const).map(key => {
                    const labels = { current: 'Current password', next: 'New password', confirm: 'Confirm new password' }
                    return (
                      <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 500 }}>{labels[key]}</label>
                        <input
                          type="password"
                          value={pw[key]}
                          onChange={e => { setPw(p => ({ ...p, [key]: e.target.value })); setPwError('') }}
                          placeholder={key === 'next' ? 'At least 8 characters' : ''}
                          style={{ border: `1px solid ${pwError && !pw[key] ? 'var(--red)' : 'var(--border)'}`, borderRadius: 6, padding: '9px 10px', fontSize: 13 }}
                        />
                      </div>
                    )
                  })}
                  {pwError  && <div style={{ fontSize: 12, color: 'var(--red)',   background: 'var(--red-bg)',      borderRadius: 6, padding: '8px 12px' }}>{pwError}</div>}
                  {pwSaved  && <div style={{ fontSize: 12, color: 'var(--green)', background: 'var(--green-light)', borderRadius: 6, padding: '8px 12px' }}>✓ Password updated successfully.</div>}
                  <button onClick={handlePasswordUpdate} disabled={pwSaving} style={{ background: 'var(--green)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px', fontSize: 13, fontWeight: 600, cursor: pwSaving ? 'not-allowed' : 'pointer', opacity: pwSaving ? 0.7 : 1, marginTop: 4 }}>
                    {pwSaving ? 'Updating…' : 'Update password'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {activeTab === 'notifications' && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Notification preferences</div>
                <div style={{ padding: '0.5rem 0' }}>
                  {[
                    { key: 'email',    label: 'Email alerts',          sub: 'Receive important updates to your registered email' },
                    { key: 'sms',      label: 'SMS alerts',            sub: 'Get text messages for time-sensitive notifications' },
                    { key: 'payments', label: 'Payment confirmations', sub: 'Be notified whenever a payment is processed' },
                    { key: 'results',  label: 'Result notifications',  sub: 'Know when new results are published by the registrar' },
                  ].map((item, i, arr) => (
                    <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--text2)' }}>{item.sub}</div>
                      </div>
                      <Toggle on={notifs[item.key as keyof typeof notifs]} onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key as keyof typeof notifs] }))} />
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
