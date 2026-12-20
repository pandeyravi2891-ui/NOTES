
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useQueryClient } from '@tanstack/react-query'
import { cardHover, fadeUpItem, staggerContainer } from '../utils/motionPresets'
import { useBookmarks } from '../Hooks/useBookmarks'
import { Link } from 'react-router-dom'
import { Bookmark, Download, Eye, FileText, Flag, RotateCcw, Search, Upload } from 'lucide-react'
import Navbar from './Navbar'
import ReportModal from './ReportModal'
import { useAllNotes } from '../Hooks/useAllNotes';
import { useProfile } from '../Hooks/userProfile';

const branches = ['All', 'CSE', 'IT', 'ECE', 'EE', 'ME', 'CE']
const semesters = ['All', '1', '2', '3', '4', '5', '6', '7', '8']

export default function NotesHome() {
  const {
    data: user,
  } = useProfile();

  console.log(user);

  const [search, setSearch] = useState('')
  const [branch, setBranch] = useState('All')
  const [semester, setSemester] = useState('All')
  const [downloadMsg, setDownloadMsg] = useState('')
  const [reportNoteTarget, setReportNoteTarget] = useState(null)
  const [downloadingId, setDownloadingId] = useState(null);

  // Load user's existing bookmarks
  const queryClient = useQueryClient();

  const { data: bookmarks = [] } = useBookmarks(user?.role);

  const bookmarkedIds = bookmarks.map((item) =>
    typeof item === "object" ? item._id : item
  );

  // Toggle Bookmark
 const toggleBookmark = async (note) => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  try {
    const response = await fetch(
      `${API_URL}/study/notes/toggle_bookmark/${note._id}`,
      {
        method: "POST",
        credentials: "include"
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Bookmark failed");
    }

    // Bookmarks query ko refresh karo
    await queryClient.invalidateQueries({
      queryKey: ['bookmarks']
    });

    setDownloadMsg(
      data.bookmarked
        ? `Saved "${note.title}" to bookmarks!`
        : `Removed "${note.title}" from bookmarks.`
    );

    setTimeout(() => {
      setDownloadMsg('');
    }, 3000);

  } catch (error) {
    console.error("Bookmark Error:", error);
    setDownloadMsg(error.message);
  }
};

  const {
    data: notes = [],
    isLoading,
    isError,
    error
  } = useAllNotes(user?.role);

  const approvedNotes = notes.filter(
    (note) => note.status?.toLowerCase() === 'approved'
  )

  const filteredNotes = approvedNotes.filter((note) => {
    const query = search.trim().toLowerCase()

    const matchesSearch =
      !query ||
      note.title?.toLowerCase().includes(query) ||
      note.subject?.toLowerCase().includes(query)

    const matchesBranch =
      branch === 'All' || note.branch === branch

    const matchesSemester =
      semester === 'All' || Number(note.semester) === Number(semester)

    return matchesSearch && matchesBranch && matchesSemester
  })

  const handleDownload = async (note) => {
    setDownloadingId(note._id);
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
      setDownloadingId(null);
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
      <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
        <Navbar user={user} />
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl border border-[#d6ece1] bg-white p-5 shadow-sm animate-pulse space-y-3">
              <div className="h-5 w-28 rounded-full bg-[#e3f4eb]" />
              <div className="h-5 w-3/4 rounded-lg bg-[#e8f5ee]" />
              <div className="h-12 w-full rounded-xl bg-[#f3faf6]" />
            </div>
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
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-center text-sm font-semibold text-red-700 shadow-sm">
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

        {/* Top Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-[#bfe6d2] bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] p-6 sm:p-8 text-white shadow-[0_18px_40px_-15px_rgba(12,68,45,0.45)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-100 border border-white/20">
              {approvedNotes.length} Approved Notes
            </span>
            <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
              College Notes Library
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-emerald-50/90 max-w-xl">
              Browse admin-approved notes shared by students across branches and semesters.
            </p>
          </div>

          <Link
            to="/upload"
            className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0f3d2e] shadow-sm hover:bg-emerald-50 transition-colors shrink-0 w-full sm:w-auto"
          >
            <Upload className="h-4 w-4 text-[#00894c]" aria-hidden="true" />
            <span>Upload Notes</span>
          </Link>
        </section>

        {/* Search & Filters */}
        <section className="rounded-2xl border border-[#d6ece1] bg-white/95 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="relative sm:col-span-2 lg:col-span-6">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
              aria-hidden="true"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by note title or subject..."
              className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] pl-10 pr-3.5 py-2.5 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20"
            />
          </div>

          <div className="lg:col-span-3">
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              aria-label="Filter by branch"
              className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm font-medium text-[#0f291e] focus:border-[#00894c] focus:bg-white focus:outline-none cursor-pointer"
            >
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b === 'All' ? 'All Branches' : b}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              aria-label="Filter by semester"
              className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm font-medium text-[#0f291e] focus:border-[#00894c] focus:bg-white focus:outline-none cursor-pointer"
            >
              {semesters.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Semesters' : `Semester ${s}`}
                </option>
              ))}
            </select>
          </div>
        </section>

        <AnimatePresence>
          {downloadMsg && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#0f5132]"
            >
              {downloadMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-[#dcf0e5] bg-white p-10 text-center"
          >
            <FileText className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold text-[#0f291e]">No notes found</h2>
            <p className="mt-1 text-sm text-[#5c7d6e]">
              Try changing your search or filters, or upload a new note.
            </p>
          </motion.div>
        ) : (
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredNotes.map((note) => (
              <motion.article
                key={note._id}
                variants={fadeUpItem}
                whileHover={cardHover}
                className="group rounded-2xl border border-[#d6ece1] bg-white p-5 shadow-sm hover:shadow-md hover:border-[#9cd8ba] transition-colors flex flex-col justify-between border-t-4 border-t-[#00894c]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-xs font-semibold text-[#00894c]">
                      {note.branch} • Sem {note.semester}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#6c8c7d]">
                        {note.fileType}
                      </span>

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
                        onClick={() => toggleBookmark(note)}
                        className={`rounded-lg p-1.5 transition-colors cursor-pointer ${bookmarkedIds.includes(note._id)
                          ? 'bg-[#e6f7ee] text-[#00894c]'
                          : 'text-[#6c8c7d] hover:bg-[#f2faf6] hover:text-[#00894c]'
                          }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${bookmarkedIds.includes(note._id) ? 'fill-[#00894c]' : ''
                            }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-[#0f291e] line-clamp-2">
                    {note.title}
                  </h2>

                  <p className="mt-1 flex items-center gap-3 text-xs font-semibold text-[#00894c]">
                    <span>{note.subject}</span>

                    <span className="flex items-center gap-1 text-[#6c8c7d]">
                      <Download className="h-3 w-3" />
                      {note.downloads || 0}
                    </span>
                  </p>

                  <p className="mt-2 text-sm text-[#4e6d5e] line-clamp-2">
                    {note.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#ebf5ef] flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-xs text-[#5c7d6e] truncate">
                    By{' '}
                    <strong className="text-[#0f291e]">
                      {note.uploadedBy
                        ? `${note.uploadedBy.firstName || ''} ${note.uploadedBy.lastName || ''}`.trim()
                        : 'Student'}
                    </strong>
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleView(note)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#e7f7ee] px-3 py-1.5 text-xs font-semibold text-[#115e3b] hover:bg-[#d5f1e2] transition-colors cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </button>

                    <button
                      type="button"
                      disabled={downloadingId === note._id}
                      onClick={() => handleDownload(note)}
                      className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-105 transition-all cursor-pointer disabled:opacity-60"
                    >
                      {downloadingId === note._id ? (
                        <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{downloadingId === note._id ? 'Saving...' : 'PDF'}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.section>
        )}
      </main>

      <ReportModal
        note={reportNoteTarget}
        onClose={() => setReportNoteTarget(null)}
        onReported={(msg) => {
          setDownloadMsg(msg)
          setTimeout(() => setDownloadMsg(''), 3000)
        }}
      />
    </div>
  )
}
