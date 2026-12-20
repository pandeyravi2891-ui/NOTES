import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { fadeUpItem, staggerContainer } from '../utils/motionPresets'
import { CheckCircle2, Clock, FileText, Trash2, Upload, XCircle, RotateCcw } from 'lucide-react'
import Navbar from './Navbar';
import { useMyNotes } from '../Hooks/usemynotes'
import { useQueryClient } from '@tanstack/react-query';
import { useProfile } from '../Hooks/userProfile'

const statusStyles = {
  Approved: 'bg-emerald-50 text-[#0f5132] border-emerald-200',
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
}

export default function MyNotes() {
  const queryClient = useQueryClient();
  const location = useLocation()
  const [filter, setFilter] = useState('All')
  const [banner, setBanner] = useState(location.state?.message || '')
  const [loading, setLoading] = useState(false);

  const {
    data: user
  } = useProfile();

  const onDeleteNote = async (id) => {
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const response = await fetch(`${API_URL}/study/notes/delete_note`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ noteId: id }),
      })
      const data = await response.json();
      if (data.success && response.ok) {
        setBanner(data.message);
        await queryClient.invalidateQueries({
          queryKey: ['myNotes']
        });

        await queryClient.invalidateQueries({
          queryKey: ['allNotes']
        })
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  const handleView = async (note) => {
    try {
      const response = await fetch(note.fileUrl);

      if (!response.ok) {
        const error = await response.text();
        console.log("Supabase Error:", error);
        return;
      }

      const blob = await response.blob();

      const pdfUrl = window.URL.createObjectURL(blob);

      window.open(pdfUrl, "_blank");

    } catch (error) {
      console.error("View Error:", error);
    }
  };


  const {
    data: notes = [],
    isLoading,
    isError,
    error
  } = useMyNotes(user?.role);

  const myNotes = notes;
  const visibleNotes =
    filter === 'All' ? myNotes : myNotes.filter((note) => note.status === filter);

  const counts = {
    All: myNotes.length,
    Pending: myNotes.filter((n) => n.status === 'Pending').length,
    Approved: myNotes.filter((n) => n.status === 'Approved').length,
    Rejected: myNotes.filter((n) => n.status === 'Rejected').length,
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
        <Navbar user={user} />
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-8 space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-2xl border border-[#d6ece1] bg-white p-5 shadow-sm animate-pulse h-24" />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
        <Navbar user={user} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-center text-sm font-semibold text-red-700">
            {error.message}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-[#bfe6d2] bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] p-6 sm:p-7 text-white shadow-[0_18px_40px_-15px_rgba(12,68,45,0.45)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My Uploaded Notes</h1>
            <p className="mt-1 text-xs sm:text-sm text-emerald-50/90">
              Track approval status of the notes you shared on CampusNotes.
            </p>
          </div>
          <Link
            to="/upload"
            className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0f3d2e] shadow-sm hover:bg-emerald-50 transition-colors shrink-0 w-full sm:w-auto"
          >
            <Upload className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
            <span>Upload New Note</span>
          </Link>
        </section>

        <AnimatePresence>
          {banner && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-[#0f5132] flex items-center justify-between gap-3"
            >
              <span>{banner}</span>
              <button
                type="button"
                onClick={() => setBanner('')}
                className="text-xs font-bold underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => {
            const active = filter === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
                    : 'bg-white border border-[#d3e6dc] text-[#355949] hover:bg-[#e7f6ee]'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-[#f4fbf7] text-[#0f291e]'
                  }`}
                >
                  {counts[tab]}
                </span>
              </button>
            )
          })}
        </div>

        {visibleNotes.length === 0 ? (
          <div className="rounded-3xl border border-[#d6ece1] bg-white p-10 text-center shadow-sm">
            <FileText className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[#0f291e]">No notes here yet</h2>
            <p className="mt-1 text-sm text-[#5c7d6e]">
              Upload your first note to help fellow students!
            </p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-3.5"
          >
            {visibleNotes.map((note) => {
              const borderAccent =
                note.status === 'Approved'
                  ? 'border-l-[#00894c]'
                  : note.status === 'Rejected'
                    ? 'border-l-red-500'
                    : 'border-l-amber-400'

              return (
                <motion.div
                  key={note._id}
                  layout
                  variants={fadeUpItem}
                  whileHover={{ y: -2 }}
                  className={`rounded-2xl border border-[#d6ece1] border-l-4 ${borderAccent} bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-xs font-semibold text-[#00894c]">
                        {note.branch} • Sem {note.semester}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          statusStyles[note.status] || statusStyles.Pending
                        }`}
                      >
                        {note.status === 'Approved' && (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {note.status === 'Pending' && (
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {note.status === 'Rejected' && (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {note.status === 'Pending' ? 'Waiting for Approval' : note.status}
                        </span>
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-[#0f291e] break-words">
                      {note.title}
                    </h2>
                    <p className="text-xs text-[#5c7d6e] break-words">
                      {note.subject} • {note.fileName} •{' '}
                      {new Date(note.updatedAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {note.status === 'Approved' && (
                      <button
                        type="button"
                        onClick={() => handleView(note)}
                        className="rounded-xl bg-[#e7f7ee] px-3.5 py-2 text-xs font-semibold text-[#115e3b] hover:bg-[#d5f1e2] cursor-pointer"
                      >
                        View Live
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note._id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      {loading ? (
                        <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{loading ? 'Deleting...' : 'Delete'}</span>
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </main>
    </div>
  )
}
