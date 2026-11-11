import StudentSidebar from '../../components/StudentSidebar'

export default function Results() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <StudentSidebar activeItem="Results" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Results & GPA calculator</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              2024/2025 · Current CGPA: 3.72 · Upper credit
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

        {/* Page body — keep existing Results content here unchanged */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          {/* existing Results page content goes here */}
        </div>

      </main>
    </div>
  )
}