import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

// ─── Dummy data ───────────────────────────────────────────────────────────────

const STAT_CARDS = [
  { label: 'Total collected',  value: '₦48,350,000', sub: 'this semester',         color: '#1B5E20' },
  { label: 'Today',            value: '₦1,275,000',  sub: '14 transactions today',  color: '#1565C0' },
  { label: 'Pending fees',     value: '168',          sub: 'students outstanding',   color: '#E65100' },
  { label: 'Platform fees',    value: '₦1,423,500',  sub: 'gateway charges YTD',    color: '#6A1B9A' },
]

type Status = 'Paid' | 'Pending' | 'Failed'

interface Transaction {
  id: string
  student: string
  matric: string
  type: string
  date: string
  amount: string
  status: Status
}

const TRANSACTIONS: Transaction[] = [
  { id: 'TXN-00891', student: 'Chisom Okafor',    matric: 'RON/ND/2023/0089',   type: 'School Fees',    date: '11 Nov 2026, 9:14 AM',  amount: '₦85,000',  status: 'Paid'    },
  { id: 'TXN-00890', student: 'Biodun Adeyemi',   matric: 'RON/HND/2022/0311',  type: 'Hostel Fee',     date: '11 Nov 2026, 9:02 AM',  amount: '₦24,000',  status: 'Paid'    },
  { id: 'TXN-00889', student: 'Fatima Musa',      matric: 'RON/ND/2024/0012',   type: 'Acceptance Fee', date: '11 Nov 2026, 8:47 AM',  amount: '₦35,000',  status: 'Paid'    },
  { id: 'TXN-00888', student: 'Emeka Nwosu',      matric: 'RON/HND/2023/0198',  type: 'School Fees',    date: '11 Nov 2026, 8:31 AM',  amount: '₦85,000',  status: 'Paid'    },
  { id: 'TXN-00887', student: 'Aisha Bello',      matric: 'RON/ND/2023/0204',   type: 'Course Reg.',    date: '11 Nov 2026, 8:15 AM',  amount: '₦5,000',   status: 'Paid'    },
  { id: 'TXN-00886', student: 'Tunde Olawale',    matric: 'RON/ND/2024/0088',   type: 'School Fees',    date: '10 Nov 2026, 4:52 PM',  amount: '₦85,000',  status: 'Pending' },
  { id: 'TXN-00885', student: 'Grace Eze',        matric: 'RON/HND/2024/0045',  type: 'Hostel Fee',     date: '10 Nov 2026, 3:30 PM',  amount: '₦24,000',  status: 'Paid'    },
  { id: 'TXN-00884', student: 'Musa Ibrahim',     matric: 'RON/ND/2022/0319',   type: 'School Fees',    date: '10 Nov 2026, 2:17 PM',  amount: '₦85,000',  status: 'Failed'  },
  { id: 'TXN-00883', student: 'Ngozi Achebe',     matric: 'RON/HND/2023/0071',  type: 'Acceptance Fee', date: '10 Nov 2026, 1:05 PM',  amount: '₦35,000',  status: 'Paid'    },
  { id: 'TXN-00882', student: 'Seun Adebisi',     matric: 'RON/ND/2023/0156',   type: 'Course Reg.',    date: '10 Nov 2026, 11:44 AM', amount: '₦5,000',   status: 'Pending' },
]

const STATUS_STYLE: Record<Status, { bg: string; color: string }> = {
  Paid:    { bg: '#E8F5E9', color: '#1B5E20' },
  Pending: { bg: '#FFF8E1', color: '#E65100' },
  Failed:  { bg: '#FFEBEE', color: '#B71C1C' },
}

