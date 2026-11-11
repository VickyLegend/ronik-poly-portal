import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

type TabId = 'General' | 'Fees & Payments' | 'Staff & Roles' | 'Audit Log'

// TODO: connect to API
const STAFF = [
  { id: 1,  name: 'Dr. Afolabi Taiwo',    staffId: 'RON/STF/001', dept: 'Registry',           role: 'Super Admin',  email: 'afolabi.t@ronikpoly.edu.ng',    status: 'Active'   },
  { id: 2,  name: 'Mrs. Chinwe Obi',      staffId: 'RON/STF/012', dept: 'Bursary',             role: 'Bursary Admin', email: 'chinwe.o@ronikpoly.edu.ng',    status: 'Active'   },
  { id: 3,  name: 'Mr. Segun Adebayo',    staffId: 'RON/STF/019', dept: 'ICT',                 role: 'Portal Admin', email: 'segun.a@ronikpoly.edu.ng',      status: 'Active'   },
  { id: 4,  name: 'Dr. Halima Yusuf',     staffId: 'RON/STF/024', dept: 'Computer Science',    role: 'HOD',          email: 'halima.y@ronikpoly.edu.ng',     status: 'Active'   },
  { id: 5,  name: 'Mr. Chukwuemeka Ike',  staffId: 'RON/STF/031', dept: 'Electrical Eng.',     role: 'HOD',          email: 'chukwuemeka.i@ronikpoly.edu.ng',status: 'Active'   },
  { id: 6,  name: 'Mrs. Funke Olatunji',  staffId: 'RON/STF/045', dept: 'Student Affairs',     role: 'Staff',        email: 'funke.o@ronikpoly.edu.ng',      status: 'Active'   },
  { id: 7,  name: 'Mr. Bello Musa',       staffId: 'RON/STF/058', dept: 'Hostel Management',   role: 'Staff',        email: 'bello.m@ronikpoly.edu.ng',      status: 'Inactive' },
]

// TODO: connect to API
const AUDIT_LOG = [
  { id: 1,  ts: 'Nov 11, 2024 · 10:42 AM', user: 'Dr. Afolabi',    action: 'Marked document request REQ-0041 as ready for pickup', ip: '192.168.1.14' },
  { id: 2,  ts: 'Nov 11, 2024 · 10:30 AM', user: 'Mrs. Chinwe',    action: 'Updated school fees for ND Year 1 — ₦85,000',          ip: '192.168.1.22' },
  { id: 3,  ts: 'Nov 11, 2024 · 09:55 AM', user: 'Mr. Segun',      action: 'Added new student RON/ND/2024/0251',                   ip: '192.168.1.37' },
  { id: 4,  ts: 'Nov 11, 2024 · 09:12 AM', user: 'Dr. Afolabi',    action: 'Completed hostel allocation — Block C, Room 14',       ip: '192.168.1.14' },
  { id: 5,  ts: 'Nov 10, 2024 · 04:47 PM', user: 'Mrs. Chinwe',    action: 'Verified payment — ₦85,000 from RON/ND/2023/0089',     ip: '192.168.1.22' },
  { id: 6,  ts: 'Nov 10, 2024 · 04:01 PM', user: 'Dr. Afolabi',    action: 'Changed academic session to 2024/2025 1st Semester',   ip: '192.168.1.14' },
  { id: 7,  ts: 'Nov 10, 2024 · 03:19 PM', user: 'Mr. Segun',      action: 'Reset portal password for RON/HND/2022/0094',          ip: '192.168.1.37' },
  { id: 8,  ts: 'Nov 10, 2024 · 02:44 PM', user: 'Mrs. Funke',     action: 'Updated student record — changed department',          ip: '192.168.1.51' },
  { id: 9,  ts: 'Nov 09, 2024 · 11:30 AM', user: 'Dr. Afolabi',    action: 'Exported payment report — Nov 2024',                  ip: '192.168.1.14' },
  { id: 10, ts: 'Nov 09, 2024 · 10:05 AM', user: 'Mr. Segun',      action: 'Disabled staff account — RON/STF/058 (Bello Musa)',   ip: '192.168.1.37' },
]

const ROLE_STYLE: Record<string, { bg: string; color: string }> = {
  'Super Admin':   { bg: '#EDE7F6', color: '#4527A0' },
  'Portal Admin':  { bg: '#E3F2FD', color: '#1565C0' },
  'Bursary Admin': { bg: 'var(--gold-bg)', color: 'var(--gold-mid)' },
  'HOD':           { bg: 'var(--green-light)', color: 'var(--green)' },
  'Staff':         { bg: 'var(--surface2)', color: 'var(--text2)' },
}

