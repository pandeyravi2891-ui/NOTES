import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {
  BookOpenIcon,
  CampusNotesIcon,
  ChevronDownIcon,
  EyeIcon,
  EyeOffIcon,
  LayersIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from './Icons'
import signupIllustration from '../assets/signup-illustration.jpg'

const inputClass =
  'w-full rounded-lg border border-[#d3e6dc] bg-[#f9fcfa] pl-10 pr-3.5 py-2.5 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20'

function CampusNotesBrand() {
  return (
    <Link to="/login" className="inline-flex items-center gap-2.5 select-none">
      <CampusNotesIcon />
      <span className="text-[22px] font-extrabold tracking-tight leading-none">
        <span className="text-[#0f3d2e]">Campus</span>
        <span className="text-[#00894c]">Notes</span>
      </span>
    </Link>
  )
}

export default function SignupForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    branch: '',
    semester: '',
  })
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.branch ||
      !form.semester
    ) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true);
    setError("");

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const response = await fetch(`${API_URL}/study/notes/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          password: form.password,
          branch: form.branch,
          semester: form.semester
        })
      });

      const data = await response.json();

      if (data.success && response.ok) {
        setSuccess(data.message);

        setTimeout(() => {
          navigate("/signup-otp", { state: { email: form.email.trim() } });
          setSuccess("");
        }, 1000);
      } else {
        setError(data.message || "something went wrong");
      }


    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#e3f6ec] via-[#f0faf5] to-white flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 pt-6 pb-2">
        <CampusNotesBrand />
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Hero + Photo Illustration */}
          <motion.section
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f291e] tracking-tight">
              Join CampusNotes
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-[#456859] max-w-md">
              Share your notes with college community.
            </p>
            <div className="mt-6 w-full flex justify-center lg:justify-start">
              <img
                src={signupIllustration}
                alt="Graduation cap on stacked college books"
                className="w-full max-w-[360px] h-auto rounded-2xl mix-blend-multiply select-none"
              />
            </div>
          </motion.section>

          {/* Right Signup Card */}
          <motion.section
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[440px] rounded-2xl border border-[#dcf0e5] bg-white p-7 sm:p-8 shadow-[0_14px_45px_-12px_rgba(15,61,46,0.14)]">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#0f291e]">Create Account</h2>
                <p className="mt-1 text-sm text-[#5c7d6e]">Fill in your details</p>
              </div>

              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <UserIcon
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    autoComplete="given-name"
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <UserIcon
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <MailIcon
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <LockIcon
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                    aria-hidden="true"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    autoComplete="new-password"
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-[#6c8c7d] hover:text-[#0f3d2e] cursor-pointer"
                  >
                    {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <BookOpenIcon
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                      aria-hidden="true"
                    />
                    <select
                      name="branch"
                      value={form.branch}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none pr-9 cursor-pointer ${form.branch ? 'text-[#0f291e]' : 'text-[#86a194]'
                        }`}
                    >
                      <option value="" disabled>
                        Select Branch
                      </option>
                      <option value="CSE">CSE</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EE">EE</option>
                      <option value="ME">ME</option>
                      <option value="CE">CE</option>
                    </select>
                    <ChevronDownIcon
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative">
                    <LayersIcon
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                      aria-hidden="true"
                    />
                    <select
                      name="semester"
                      value={form.semester}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none pr-9 cursor-pointer ${form.semester ? 'text-[#0f291e]' : 'text-[#86a194]'
                        }`}
                    >
                      <option value="" disabled>
                        Select Semester
                      </option>
                      <option value="1">1st Semester</option>
                      <option value="2">2nd Semester</option>
                      <option value="3">3rd Semester</option>
                      <option value="4">4th Semester</option>
                      <option value="5">5th Semester</option>
                      <option value="6">6th Semester</option>
                      <option value="7">7th Semester</option>
                      <option value="8">8th Semester</option>
                    </select>
                    <ChevronDownIcon
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <motion.button
                  disabled={loading}
                  onClick={handleSubmit}
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-2 rounded-lg bg-gradient-to-r from-[#00894c] to-[#0d9488] py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all cursor-pointer"
                >
                  {loading ? 'Sending OTP...' : 'Sign Up'}
                </motion.button>
              </form>

              <p className="mt-5 text-center text-sm text-[#5c7d6e]">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-[#00894c] hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  )
}
