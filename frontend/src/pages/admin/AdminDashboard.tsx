import { useNavigate } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminDashboard() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Dashboard" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Admin Dashboard</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              2024/2025 academic session · Ronik Polytechnic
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

        {/* Page body — keep existing AdminDashboard content here unchanged */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>
          {/* existing AdminDashboard page content goes here */}
        </div>

      </main>
    </div>
  )
}