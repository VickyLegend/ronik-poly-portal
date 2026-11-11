import AdminSidebar from '../../components/AdminSidebar'

export default function HostelManagement() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Hostel" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Hostel management</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              Room allocations, occupancy and hostel fee status
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <span style={{
              background: '#E8F5E9', color: '#1B5E20',
              fontSize: 11, fontWeight: 700,
              padding: '4px 12px', borderRadius: 20,
            }}>Super Admin</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>DA</div>
          </div>
        </header>

        {/* Page body — keep existing HostelManagement content here unchanged */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          {/* existing HostelManagement page content goes here */}
        </div>

      </main>
    </div>
  )
}