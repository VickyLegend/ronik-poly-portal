import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginShowcase from '../components/LoginShowcase'

export default function Login() {
  const [activeTab, setActiveTab] = useState<'student' | 'staff'>('student')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleLogin = () => {
    if (activeTab === 'student') {
      navigate('/student/dashboard')
    } else {
      navigate('/staff/dashboard')
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* LEFT PANEL */}
      <LoginShowcase />

      {/* RIGHT PANEL */}
      <div style={{ flex: 1, background: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>Sign in to your portal</div>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>Access your student or staff account</div>
          </div>

          {/* Tab toggle */}
          <div style={{ display: 'flex', border: '1px solid var(--border2)', borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: '1.5rem' }}>
            {(['student', 'staff'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  padding: '9px 0',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 500,
                  background: activeTab === tab ? 'var(--green)' : '#fff',
                  color: activeTab === tab ? '#fff' : 'var(--text2)',
                  textTransform: 'capitalize',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Matric / Email */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: 12, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>
              {activeTab === 'student' ? 'Matric number or email' : 'Staff ID or email'} <span style={{ color: 'var(--red)' }}>*</span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid var(--border2)', borderRadius: 'var(--radius)', padding: '0 12px', height: 42, background: '#fff' }}>
              <span>✉️</span>
              <input type="text" placeholder={activeTab === 'student' ? 'RON/ND/2023/001 or email' : 'Staff ID or email'} style={{ border: 'none', outline: 'none', fontSize: 13, flex: 1, background: 'transparent', color: 'var(--text)' }} />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '0.75rem' }}>
            <label style={{ fontSize: 12, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>
              Password <span style={{ color: 'var(--red)' }}>*</span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid var(--border2)', borderRadius: 'var(--radius)', padding: '0 12px', height: 42, background: '#fff' }}>
              <span>🔒</span>
              <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" style={{ border: 'none', outline: 'none', fontSize: 13, flex: 1, background: 'transparent', color: 'var(--text)' }} />
              <span onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer', fontSize: 16 }}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 12, color: 'var(--text2)' }}>
              <input type="checkbox" /> Remember this device
            </label>
            <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500, cursor: 'pointer' }}>Forgot password?</span>
          </div>

          {/* Sign in button */}
          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              height: 44,
              background: 'var(--green)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius)',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Sign in →
          </button>

          {/* Register link */}
          <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: 13 }}>
            <span style={{ color: 'var(--text2)' }}>New student? </span>
            <span onClick={() => navigate('/register')} style={{ color: 'var(--green)', fontWeight: 500, cursor: 'pointer' }}>
              Register here
            </span>
          </div>

          {/* Security bar */}
          <div style={{ borderTop: '1px solid var(--border)', marginTop: '2rem', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <div style={{ background: 'var(--gold)', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>🛡️</div>
            <span style={{ fontSize: 11, color: 'var(--text3)' }}>256-bit SSL encrypted · Powered by Flutterwave</span>
          </div>
        </div>
      </div>
    </div>
  )
}
