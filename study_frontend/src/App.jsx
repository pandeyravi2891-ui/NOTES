import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AdminDashboard from './components/AdminDashboard'
import AdminManageNotes from './components/AdminManageNotes'
import AdminProfile from './components/AdminProfile'
import AdminReports from './components/AdminReports'
import AdminUsers from './components/AdminUsers'
import Bookmarks from './components/Bookmarks'
import CreateNewPassword from './components/CreateNewPassword'
import ForgotPassword from './components/ForgotPassword'
import LoginForm from './components/LoginForm'
import MyNotes from './components/MyNotes'
import MyReports from './components/MyReports'
import NoteDetail from './components/NoteDetail'
import NotesHome from './components/NotesHome'
import OtpVerification from './components/OtpVerification'
import Profile from './components/Profile'
import SignupForm from './components/SignupForm'
import SignupOtpVerification from './components/SignupOtpVerification'
import UploadNote from './components/UploadNote'
import { pageVariants } from './utils/motionPresets'

export default function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen"
        >
          <Routes location={location}>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/signup-otp" element={<SignupOtpVerification />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/verify-otp" element={<OtpVerification />} />
            <Route path="/reset-password" element={<CreateNewPassword />} />

            <Route path="/notes" element={<NotesHome />} />
            <Route path="/notes/:id" element={<NoteDetail />} />
            <Route path="/upload" element={<UploadNote />} />
            <Route path="/my-notes" element={<MyNotes />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/my-reports" element={<MyReports />} />

            {/* Admin Pages */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/notes" element={<AdminManageNotes />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/profile" element={<AdminProfile />} />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
