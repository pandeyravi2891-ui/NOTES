import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LogOut, Mail, Save, ShieldCheck, User, RotateCcw, Camera } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useAuth } from '../Context/AuthContext'
import { useProfile } from '../Hooks/userProfile'
import { useQueryClient } from '@tanstack/react-query'

const inputClass =
  'w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm text-[#0f291e] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20'

export default function AdminProfile() {

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageError, setImageError] = useState("");


  const { logoutUser } = useAuth()
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)

  // Fetch profile using React Query
  const {
    data: user,
    isLoading,
    isError,
    error
  } = useProfile();

  const navigate = useNavigate()
  const [draft, setDraft] = useState({})
  const form = {
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    role: user?.role || '',
    department: 'Academic Administration',
    ...draft,
  }
  const [savedMsg, setSavedMsg] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setDraft((prev) => ({ ...prev, [name]: value }))
    if (savedMsg) setSavedMsg('')
  }


  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image size should be less than 2MB.");
      return;
    }

    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
    setImageError("");
  }


  async function handleUploadPhoto() {
    if (!selectedImage) {
      setImageError("Please select an image first.");
      return;
    }

    setUploading(true);
    setImageError("");

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

      const formData = new FormData();

      formData.append("profileImage", selectedImage);

      const response = await fetch(
        `${API_URL}/study/notes/profile/upload-photo`,
        {
          method: "POST",
          credentials: "include",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Photo upload failed");
      }

      // Update React Query cache
      queryClient.setQueryData(["profile"], data.user);

      // Update AuthContext user if needed later
      setSelectedImage(null);
      setPreviewImage("");
      setImageError("");

      setSavedMsg("Profile photo updated successfully!");

    } catch (error) {
      console.error("Profile photo upload error:", error);
      setImageError(error.message);
    } finally {
      setUploading(false);
    }
  }


  async function handleSave(e) {
    e.preventDefault()

    setLoading(true)
    setSavedMsg('')

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

      const response = await fetch(
        `${API_URL}/study/notes/update_profile`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update profile")
      }

      // Update React Query cache
      if (data.user) {
        queryClient.setQueryData(["profile"], data.user)
      } else {
        await queryClient.invalidateQueries({
          queryKey: ["profile"]
        })
      }

      setSavedMsg(data.message || "Profile updated successfully!")

      setTimeout(() => {
        setSavedMsg("")
      }, 1500)

    } catch (error) {
      console.error("Error updating profile:", error)
      setSavedMsg(error.message)
    } finally {
      setLoading(false)
    }
  }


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
    } finally {
      setLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#00894c] font-semibold">
          Loading profile...
        </p>
      </div>
    )
  }

  // Error
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">
          {error.message}
        </p>
      </div>
    )
  }

  return (
    <AdminLayout
      title="Admin Profile"
      subtitle="Manage your administrator account details"
      user={user}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl rounded-2xl border border-[#d6ece1] bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex items-center gap-4 pb-6 border-b border-[#e8f4ee]">
          <div className="relative h-20 w-20 shrink-0">

            <img
              src={
                previewImage ||
                user.profileImage ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.firstName + " " + user.lastName
                )}`
              }
              alt="Profile"
              className="h-20 w-20 rounded-2xl object-cover border-2 border-white/40"
            />

            <label
              htmlFor="profilePhoto"
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00894c] shadow-md cursor-pointer hover:bg-emerald-50"
            >
              <Camera size={17} />
            </label>

            <input
              id="profilePhoto"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />

          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f291e]">
                {user.firstName} {user.lastName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-xs font-bold text-[#00894c] border border-[#cdebd9]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{user.role}</span>
              </span>
            </div>
            <p className="mt-0.5 text-sm text-[#5c7d6e]">{user.department}</p>
          </div>
        </div>

        <AnimatePresence>
          {savedMsg && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132]"
            >
              {savedMsg}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSave} className="mt-6 space-y-4">


          {selectedImage && (
            <div className="mb-5 rounded-xl border border-[#d3e6dc] p-4">

              <p className="text-sm font-semibold text-[#0f291e]">
                Selected Profile Photo
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {selectedImage.name}
              </p>

              {imageError && (
                <p className="mt-2 text-sm text-red-600">
                  {imageError}
                </p>
              )}

              <div className="mt-3 flex gap-3">

                <button
                  type="button"
                  onClick={handleUploadPhoto}
                  disabled={uploading}
                  className="rounded-xl bg-[#00894c] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload Photo"}
                </button>

                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => {
                    setSelectedImage(null);
                    setPreviewImage("");
                    setImageError("");
                  }}
                  className="rounded-xl border px-4 py-2 text-sm font-semibold text-gray-600"
                >
                  Cancel
                </button>

              </div>
            </div>
          )}


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                <User className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                <span>First Name</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                <User className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                <span>Last Name</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
              <Mail className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              readOnly
              className={`${inputClass} cursor-not-allowed opacity-70`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                <span>Role</span>
              </label>
              <input
                type="text"
                name="role"
                value={form.role}
                readOnly
                className={`${inputClass} cursor-not-allowed opacity-70`}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                <User className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                <span>Department</span>
              </label>
              <input
                type="text"
                name="department"
                value={form.department}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.97 }}
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-105 transition-all cursor-pointer"
            >
              {loading ? (<RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />) : (<Save className="h-4 w-4" aria-hidden="true" />)}
              <span>{loading ? 'Saving...' : 'Save Changes'}</span>
            </motion.button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </form>
      </motion.div>
    </AdminLayout>
  )
}