// ── Shared sub-components ────────────────────────────────────────────────────

function SectionLabel({ children }: { children: string }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
      color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12,
    }}>{children}</div>
  )
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 16, alignItems: 'center', marginBottom: 14 }}>
      <label style={{ fontSize: 13, color: 'var(--text2)' }}>{label}</label>
      {children}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '8px 12px', fontSize: 13,
  border: '1px solid var(--border)', borderRadius: 8,
  background: '#fff', color: 'var(--text)', outline: 'none',
}

function SaveButton({ label = 'Save changes', onClick }: { label?: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'var(--green)', color: '#fff',
        border: 'none', borderRadius: 8,
        padding: '9px 22px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
      }}
    >{label}</button>
  )
}

// ── Tab panels ───────────────────────────────────────────────────────────────

function GeneralTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* School info */}
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem' }}>
        <SectionLabel>School information</SectionLabel>
        <FieldRow label="Institution name">
          <input style={inputStyle} defaultValue="Ronik Polytechnic" />
        </FieldRow>
        <FieldRow label="Short name / acronym">
          <input style={inputStyle} defaultValue="Ronik Poly" />
        </FieldRow>
        <FieldRow label="Address">
          <input style={inputStyle} defaultValue="12 Polytechnic Road, Ikeja, Lagos State" />
        </FieldRow>
        <FieldRow label="Phone">
          <input style={inputStyle} defaultValue="+234 801 234 5678" />
        </FieldRow>
        <FieldRow label="Email">
          <input style={inputStyle} defaultValue="info@ronikpoly.edu.ng" />
        </FieldRow>
        <FieldRow label="Website">
          <input style={inputStyle} defaultValue="https://ronikpoly.edu.ng" />
        </FieldRow>
        <div style={{ marginTop: 6 }}>
          <SaveButton />
        </div>
      </div>

      {/* Academic session config */}
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem' }}>
        <SectionLabel>Academic session</SectionLabel>
        <FieldRow label="Current session">
          <select style={inputStyle}>
            <option>2024/2025</option>
            <option>2023/2024</option>
            <option>2022/2023</option>
          </select>
        </FieldRow>
        <FieldRow label="Current semester">
          <select style={inputStyle}>
            <option>1st Semester</option>
            <option>2nd Semester</option>
          </select>
        </FieldRow>
        <FieldRow label="Course registration">
          <select style={inputStyle}>
            <option>Open</option>
            <option>Closed</option>
          </select>
        </FieldRow>
        <FieldRow label="Hostel booking">
          <select style={inputStyle}>
            <option>Open</option>
            <option>Closed</option>
          </select>
        </FieldRow>
        <div style={{ marginTop: 6 }}>
          <SaveButton label="Update session" />
        </div>
      </div>

    </div>
  )
}

