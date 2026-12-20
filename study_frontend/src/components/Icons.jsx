import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Layers,
  Lock,
  Mail,
  User,
} from 'lucide-react'

export {
  BookOpen as BookOpenIcon,
  CheckCircle2 as CheckCircleIcon,
  ChevronDown as ChevronDownIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  Layers as LayersIcon,
  Lock as LockIcon,
  Mail as MailIcon,
  User as UserIcon,
}

export function CampusNotesIcon({ className = '' }) {
  return (
    <svg
      width="38"
      height="34"
      viewBox="0 0 48 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 3L4 12L24 21L44 12L24 3Z" fill="#0F3D2E" />
      <path
        d="M12 16.5V23.5C12 25.8 17.4 28.5 24 28.5C30.6 28.5 36 25.8 36 23.5V16.5L24 21.8L12 16.5Z"
        fill="#155E43"
      />
      <path d="M41 13.5V23" stroke="#00894C" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="41" cy="24.2" r="2" fill="#00894C" />
      <path
        d="M6 27.5C6 26.4 7 25.6 8.1 25.9C13.6 27.2 19.3 29.4 24 32.8C28.7 29.4 34.4 27.2 39.9 25.9C41 25.6 42 26.4 42 27.5V37.6C42 38.6 41.3 39.4 40.3 39.6C34.8 40.7 29.2 42.3 24 44C18.8 42.3 13.2 40.7 7.7 39.6C6.7 39.4 6 38.6 6 37.6V27.5Z"
        fill="#00894C"
      />
      <path
        d="M9 28.7C13.8 29.9 18.8 31.8 23 34.6V40.8C18.5 39.3 13.7 38 9 37V28.7Z"
        fill="#FFFFFF"
      />
      <path
        d="M39 28.7C34.2 29.9 29.2 31.8 25 34.6V40.8C29.5 39.3 34.3 38 39 37V28.7Z"
        fill="#E8F8F0"
      />
    </svg>
  )
}

export function GoogleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c6.9 0 9.1-4.8 9.1-7.3 0-.5-.1-.9-.1-1.3H12z"
      />
      <path
        fill="#34A853"
        d="M3.6 7.5l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.5z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.5c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-3.1 0-5.7-2.1-6.6-4.9l-3.2 2.5c1.5 3.7 5.2 6.3 9.8 6.3z"
      />
      <path
        fill="#4285F4"
        d="M21.1 14.2c0-.5-.1-.9-.1-1.3H12v3.9h5.5c-.3 1.2-1 2.2-2.1 2.9l3 2.5c1.8-1.6 2.7-4.1 2.7-8z"
      />
    </svg>
  )
}

export function GitHubIcon({ className = 'h-4 w-4 text-[#0f291e]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}
