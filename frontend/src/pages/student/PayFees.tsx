import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'

const FEES = [
  {
    id: 'school',
    label: 'School fees',
    description: '2024/2025 · 1st Semester',
    amount: 84500,
    status: 'pending',
  },
  {
    id: 'hostel',
    label: 'Hostel fee',
    description: 'Block A · Room 12 · 2024/2025',
    amount: 24000,
    status: 'paid',
  },
  {
    id: 'acceptance',
    label: 'Acceptance fee',
    description: 'One-time · New student',
    amount: 35000,
    status: 'paid',
  },
  {
    id: 'coursereg',
    label: 'Course registration fee',
    description: '2024/2025 · 1st Semester',
    amount: 5000,
    status: 'paid',
  },
]

const PLATFORM_FEE = 500

export default function PayFees() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('school')

  const fee = FEES.find(f => f.id === selected)!
  const total = fee.amount + PLATFORM_FEE

  const fmt = (n: number) =>
    '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 2 })

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <StudentSidebar activeItem="Payments" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Payments</div>
            <div style={{ fontSize: 12, color: '#616161', marginTop: 1 }}>
              Select a fee type and complete your payment securely
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: '#1B5E20', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>AS</div>
          </div>
        </header>

        {/* Alert banner */}
        <div style={{
          background: '#FFFDE7', borderBottom: '1px solid #F9A825',
          padding: '10px 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>⚠️</span>
            <span style={{ fontSize: 13, color: '#F57F17', fontWeight: 500 }}>
              School fees outstanding — due 15 Nov 2025
            </span>
            <span style={{ fontSize: 12, color: '#9E6600' }}>
              — course registration is blocked until payment is made
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, maxWidth: 1100 }}>

            {/* LEFT — fee selector */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#616161', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                Select fee to pay
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {FEES.map(f => {
                  const isPaid = f.status === 'paid'
                  const isSelected = selected === f.id
                  return (
                    <div
                      key={f.id}
                      onClick={() => !isPaid && setSelected(f.id)}
                      style={{
                        background: '#fff',
                        border: `2px solid ${isSelected ? '#1B5E20' : '#E0E0E0'}`,
                        borderRadius: 12,
                        padding: '1rem 1.25rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        cursor: isPaid ? 'not-allowed' : 'pointer',
                        opacity: isPaid ? 0.6 : 1,
                        transition: 'border-color 0.15s',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 18, height: 18, borderRadius: '50%',
                          border: `2px solid ${isSelected ? '#1B5E20' : '#BDBDBD'}`,
                          background: isSelected ? '#1B5E20' : '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }}>
                          {isSelected && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
                        </div>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{f.label}</div>
                          <div style={{ fontSize: 12, color: '#757575', marginTop: 2 }}>{f.description}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: isPaid ? '#1B5E20' : '#1A1A1A' }}>
                          {fmt(f.amount)}
                        </div>
                        <span style={{
                          display: 'inline-block',
                          marginTop: 4,
                          fontSize: 10, fontWeight: 700,
                          padding: '2px 8px', borderRadius: 20,
                          background: isPaid ? '#E8F5E9' : '#FFF3E0',
                          color: isPaid ? '#1B5E20' : '#E65100',
                        }}>
                          {isPaid ? '✓ Paid' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Payment history */}
              <div style={{ marginTop: 28 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#616161', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                  Payment history
                </div>
                <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 110px 110px 90px',
                    padding: '9px 16px', borderBottom: '1px solid #E0E0E0',
                    fontSize: 11, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.04em',
                  }}>
                    <span>Description</span><span>Date</span><span>Ref</span>
                    <span style={{ textAlign: 'right' }}>Amount</span>
                  </div>
                  {[
                    { name: 'Acceptance fee',      date: '12 Sep 2024', ref: 'FLW-001234', amount: 35000, paid: true },
                    { name: 'Hostel — Block A',    date: '14 Sep 2024', ref: 'FLW-001289', amount: 24000, paid: true },
                    { name: 'Course reg. fee',     date: '20 Sep 2024', ref: 'FLW-001301', amount: 5000,  paid: true },
                    { name: 'School fees 2024/25', date: 'Due 15 Nov',  ref: '—',          amount: 84500, paid: false },
                  ].map((row, i) => (
                    <div key={i} style={{
                      display: 'grid', gridTemplateColumns: '1fr 110px 110px 90px',
                      padding: '11px 16px', borderBottom: '1px solid #E0E0E0',
                      alignItems: 'center',
                      background: row.paid ? '#fff' : '#FFFDF0',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 26, height: 26, borderRadius: '50%',
                          background: row.paid ? '#E8F5E9' : '#FFF3CD',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12,
                        }}>{row.paid ? '✓' : '⏳'}</div>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{row.name}</span>
                      </div>
                      <span style={{ fontSize: 12, color: '#616161' }}>{row.date}</span>
                      <span style={{ fontSize: 11, color: '#9E9E9E', fontFamily: 'monospace' }}>{row.ref}</span>
                      <span style={{
                        fontSize: 13, fontWeight: 600, textAlign: 'right',
                        color: row.paid ? '#1B5E20' : '#F9A825',
                      }}>{fmt(row.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — payment summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Payment summary</div>

                <div style={{ fontSize: 12, color: '#757575', marginBottom: 8 }}>Paying for</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>{fee.label}</div>

                {[
                  { label: fee.label, amount: fee.amount },
                  { label: 'Platform fee (Flutterwave)', amount: PLATFORM_FEE },
                ].map(row => (
                  <div key={row.label} style={{
                    display: 'flex', justifyContent: 'space-between',
                    fontSize: 13, padding: '8px 0',
                    borderBottom: '1px solid #F5F5F5',
                  }}>
                    <span style={{ color: '#616161' }}>{row.label}</span>
                    <span style={{ fontWeight: 500 }}>{fmt(row.amount)}</span>
                  </div>
                ))}

                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: 15, fontWeight: 700, padding: '12px 0 4px',
                }}>
                  <span>Total</span>
                  <span style={{ color: '#1B5E20' }}>{fmt(total)}</span>
                </div>

                <button
                  onClick={() => navigate('/student/receipt')}
                  style={{
                    width: '100%', marginTop: 16,
                    background: '#1B5E20', border: 'none',
                    borderRadius: 8, padding: '13px',
                    fontSize: 14, fontWeight: 700, color: '#fff',
                    cursor: 'pointer', fontFamily: 'inherit',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  }}
                >
                  🔒 Pay with Flutterwave →
                </button>

                <div style={{ textAlign: 'center', marginTop: 10, fontSize: 11, color: '#9E9E9E' }}>
                  Secured by Flutterwave · 256-bit SSL
                </div>
              </div>

              {/* Info card */}
              <div style={{ background: '#F9FBF9', border: '1px solid #C8E6C9', borderRadius: 12, padding: '1rem 1.25rem' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1B5E20', marginBottom: 8 }}>
                  💡 What happens after payment?
                </div>
                <ul style={{ fontSize: 12, color: '#616161', paddingLeft: 16, lineHeight: 1.9, margin: 0 }}>
                  <li>Your payment is confirmed instantly</li>
                  <li>A receipt is generated and emailed to you</li>
                  <li>Course registration block is lifted</li>
                  <li>Your portal status updates immediately</li>
                </ul>
              </div>

              {/* Account summary */}
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1rem 1.25rem' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                  Account summary
                </div>
                {[
                  { label: 'Total paid',        value: '₦64,000',  color: '#1B5E20' },
                  { label: 'Total outstanding', value: '₦85,000',  color: '#C62828' },
                  { label: 'Next due date',     value: '15 Nov 2025', color: '#F57F17' },
                ].map(row => (
                  <div key={row.label} style={{
                    display: 'flex', justifyContent: 'space-between',
                    fontSize: 12.5, padding: '6px 0',
                    borderBottom: '1px solid #F5F5F5',
                  }}>
                    <span style={{ color: '#757575' }}>{row.label}</span>
                    <span style={{ fontWeight: 600, color: row.color }}>{row.value}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}