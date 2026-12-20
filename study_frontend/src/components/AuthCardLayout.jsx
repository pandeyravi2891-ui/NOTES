import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function WhiteCampusNotesLogo() {
  return (
    <div className="inline-flex items-center gap-2 select-none">
      <svg
        width="26"
        height="24"
        viewBox="0 0 48 44"
        fill="none"
        aria-hidden="true"
      >
        <path d="M24 4L4 12.5L24 21L44 12.5L24 4Z" fill="#FFFFFF" />
        <path
          d="M12 16.8V23.2C12 25.4 17.4 28 24 28C30.6 28 36 25.4 36 23.2V16.8L24 21.8L12 16.8Z"
          fill="#D1FAE5"
        />
        <path d="M41 14V22.5" stroke="#A7F3D0" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="41" cy="23.8" r="2" fill="#A7F3D0" />
        <path
          d="M7 28C7 27 7.9 26.2 8.9 26.5C14.1 27.7 19.5 29.8 24 33C28.5 29.8 33.9 27.7 39.1 26.5C40.1 26.2 41 27 41 28V37.2C41 38.1 40.3 38.9 39.4 39.1C34.2 40.2 28.9 41.7 24 43.3C19.1 41.7 13.8 40.2 8.6 39.1C7.7 38.9 7 38.1 7 37.2V28Z"
          fill="#FFFFFF"
        />
        <path
          d="M10 29.2C14.5 30.3 19.1 32 23 34.6V40.3C18.8 38.9 14.3 37.7 10 36.8V29.2Z"
          fill="#0F5132"
        />
        <path
          d="M38 29.2C33.5 30.3 28.9 32 25 34.6V40.3C29.2 38.9 33.7 37.7 38 36.8V29.2Z"
          fill="#157347"
        />
      </svg>
      <span className="text-[17px] font-bold tracking-tight text-white">
        CampusNotes
      </span>
    </div>
  )
}

function CampusSkylineFooter() {
  return (
    <div className="pointer-events-none select-none w-full overflow-hidden pt-3">
      <svg
        viewBox="0 0 420 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        {/* Distant soft hills */}
        <path
          d="M0 70C45 48 92 48 142 66C188 82 232 46 286 58C338 70 380 46 420 56V96H0V70Z"
          fill="#E4F6EC"
        />
        <path
          d="M0 78C56 60 112 64 166 76C226 88 286 62 348 72C378 77 402 72 420 68V96H0V78Z"
          fill="#CBEEDB"
        />

        {/* Campus college building */}
        <g opacity="0.92">
          {/* Side wings */}
          <rect x="132" y="52" width="44" height="32" rx="2" fill="#DDF3E6" stroke="#9ED8B8" strokeWidth="1.2" />
          <rect x="244" y="52" width="44" height="32" rx="2" fill="#DDF3E6" stroke="#9ED8B8" strokeWidth="1.2" />

          {/* Wing windows */}
          <rect x="140" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />
          <rect x="152" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />
          <rect x="164" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />
          <rect x="250" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />
          <rect x="262" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />
          <rect x="274" y="59" width="7" height="9" rx="3.5" fill="#9FD9B9" />

          {/* Center main hall */}
          <rect x="174" y="42" width="72" height="42" rx="2" fill="#EEFBF3" stroke="#8ECEAC" strokeWidth="1.3" />
          {/* Pediment / roof */}
          <path d="M168 43L210 26L252 43H168Z" fill="#BFEAD3" stroke="#84C8A4" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Cupola + flag */}
          <rect x="203" y="18" width="14" height="8" rx="1.5" fill="#D4F0E0" stroke="#84C8A4" strokeWidth="1.1" />
          <path d="M210 9V18" stroke="#4CA978" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M210 9.5L218 12L210 14.5V9.5Z" fill="#00894C" />
          {/* Clock circle */}
          <circle cx="210" cy="36" r="3.5" fill="#FFFFFF" stroke="#5BB585" strokeWidth="1.1" />

          {/* Pillars & entrance arch */}
          <rect x="182" y="50" width="4" height="34" fill="#B5E5CA" />
          <rect x="193" y="50" width="4" height="34" fill="#B5E5CA" />
          <rect x="223" y="50" width="4" height="34" fill="#B5E5CA" />
          <rect x="234" y="50" width="4" height="34" fill="#B5E5CA" />
          <path d="M202 84V62C202 57.6 205.6 54 210 54C214.4 54 218 57.6 218 62V84H202Z" fill="#77C69B" />
        </g>

        {/* Left trees */}
        <g>
          <rect x="34" y="66" width="4" height="18" rx="2" fill="#0F5E3C" />
          <circle cx="36" cy="57" r="13" fill="#179158" />
          <circle cx="30" cy="60" r="9" fill="#23A868" />

          <rect x="64" y="70" width="3.5" height="15" rx="1.7" fill="#0F5E3C" />
          <circle cx="65.8" cy="62" r="10.5" fill="#22A466" />

          <rect x="108" y="67" width="3.5" height="17" rx="1.7" fill="#0F5E3C" />
          <circle cx="109.8" cy="59" r="11.5" fill="#148550" />
        </g>

        {/* Right trees */}
        <g>
          <rect x="309" y="67" width="3.5" height="17" rx="1.7" fill="#0F5E3C" />
          <circle cx="310.8" cy="59" r="11.5" fill="#148550" />

          <rect x="346" y="70" width="3.5" height="15" rx="1.7" fill="#0F5E3C" />
          <circle cx="347.8" cy="62" r="10.5" fill="#22A466" />

          <rect x="380" y="65" width="4" height="19" rx="2" fill="#0F5E3C" />
          <circle cx="382" cy="56" r="13" fill="#179158" />
          <circle cx="388" cy="59" r="9" fill="#23A868" />
        </g>

        {/* Foreground rolling green meadow */}
        <path
          d="M0 84C72 74 148 80 210 82C276 84 348 74 420 82V96H0V84Z"
          fill="url(#campusGroundGrad)"
        />
        <defs>
          <linearGradient id="campusGroundGrad" x1="0" y1="78" x2="420" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor="#26A969" />
            <stop offset="0.5" stopColor="#148A51" />
            <stop offset="1" stopColor="#0E6F41" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function AuthCardLayout({
  backTo = '/login',
  backLabel = 'Back',
  children,
}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#dff5ea] via-[#f2fbf8] to-[#e8f6fa] flex items-center justify-center px-4 py-6 sm:py-8 relative overflow-hidden">
      {/* Subtle decorative mint & teal ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#9be4bd]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#6ee7b7]/25 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[420px] rounded-[24px] border border-[#cdebd9] bg-white shadow-[0_20px_50px_-12px_rgba(15,61,46,0.18)] overflow-hidden flex flex-col"
      >
        {/* Top Dark Green Header Bar */}
        <header className="bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] px-5 py-3.5 flex items-center justify-between text-white">
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
          <WhiteCampusNotesLogo />
        </header>

        {/* Main Card Content */}
        <div className="px-6 sm:px-7 pt-6 pb-2 flex-1 flex flex-col">
          {children}
        </div>

        {/* Bottom Campus Skyline Illustration */}
        <CampusSkylineFooter />
      </motion.div>
    </div>
  )
}
