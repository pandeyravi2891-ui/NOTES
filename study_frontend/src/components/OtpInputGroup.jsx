import { useEffect, useRef, useState } from 'react'
import { RefreshCw } from 'lucide-react'

const OTP_LENGTH = 6
const INITIAL_SECONDS = 60

function formatTimer(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const secs = String(totalSeconds % 60).padStart(2, '0')
  return `${mins}:${secs}`
}

export default function OtpInputGroup({
  otpDigits,
  onChangeDigits,
  onResend,
  errorActive = false,
}) {
  const inputRefs = useRef([])
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS)

  useEffect(() => {
    if (secondsLeft <= 0) return undefined
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [secondsLeft])

  function handleDigitChange(index, rawValue) {
    const cleaned = rawValue.replace(/\D/g, '')
    if (!cleaned) {
      const next = [...otpDigits]
      next[index] = ''
      onChangeDigits(next)
      return
    }

    // Handle typing or autofill of multiple digits in one box
    const next = [...otpDigits]
    const chars = cleaned.slice(0, OTP_LENGTH - index).split('')
    chars.forEach((char, offset) => {
      next[index + offset] = char
    })
    onChangeDigits(next)

    const nextFocusIndex = Math.min(index + chars.length, OTP_LENGTH - 1)
    inputRefs.current[nextFocusIndex]?.focus()
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace') {
      if (otpDigits[index]) {
        const next = [...otpDigits]
        next[index] = ''
        onChangeDigits(next)
      } else if (index > 0) {
        const next = [...otpDigits]
        next[index - 1] = ''
        onChangeDigits(next)
        inputRefs.current[index - 1]?.focus()
      }
      e.preventDefault()
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handlePaste(e) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return

    const next = Array.from({ length: OTP_LENGTH }, (_, idx) => pasted[idx] || '')
    onChangeDigits(next)
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1)
    inputRefs.current[focusIdx]?.focus()
  }

  function handleResendClick() {
    if (secondsLeft > 0) return
    setSecondsLeft(INITIAL_SECONDS)
    onChangeDigits(Array(OTP_LENGTH).fill(''))
    inputRefs.current[0]?.focus()
    onResend?.()
  }

  return (
    <div>
      <div className="grid grid-cols-6 gap-2 sm:gap-2.5" onPaste={handlePaste}>
        {Array.from({ length: OTP_LENGTH }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={otpDigits[index] || ''}
            onChange={(e) => handleDigitChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            placeholder="-"
            aria-label={`OTP digit ${index + 1}`}
            className={`h-12 w-full rounded-xl border text-center text-lg font-bold text-[#0f291e] placeholder:text-[#7fa391] bg-[#f8fcfa] transition-all focus:bg-white focus:outline-none focus:ring-2 ${
              errorActive
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
                : 'border-[#cfe6d9] focus:border-[#00894c] focus:ring-[#00894c]/20'
            }`}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center text-xs sm:text-sm">
        {secondsLeft > 0 ? (
          <span className="inline-flex items-center gap-1.5 text-[#355c4a] font-medium">
            <RefreshCw className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
            <span>
              Resend OTP in{' '}
              <strong className="font-semibold text-[#0f291e] tabular-nums">
                {formatTimer(secondsLeft)}
              </strong>
            </span>
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResendClick}
            className="inline-flex items-center gap-1.5 font-semibold text-[#00894c] hover:text-[#006c3b] hover:underline cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resend OTP</span>
          </button>
        )}
      </div>
    </div>
  )
}
