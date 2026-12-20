import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Lock, RotateCcw } from 'lucide-react'
import AuthCardLayout from './AuthCardLayout'
import { ResetShieldIllustration } from './AuthIllustrations'

export default function CreateNewPassword() {
  const location = useLocation()
  const navigate = useNavigate()
  const email = location.state?.email || ''

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const[loading,setLoading] = useState(false);
  const [info,setInfo] = useState('');

  const handleSubmit = async(e) =>{
    e.preventDefault()
    setLoading(true);

    if (!password || !confirmPassword) {
      setError('Please fill in both password fields.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try{
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const response = await fetch(`${API_URL}/study/notes/reset_password`,{
          method:'POST',
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            email,
            password,
            confirmPassword
          })
        });
        
        const data = await response.json();
        if(data.success && response.ok){
          setInfo(data.message);
          navigate('/login');
        }else{
          setError(data.message)
        }
    }catch(err){
      console.log(err)
      setError(err.message)
    }finally{
      setLoading(false)
    } 
  }

  return (
    <AuthCardLayout backTo="/verify-otp" backLabel="Back">
      <ResetShieldIllustration />

      <div className="mt-3 text-center">
        <h1 className="text-[26px] font-extrabold tracking-tight text-[#0f291e]">
          Create New <span className="text-[#00894c]">Password</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#4e6d5e]">Enter your new password below.</p>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 text-center">
          {error}
        </div>
      )}

      {info && (
        <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700 text-center">
          {info}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#00894c]"
            aria-hidden="true"
          />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (error) setError('')
            }}
            placeholder="New Password"
            autoComplete="new-password"
            className="w-full rounded-xl border border-[#cde6d8] bg-[#f8fcfa] pl-10 pr-10 py-3 text-sm text-[#0f291e] placeholder:text-[#7e9c8e] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide new password' : 'Show new password'}
            className="absolute inset-y-0 right-0 flex items-center px-3.5 text-[#5b7f6e] hover:text-[#0f3d2e] cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#00894c]"
            aria-hidden="true"
          />
          <input
            type={showConfirm ? 'text' : 'password'}
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              if (error) setError('')
            }}
            placeholder="Confirm New Password"
            autoComplete="new-password"
            className="w-full rounded-xl border border-[#cde6d8] bg-[#f8fcfa] pl-10 pr-10 py-3 text-sm text-[#0f291e] placeholder:text-[#7e9c8e] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            className="absolute inset-y-0 right-0 flex items-center px-3.5 text-[#5b7f6e] hover:text-[#0f3d2e] cursor-pointer"
          >
            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <button
          type="submit"
          disabled = {loading}
          className="w-full mt-2 rounded-xl bg-gradient-to-r from-[#16a34a] via-[#00894c] to-[#00703c] py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-6px_rgba(0,137,76,0.55)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading && <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{loading ? "Resetting..." : "Reset Password"}</span>
          {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </form>
    </AuthCardLayout>
  )
}
