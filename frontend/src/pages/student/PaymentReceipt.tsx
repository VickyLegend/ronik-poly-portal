import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'

export default function PaymentReceipt() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F6F8', fontFamily: "'Segoe UI', Inter, sans-serif" }}>
      <StudentSidebar activeItem="Payments" pendingPayments={0} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{ background: '#fff', borderBottom: '1px solid #E0E0E0', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Payment receipt</div>
            <div style={{ fontSize: 12, color: '#616161', marginTop: 1 }}>Download or print your official payment receipt</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => window.print()} style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 8, padding: '7px 16px', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              🖨️ Print
            </button>
            <button style={{ background: '#1B5E20', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: 12, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              ⬇️ Download PDF
            </button>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1B5E20', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AS</div>
          </div>
        </header>

        {/* Body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, maxWidth: 1100 }}>

            {/* LEFT — receipt */}
            <div>
              {/* Success banner */}
              <div style={{ background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: 12, padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#1B5E20', color: '#fff', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>✓</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1B5E20' }}>Payment confirmed</div>
                  <div style={{ fontSize: 12, color: '#388E3C', marginTop: 2 }}>Your school fees payment has been received and processed successfully</div>
                </div>
              </div>

              {/* Receipt card */}
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, overflow: 'hidden' }}>
                {/* Receipt header */}
                <div style={{ background: '#1B5E20', padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🎓</div>
                    <div>
                      <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>Ronik Polytechnic</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 1 }}>Official Payment Receipt</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#F9A825', fontSize: 13, fontWeight: 700 }}>RCP-2025-00847</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 2 }}>15 November 2025 · 10:42 AM</div>
                  </div>
                </div>

                {/* Student info grid */}
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #F0F0F0' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#9E9E9E', textTransform: 'uppercase' as const, letterSpacing: '0.06em', marginBottom: 12 }}>Student information</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}>
                    {[
                      { label: 'Full name',       value: 'Adebayo Samuel'       },
                      { label: 'Matric number',   value: 'RON/ND/2023/0142'     },
                      { label: 'Programme',       value: 'National Diploma (ND)' },
                      { label: 'Department',      value: 'Computer Science'      },
                      { label: 'Level',           value: 'ND Year 1'            },
                      { label: 'Academic session',value: '2024/2025 · 1st Semester' },
                    ].map(item => (
                      <div key={item.label} style={{ padding: '6px 0', borderBottom: '1px solid #FAFAFA' }}>
                        <div style={{ fontSize: 11, color: '#9E9E9E', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Line items */}
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #F0F0F0' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#9E9E9E', textTransform: 'uppercase' as const, letterSpacing: '0.06em', marginBottom: 12 }}>Payment details</div>
                  <div style={{ border: '1px solid #E0E0E0', borderRadius: 8, overflow: 'hidden' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', padding: '8px 16px', background: '#F9F9F9', fontSize: 11, color: '#9E9E9E', textTransform: 'uppercase' as const, letterSpacing: '0.04em' }}>
                      <span>Description</span>
                      <span style={{ textAlign: 'right' as const }}>Amount</span>
                    </div>
                    {[
                      { desc: 'School fees — 2024/2025 1st Semester', amount: 84500 },
                      { desc: 'Platform fee (Flutterwave)',            amount: 500   },
                    ].map((row, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 120px', padding: '12px 16px', borderTop: '1px solid #F0F0F0', alignItems: 'center' }}>
                        <span style={{ fontSize: 13, color: '#1A1A1A' }}>{row.desc}</span>
                        <span style={{ fontSize: 13, fontWeight: 500, textAlign: 'right' as const }}>₦{row.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
                      </div>
                    ))}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', padding: '12px 16px', borderTop: '2px solid #E0E0E0', background: '#F9FBF9' }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>Total paid</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1B5E20', textAlign: 'right' as const }}>₦85,000.00</span>
                    </div>
                  </div>
                </div>

                {/* Payment method */}
                <div style={{ padding: '1.25rem 2rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}>
                    {[
                      { label: 'Payment method',   value: 'Flutterwave (Card)'   },
                      { label: 'Transaction ref',  value: 'FLW-2025-00934712'    },
                      { label: 'Payment status',   value: 'Successful'           },
                      { label: 'Processed by',     value: 'Flutterwave Gateway'  },
                    ].map(item => (
                      <div key={item.label} style={{ padding: '6px 0' }}>
                        <div style={{ fontSize: 11, color: '#9E9E9E', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT panel */}
            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 14 }}>

              {/* Payment status */}
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Payment status</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: '#E8F5E9', borderRadius: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#1B5E20', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#1B5E20' }}>Paid — Confirmed</span>
                </div>
                <div style={{ fontSize: 12, color: '#757575', marginTop: 10, lineHeight: 1.6 }}>
                  Payment received on <strong>15 Nov 2025</strong> at <strong>10:42 AM</strong>
                </div>
              </div>

              {/* What's unlocked */}
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>What's unlocked</div>
                {[
                  'Course registration',
                  'Exam eligibility',
                  'Result access',
                  'ID card printing',
                  'Document requests',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid #FAFAFA' }}>
                    <span style={{ color: '#1B5E20', fontWeight: 700, fontSize: 14 }}>✓</span>
                    <span style={{ fontSize: 13, color: '#1A1A1A' }}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Next steps */}
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Next steps</div>
                <button onClick={() => navigate('/student/courses')} style={{ width: '100%', background: '#1B5E20', border: 'none', borderRadius: 8, padding: '10px', fontSize: 13, fontWeight: 600, color: '#fff', cursor: 'pointer', marginBottom: 8, fontFamily: 'inherit' }}>
                  📖 Register courses →
                </button>
                <button onClick={() => navigate('/student/dashboard')} style={{ width: '100%', background: '#fff', border: '1px solid #E0E0E0', borderRadius: 8, padding: '10px', fontSize: 13, fontWeight: 500, color: '#424242', cursor: 'pointer', fontFamily: 'inherit' }}>
                  ← Back to dashboard
                </button>
              </div>

              {/* Need help */}
              <div style={{ background: '#F9FBF9', border: '1px solid #C8E6C9', borderRadius: 12, padding: '1rem 1.25rem' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1B5E20', marginBottom: 6 }}>Need help?</div>
                <div style={{ fontSize: 12, color: '#616161', lineHeight: 1.7 }}>
                  Bursary office: <strong>bursary@ronikpoly.edu.ng</strong><br />
                  Helpdesk: <strong>08012345678</strong><br />
                  Hours: Mon–Fri, 8am–4pm
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}