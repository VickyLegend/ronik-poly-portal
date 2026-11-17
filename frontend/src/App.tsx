import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'

// Auth pages
import Login from './pages/Login'
import Register from './pages/Register'

// Student pages
import Dashboard from './pages/student/Dashboard'
import PayFees from './pages/student/PayFees'
import PaymentReceipt from './pages/student/PaymentReceipt'
import HostelBooking from './pages/student/HostelBooking'
import CourseRegistration from './pages/student/CourseRegistration'
import Results from './pages/student/Results'
import Documents from './pages/student/Documents'
import Profile from './pages/student/Profile'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import StudentManagement from './pages/admin/StudentManagement'
import HostelManagement from './pages/admin/HostelManagement'
import DocumentRequests from './pages/admin/DocumentRequests'
import AdminSettings from './pages/admin/AdminSettings'
import AdminPayments from './pages/admin/AdminPayments'
import AdminStaff from './pages/admin/AdminStaff'
import AuditLog from './pages/admin/AuditLog'

// Staff pages
import StaffDashboard from './pages/staff/StaffDashboard'
import StaffCourses from './pages/staff/StaffCourses'
import UploadResults from './pages/staff/UploadResults'
import MyStudents from './pages/staff/MyStudents'
import ResultStatus from './pages/staff/ResultStatus'
import StaffProfile from './pages/staff/StaffProfile'

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"         element={<Navigate to="/login" />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student */}
      <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><Dashboard /></ProtectedRoute>} />
      <Route path="/student/pay-fees"  element={<ProtectedRoute allowedRoles={['student']}><PayFees /></ProtectedRoute>} />
      <Route path="/student/receipt"   element={<ProtectedRoute allowedRoles={['student']}><PaymentReceipt /></ProtectedRoute>} />
      <Route path="/student/hostel"    element={<ProtectedRoute allowedRoles={['student']}><HostelBooking /></ProtectedRoute>} />
      <Route path="/student/courses"   element={<ProtectedRoute allowedRoles={['student']}><CourseRegistration /></ProtectedRoute>} />
      <Route path="/student/results"   element={<ProtectedRoute allowedRoles={['student']}><Results /></ProtectedRoute>} />
      <Route path="/student/documents" element={<ProtectedRoute allowedRoles={['student']}><Documents /></ProtectedRoute>} />
      <Route path="/student/profile"   element={<ProtectedRoute allowedRoles={['student']}><Profile /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin/dashboard"         element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/students"          element={<ProtectedRoute allowedRoles={['admin']}><StudentManagement /></ProtectedRoute>} />
      <Route path="/admin/hostel"            element={<ProtectedRoute allowedRoles={['admin']}><HostelManagement /></ProtectedRoute>} />
      <Route path="/admin/document-requests" element={<ProtectedRoute allowedRoles={['admin']}><DocumentRequests /></ProtectedRoute>} />
      <Route path="/admin/settings"          element={<ProtectedRoute allowedRoles={['admin']}><AdminSettings /></ProtectedRoute>} />
      <Route path="/admin/payments"          element={<ProtectedRoute allowedRoles={['admin']}><AdminPayments /></ProtectedRoute>} />
      <Route path="/admin/staff"             element={<ProtectedRoute allowedRoles={['admin']}><AdminStaff /></ProtectedRoute>} />
      <Route path="/admin/audit-log"         element={<ProtectedRoute allowedRoles={['admin']}><AuditLog /></ProtectedRoute>} />

      {/* Staff */}
      <Route path="/staff/dashboard"      element={<ProtectedRoute allowedRoles={['staff']}><StaffDashboard /></ProtectedRoute>} />
      <Route path="/staff/courses"        element={<ProtectedRoute allowedRoles={['staff']}><StaffCourses /></ProtectedRoute>} />
      <Route path="/staff/upload-results" element={<ProtectedRoute allowedRoles={['staff']}><UploadResults /></ProtectedRoute>} />
      <Route path="/staff/students"       element={<ProtectedRoute allowedRoles={['staff']}><MyStudents /></ProtectedRoute>} />
      <Route path="/staff/result-status"  element={<ProtectedRoute allowedRoles={['staff']}><ResultStatus /></ProtectedRoute>} />
      <Route path="/staff/profile"        element={<ProtectedRoute allowedRoles={['staff']}><StaffProfile /></ProtectedRoute>} />
    </Routes>
  )
}

export default App
