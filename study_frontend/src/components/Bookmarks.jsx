import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cardHover, fadeUpItem, staggerContainer } from '../utils/motionPresets'
import { Bookmark, Download, Eye, FileText, Flag, X, RotateCcw } from 'lucide-react'
import Navbar from './Navbar'
import ReportModal from './ReportModal'
import { useProfile } from '../Hooks/userProfile';
import { useBookmarks } from '../Hooks/useBookmarks';
import { useQueryClient } from '@tanstack/react-query';



export default function Bookmarks() {

  const { data: user } = useProfile()

  const {
    data: bookmarks = [],
    isLoading,
    isError
  } = useBookmarks();

  const queryClient = useQueryClient();

  
  const [message, setMessage] = useState('')
  const [reportNoteTarget, setReportNoteTarget] = useState(null)
  const [loading, setLoading] = useState(false);

  const handleRemove = async (id, title) => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

    try {
      const response = await fetch(
        `${API_URL}/study/notes/toggle_bookmark/${id}`,
        {
          method: "POST",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove bookmark");
      }

      // React Query cache update
      queryClient.setQueryData(['bookmarks'], (prev = []) =>
        prev.filter((item) => item._id !== id)
      );

      setMessage(`Removed "${title}" from bookmarks.`);

      setTimeout(() => {
        setMessage('');
      }, 3000);

    } catch (error) {
      console.error("Remove Bookmark Error:", error);
      setMessage(error.message);
    }
  };

  const handleDownload = async (note) => {
    setLoading(true);
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

    try {
      const response = await fetch(
        `${API_URL}/study/notes/download/${note._id}`,
        {
          method: "GET",
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();

      if (!blob.type.includes("application/pdf")) {
        console.log("Server response:", await blob.text());
        throw new Error("Server did not return a PDF");
      }

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = note.title + ".pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#e3f6ec] via-[#f0faf5] to-white flex flex-col">
        <Navbar user={user} />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#0f291e]">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-[#00894c]"></div>
            <span>Loading bookmarks...</span>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#e3f6ec] via-[#f0faf5] to-white flex flex-col">
        <Navbar user={user} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-lg font-bold text-[#0f291e]">Error loading bookmarks</h2>
            <p className="text-sm text-[#5c7d6e]">Please try again later</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <section className="relative overflow-hidden rounded-3xl border border-[#bfe6d2] bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] p-6 sm:p-7 text-white shadow-[0_18px_40px_-15px_rgba(12,68,45,0.45)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 border border-white/20">
              <Bookmark className="h-6 w-6 text-emerald-100 fill-emerald-100/20" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                My Bookmarks
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-emerald-50/90">
                Your saved notes ({bookmarks.length}) for quick exam-time access
              </p>
            </div>
          </div>
          <Link
            to="/notes"
            className="relative inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0f3d2e] shadow-sm hover:bg-emerald-50 transition-colors shrink-0 w-full sm:w-auto"
          >
            Browse More Notes
          </Link>
        </section>

        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132] flex items-center justify-between gap-3"
            >
              <span>{message}</span>
              <button
                type="button"
                onClick={() => setMessage('')}
                className="text-xs font-bold underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {bookmarks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-[#d6ece1] bg-white p-10 text-center shadow-sm"
          >
            <Bookmark className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[#0f291e]">No bookmarks yet</h2>
            <p className="mt-1 text-sm text-[#5c7d6e]">
              Save useful notes while browsing so you can find them quickly here.
            </p>
            <Link
              to="/notes"
              className="mt-4 inline-flex items-center rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-105"
            >
              Explore Notes
            </Link>
          </motion.div>
        ) : (
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence>
              {bookmarks.map((note) => (
                <motion.article
                  key={note._id}
                  layout
                  variants={fadeUpItem}
                  whileHover={cardHover}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="relative rounded-2xl border border-[#d6ece1] border-t-4 border-t-[#0d9488] bg-white p-5 shadow-sm hover:shadow-md transition-colors flex flex-col justify-between"
                >
                  <div className="absolute right-3.5 top-3.5 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setReportNoteTarget(note)}
                      aria-label={`Report ${note.title}`}
                      title="Report note"
                      className="rounded-lg p-1.5 text-[#6c8c7d] hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Flag className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(note._id, note.title)}
                      aria-label={`Remove ${note.title} from bookmarks`}
                      className="rounded-lg p-1.5 text-[#6c8c7d] hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 border border-rose-100 text-rose-600">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h2 className="mt-3.5 text-lg font-bold text-[#0f291e] pr-14 break-words">
                      {note.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold text-[#00894c]">
                      {note.subject}
                    </p>
                    <p className="mt-1.5 text-xs text-[#5c7d6e]">
                      {note.branch} • Sem {note.semester}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#456859]">
                      {note.downloads} Downloads
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#ebf5ef] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleView(note)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#e7f7ee] px-3 py-2 text-xs font-semibold text-[#115e3b] hover:bg-[#d5f1e2] transition-colors cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(note)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] px-3 py-2 text-xs font-semibold text-white hover:brightness-105 transition-all cursor-pointer"
                    >
                      {loading ? (
                        <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{loading ? "Downloading..." : "Download"}</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.section>
        )}
      </main>

      <ReportModal
        note={reportNoteTarget}
        onClose={() => setReportNoteTarget(null)}
        onReported={(msg) => {
          setMessage(msg)
          setTimeout(() => setMessage(''), 3000)
        }}
      />
    </div>
  )
}
