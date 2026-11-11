import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

type Status = 'Pending' | 'Ready for pickup' | 'Completed'

interface Request {
  id: string
  name: string
  matric: string
  dept: string
  type: string
  date: string
  status: Status
  fee: number
}

// TODO: connect to API
const REQUESTS: Request[] = [
  { id: 'REQ-0048', name: 'Samuel Adebayo',  matric: 'RON/ND/2023/0142',  dept: 'Computer Science',   type: 'Official Transcript',     date: '10 Nov 2024', status: 'Pending',          fee: 2500 },
  { id: 'REQ-0047', name: 'Chisom Okafor',   matric: 'RON/ND/2023/0089',  dept: 'Electrical Eng.',    type: 'Statement of Result',     date: '10 Nov 2024', status: 'Pending',          fee: 2000 },
  { id: 'REQ-0046', name: 'Fatima Musa',     matric: 'RON/ND/2024/0012',  dept: 'Business Admin.',    type: 'Letter of Introduction',  date: '09 Nov 2024', status: 'Pending',          fee: 1500 },
  { id: 'REQ-0045', name: 'Tunde Ogunleye',  matric: 'RON/HND/2022/0094', dept: 'Accountancy',        type: 'Official Transcript',     date: '09 Nov 2024', status: 'Pending',          fee: 2500 },
  { id: 'REQ-0044', name: 'Ngozi Eze',       matric: 'RON/ND/2024/0057',  dept: 'Mass Communication', type: 'ID Card Reprint',         date: '08 Nov 2024', status: 'Pending',          fee: 2000 },
  { id: 'REQ-0043', name: 'Biodun Adeyemi',  matric: 'RON/HND/2022/0311', dept: 'Civil Engineering',  type: 'Statement of Result',     date: '08 Nov 2024', status: 'Pending',          fee: 2000 },
  { id: 'REQ-0042', name: 'Aisha Bello',     matric: 'RON/ND/2023/0204',  dept: 'Computer Science',   type: 'Letter of Introduction',  date: '07 Nov 2024', status: 'Pending',          fee: 1500 },
  { id: 'REQ-0041', name: 'Emeka Nwosu',     matric: 'RON/HND/2023/0198', dept: 'Mechanical Eng.',    type: 'Official Transcript',     date: '05 Nov 2024', status: 'Ready for pickup', fee: 2500 },
  { id: 'REQ-0038', name: 'Chisom Okafor',   matric: 'RON/ND/2023/0089',  dept: 'Electrical Eng.',    type: 'Letter of Introduction',  date: '18 Oct 2024', status: 'Completed',        fee: 1500 },
]

type TabId = 'All' | 'Pending' | 'Ready'

function statusStyle(status: Status): React.CSSProperties {
  if (status === 'Pending')          return { background: '#E3F2FD', color: '#1565C0' }
  if (status === 'Ready for pickup') return { background: 'var(--gold-bg)', color: 'var(--gold-mid)' }
  return { background: 'var(--green-light)', color: 'var(--green)' }
}

