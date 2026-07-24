import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useTheme } from './hooks/useTheme'

import PublicLayout from './layouts/PublicLayout/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout/DashboardLayout'
import AuthLayout from './layouts/AuthLayout/AuthLayout'
import ProtectedRoute from './components/common/ProtectedRoute/ProtectedRoute'

import Landing from './pages/Landing/Landing'
import Login from './pages/Auth/Login/Login'
import Register from './pages/Auth/Register/Register'
import EventsPage from './pages/Events/EventsPage/EventsPage'
import EventDetailPage from './pages/Events/EventDetailPage/EventDetailPage'
import Checkout from './pages/Checkout/Checkout'
import PaymentSuccess from './pages/PaymentSuccess/PaymentSuccess'
import NotFound from './pages/NotFound/NotFound'

import About from './pages/About'
import Contact from './pages/Contact'

import StudentDashboard from './pages/Student/StudentDashboard/StudentDashboard'
import MyBookings from './pages/Student/MyBookings/MyBookings'
import MyWishlist from './pages/Student/MyWishlist/MyWishlist'
import MyCertificates from './pages/Student/MyCertificates/MyCertificates'
import MyAttendance from './pages/Student/MyAttendance/MyAttendance'
import StudentProfile from './pages/Student/StudentProfile/StudentProfile'

import OrganizerDashboard from './pages/Organizer/OrganizerDashboard/OrganizerDashboard'
import CreateEvent from './pages/Organizer/CreateEvent/CreateEvent'
import EditEvent from './pages/Organizer/EditEvent/EditEvent'
import ManageBookings from './pages/Organizer/ManageBookings/ManageBookings'
import QRScannerPage from './pages/Organizer/QRScannerPage/QRScannerPage'
import OrganizerAnalytics from './pages/Organizer/OrganizerAnalytics/OrganizerAnalytics'
import OrganizerProfile from './pages/Organizer/OrganizerProfile/OrganizerProfile'

import AdminDashboard from './pages/Admin/AdminDashboard/AdminDashboard'
import ManageUsers from './pages/Admin/ManageUsers/ManageUsers'
import ManageOrganizers from './pages/Admin/ManageOrganizers/ManageOrganizers'
import ManageEvents from './pages/Admin/ManageEvents/ManageEvents'
import ManageCategories from './pages/Admin/ManageCategories/ManageCategories'
import ManagePayments from './pages/Admin/ManagePayments/ManagePayments'
import AdminAnalytics from './pages/Admin/AdminAnalytics/AdminAnalytics'
import AdminNotifications from './pages/Admin/AdminNotifications/AdminNotifications'
import AdminSettings from './pages/Admin/AdminSettings/AdminSettings'

export default function App() {
  const { theme } = useTheme()

  return (
    <div className={`app ${theme}`}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme={theme === 'dark' ? 'dark' : 'light'}
      />
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Student Routes */}
        <Route element={<ProtectedRoute role="student" />}>
          <Route element={<DashboardLayout role="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/bookings" element={<MyBookings />} />
            <Route path="/student/wishlist" element={<MyWishlist />} />
            <Route path="/student/certificates" element={<MyCertificates />} />
            <Route path="/student/attendance" element={<MyAttendance />} />
            <Route path="/student/profile" element={<StudentProfile />} />
          </Route>
        </Route>

        {/* Organizer Routes */}
        <Route element={<ProtectedRoute role="organizer" />}>
          <Route element={<DashboardLayout role="organizer" />}>
            <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
            <Route path="/organizer/events/create" element={<CreateEvent />} />
            <Route path="/organizer/events/edit/:id" element={<EditEvent />} />
            <Route path="/organizer/bookings" element={<ManageBookings />} />
            <Route path="/organizer/scanner" element={<QRScannerPage />} />
            <Route path="/organizer/analytics" element={<OrganizerAnalytics />} />
            <Route path="/organizer/profile" element={<OrganizerProfile />} />
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route element={<DashboardLayout role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/organizers" element={<ManageOrganizers />} />
            <Route path="/admin/events" element={<ManageEvents />} />
            <Route path="/admin/categories" element={<ManageCategories />} />
            <Route path="/admin/payments" element={<ManagePayments />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/notifications" element={<AdminNotifications />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Checkout */}
        <Route element={<ProtectedRoute role="student" />}>
          <Route path="/checkout/:eventId" element={<Checkout />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}