import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, Calendar, CheckCircle2, Download, FileText, User } from 'lucide-react'
import Navbar from './Navbar'

export default function NoteDetail({ notes, user }) {
  const { id } = useParams()
  const note = notes.find((item) => String(item.id) === String(id))
  const [downloaded, setDownloaded] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e3f6ec] via-[#f0faf5] to-white flex flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 sm:px-6 py-8">
        <Link
          to="/notes"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00894c] hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Browse Notes</span>
        </Link>

        {!note ? (
          <div className="rounded-2xl border border-[#dcf0e5] bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-[#0f291e]">Note not found</h1>
            <p className="mt-1 text-sm text-[#5c7d6e]">
              This note may have been removed or is no longer available.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#dcf0e5] bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-[#e6f7ee] px-3 py-1 text-xs font-semibold text-[#00894c]">
                {note.branch} • Semester {note.semester}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-[#0f5132]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00894c]" aria-hidden="true" />
                <span>{note.status}</span>
              </span>
            </div>

            <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#0f291e]">
              {note.title}
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#00894c]">{note.subject}</p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#5c7d6e]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
                <span>Uploaded by {note.uploadedBy}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
                <span>{note.uploadedAt}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
                <span>{note.fileName}</span>
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-[#e1efe8] bg-[#f8fcfa] p-4">
              <h2 className="text-sm font-bold text-[#0f291e]">Description</h2>
              <p className="mt-1.5 text-sm text-[#456859] leading-relaxed">
                {note.description}
              </p>
            </div>

            {downloaded && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132]">
                Download started for {note.fileName}!
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDownloaded(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00894c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00733f] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Notes</span>
              </button>
              <button
                type="button"
                onClick={() => setBookmarked((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  bookmarked
                    ? 'border-[#00894c] bg-[#e6f7ee] text-[#00894c]'
                    : 'border-[#d3e6dc] bg-white text-[#0f291e] hover:bg-[#f3fbf7]'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${bookmarked ? 'fill-[#00894c] text-[#00894c]' : ''}`}
                  aria-hidden="true"
                />
                <span>{bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
              <Link
                to="/notes"
                className="inline-flex items-center gap-2 rounded-xl bg-[#e7f7ee] px-5 py-2.5 text-sm font-semibold text-[#115e3b] hover:bg-[#d5f1e2] transition-colors"
              >
                <span>Explore More Notes</span>
              </Link>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
