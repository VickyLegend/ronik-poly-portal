import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

// ─── Types ────────────────────────────────────────────────────────────────────

type LogStatus = 'Success' | 'Failed' | 'Warning'
type ActionType = 'LOGIN' | 'LOGOUT' | 'RESULT_PUBLISHED' | 'FEE_UPDATED' | 'STUDENT_SUSPENDED' | 'HOSTEL_ASSIGNED' | 'DOCUMENT_APPROVED' | 'SETTINGS_CHANGED' | 'STAFF_ADDED' | 'PASSWORD_RESET'

interface LogEntry {
  id: string
  timestamp: string
  user: string
  role: string
  action: ActionType
  detail: string
  ip: string
  status: LogStatus
}

// ─── Dummy data ───────────────────────────────────────────────────────────────

const LOG_ENTRIES: LogEntry[] = [
  { id: 'LOG-1091', timestamp: '11 Nov 2026, 09:14:32', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'SETTINGS_CHANGED',   detail: 'Updated semester fee schedule',               ip: '197.210.54.12',  status: 'Success' },
  { id: 'LOG-1090', timestamp: '11 Nov 2026, 09:02:11', user: 'Dr. Salau Kareem', role: 'Lecturer',       action: 'RESULT_PUBLISHED',   detail: 'Published CSC 101 results (45 students)',     ip: '197.210.54.88',  status: 'Success' },
  { id: 'LOG-1089', timestamp: '11 Nov 2026, 08:47:05', user: 'Mrs. Funke Adeyemi', role: 'Lecturer',     action: 'RESULT_PUBLISHED',   detail: 'Submitted EEE 201 for HOD approval',          ip: '102.88.63.21',   status: 'Success' },
  { id: 'LOG-1088', timestamp: '11 Nov 2026, 08:31:44', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'STUDENT_SUSPENDED',  detail: 'Suspended RON/ND/2023/0204 — misconduct',     ip: '197.210.54.12',  status: 'Warning' },
  { id: 'LOG-1087', timestamp: '11 Nov 2026, 08:15:20', user: 'Mr. Tunde Olatunji', role: 'Bursar',       action: 'FEE_UPDATED',        detail: 'Adjusted hostel fee: Block C → ₦28,000',      ip: '197.210.55.03',  status: 'Success' },
  { id: 'LOG-1086', timestamp: '11 Nov 2026, 07:58:09', user: 'Dr. Hauwa Musa',   role: 'HOD',            action: 'RESULT_PUBLISHED',   detail: 'Approved BUS 301 results for Registrar',      ip: '41.203.64.17',   status: 'Success' },
  { id: 'LOG-1085', timestamp: '11 Nov 2026, 07:44:33', user: 'Admin System',     role: 'System',         action: 'HOSTEL_ASSIGNED',    detail: 'Auto-assigned 12 students to Block D',        ip: '127.0.0.1',      status: 'Success' },
  { id: 'LOG-1084', timestamp: '10 Nov 2026, 05:12:50', user: 'Unknown',          role: '—',              action: 'LOGIN',              detail: 'Failed login attempt — admin portal',         ip: '41.76.108.221',  status: 'Failed'  },
  { id: 'LOG-1083', timestamp: '10 Nov 2026, 04:52:17', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'STAFF_ADDED',        detail: 'Added Mr. Biodun Fasanya — Computer Science', ip: '197.210.54.12',  status: 'Success' },
  { id: 'LOG-1082', timestamp: '10 Nov 2026, 04:30:08', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'DOCUMENT_APPROVED',  detail: 'Approved transcript — RON/HND/2022/0311',     ip: '197.210.54.12',  status: 'Success' },
  { id: 'LOG-1081', timestamp: '10 Nov 2026, 03:17:42', user: 'Unknown',          role: '—',              action: 'LOGIN',              detail: 'Failed login attempt — staff portal',         ip: '196.52.43.100',  status: 'Failed'  },
  { id: 'LOG-1080', timestamp: '10 Nov 2026, 02:05:59', user: 'Mr. Chukwu Emeka', role: 'Lecturer',       action: 'RESULT_PUBLISHED',   detail: 'Submitted CSC 203 results for HOD approval',  ip: '102.88.63.44',   status: 'Success' },
  { id: 'LOG-1079', timestamp: '10 Nov 2026, 01:44:11', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'PASSWORD_RESET',     detail: 'Reset password for RON/STAFF/2022/074',       ip: '197.210.54.12',  status: 'Warning' },
  { id: 'LOG-1078', timestamp: '10 Nov 2026, 01:22:30', user: 'Mr. Tunde Olatunji', role: 'Bursar',       action: 'FEE_UPDATED',        detail: 'Waived late fee — RON/ND/2024/0012',          ip: '197.210.55.03',  status: 'Warning' },
  { id: 'LOG-1077', timestamp: '10 Nov 2026, 00:58:04', user: 'Dr. Afolabi',      role: 'Super Admin',    action: 'LOGIN',              detail: 'Successful login — admin portal',             ip: '197.210.54.12',  status: 'Success' },
]

