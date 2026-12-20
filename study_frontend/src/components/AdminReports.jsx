import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useQueryClient } from '@tanstack/react-query'
import { Check, CheckCircle2, Clock, Flag, RotateCcw } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useProfile } from '../Hooks/userProfile'
import { useAllReports } from '../AdminHooks/useAllReports'

export default function AdminReports() {
  const queryClient = useQueryClient()
  const { data: user } = useProfile()

  const {
    data: reports = [],
    isLoading,
    isError,
    error,
  } = useAllReports(user?.role)

  const [message, setMessage] = useState('')
  const [resolvingId, setResolvingId] = useState(null)

  const handleResolve = async (reportId, noteTitle) => {
    setResolvingId(reportId)
    setMessage('')

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(
        `${API_URL}/study/notes/admin/resolve_report/${reportId}`,
        {
          method: 'PATCH',
          credentials: 'include',
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to resolve report')
      }

      await queryClient.invalidateQueries({
        queryKey: ['adminReports'],
      })

      setMessage(`Report for "${noteTitle}" marked as resolved.`)
    } catch (err) {
      console.error('Resolve Report Error:', err)
      setMessage(err.message || 'Something went wrong')
    } finally {
      setResolvingId(null)
    }
  }

  return (
    <AdminLayout
      title="Reports"
      subtitle="Handle reported notes"
      user={user}
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132] flex items-center justify-between"
          >
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage('')}
              className="text-xs font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="rounded-2xl border border-[#d6ece1] bg-white shadow-sm overflow-hidden"
      >
        {isLoading ? (
          <div className="p-10 text-center text-sm font-semibold text-[#00894c]">
            Loading reports...
          </div>
        ) : isError ? (
          <div className="p-10 text-center text-sm font-semibold text-red-600">
            {error.message}
          </div>
        ) : reports.length === 0 ? (
          <div className="p-10 text-center">
            <Flag className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-[#5c7d6e]">
              No reported notes right now.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e1efe8] bg-[#f7fcf9] text-xs font-bold text-[#456859] uppercase tracking-wider">
                  <th className="px-5 py-3.5">Note</th>
                  <th className="px-5 py-3.5">Reported By</th>
                  <th className="px-5 py-3.5">Reason</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebf5ef] text-sm">
                {reports.map((report) => {
                  const noteTitle = report.note?.title || 'Deleted Note'
                  const reporterName = report.reportedBy
                    ? `${report.reportedBy.firstName || ''} ${report.reportedBy.lastName || ''}`.trim() ||
                      report.reportedBy.email
                    : 'Student'

                  return (
                    <tr key={report._id} className="hover:bg-[#f9fcfa]">
                      <td className="px-5 py-3.5 font-bold text-[#0f291e]">
                        <div>{noteTitle}</div>
                        {report.note?.subject && (
                          <div className="text-xs font-normal text-[#5c7d6e]">
                            {report.note.subject} • {report.note.branch} Sem{' '}
                            {report.note.semester}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#3f5e50]">{reporterName}</td>
                      <td className="px-5 py-3.5 text-[#3f5e50]">{report.reason}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            report.status === 'Pending'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-emerald-50 text-[#0f5132] border-emerald-200'
                          }`}
                        >
                          {report.status === 'Pending' ? (
                            <Clock className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{report.status}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {report.status === 'Pending' ? (
                          <button
                            type="button"
                            disabled={resolvingId === report._id}
                            onClick={() => handleResolve(report._id, noteTitle)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#00894c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#00733f] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {resolvingId === report._id ? (
                              <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {resolvingId === report._id ? 'Resolving...' : 'Resolve'}
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-[#5c7d6e]">Done</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.section>
    </AdminLayout>
  )
}
