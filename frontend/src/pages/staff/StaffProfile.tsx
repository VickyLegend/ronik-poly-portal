import { useState } from 'react'
import StaffSidebar from '../../components/StaffSidebar'

export default function StaffProfile() {
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    fullName: 'Dr. Salau Kareem',
    staffId: 'RON/STAFF/2019/042',
    department: 'Computer Science',
    role: 'Lecturer',
    email: 's.kareem@ronikpolytechnic.edu.ng',
    phone: '08012345678',
    joined: 'September 2019',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <StaffSidebar activeItem="My Profile" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* TOPBAR */}
        <header style={{ background: '#fff', borderBottom: '1px solid #E0E0E0', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1C1C1C' }}>My Profile</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 1 }}>2024/2025 · Comp. Science Dept.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, background: '#E8F5E9', color: '#1B5E20', padding: '4px 12px', borderRadius: 20, fontWeight: 600 }}>Lecturer</span>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1B5E20', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>SK</div>
          </div>
        </header>

        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* PROFILE HEADER CARD */}
          <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.5rem', display: 'flex', alignItems: 'center', gap: 20, marginBottom: '1.5rem' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#1B5E20', color: '#fff', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>SK</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1C1C1C' }}>{form.fullName}</div>
              <div style={{ fontSize: 13, color: '#6B7280', marginTop: 3 }}>{form.role} · {form.department}</div>
              <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2, fontFamily: 'monospace' }}>{form.staffId}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ textAlign: 'center', padding: '0.75rem 1.25rem', background: '#F4F6F8', borderRadius: 10 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#1B5E20' }}>4</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>Courses</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0.75rem 1.25rem', background: '#F4F6F8', borderRadius: 10 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#1B5E20' }}>183</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>Students</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0.75rem 1.25rem', background: '#F4F6F8', borderRadius: 10 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#1B5E20' }}>5</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>Years</div>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div style={{ display: 'flex', gap: 0, border: '1px solid #E0E0E0', borderRadius: 8, overflow: 'hidden', marginBottom: '1.5rem', width: 'fit-content' }}>
            {[
              { key: 'info', label: 'Personal Info' },
              { key: 'password', label: 'Change Password' },
            ].map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key as any)}
                style={{ padding: '9px 24px', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, background: activeTab === tab.key ? '#1B5E20' : '#fff', color: activeTab === tab.key ? '#fff' : '#6B7280', borderRight: '1px solid #E0E0E0' }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* PERSONAL INFO TAB */}
          {activeTab === 'info' && (
            <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #E0E0E0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Personal Information</div>
                  <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Your official staff details as registered on the portal</div>
                </div>
                {!editing ? (
                  <button onClick={() => setEditing(true)}
                    style={{ padding: '7px 20px', background: '#fff', color: '#1B5E20', border: '1px solid #1B5E20', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                    ✏️ Edit
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => setEditing(false)}
                      style={{ padding: '7px 16px', background: '#fff', color: '#6B7280', border: '1px solid #E0E0E0', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>
                      Cancel
                    </button>
                    <button onClick={() => setEditing(false)}
                      style={{ padding: '7px 16px', background: '#1B5E20', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                      Save Changes
                    </button>
                  </div>
                )}
              </div>

              <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {[
                  { label: 'Full name', key: 'fullName', value: form.fullName },
                  { label: 'Staff ID', key: 'staffId', value: form.staffId, mono: true },
                  { label: 'Department', key: 'department', value: form.department },
                  { label: 'Role', key: 'role', value: form.role },
                  { label: 'Email address', key: 'email', value: form.email },
                  { label: 'Phone number', key: 'phone', value: form.phone },
                  { label: 'Date joined', key: 'joined', value: form.joined },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 6 }}>{field.label}</label>
                    {editing && field.key !== 'staffId' && field.key !== 'joined' && field.key !== 'role' ? (
                      <input
                        value={field.value}
                        onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                        style={{ width: '100%', padding: '9px 12px', border: '1px solid #1B5E20', borderRadius: 8, fontSize: 13, outline: 'none', fontFamily: field.mono ? 'monospace' : 'inherit' }}
                      />
                    ) : (
                      <div style={{ padding: '9px 12px', border: '1px solid #E0E0E0', borderRadius: 8, fontSize: 13, background: '#F9FAFB', color: editing && (field.key === 'staffId' || field.key === 'joined' || field.key === 'role') ? '#9CA3AF' : '#1C1C1C', fontFamily: field.mono ? 'monospace' : 'inherit' }}>
                        {field.value}
                        {editing && (field.key === 'staffId' || field.key === 'joined' || field.key === 'role') && (
                          <span style={{ fontSize: 11, color: '#9CA3AF', marginLeft: 8 }}>(cannot be changed)</span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHANGE PASSWORD TAB */}
          {activeTab === 'password' && (
            <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, overflow: 'hidden', maxWidth: 500 }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #E0E0E0' }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Change Password</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Choose a strong password to keep your account secure</div>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { label: 'Current password', placeholder: 'Enter current password' },
                  { label: 'New password', placeholder: 'Enter new password' },
                  { label: 'Confirm new password', placeholder: 'Confirm new password' },
                ].map(field => (
                  <div key={field.label}>
                    <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 6 }}>{field.label}</label>
                    <input type="password" placeholder={field.placeholder}
                      style={{ width: '100%', padding: '9px 12px', border: '1px solid #E0E0E0', borderRadius: 8, fontSize: 13, outline: 'none' }} />
                  </div>
                ))}
                <button style={{ width: '100%', padding: '11px', background: '#1B5E20', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 4 }}>
                  Update Password
                </button>
                <div style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'center' }}>
                  You will be logged out after changing your password
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}