const FEE_TYPES = ['All types', 'School Fees', 'Hostel Fee', 'Acceptance Fee', 'Course Reg.']

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdminPayments() {
  const [search, setSearch] = useState('')
  const [feeType, setFeeType] = useState('All types')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const filtered = TRANSACTIONS.filter(t => {
    const matchSearch =
      t.student.toLowerCase().includes(search.toLowerCase()) ||
      t.matric.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
    const matchType = feeType === 'All types' || t.type === feeType
    return matchSearch && matchType
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F7FA' }}>

      <AdminSidebar activeItem="Payments & Finance" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Payments & Finance</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>2024/2025 Academic Session</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
            {STAT_CARDS.map(card => (
              <div key={card.label} style={{
                background: '#fff', borderRadius: 10,
                border: '1px solid #E0E0E0',
                padding: '1.1rem 1.25rem',
              }}>
                <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
                  {card.label}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: card.color, marginBottom: 4 }}>
                  {card.value}
                </div>
                <div style={{ fontSize: 11, color: '#AAA' }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #E0E0E0', overflow: 'hidden' }}>

            {/* Filter bar */}
            <div style={{
              padding: '1rem 1.25rem',
              borderBottom: '1px solid #E0E0E0',
              display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
            }}>
              {/* Search */}
              <div style={{ position: 'relative', flex: '1 1 180px', minWidth: 160 }}>
                <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: '#AAA' }}>🔍</span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search student or matric…"
                  style={{
                    width: '100%', paddingLeft: 32, paddingRight: 10,
                    height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                    fontSize: 13, outline: 'none', boxSizing: 'border-box',
                    color: '#333',
                  }}
                />
              </div>

              {/* Fee type */}
              <select
                value={feeType}
                onChange={e => setFeeType(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 13, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#333', cursor: 'pointer',
                }}
              >
                {FEE_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>

              {/* Date range */}
              <input
                type="date"
                value={dateFrom}
                onChange={e => setDateFrom(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 13, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#555', cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: 12, color: '#AAA' }}>to</span>
              <input
                type="date"
                value={dateTo}
                onChange={e => setDateTo(e.target.value)}
                style={{
                  height: 36, borderRadius: 7, border: '1px solid #E0E0E0',
                  fontSize: 13, padding: '0 10px', outline: 'none',
                  background: '#fff', color: '#555', cursor: 'pointer',
                }}
              />

              {/* Export */}
              <button style={{
                marginLeft: 'auto',
                height: 36, padding: '0 16px',
                borderRadius: 7, border: '1px solid #1B5E20',
                background: '#fff', color: '#1B5E20',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                ⬇️ Export CSV
              </button>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #E0E0E0' }}>
                    {['Txn ID', 'Student', 'Matric No.', 'Fee Type', 'Date', 'Amount', 'Status'].map(h => (
                      <th key={h} style={{
                        padding: '10px 14px', textAlign: 'left',
                        fontWeight: 600, color: '#555', fontSize: 12,
                        whiteSpace: 'nowrap',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#AAA', fontSize: 13 }}>
                        No transactions match your filters.
                      </td>
                    </tr>
                  ) : filtered.map((t, i) => (
                    <tr
                      key={t.id}
                      style={{
                        borderBottom: '1px solid #F0F0F0',
                        background: i % 2 === 0 ? '#fff' : '#FAFAFA',
                      }}
                    >
                      <td style={{ padding: '10px 14px', color: '#888', fontFamily: 'monospace', fontSize: 12 }}>{t.id}</td>
                      <td style={{ padding: '10px 14px', fontWeight: 500, color: '#1A1A1A' }}>{t.student}</td>
                      <td style={{ padding: '10px 14px', color: '#555', fontFamily: 'monospace', fontSize: 12 }}>{t.matric}</td>
                      <td style={{ padding: '10px 14px', color: '#555' }}>{t.type}</td>
                      <td style={{ padding: '10px 14px', color: '#888', whiteSpace: 'nowrap' }}>{t.date}</td>
                      <td style={{ padding: '10px 14px', fontWeight: 600, color: '#1A1A1A' }}>{t.amount}</td>
                      <td style={{ padding: '10px 14px' }}>
                        <span style={{
                          padding: '3px 10px', borderRadius: 20,
                          fontSize: 11, fontWeight: 600,
                          background: STATUS_STYLE[t.status].bg,
                          color: STATUS_STYLE[t.status].color,
                        }}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div style={{
              padding: '0.75rem 1.25rem',
              borderTop: '1px solid #E0E0E0',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              fontSize: 12, color: '#888',
            }}>
              <span>Showing {filtered.length} of {TRANSACTIONS.length} transactions</span>
              <span>Page 1 of 1</span>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}