const STATUS_STYLE: Record<LogStatus, { bg: string; color: string }> = {
  Success: { bg: '#E8F5E9', color: '#1B5E20' },
  Failed:  { bg: '#FFEBEE', color: '#B71C1C' },
  Warning: { bg: '#FFF8E1', color: '#E65100' },
}

const ACTION_STYLE: Record<ActionType, { bg: string; color: string }> = {
  LOGIN:              { bg: '#E3F2FD', color: '#1565C0' },
  LOGOUT:             { bg: '#F3E5F5', color: '#6A1B9A' },
  RESULT_PUBLISHED:   { bg: '#E8F5E9', color: '#1B5E20' },
  FEE_UPDATED:        { bg: '#FFF3E0', color: '#E65100' },
  STUDENT_SUSPENDED:  { bg: '#FFEBEE', color: '#B71C1C' },
  HOSTEL_ASSIGNED:    { bg: '#E0F7FA', color: '#006064' },
  DOCUMENT_APPROVED:  { bg: '#F3E5F5', color: '#6A1B9A' },
  SETTINGS_CHANGED:   { bg: '#FFF8E1', color: '#F9A825' },
  STAFF_ADDED:        { bg: '#E8F5E9', color: '#2E7D32' },
  PASSWORD_RESET:     { bg: '#FFF8E1', color: '#E65100' },
}

