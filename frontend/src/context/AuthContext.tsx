import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { tokens, type AuthUser } from '../lib/api'

// ─── Types ────────────────────────────────────────────────────────────────────

interface AuthContextValue {
  user:      AuthUser | null
  isLoading: boolean
  setAuth:   (user: AuthUser, access: string, refresh: string) => void
  logout:    () => void
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]         = useState<AuthUser | null>(null)
  const [isLoading, setLoading] = useState(true)
  const navigate                = useNavigate()

  // Rehydrate from localStorage on first load
  useEffect(() => {
    try {
      const stored = localStorage.getItem('user')
      const access = tokens.getAccess()
      if (stored && access) {
        setUser(JSON.parse(stored))
      }
    } catch {
      tokens.clear()
    } finally {
      setLoading(false)
    }
  }, [])

  // Listen for forced logout (e.g. token refresh failure from api.ts)
  useEffect(() => {
    const handler = () => {
      setUser(null)
      tokens.clear()
      navigate('/login', { replace: true })
    }
    window.addEventListener('auth:logout', handler)
    return () => window.removeEventListener('auth:logout', handler)
  }, [navigate])

  const setAuth = useCallback((authUser: AuthUser, access: string, refresh: string) => {
    tokens.set(access, refresh)
    localStorage.setItem('user', JSON.stringify(authUser))
    setUser(authUser)
  }, [])

  const logout = useCallback(() => {
    tokens.clear()
    setUser(null)
    navigate('/login', { replace: true })
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, isLoading, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
