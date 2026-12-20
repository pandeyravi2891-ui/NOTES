import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Bell,
  FileCheck2,
  Flag,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  Users,
  X,
  RotateCcw,
} from 'lucide-react'
import { CampusNotesIcon } from './Icons';
import { useQueryClient } from '@tanstack/react-query';

const adminNavItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/notes', label: 'Manage Notes', icon: FileCheck2 },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  { to: '/admin/reports', label: 'Reports', icon: Flag },
  { to: '/admin/profile', label: 'Profile', icon: User },
]

export default function AdminLayout({ title, subtitle, children, user }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient();
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(false);


  async function handleLogout() {
    setLoading(true)
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

      const response = await fetch(
        `${API_URL}/study/notes/logout`,
        {
          method: 'POST',
          credentials: 'include'
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Logout failed')
      }

      if (response.ok && data.success) {
        // logoutUser()

        // Clear user-specific cached data
        queryClient.clear()

        navigate('/login');
      }

    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#cfe8db] bg-white/90 backdrop-blur-md shadow-[0_4px_20px_-10px_rgba(12,68,45,0.12)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="lg:hidden rounded-xl border border-[#d3e6dc] bg-[#f7fcf9] p-2 text-[#0f291e] hover:bg-[#e8f7ef] cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/admin" className="inline-flex items-center gap-2.5 select-none">
              <CampusNotesIcon />
              <span className="text-xl font-extrabold tracking-tight leading-none">
                <span className="text-[#0c442d]">Campus</span>
                <span className="bg-gradient-to-r from-[#00894c] to-[#0d9488] bg-clip-text text-transparent">
                  Notes
                </span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#e6f7ee] to-[#e0f5f3] px-3 py-1 text-xs font-bold text-[#0c442d] border border-[#bfe6d2]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
              <span>Admin Panel</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-xl p-2 text-[#355949] bg-[#f4fbf7] border border-[#d6ece1]">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </span>
            <Link
              to="/admin/profile"
              className="group flex items-center gap-2.5 rounded-full border border-[#d3e6dc] bg-white px-2 py-1.5 shadow-sm transition-all duration-200 hover:border-[#00894c]/50 hover:bg-[#f4fbf7] hover:shadow-md"
            >
              <img
                src={
                  user?.profileImage ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    (user?.firstName || "") + " " + (user?.lastName || "")
                  )}&background=e2f5ec&color=0c442d`
                }
                alt="Profile"
                className="h-9 w-9 shrink-0 rounded-full border-2 border-[#d3e6dc] object-cover transition-transform duration-200 group-hover:scale-105"
              />

              <div className="hidden sm:flex flex-col pr-2">
                <span className="text-xs font-bold leading-tight text-[#0f291e]">
                  {user?.firstName || "Admin"}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#719080]">
                  Administrator
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl flex-1 flex flex-col lg:flex-row gap-6 px-4 sm:px-6 py-6">
        {/* Sidebar */}
        <aside
          className={`${menuOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-64 shrink-0`}
        >
          <div className="rounded-2xl border border-[#d6ece1] bg-white/95 p-3.5 shadow-sm space-y-1.5 lg:sticky lg:top-20">
            <div className="hidden lg:block px-3 py-2 mb-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5c7d6e]">
                Admin Controls
              </p>
            </div>
            {adminNavItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${isActive
                    ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
                    : 'text-[#355949] hover:bg-[#e8f7ef] hover:text-[#0c442d]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}

            <div className="pt-2.5 mt-2.5 border-t border-[#ebf5ef]">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                {loading ? (
                  <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{loading ? 'Logging out...' : 'Logout'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-6">
          {(title || subtitle) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-[#bfe6d2] bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] p-5 sm:p-6 text-white shadow-[0_14px_34px_-14px_rgba(12,68,45,0.4)]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              {title && (
                <h1 className="relative text-xl sm:text-2xl font-extrabold tracking-tight">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="relative mt-1 text-xs sm:text-sm text-emerald-50/90">
                  {subtitle}
                </p>
              )}
            </motion.div>
          )}

          {children}
        </main>
      </div>
    </div>
  )
}