const ACTION_TYPES = [
  'All actions',
  'LOGIN', 'LOGOUT', 'RESULT_PUBLISHED', 'FEE_UPDATED',
  'STUDENT_SUSPENDED', 'HOSTEL_ASSIGNED', 'DOCUMENT_APPROVED',
  'SETTINGS_CHANGED', 'STAFF_ADDED', 'PASSWORD_RESET',
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function AuditLog() {
  const [search, setSearch] = useState('')
  const [actionType, setActionType] = useState('All actions')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const filtered = LOG_ENTRIES.filter(e => {
    const matchSearch =
      e.user.toLowerCase().includes(search.toLowerCase()) ||
      e.detail.toLowerCase().includes(search.toLowerCase()) ||
      e.ip.includes(search)
    const matchAction = actionType === 'All actions' || e.action === actionType
    return matchSearch && matchAction
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F7FA' }}>

      <AdminSidebar activeItem="Audit Log" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Audit Log</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
              System · Super Admin only
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Super Admin badge */}
            <span style={{
              padding: '3px 10px', borderRadius: 20,
              fontSize: 11, fontWeight: 600,
              background: '#FFF3E0', color: '#E65100',
            }}>🔒 Restricted</span>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>DA</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A1A' }}>Dr. Afolabi</div>
              <div style={{ fontSize: 10, color: '#888' }}>Registrar · Super Admin</div>
            </div>
          </div>
        </header>

        {/* Body */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Summary strip */}
          <div style={{
            display: 'flex', gap: 12, marginBottom: 20,
          }}>
            {[
              { label: 'Total events', value: LOG_ENTRIES.length, color: '#1A1A1A' },
              { label: 'Success',  value: LOG_ENTRIES.filter(e => e.status === 'Success').length,  color: '#1B5E20' },
              { label: 'Warnings', value: LOG_ENTRIES.filter(e => e.status === 'Warning').length,  color: '#E65100' },
              { label: 'Failed',   value: LOG_ENTRIES.filter(e => e.status === 'Failed').length,   color: '#B71C1C' },
            ].map(s => (
              <div key={s.label} style={{
                background: '#fff', border: '1px solid #E0E0E0',
                borderRadius: 8, padding: '0.65rem 1.1rem',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</span>
                <span style={{ fontSize: 12, color: '#888' }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #E0E0E0', overflow: 'hidden' }}>

            {/* Filter bar */}
            <div style={{
              padding: '1rem 1.25rem', borderBottom: '1px solid #E0E0E0',
              display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
            }}>
              {/* Search */}
              <div style={{ position: 'relative', flex: '1 1 180px', minWidth: 160 }}>
                <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: '#AAA' }}>🔍</span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search user, detail or IP…"
                  style={{
                    width: '100%', paddingLeft: 32, paddingRight: 10,
                    height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                    fontSize: 13, outline: 'none', boxSizing: 'border-box', color: '#333',
                  }}
                />
              </div>

              {/* Action type */}
              <select
                value={actionType}
                onChange={e => setActionType(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 12, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#333', cursor: 'pointer',
                }}
              >
                {ACTION_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>

              {/* Date range */}
              <input
                type="date" value={dateFrom}
                onChange={e => setDateFrom(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 13, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#555', cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: 12, color: '#AAA' }}>to</span>
              <input
                type="date" value={dateTo}
                onChange={e => setDateTo(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 13, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#555', cursor: 'pointer',
                }}
              />

              <button style={{
                marginLeft: 'auto', height: 36, padding: '0 16px',
                borderRadius: 7, border: '1px solid #1B5E20',
                background: '#fff', color: '#1B5E20',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
              }}>
                ⬇️ Export Log
              </button>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #E0E0E0' }}>
                    {['Timestamp', 'User', 'Role', 'Action', 'Detail', 'IP Address', 'Status'].map(h => (
                      <th key={h} style={{
                        padding: '9px 14px', textAlign: 'left',
                        fontWeight: 600, color: '#555', fontSize: 12, whiteSpace: 'nowrap',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#AAA', fontSize: 13 }}>
                        No log entries match your filters.
                      </td>
                    </tr>
                  ) : filtered.map((e, i) => (
                    <tr
                      key={e.id}
                      style={{
                        borderBottom: '1px solid #F0F0F0',
                        background: i % 2 === 0 ? '#fff' : '#FAFAFA',
                      }}
                    >
                      <td style={{ padding: '9px 14px', color: '#888', whiteSpace: 'nowrap', fontSize: 12, fontFamily: 'monospace' }}>
                        {e.timestamp}
                      </td>
                      <td style={{ padding: '9px 14px', fontWeight: 500, color: '#1A1A1A', whiteSpace: 'nowrap' }}>
                        {e.user}
                      </td>
                      <td style={{ padding: '9px 14px', color: '#666', whiteSpace: 'nowrap' }}>
                        {e.role}
                      </td>
                      <td style={{ padding: '9px 14px' }}>
                        <span style={{
                          padding: '3px 8px', borderRadius: 6,
                          fontSize: 10, fontWeight: 700, letterSpacing: '0.03em',
                          fontFamily: 'monospace',
                          background: ACTION_STYLE[e.action].bg,
                          color: ACTION_STYLE[e.action].color,
                          whiteSpace: 'nowrap',
                        }}>
                          {e.action}
                        </span>
                      </td>
                      <td style={{ padding: '9px 14px', color: '#555', fontSize: 12 }}>
                        {e.detail}
                      </td>
                      <td style={{ padding: '9px 14px', color: '#888', fontFamily: 'monospace', fontSize: 12, whiteSpace: 'nowrap' }}>
                        {e.ip}
                      </td>
                      <td style={{ padding: '9px 14px' }}>
                        <span style={{
                          padding: '3px 10px', borderRadius: 20,
                          fontSize: 11, fontWeight: 600,
                          background: STATUS_STYLE[e.status].bg,
                          color: STATUS_STYLE[e.status].color,
                          whiteSpace: 'nowrap',
                        }}>
                          {e.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div style={{
              padding: '0.75rem 1.25rem', borderTop: '1px solid #E0E0E0',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              fontSize: 12, color: '#888',
            }}>
              <span>Showing {filtered.length} of {LOG_ENTRIES.length} entries</span>
              <span>Logs retained for 90 days · Page 1 of 1</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}