function FeesTab() {
  const feeGroups = [
    {
      label: 'School fees',
      rows: [
        { name: 'ND Year 1',  amount: '85,000' },
        { name: 'ND Year 2',  amount: '85,000' },
        { name: 'HND Year 1', amount: '95,000' },
        { name: 'HND Year 2', amount: '95,000' },
      ],
    },
    {
      label: 'Acceptance & registration',
      rows: [
        { name: 'Acceptance fee (ND)',  amount: '35,000' },
        { name: 'Acceptance fee (HND)', amount: '40,000' },
        { name: 'Course registration',  amount: '5,000'  },
        { name: 'Exam registration',    amount: '8,500'  },
      ],
    },
    {
      label: 'Hostel fees',
      rows: [
        { name: 'Block A — Deluxe room', amount: '28,000' },
        { name: 'Block B — Standard',    amount: '24,000' },
        { name: 'Block C — Standard',    amount: '24,000' },
        { name: 'Block D — Budget',      amount: '18,000' },
      ],
    },
    {
      label: 'Document fees',
      rows: [
        { name: 'Official transcript',    amount: '2,500' },
        { name: 'Statement of result',    amount: '2,000' },
        { name: 'Letter of introduction', amount: '1,500' },
        { name: 'ID card reprint',        amount: '2,000' },
      ],
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {feeGroups.map(group => (
        <div key={group.label} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem' }}>
          <SectionLabel>{group.label}</SectionLabel>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 160px',
            padding: '6px 0', marginBottom: 6,
            fontSize: 11, color: 'var(--text3)',
          }}>
            <span>Fee type</span>
            <span>Amount (₦)</span>
          </div>
          {group.rows.map(row => (
            <div key={row.name} style={{
              display: 'grid', gridTemplateColumns: '1fr 160px',
              alignItems: 'center', padding: '6px 0',
              borderTop: '1px solid var(--border)',
            }}>
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>{row.name}</span>
              <input
                style={{ ...inputStyle, fontFamily: 'monospace' }}
                defaultValue={row.amount}
              />
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <SaveButton label="Save fees" />
          </div>
        </div>
      ))}

      {/* Platform fee */}
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem' }}>
        <SectionLabel>Platform / processing fee</SectionLabel>
        <div style={{
          background: 'var(--gold-bg)', border: '1px solid var(--gold)',
          borderRadius: 8, padding: '10px 14px', marginBottom: 14, fontSize: 12, color: 'var(--gold-mid)',
        }}>
          This flat fee is added to every payment transaction and goes to the portal operator.
        </div>
        <FieldRow label="Platform fee per transaction">
          <input style={{ ...inputStyle, fontFamily: 'monospace', maxWidth: 160 }} defaultValue="500" />
        </FieldRow>
        <SaveButton label="Update platform fee" />
      </div>

    </div>
  )
}

function StaffTab() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
      {/* Table header */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1.6fr 130px 160px 200px 110px 80px',
        padding: '10px 20px', borderBottom: '1px solid var(--border)',
        fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
      }}>
        <span>Name / Staff ID</span>
        <span>Department</span>
        <span>Role</span>
        <span>Email</span>
        <span>Status</span>
        <span style={{ textAlign: 'right' }}>Actions</span>
      </div>

      {STAFF.map(s => (
        <div key={s.id} style={{
          display: 'grid', gridTemplateColumns: '1.6fr 130px 160px 200px 110px 80px',
          padding: '13px 20px', borderBottom: '1px solid var(--border)',
          alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace', marginTop: 1 }}>{s.staffId}</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text2)' }}>{s.dept}</span>
          <span>
            <span style={{
              ...(ROLE_STYLE[s.role] ?? ROLE_STYLE['Staff']),
              fontSize: 11, fontWeight: 600,
              padding: '3px 10px', borderRadius: 20,
              display: 'inline-block',
            }}>{s.role}</span>
          </span>
          <span style={{ fontSize: 12, color: 'var(--text2)' }}>{s.email}</span>
          <span>
            <span style={{
              fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
              background: s.status === 'Active' ? 'var(--green-light)' : 'var(--surface2)',
              color: s.status === 'Active' ? 'var(--green)' : 'var(--text3)',
            }}>{s.status}</span>
          </span>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button style={{
              background: 'none', border: '1px solid var(--border)', borderRadius: 6,
              padding: '4px 10px', fontSize: 11, color: 'var(--text2)', cursor: 'pointer',
            }}>Edit</button>
          </div>
        </div>
      ))}

      {/* Add staff footer */}
      <div style={{ padding: '14px 20px' }}>
        <button style={{
          background: 'var(--green)', color: '#fff',
          border: 'none', borderRadius: 8,
          padding: '9px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>+ Add staff member</button>
      </div>
    </div>
  )
}

function AuditTab() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '180px 120px 1fr 130px',
        padding: '10px 20px', borderBottom: '1px solid var(--border)',
        fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
      }}>
        <span>Timestamp</span>
        <span>User</span>
        <span>Action</span>
        <span>IP address</span>
      </div>

      {AUDIT_LOG.map(log => (
        <div key={log.id} style={{
          display: 'grid', gridTemplateColumns: '180px 120px 1fr 130px',
          padding: '12px 20px', borderBottom: '1px solid var(--border)',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{log.ts}</span>
          <span style={{ fontSize: 12, fontWeight: 500 }}>{log.user}</span>
          <span style={{ fontSize: 12, color: 'var(--text2)' }}>{log.action}</span>
          <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{log.ip}</span>
        </div>
      ))}
    </div>
  )
}

// ── Main component ───────────────────────────────────────────────────────────

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<TabId>('General')

  const TABS: TabId[] = ['General', 'Fees & Payments', 'Staff & Roles', 'Audit Log']

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Settings" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>System settings</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              Portal configuration, session management and branding
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <span style={{
              background: 'var(--green-light)', color: 'var(--green)',
              fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
            }}>Super Admin</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>DA</div>
          </div>
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 4, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '8px 16px', fontSize: 13,
                  fontWeight: activeTab === tab ? 600 : 400,
                  color: activeTab === tab ? 'var(--green)' : 'var(--text2)',
                  borderBottom: activeTab === tab ? '2px solid var(--green)' : '2px solid transparent',
                  marginBottom: -1,
                }}
              >{tab}</button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'General'        && <GeneralTab />}
          {activeTab === 'Fees & Payments' && <FeesTab />}
          {activeTab === 'Staff & Roles'  && <StaffTab />}
          {activeTab === 'Audit Log'      && <AuditTab />}

        </div>
      </main>
    </div>
  )
}