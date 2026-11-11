import { useState } from 'react'
import StudentSidebar from '../../components/StudentSidebar'

// TODO: connect to API
const DOC_TYPES = [
  {
    id: 'transcript',
    title: 'Official Transcript',
    description: 'Full academic record for all completed semesters',
    icon: '📜',
    fee: 2000,
  },
  {
    id: 'id-reprint',
    title: 'ID Card Reprint',
    description: 'Replacement student ID card',
    icon: '🪪',
    fee: 1500,
  },
  {
    id: 'intro-letter',
    title: 'Letter of Introduction',
    description: 'Official letter for SIWES, internships or employers',
    icon: '✉️',
    fee: 1000,
  },
  {
    id: 'statement',
    title: 'Statement of Result',
    description: 'Certified result summary for the current session',
    icon: '📋',
    fee: 1500,
  },
]

const PLATFORM_FEE = 500

// TODO: connect to API
const HISTORY = [
  { id: 'REQ-0041', type: 'Official Transcript',      date: '02 Nov 2024', status: 'Ready for pickup' },
  { id: 'REQ-0038', type: 'Letter of Introduction',   date: '18 Oct 2024', status: 'Completed'        },
  { id: 'REQ-0031', type: 'Statement of Result',      date: '05 Sep 2024', status: 'Completed'        },
]

function statusStyle(status: string): React.CSSProperties {
  if (status === 'Ready for pickup') return { background: 'var(--gold-bg)', color: 'var(--gold-mid)' }
  if (status === 'Processing')       return { background: '#E3F2FD', color: '#1565C0' }
  return { background: 'var(--green-light)', color: 'var(--green)' }
}

export default function Documents() {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const selectedDoc = DOC_TYPES.find(d => d.id === selected)
  const total = selectedDoc ? selectedDoc.fee + PLATFORM_FEE : 0

  function handleSubmit() {
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setSelected(null)
    }, 2500)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Documents" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Documents</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              Request and reprint your official school documents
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>

            {/* Left column */}
            <div>
              {/* Document type cards */}
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Select document type
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '2rem' }}>
                {DOC_TYPES.map(doc => {
                  const isSelected = selected === doc.id
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelected(isSelected ? null : doc.id)}
                      style={{
                        background: '#fff',
                        border: `2px solid ${isSelected ? 'var(--green)' : 'var(--border)'}`,
                        borderRadius: 12, padding: '1.1rem 1.25rem',
                        cursor: 'pointer',
                        transition: 'border-color 0.15s, box-shadow 0.15s',
                        boxShadow: isSelected ? '0 0 0 3px var(--green-light)' : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span style={{ fontSize: 24 }}>{doc.icon}</span>
                        {isSelected && (
                          <span style={{
                            background: 'var(--green)', color: '#fff',
                            borderRadius: '50%', width: 20, height: 20,
                            fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>✓</span>
                        )}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{doc.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 10, lineHeight: 1.5 }}>
                        {doc.description}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>
                        ₦{doc.fee.toLocaleString()}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Request history */}
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Request history
              </div>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '100px 1fr 130px 150px',
                  padding: '10px 16px', borderBottom: '1px solid var(--border)',
                  fontSize: 11, color: 'var(--text3)', background: 'var(--surface2)',
                }}>
                  <span>Ref</span>
                  <span>Document</span>
                  <span>Date requested</span>
                  <span style={{ textAlign: 'right' }}>Status</span>
                </div>
                {HISTORY.map(row => (
                  <div key={row.id} style={{
                    display: 'grid', gridTemplateColumns: '100px 1fr 130px 150px',
                    padding: '13px 16px', borderBottom: '1px solid var(--border)',
                    alignItems: 'center',
                  }}>
                    <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{row.id}</span>
                    <span style={{ fontSize: 13 }}>{row.type}</span>
                    <span style={{ fontSize: 12, color: 'var(--text2)' }}>{row.date}</span>
                    <span style={{ textAlign: 'right' }}>
                      <span style={{
                        ...statusStyle(row.status),
                        fontSize: 11, fontWeight: 600, borderRadius: 20,
                        padding: '3px 10px', display: 'inline-block',
                      }}>{row.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel — order summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ position: 'sticky', top: 76 }}>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{
                    padding: '1rem 1.25rem',
                    borderBottom: '1px solid var(--border)',
                    fontSize: 13, fontWeight: 600,
                  }}>
                    Order summary
                  </div>

                  {!selectedDoc ? (
                    <div style={{ padding: '2rem 1.25rem', textAlign: 'center' }}>
                      <div style={{ fontSize: 28, marginBottom: 10 }}>📄</div>
                      <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
                        Select a document type on the left to see pricing and submit your request.
                      </div>
                    </div>
                  ) : (
                    <div style={{ padding: '1.1rem 1.25rem' }}>
                      {/* Selected doc */}
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 12px', background: 'var(--green-light)',
                        borderRadius: 8, marginBottom: 16,
                      }}>
                        <span style={{ fontSize: 22 }}>{selectedDoc.icon}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{selectedDoc.title}</div>
                          <div style={{ fontSize: 11, color: 'var(--text2)' }}>{selectedDoc.description}</div>
                        </div>
                      </div>

                      {/* Fee breakdown */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                          <span style={{ color: 'var(--text2)' }}>Document fee</span>
                          <span style={{ fontWeight: 500 }}>₦{selectedDoc.fee.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                          <span style={{ color: 'var(--text2)' }}>Platform fee</span>
                          <span style={{ fontWeight: 500 }}>₦{PLATFORM_FEE.toLocaleString()}</span>
                        </div>
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
                          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)' }}>
                            ₦{total.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Pickup note */}
                      <div style={{
                        background: 'var(--gold-bg)', borderRadius: 8,
                        padding: '9px 12px', marginBottom: 16, fontSize: 12,
                        color: 'var(--gold-text)', lineHeight: 1.5,
                      }}>
                        ⏱ Processing takes 2–3 working days. You'll be notified when it's ready for pickup at the Registrar's office.
                      </div>

                      {/* Submit button */}
                      <button
                        onClick={handleSubmit}
                        disabled={submitted}
                        style={{
                          width: '100%', background: submitted ? 'var(--green-mid)' : 'var(--green)',
                          color: '#fff', border: 'none', borderRadius: 8,
                          padding: '12px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                        }}
                      >
                        {submitted ? '✓ Request submitted' : 'Submit request'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}