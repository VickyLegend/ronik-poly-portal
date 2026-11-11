import StaffSidebar from '../../components/StaffSidebar'

// ─── Types & dummy data ───────────────────────────────────────────────────────

type Tone = 'green' | 'gold' | 'grey'

interface PipelineRow {
  code: string
  title: string
  submitted: string | null          // null = still a draft
  hod: { label: string; tone: Tone }
  registrar: { label: string; tone: Tone }
  notified: number
}

const ROWS: PipelineRow[] = [
  {
    code: 'CSC 101', title: 'Introduction to Computing',
    submitted: '05 Nov',
    hod:       { label: 'HOD Approved',      tone: 'green' },
    registrar: { label: 'Registrar Published', tone: 'green' },
    notified: 45,
  },
  {
    code: 'CSC 103', title: 'Computer Hardware',
    submitted: '06 Nov',
    hod:       { label: 'HOD Reviewing', tone: 'gold' },
    registrar: { label: 'Pending',       tone: 'grey' },
    notified: 0,
  },
  {
    code: 'CSC 201', title: 'Data Structures',
    submitted: null,
    hod:       { label: 'Not submitted', tone: 'grey' },
    registrar: { label: 'Pending',       tone: 'grey' },
    notified: 0,
  },
  {
    code: 'CSC 203', title: 'Operating Systems',
    submitted: null,
    hod:       { label: 'Not submitted', tone: 'grey' },
    registrar: { label: 'Pending',       tone: 'grey' },
    notified: 0,
  },
]

const TONE_STYLE: Record<Tone, { bg: string; color: string; border: string }> = {
  green: { bg: '#E8F5E9', color: '#1B5E20', border: '#C8E6C9' },
  gold:  { bg: '#FFF8E1', color: '#B26A00', border: '#FFE082' },
  grey:  { bg: '#F5F5F5', color: '#888',    border: '#E0E0E0' },
}

const STATS = [
  { label: 'Uploaded',              value: 2, color: '#1B5E20', icon: '✅' },
  { label: 'Pending upload',        value: 2, color: '#E65100', icon: '📝' },
  { label: 'Awaiting HOD approval', value: 1, color: '#F9A825', icon: '⏳' },
  { label: 'Published',             value: 1, color: '#1565C0', icon: '📢' },
]

const FLOW: { label: string; detail: string; tone: Tone }[] = [
  { label: 'Lecturer submitted', detail: '2 courses', tone: 'green' },
  { label: 'HOD reviewing',      detail: '1 course',  tone: 'gold'  },
  { label: 'Registrar approved', detail: '1 course',  tone: 'green' },
  { label: 'Students notified',  detail: '45 students', tone: 'green' },
]

// ─── Small components ─────────────────────────────────────────────────────────

function Badge({ label, tone }: { label: string; tone: Tone }) {
  const t = TONE_STYLE[tone]
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 11px', borderRadius: 20,
      fontSize: 11, fontWeight: 600,
      background: t.bg, color: t.color,
      whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ResultStatus() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F6F8' }}>

      <StaffSidebar activeItem="Result Status" />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* ── Topbar ── */}
        <header style={{
          background: '#fff', borderBottom: '1px solid #E0E0E0',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Result Status</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
              2024/2025 · 2nd Semester
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#1B5E20', color: '#fff',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>SK</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A1A' }}>Dr. Salau Kareem</div>
              <div style={{ fontSize: 10, color: '#888' }}>Lecturer · Comp. Science</div>
            </div>
          </div>
        </header>

        {/* ── Body ── */}
        <div style={{ padding: '1.5rem 2rem', flex: 1 }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
            {STATS.map(s => (
              <div key={s.label} style={{
                background: '#fff', border: '1px solid #E0E0E0',
                borderLeft: `4px solid ${s.color}`,
                borderRadius: 10, padding: '1rem 1.1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: s.color, lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 12, color: '#777', marginTop: 6 }}>{s.label}</div>
                </div>
                <div style={{ fontSize: 22, opacity: 0.85 }}>{s.icon}</div>
              </div>
            ))}
          </div>

          {/* Approval flow */}
          <div style={{
            background: '#fff', border: '1px solid #E0E0E0',
            borderRadius: 10, padding: '1rem 1.25rem', marginBottom: 20,
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A', marginBottom: 14 }}>
              Approval flow
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              {FLOW.map((step, i) => {
                const t = TONE_STYLE[step.tone]
                return (
                  <div key={step.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      background: t.bg, border: `1px solid ${t.border}`,
                      borderRadius: 8, padding: '8px 14px',
                    }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: t.color }}>
                        {step.label}
                      </div>
                      <div style={{ fontSize: 10, color: t.color, opacity: 0.75, marginTop: 2 }}>
                        {step.detail}
                      </div>
                    </div>
                    {i < FLOW.length - 1 && (
                      <span style={{ fontSize: 16, color: '#BBB' }}>→</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Pipeline table */}
          <div style={{
            background: '#fff', border: '1px solid #E0E0E0',
            borderRadius: 10, overflow: 'hidden',
          }}>
            <div style={{
              padding: '0.9rem 1.25rem', borderBottom: '1px solid #E0E0E0',
              fontSize: 13, fontWeight: 600, color: '#1A1A1A',
            }}>
              Results pipeline
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  {['Course', 'Submitted date', 'HOD status', 'Registrar status', 'Students notified'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left', padding: '11px 1.25rem',
                      fontSize: 10, fontWeight: 600, color: '#888',
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      borderBottom: '1px solid #E0E0E0',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr
                    key={r.code}
                    style={{
                      borderBottom: i === ROWS.length - 1 ? 'none' : '1px solid #F0F0F0',
                      transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#FAFCFA' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                  >
                    {/* Course */}
                    <td style={{ padding: '13px 1.25rem' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>{r.code}</div>
                      <div style={{ fontSize: 11, color: '#999', marginTop: 2 }}>{r.title}</div>
                    </td>

                    {/* Submitted */}
                    <td style={{ padding: '13px 1.25rem' }}>
                      {r.submitted ? (
                        <Badge label={`Submitted ${r.submitted}`} tone="green" />
                      ) : (
                        <Badge label="Draft" tone="grey" />
                      )}
                    </td>

                    {/* HOD */}
                    <td style={{ padding: '13px 1.25rem' }}>
                      <Badge label={r.hod.label} tone={r.hod.tone} />
                    </td>

                    {/* Registrar */}
                    <td style={{ padding: '13px 1.25rem' }}>
                      <Badge label={r.registrar.label} tone={r.registrar.tone} />
                    </td>

                    {/* Notified */}
                    <td style={{ padding: '13px 1.25rem' }}>
                      {r.notified > 0 ? (
                        <Badge label={`${r.notified} notified`} tone="green" />
                      ) : (
                        <span style={{ fontSize: 12, color: '#AAA' }}>0 notified</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </main>
    </div>
  )
}