export default function DocumentRequests() {
  const [activeTab, setActiveTab] = useState<TabId>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [statuses, setStatuses] = useState<Record<string, Status>>({})

  function getStatus(req: Request): Status {
    return statuses[req.id] ?? req.status
  }

  function markReady(id: string) {
    setStatuses(prev => ({ ...prev, [id]: 'Ready for pickup' }))
  }

  function markComplete(id: string) {
    setStatuses(prev => ({ ...prev, [id]: 'Completed' }))
  }

  const filtered = REQUESTS.filter(r => {
    const status = getStatus(r)
    if (activeTab === 'Pending') return status === 'Pending'
    if (activeTab === 'Ready')   return status === 'Ready for pickup'
    return true
  })

  const selected = REQUESTS.find(r => r.id === selectedId) ?? null
  const pendingCount = REQUESTS.filter(r => getStatus(r) === 'Pending').length

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Document Requests" documentRequestCount={pendingCount} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Document requests</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              {pendingCount} pending request{pendingCount !== 1 ? 's' : ''} awaiting processing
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

          {/* Tab filters */}
          <div style={{ display: 'flex', gap: 4, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)' }}>
            {(['All', 'Pending', 'Ready'] as TabId[]).map(tab => {
              const count = tab === 'All'
                ? REQUESTS.length
                : tab === 'Pending'
                  ? REQUESTS.filter(r => getStatus(r) === 'Pending').length
                  : REQUESTS.filter(r => getStatus(r) === 'Ready for pickup').length
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '8px 16px', fontSize: 13,
                    fontWeight: activeTab === tab ? 600 : 400,
                    color: activeTab === tab ? 'var(--green)' : 'var(--text2)',
                    borderBottom: activeTab === tab ? '2px solid var(--green)' : '2px solid transparent',
                    marginBottom: -1, display: 'flex', alignItems: 'center', gap: 6,
                  }}
                >
                  {tab}
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10,
                    background: activeTab === tab ? 'var(--green)' : 'var(--border)',
                    color: activeTab === tab ? '#fff' : 'var(--text2)',
                  }}>{count}</span>
                </button>
              )
            })}
          </div>

          {/* Table + detail panel */}
          <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 300px' : '1fr', gap: 16 }}>

            {/* Table */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 170px 130px 140px 180px',
                padding: '10px 16px', borderBottom: '1px solid var(--border)',
                fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
              }}>
                <span>Student</span>
                <span>Document type</span>
                <span>Date requested</span>
                <span>Status</span>
                <span style={{ textAlign: 'right' }}>Actions</span>
              </div>

              {filtered.length === 0 && (
                <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text2)', fontSize: 13 }}>
                  No requests in this category.
                </div>
              )}

              {filtered.map(req => {
                const status = getStatus(req)
                const isSelected = selectedId === req.id
                return (
                  <div
                    key={req.id}
                    style={{
                      display: 'grid', gridTemplateColumns: '1fr 170px 130px 140px 180px',
                      padding: '13px 16px', borderBottom: '1px solid var(--border)',
                      alignItems: 'center', cursor: 'pointer',
                      background: isSelected ? 'var(--green-light)' : '#fff',
                      transition: 'background 0.1s',
                    }}
                    onClick={() => setSelectedId(isSelected ? null : req.id)}
                    onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)' }}
                    onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = '#fff' }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{req.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace', marginTop: 1 }}>{req.matric}</div>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text2)' }}>{req.type}</span>
                    <span style={{ fontSize: 12, color: 'var(--text2)' }}>{req.date}</span>
                    <span>
                      <span style={{
                        ...statusStyle(status),
                        fontSize: 11, fontWeight: 600, padding: '3px 10px',
                        borderRadius: 20, display: 'inline-block',
                      }}>{status}</span>
                    </span>
                    {/* Action buttons — stop propagation so row click doesn't fire */}
                    <div
                      style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}
                      onClick={e => e.stopPropagation()}
                    >
                      {status === 'Pending' && (
                        <button
                          onClick={() => markReady(req.id)}
                          style={{
                            background: 'var(--gold-bg)', color: 'var(--gold-mid)',
                            border: '1px solid var(--gold)', borderRadius: 6,
                            padding: '5px 10px', fontSize: 11, fontWeight: 600, cursor: 'pointer',
                          }}
                        >Mark ready</button>
                      )}
                      {status === 'Ready for pickup' && (
                        <button
                          onClick={() => markComplete(req.id)}
                          style={{
                            background: 'var(--green-light)', color: 'var(--green)',
                            border: '1px solid #A5D6A7', borderRadius: 6,
                            padding: '5px 10px', fontSize: 11, fontWeight: 600, cursor: 'pointer',
                          }}
                        >Mark complete</button>
                      )}
                      {status === 'Completed' && (
                        <span style={{ fontSize: 11, color: 'var(--text3)' }}>Done</span>
                      )}
                      <button
                        onClick={() => setSelectedId(isSelected ? null : req.id)}
                        style={{
                          background: 'var(--surface2)', color: 'var(--text2)',
                          border: '1px solid var(--border)', borderRadius: 6,
                          padding: '5px 10px', fontSize: 11, cursor: 'pointer',
                        }}
                      >Details</button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Detail panel */}
            {selected && (
              <div style={{ position: 'sticky', top: 76, alignSelf: 'start' }}>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  {/* Header */}
                  <div style={{
                    padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>Request detail</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace', marginTop: 1 }}>{selected.id}</div>
                    </div>
                    <button
                      onClick={() => setSelectedId(null)}
                      style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: 'var(--text3)' }}
                    >×</button>
                  </div>

                  {/* Student info */}
                  <div style={{ padding: '1.1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: '50%',
                        background: 'var(--green)', color: '#fff',
                        fontSize: 13, fontWeight: 700,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        {selected.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{selected.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{selected.matric}</div>
                      </div>
                    </div>
                    {[
                      { label: 'Department',   value: selected.dept },
                      { label: 'Document',     value: selected.type },
                      { label: 'Date',         value: selected.date },
                      { label: 'Fee paid',     value: `₦${selected.fee.toLocaleString()}` },
                    ].map(row => (
                      <div key={row.label} style={{
                        display: 'flex', justifyContent: 'space-between',
                        padding: '5px 0', borderBottom: '1px solid var(--border)',
                      }}>
                        <span style={{ fontSize: 12, color: 'var(--text2)' }}>{row.label}</span>
                        <span style={{ fontSize: 12, fontWeight: 500 }}>{row.value}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8 }}>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>Status</span>
                      <span style={{
                        ...statusStyle(getStatus(selected)),
                        fontSize: 11, fontWeight: 600, padding: '2px 10px', borderRadius: 20,
                      }}>{getStatus(selected)}</span>
                    </div>
                  </div>

                  {/* Status actions */}
                  <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', marginBottom: 2 }}>Update status</div>
                    {getStatus(selected) === 'Pending' && (
                      <button
                        onClick={() => markReady(selected.id)}
                        style={{
                          background: 'var(--gold-bg)', color: 'var(--gold-mid)',
                          border: '1px solid var(--gold)', borderRadius: 8,
                          padding: '10px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                        }}
                      >Mark as ready for pickup</button>
                    )}
                    {getStatus(selected) === 'Ready for pickup' && (
                      <button
                        onClick={() => markComplete(selected.id)}
                        style={{
                          background: 'var(--green-light)', color: 'var(--green)',
                          border: '1px solid #A5D6A7', borderRadius: 8,
                          padding: '10px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                        }}
                      >Mark as completed</button>
                    )}
                    {getStatus(selected) === 'Completed' && (
                      <div style={{
                        background: 'var(--green-light)', borderRadius: 8,
                        padding: '10px', fontSize: 12, color: 'var(--green)',
                        fontWeight: 500, textAlign: 'center',
                      }}>✓ Request completed</div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}