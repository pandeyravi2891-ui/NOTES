import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Layers,
  LogOut,
  Mail,
  Save,
  User,
  Camera
} from 'lucide-react'
import { useAuth } from '../Context/AuthContext'
import { useProfile } from '../Hooks/userProfile'
import { useQueryClient } from '@tanstack/react-query'
import Navbar from './Navbar'

const inputClass =
  'w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm text-[#0f291e] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20'

export default function Profile() {

  const navigate = useNavigate()

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageError, setImageError] = useState("");

  const { logoutUser } = useAuth()
  const queryClient = useQueryClient()

  // Fetch profile using React Query
  const {
    data: user,
    isLoading,
    isError,
    error
  } = useProfile();



  const [draft, setDraft] = useState({})
  const form = {
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    branch: user?.branch || '',
    semester: user?.semester || '',
    ...draft,
  }

  const [savedMsg, setSavedMsg] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target

    setDraft((prev) => ({
      ...prev,
      [name]: value
    }))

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


  // Update Profile
  async function handleSave(e) {
    e.preventDefault()

    setSaving(true)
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
            branch: form.branch,
            semester: Number(form.semester)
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

    } catch (error) {
      console.error("Error updating profile:", error)
      setSavedMsg(error.message)
    } finally {
      setSaving(false)
    }
  }

  // Loading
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

  if (!user) return null

  // Logout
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
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">

      <Navbar user={user} />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 sm:px-6 py-6 sm:py-8">

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-[#d6ece1] bg-white shadow-[0_18px_40px_-16px_rgba(12,68,45,0.2)] overflow-hidden"
        >

          <div className="relative overflow-hidden bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] px-6 sm:px-8 py-6 text-white flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />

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


            <div className="relative min-w-0">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight truncate">
                {user.firstName} {user.lastName}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-emerald-50/90">
                {user.branch} • Semester {user.semester}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence>
              {savedMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132]"
                >
                  {savedMsg}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSave} className="space-y-4">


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
                  readOnly
                  className={`${inputClass} cursor-not-allowed opacity-70`}
                />

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

                <div>

                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                    <span>Branch</span>
                  </label>

                  <select
                    name="branch"
                    value={form.branch}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select Branch</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="EE">EE</option>
                    <option value="ME">ME</option>
                    <option value="CE">CE</option>
                  </select>

                </div>

                <div>

                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0f291e] mb-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                    <span>Semester</span>
                  </label>

                  <select
                    name="semester"
                    value={form.semester}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={String(sem)}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>

                </div>

              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Logout</span>
                </button>

                <motion.button
                  type="submit"
                  disabled={saving}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-105 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </motion.button>

              </div>

            </form>
          </div>

        </motion.div>

      </main>

    </div>
  )
}
