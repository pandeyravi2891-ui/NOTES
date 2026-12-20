import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  CampusNotesIcon,
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
  GitHubIcon,
  LockIcon,
  MailIcon,
} from './Icons'
import loginIllustration from '../assets/login-illustration.jpg'
import { useAuth } from '../Context/AuthContext'
import { useQueryClient } from '@tanstack/react-query'
import { GoogleLogin } from '@react-oauth/google'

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

export default function LoginForm({ onLogin }) {
  const { loginUser } = useAuth()
  const queryClient = useQueryClient()
  const location = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [statusMessage, setStatusMessage] = useState(location.state?.successMessage || '')
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email.trim() || !form.password) {
      setStatusMessage('')
      setError('Please enter both email address and password.')
      return
    }
    setLoading(true);
    setError('');
    setStatusMessage('');

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const response = await fetch(`${API_URL}/study/notes/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }

      if (response.ok && data.success) {

        if (!data.user) {
          throw new Error("User data not received from server.");
        }

        // Save user in AuthContext
        loginUser(data.user);

        // Save profile in React Query cache
        queryClient.setQueryData(
          ["profile"],
          data.user
        );

        // await queryClient.invalidateQueries({
        //   queryKey: ["profile"]
        // });

        setStatusMessage(data.message);

        onLogin?.(data.user);

        if (data.user.role === "Student") {
          setTimeout(() => navigate('/notes'), 1000);
        } else {
          setTimeout(() => navigate('/admin'), 1000);
        }
      } else {
        setError(data.message);
      }

    } catch (error) {
      console.error("Error during login:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }


  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');
      setStatusMessage('');

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

      const response = await fetch(`${API_URL}/study/notes/google-login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          credential: credentialResponse.credential
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Google login failed");
      }

      if (!data.user) {
        throw new Error("User data not received");
      }

      // AuthContext update
      loginUser(data.user);

      // React Query cache update
      queryClient.setQueryData(["profile"], data.user);



      setStatusMessage(data.message);

      onLogin?.(data.user);

      if (data.user.role === "Student") {
        navigate("/notes");
      } else {
        navigate("/admin");
      }

    } catch (error) {
      console.error("Google Login Error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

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
              Welcome Back!
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-[#456859] max-w-md">
              Sign in to access college notes and more.
            </p>
            <div className="mt-6 w-full flex justify-center lg:justify-start">
              <img
                src={loginIllustration}
                alt="Student studying with laptop and college books"
                className="w-full max-w-[360px] h-auto rounded-2xl mix-blend-multiply select-none"
              />
            </div>
          </motion.section>

          {/* Right Login Card */}
          <motion.section
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[430px] rounded-2xl border border-[#dcf0e5] bg-white p-7 sm:p-8 shadow-[0_14px_45px_-12px_rgba(15,61,46,0.14)]">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#0f291e]">Login</h2>
                <p className="mt-1 text-sm text-[#5c7d6e]">Enter your credentials</p>
              </div>

              {statusMessage && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-[#0f5132]">
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#00894c]" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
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
                    autoComplete="current-password"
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

                <div className="flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-[#00894c] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-lg bg-gradient-to-r from-[#00894c] to-[#0d9488] py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all cursor-pointer"
                >
                  {loading ? 'Logging in...' : 'Login'}
                </motion.button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#e1efe8]" />
                <span className="text-xs font-medium text-[#6c8c7d]">or continue with</span>
                <span className="h-px flex-1 bg-[#e1efe8]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => {
                      setError("Google Login Failed");
                    }}
                    useOneTap={false}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStatusMessage('Continuing with GitHub...')}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#d3e6dc] bg-white py-2.5 text-sm font-medium text-[#0f291e] hover:bg-[#f3fbf7] transition-colors cursor-pointer"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </button>
              </div>

              <p className="mt-5 text-center text-sm text-[#5c7d6e]">
                Don&apos;t have an account?{' '}
                <Link to="/signup" className="font-semibold text-[#00894c] hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  )
}
