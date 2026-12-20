function AmbientBackdrop() {
  return (
    <>
      <circle cx="110" cy="70" r="56" fill="#E6F8EE" />
      <circle cx="80" cy="48" r="32" fill="#D5F4E3" opacity="0.7" />
      <circle cx="142" cy="88" r="26" fill="#D5F4E3" opacity="0.65" />
      {/* Left leaf */}
      <path
        d="M54 96C40 84 36 65 44 50C60 54 71 71 67 92C62 95 57 96 54 96Z"
        fill="url(#leafGradA)"
      />
      <path d="M56 93C53 79 49 67 45 55" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" />
      {/* Right small leaf */}
      <path
        d="M158 95C169 87 175 73 171 60C158 63 149 75 151 91C154 93 156 94 158 95Z"
        fill="url(#leafGradB)"
      />
      <defs>
        <linearGradient id="leafGradA" x1="40" y1="50" x2="66" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="leafGradB" x1="171" y1="60" x2="152" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ADE80" />
          <stop offset="1" stopColor="#00894C" />
        </linearGradient>
      </defs>
    </>
  )
}

export function ForgotEnvelopeIllustration() {
  return (
    <svg
      viewBox="0 0 220 132"
      className="w-48 h-28 mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <AmbientBackdrop />
      {/* Accent rays */}
      <path d="M52 34L44 26M44 45L34 43M64 25L61 16" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />

      {/* Envelope body */}
      <g transform="rotate(-6 105 64)">
        <rect
          x="60"
          y="34"
          width="90"
          height="60"
          rx="10"
          fill="#FFFFFF"
          stroke="#00894C"
          strokeWidth="3.5"
        />
        <path
          d="M62 39L105 70L148 39"
          stroke="#00894C"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M63 90L90 66M147 90L120 66"
          stroke="#6EE7B7"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Circular green padlock badge */}
      <circle cx="144" cy="84" r="22" fill="#FFFFFF" />
      <circle cx="144" cy="84" r="18.5" fill="url(#badgeGreen)" />
      <rect x="135.5" y="82" width="17" height="13" rx="3" fill="#FFFFFF" />
      <path
        d="M139 82V78.5C139 75.7 141.2 73.5 144 73.5C146.8 73.5 149 75.7 149 78.5V82"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="144" cy="88.5" r="1.8" fill="#00894C" />
      <defs>
        <linearGradient id="badgeGreen" x1="126" y1="66" x2="162" y2="102" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#007A43" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function OtpPhoneIllustration() {
  return (
    <svg
      viewBox="0 0 220 132"
      className="w-48 h-28 mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <AmbientBackdrop />
      {/* Phone body */}
      <rect x="78" y="14" width="64" height="104" rx="11" fill="#0F3D2E" />
      <rect x="82" y="18" width="56" height="96" rx="8" fill="#FFFFFF" />
      <rect x="102" y="21" width="16" height="3" rx="1.5" fill="#0F3D2E" />

      {/* Shield inside phone */}
      <path
        d="M110 30L98 35V44C98 51.5 103.1 58.3 110 60.5C116.9 58.3 122 51.5 122 44V35L110 30Z"
        fill="url(#phoneShield)"
      />
      <path
        d="M105.5 45.2L108.5 48.2L115 41.7"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Masked OTP bar */}
      <rect x="89" y="66" width="42" height="14" rx="4" fill="#EBF9F1" stroke="#B6E6CC" strokeWidth="1.2" />
      <circle cx="96.5" cy="73" r="2" fill="#0F5132" />
      <circle cx="103.2" cy="73" r="2" fill="#0F5132" />
      <circle cx="110" cy="73" r="2" fill="#0F5132" />
      <circle cx="116.8" cy="73" r="2" fill="#0F5132" />
      <circle cx="123.5" cy="73" r="2" fill="#0F5132" />

      {/* Skeleton lines inside phone */}
      <rect x="92" y="87" width="36" height="4.5" rx="2.2" fill="#D1EFE0" />
      <rect x="97" y="96" width="26" height="4.5" rx="2.2" fill="#E3F5EB" />

      {/* Green check badge */}
      <circle cx="144" cy="90" r="18" fill="#FFFFFF" />
      <circle cx="144" cy="90" r="14.5" fill="url(#checkBadgeA)" />
      <path
        d="M138 90.2L142 94.2L150.5 85.7"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="phoneShield" x1="98" y1="30" x2="122" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#00894C" />
        </linearGradient>
        <linearGradient id="checkBadgeA" x1="130" y1="76" x2="158" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#007A43" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ResetShieldIllustration() {
  return (
    <svg
      viewBox="0 0 220 132"
      className="w-48 h-28 mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <AmbientBackdrop />
      {/* Large green shield */}
      <path
        d="M110 16L72 30V59C72 84.5 88.2 106.8 110 114C131.8 106.8 148 84.5 148 59V30L110 16Z"
        fill="url(#bigShield)"
      />
      <path
        d="M110 22L78 33.8V59C78 81 91.8 100.3 110 107C128.2 100.3 142 81 142 59V33.8L110 22Z"
        fill="url(#innerShield)"
        opacity="0.35"
      />

      {/* White padlock inside shield */}
      <rect x="95" y="57" width="30" height="24" rx="5" fill="#FFFFFF" />
      <path
        d="M101 57V50C101 45 105 41 110 41C115 41 119 45 119 50V57"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="110" cy="68" r="3" fill="#00894C" />
      <rect x="108.7" y="69.5" width="2.6" height="5.5" rx="1.3" fill="#00894C" />

      {/* Green check badge */}
      <circle cx="144" cy="90" r="18" fill="#FFFFFF" />
      <circle cx="144" cy="90" r="14.5" fill="url(#checkBadgeB)" />
      <path
        d="M138 90.2L142 94.2L150.5 85.7"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="bigShield" x1="72" y1="16" x2="148" y2="114" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#007A43" />
        </linearGradient>
        <linearGradient id="innerShield" x1="78" y1="22" x2="142" y2="107" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="checkBadgeB" x1="130" y1="76" x2="158" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#007A43" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function SignupOtpIllustration() {
  return (
    <svg
      viewBox="0 0 220 132"
      className="w-48 h-28 mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <AmbientBackdrop />
      {/* Sparkles */}
      <path d="M54 32L46 25M46 43L37 41" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />

      {/* Open letter / verification card */}
      <rect x="64" y="28" width="92" height="72" rx="12" fill="#FFFFFF" stroke="#00894C" strokeWidth="3.2" />
      <path d="M67 34L110 64L153 34" stroke="#00894C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Graduation/verified badge inside letter */}
      <circle cx="110" cy="48" r="13" fill="#E6F8EE" />
      <path d="M110 39L99 44L110 49L121 44L110 39Z" fill="#0F3D2E" />
      <path d="M103 46.5V51C103 52.7 106.1 54.2 110 54.2C113.9 54.2 117 52.7 117 51V46.5L110 49.6L103 46.5Z" fill="#00894C" />

      {/* OTP code dots on card */}
      <rect x="82" y="75" width="56" height="12" rx="6" fill="#EBF9F1" />
      <circle cx="92" cy="81" r="2.2" fill="#00894C" />
      <circle cx="101" cy="81" r="2.2" fill="#00894C" />
      <circle cx="110" cy="81" r="2.2" fill="#00894C" />
      <circle cx="119" cy="81" r="2.2" fill="#00894C" />
      <circle cx="128" cy="81" r="2.2" fill="#00894C" />

      {/* Green check badge */}
      <circle cx="148" cy="92" r="18" fill="#FFFFFF" />
      <circle cx="148" cy="92" r="14.5" fill="url(#checkBadgeC)" />
      <path
        d="M142 92.2L146 96.2L154.5 87.7"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="checkBadgeC" x1="134" y1="78" x2="162" y2="106" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#007A43" />
        </linearGradient>
      </defs>
    </svg>
  )
}
