import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Mail, RotateCcw } from 'lucide-react'
import AuthCardLayout from './AuthCardLayout'
import { SignupOtpIllustration } from './AuthIllustrations'
import OtpInputGroup from './OtpInputGroup'

export default function SignupOtpVerification() {
  const location = useLocation()
  const navigate = useNavigate()
  const email = location.state?.email;

  const [otpDigits, setOtpDigits] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false);

  function handleDigitsChange(nextDigits) {
    setOtpDigits(nextDigits)
    if (error) setError('')
    if (info) setInfo('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const otp = otpDigits.join('')
    if (otp.length < 6) {
      setError('Please enter the complete 6-digit verification OTP.')
      return
    }

    setLoading(true);
    setError('');
    setInfo('');

    try {
       const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const response = await fetch(`${API_URL}/study/notes/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email : email, entered_otp: otp }),
      });

      const data = await response.json();

      if (data.success && response.ok) {
        setError('');
        setInfo(data.message);

        setTimeout(() => {
          navigate("/login");
          setInfo("");
        }, 1000);
      } else {
        setError(data.message);
      }
    } catch (error) {
      console.error("Error during signup OTP verification:", error);
      setError(error.message);
    }finally{
      setLoading(false);
    }
  }
  

  return (
    <AuthCardLayout backTo="/signup" backLabel="Back">
      <SignupOtpIllustration />

      <div className="mt-3 text-center">
        <h1 className="text-[25px] font-extrabold tracking-tight text-[#0f291e]">
          Signup OTP <span className="text-[#00894c]">Verification</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#4e6d5e]">
          We&apos;ve sent a 6-digit verification OTP to
        </p>

        <div className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-[#e6f7ee] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0f3d2e] border border-[#cdebd9]">
          <Mail className="h-3.5 w-3.5 text-[#00894c] shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[240px]">{email}</span>
        </div>
      </div>

      {info && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-[#0f5132] text-center">
          {info}
        </div>
      )}

      {error && (
        <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700 text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <OtpInputGroup
          otpDigits={otpDigits}
          onChangeDigits={handleDigitsChange}
          onResend={() => setInfo(`A new verification OTP has been sent to ${email}.`)}
          errorActive={Boolean(error)}
        />

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-[#16a34a] via-[#00894c] to-[#00703c] py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-6px_rgba(0,137,76,0.55)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading && <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{loading ? "Verifying..." : "Verify OTP"}</span>
          {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </form>

      <Link
        to="/signup"
        className="mt-3 w-full rounded-xl bg-[#e7f7ee] hover:bg-[#d6f1e2] py-2.5 text-sm font-semibold text-[#115e3b] transition-colors inline-flex items-center justify-center gap-1.5"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Sign Up</span>
      </Link>
    </AuthCardLayout>
  )
}
