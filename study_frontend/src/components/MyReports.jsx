import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cardHover, fadeUpItem, staggerContainer } from '../utils/motionPresets'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flag,
  MessageSquareWarning,
  Search,
  ShieldCheck,
} from 'lucide-react'
import Navbar from './Navbar'
import { useProfile } from '../Hooks/userProfile'
import { useMyReports } from '../Hooks/useMyReports'

export default function MyReports() {
  const { data: user } = useProfile()
  const { data: reports = [], isLoading, isError, error } = useMyReports()
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const totalCount = reports.length
  const pendingCount = reports.filter((item) => item.status === 'Pending').length
  const resolvedCount = reports.filter((item) => item.status === 'Resolved').length

  const counts = {
    All: totalCount,
    Pending: pendingCount,
    Resolved: resolvedCount,
  }

  const visibleReports = reports.filter((item) => {
    const matchesTab = filter === 'All' || item.status === filter
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      item.note?.title?.toLowerCase().includes(q) ||
      item.note?.subject?.toLowerCase().includes(q) ||
      item.reason?.toLowerCase().includes(q)
    return matchesTab && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-[#bfe6d2] bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] p-6 sm:p-8 text-white shadow-[0_18px_40px_-15px_rgba(12,68,45,0.45)]">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-emerald-300/15 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20">
                <Flag className="h-6 w-6 sm:h-7 sm:w-7 text-emerald-100" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  My Reports
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-emerald-50/90 max-w-xl leading-relaxed">
                  Track your submitted note reports and see in real time whether Admin has reviewed and resolved them.
                </p>
              </div>
            </div>

            <Link
              to="/notes"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0f3d2e] shadow-sm hover:bg-emerald-50 transition-colors shrink-0 w-full sm:w-auto"
            >
              <BookOpen className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
              <span>Browse Notes</span>
              <ArrowRight className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Responsive Summary Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#cde8dc] bg-white/95 p-4 sm:p-5 shadow-sm flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
              <Flag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5c7d6e]">
                Total Reports
              </p>
              <p className="text-2xl font-extrabold text-[#0f291e] tabular-nums">{totalCount}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-white to-amber-50/50 p-4 sm:p-5 shadow-sm flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 text-amber-700 border border-amber-200">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">
                Pending Review
              </p>
              <p className="text-2xl font-extrabold text-amber-900 tabular-nums">{pendingCount}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-white to-emerald-50/60 p-4 sm:p-5 shadow-sm flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#00894c] border border-emerald-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0f5132]/80">
                Resolved
              </p>
              <p className="text-2xl font-extrabold text-[#0f3d2e] tabular-nums">{resolvedCount}</p>
            </div>
          </div>
        </section>

        {/* Filter Tabs + Search Bar */}
        <section className="rounded-2xl border border-[#d6ece1] bg-white/95 p-3.5 sm:p-4 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {['All', 'Pending', 'Resolved'].map((tab) => {
              const active = filter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
                      : 'bg-[#f4faf7] border border-[#d5ebe0] text-[#355949] hover:bg-[#e7f6ee]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-[#0f291e]'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search note or reason..."
              className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] pl-10 pr-3.5 py-2 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20"
            />
          </div>
        </section>

        {/* Content States */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#dcf0e5] bg-white p-5 shadow-sm animate-pulse space-y-3"
              >
                <div className="flex gap-2">
                  <div className="h-5 w-24 rounded-full bg-[#e3f4eb]" />
                  <div className="h-5 w-28 rounded-full bg-[#eef7f3]" />
                </div>
                <div className="h-5 w-2/3 rounded-lg bg-[#e8f5ee]" />
                <div className="h-10 w-full rounded-xl bg-[#f3faf6]" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm font-semibold text-red-700 shadow-sm">
            {error.message}
          </div>
        ) : visibleReports.length === 0 ? (
          <div className="rounded-3xl border border-[#d6ece1] bg-white p-10 sm:p-12 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f7ee] text-[#00894c]">
              <Flag className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg sm:text-xl font-extrabold text-[#0f291e]">
              No reports found
            </h2>
            <p className="mt-1.5 text-sm text-[#5c7d6e] max-w-md mx-auto">
              {search.trim()
                ? 'No reported notes match your search. Try clearing the search box.'
                : 'You haven’t submitted any reports in this category yet.'}
            </p>
            <Link
              to="/notes"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#00894c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00733f] transition-colors"
            >
              <span>Explore Notes Library</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {visibleReports.map((report) => {
              const noteTitle = report.note?.title || 'Note removed'
              const isResolved = report.status === 'Resolved'
              const reportedDate = report.createdAt
                ? new Date(report.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : ''

              return (
                <motion.article
                  key={report._id}
                  layout
                  variants={fadeUpItem}
                  whileHover={cardHover}
                  className={`rounded-2xl border bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 ${
                    isResolved
                      ? 'border-[#d3ece0] border-l-[#00894c]'
                      : 'border-amber-200/80 border-l-amber-400'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-3 flex-1 min-w-0">
                      {/* Badges Row */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                            isResolved
                              ? 'bg-emerald-50 text-[#0f5132] border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          {isResolved ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          )}
                          <span>{isResolved ? 'Resolved by Admin' : 'Pending Review'}</span>
                        </span>

                        {report.note?.branch && (
                          <span className="rounded-full bg-[#e6f7ee] px-3 py-1 text-xs font-semibold text-[#00894c]">
                            {report.note.branch} • Sem {report.note.semester}
                          </span>
                        )}

                        {report.note?.subject && (
                          <span className="rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
                            {report.note.subject}
                          </span>
                        )}
                      </div>

                      {/* Note Title */}
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0f291e] break-words">
                        {noteTitle}
                      </h2>

                      {/* Reason Box */}
                      <div className="rounded-xl border border-[#e3f1ea] bg-[#f7fbf9] px-3.5 py-2.5 flex items-start gap-2.5">
                        <MessageSquareWarning
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            isResolved ? 'text-[#00894c]' : 'text-amber-600'
                          }`}
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm text-[#3c5c4d] leading-relaxed">
                          <span className="font-bold text-[#0f291e]">Your Reason: </span>
                          {report.reason}
                        </p>
                      </div>

                      {reportedDate && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c7d6e]">
                          <Calendar className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                          <span>Reported on {reportedDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Responsive 2-step Status Indicator */}
                    <div className="lg:w-60 shrink-0 rounded-2xl border border-[#e4f2eb] bg-[#f9fcfa] p-3.5 flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00894c] text-white">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-[#0f291e]">
                          Report Submitted
                        </span>
                      </div>

                      <div className="hidden lg:block ml-3 h-4 w-0.5 bg-[#cde6d9]" aria-hidden="true" />

                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                            isResolved
                              ? 'bg-[#00894c] text-white'
                              : 'bg-amber-100 text-amber-700 border border-amber-300'
                          }`}
                        >
                          {isResolved ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isResolved ? 'text-[#00894c]' : 'text-amber-800'
                          }`}
                        >
                          {isResolved ? 'Action Completed' : 'Waiting for Admin'}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.section>
        )}
      </main>
    </div>
  )
}
