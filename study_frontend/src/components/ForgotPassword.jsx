import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Mail, RotateCcw } from 'lucide-react'
import AuthCardLayout from './AuthCardLayout'
import { ForgotEnvelopeIllustration } from './AuthIllustrations'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('');
  const [loading,setLoading] = useState(false);

  const handleSubmit = async(e) =>{
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try{
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

      const response = await fetch(`${API_URL}/study/notes/reset_otp`,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify({email: email }),
      });

      const data = await response.json();

      if(data.success && response.ok){
        setSuccess(data.message || 'OTP sent successfully!')
        setError('')
       setTimeout(() => {
        navigate("/verify-otp", { state: { email: trimmed } });
       }, 1000);
      }
      else{
        setError(data.message || 'Failed to send OTP');
        setSuccess('');
      }
    }
    catch(err){
      console.log("Error sending OTP:", err);
      setError('Failed to send OTP. Please try again.');
      setSuccess('');
    }finally{
      setLoading(false);
    }

   
  }

  return (
    <AuthCardLayout backTo="/login" backLabel="Back to Login">
      <ForgotEnvelopeIllustration />

      <div className="mt-3 text-center">
        <h1 className="text-[26px] font-extrabold tracking-tight text-[#0f291e]">
          Forgot <span className="text-[#00894c]">Password?</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#4e6d5e] leading-relaxed max-w-[310px] mx-auto">
          Enter your email address and we&apos;ll send you an OTP to reset your password.
        </p>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 text-center">
          {error}
        </div>
      )}

      {
        success &&(
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700 text-center">
            {success}
          </div>
        )
      }

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#e6f7ee] text-[#00894c]">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (error) setError('')
            }}
            placeholder="Enter your email address"
            autoComplete="email"
            className="w-full rounded-xl border border-[#cde6d8] bg-[#f8fcfa] pl-12 pr-4 py-3 text-sm text-[#0f291e] placeholder:text-[#7e9c8e] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20 transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-[#16a34a] via-[#00894c] to-[#00703c] py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-6px_rgba(0,137,76,0.55)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
        >
         {loading && <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
          {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#e1efe8]" />
        <span className="text-[11px] font-semibold tracking-wider text-[#6f8f7f]">OR</span>
        <span className="h-px flex-1 bg-[#e1efe8]" />
      </div>

      <Link
        to="/login"
        className="w-full rounded-xl bg-[#e7f7ee] hover:bg-[#d6f1e2] py-2.5 text-sm font-semibold text-[#115e3b] transition-colors inline-flex items-center justify-center gap-1.5"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Login</span>
      </Link>
    </AuthCardLayout>
  )
}
