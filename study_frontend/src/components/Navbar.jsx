import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bookmark, BookOpen, FileCheck2, Flag, LogOut, Menu, Upload, User, X } from 'lucide-react'
import { CampusNotesIcon } from './Icons'
import { useAuth } from '../Context/AuthContext';
import { useQueryClient } from '@tanstack/react-query';

const navItems = [
  { to: '/notes', label: 'Browse Notes', icon: BookOpen },
  { to: '/upload', label: 'Upload Note', icon: Upload },
  { to: '/my-notes', label: 'My Notes', icon: FileCheck2 },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/my-reports', label: 'My Reports', icon: Flag },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function Navbar({ user }) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const { logoutUser, setSavedMsg } = useAuth()
  const queryClient = useQueryClient()

  async function handleLogout() {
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
        logoutUser()

        // Clear user-specific cached data
        queryClient.clear()

        navigate('/login', {
          state: {
            successMessage: data.message
          }
        })
      }

    } catch (error) {
      console.error('Logout error:', error)
      setSavedMsg(error.message)
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#cfe8db] bg-white/90 backdrop-blur-md shadow-[0_4px_20px_-10px_rgba(12,68,45,0.12)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-3">
        <Link to="/notes" className="inline-flex items-center gap-2.5 select-none shrink-0">
          <CampusNotesIcon />
          <span className="text-xl font-extrabold tracking-tight leading-none">
            <span className="text-[#0c442d]">Campus</span>
            <span className="bg-gradient-to-r from-[#00894c] to-[#0d9488] bg-clip-text text-transparent">
              Notes
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-all ${isActive
                  ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
                  : 'text-[#355949] hover:bg-[#e8f7ef] hover:text-[#0c442d]'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {user?.firstName && (
            <Link
              to="/profile"
              className="inline-flex items-center gap-2 rounded-full border border-[#d3e6dc] bg-[#f4fbf7] px-3 py-1 text-xs font-medium text-[#456859] hover:border-[#00894c]/40 transition-colors"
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
              <span>
                Hi, <strong className="text-[#0f291e]">{user.firstName}</strong>
              </span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#d3e6dc] bg-white px-3 py-1.5 text-sm font-semibold text-[#0f291e] hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden rounded-xl border border-[#d3e6dc] bg-[#f7fcf9] p-2 text-[#0f291e] hover:bg-[#e8f7ef] cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#e1efe8] bg-white/95 backdrop-blur-md px-4 py-3.5 space-y-2 shadow-lg"
          >
            {user?.firstName && (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#f2faf6] border border-[#dcefe5] px-3 py-2 mb-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00894c] to-[#0d9488] text-xs font-bold text-white">
                  {user.firstName[0]?.toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0f291e] truncate">
                    {user.firstName} {user.lastName || ''}
                  </p>
                  <p className="text-xs text-[#5c7d6e] truncate">{user.email}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${isActive
                      ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
                      : 'text-[#355949] hover:bg-[#f2faf6]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
