import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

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

// Staff pages
import StaffDashboard from './pages/staff/StaffDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student */}
        <Route path="/student/dashboard" element={<Dashboard />} />
        <Route path="/student/pay-fees" element={<PayFees />} />
        <Route path="/student/receipt" element={<PaymentReceipt />} />
        <Route path="/student/hostel" element={<HostelBooking />} />
        <Route path="/student/courses" element={<CourseRegistration />} />
        <Route path="/student/results" element={<Results />} />
        <Route path="/student/documents" element={<Documents />} />
        <Route path="/student/profile" element={<Profile />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<StudentManagement />} />
        <Route path="/admin/hostel" element={<HostelManagement />} />
        <Route path="/admin/document-requests" element={<DocumentRequests />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        {/* Staff */}
        <Route path="/staff/dashboard" element={<StaffDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App