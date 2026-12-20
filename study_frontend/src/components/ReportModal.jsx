import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useQueryClient } from '@tanstack/react-query'
import { Flag, RotateCcw, X } from 'lucide-react'

const PRESET_REASONS = [
  'Inaccurate Content',
  'Blurry / Unreadable Pages',
  'Outdated Syllabus',
  'Wrong Subject / Branch',
  'Spam / Irrelevant',
]

export default function ReportModal({ note, onClose, onReported }) {
  const queryClient = useQueryClient()
  const [selectedReason, setSelectedReason] = useState('')
  const [customReason, setCustomReason] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const finalReason =
    selectedReason === 'Other' ? customReason.trim() : selectedReason || customReason.trim()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!finalReason) {
      setError('Please select or enter a reason for reporting.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${API_URL}/study/notes/report_note/${note._id}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason: finalReason }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit report.')
      }

      await queryClient.invalidateQueries({ queryKey: ['myReports'] })
      onReported?.(data.message || `Reported "${note.title}" to Admin.`)
      onClose()
    } catch (err) {
      console.error('Report Error:', err)
      setError(err.message || 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md rounded-2xl border border-[#dcf0e5] bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Flag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="report-modal-title" className="text-lg font-extrabold text-[#0f291e]">
                    Report Note
                  </h2>
                  <p className="text-xs text-[#5c7d6e] line-clamp-1">{note.title}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close report modal"
                className="rounded-lg p-1.5 text-[#6c8c7d] hover:bg-[#f2faf6] hover:text-[#0f291e] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0f291e]">Select a reason</p>
                <div className="flex flex-wrap gap-2">
                  {[...PRESET_REASONS, 'Other'].map((reason) => (
                    <motion.button
                      key={reason}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setSelectedReason(reason)
                        if (error) setError('')
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selectedReason === reason
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-[#d3e6dc] bg-[#f9fcfa] text-[#3f5e50] hover:bg-[#f2faf6]'
                      }`}
                    >
                      {reason}
                    </motion.button>
                  ))}
                </div>
              </div>

              {(selectedReason === 'Other' || !selectedReason) && (
                <div>
                  <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                    {selectedReason === 'Other' ? 'Describe the issue' : 'Or write custom reason'}
                  </label>
                  <textarea
                    rows={3}
                    value={customReason}
                    onChange={(e) => {
                      setCustomReason(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Explain why this note should be reviewed by admin..."
                    className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#d3e6dc] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#3f5e50] hover:bg-[#f3fbf7] cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Flag className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{submitting ? 'Submitting...' : 'Submit Report'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
