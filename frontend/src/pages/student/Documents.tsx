import StudentSidebar from '../../components/StudentSidebar'

export default function Documents() {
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
              Request, download and reprint your official documents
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

        {/* Page body — keep existing Documents content here unchanged */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          {/* existing Documents page content goes here */}
        </div>

      </main>
    </div>
  )
}