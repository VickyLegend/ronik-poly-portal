import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { AuthUser } from '../lib/api'

interface Props {
  children:      React.ReactNode
  allowedRoles?: AuthUser['role'][]
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const { user, isLoading } = useAuth()

  // Still rehydrating from localStorage — don't flash a redirect
  if (isLoading) return null

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but wrong role — send to their own dashboard
    const fallback =
      user.role === 'student' ? '/student/dashboard'
      : user.role === 'staff'   ? '/staff/dashboard'
      : '/admin/dashboard'
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}
