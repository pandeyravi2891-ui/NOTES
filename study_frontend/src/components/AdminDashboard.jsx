import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cardHover, fadeUpItem, staggerContainer } from '../utils/motionPresets'
import { ArrowRight, Check, Clock, FileText, Users, X } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useProfile } from '../Hooks/userProfile'
import { useAllStudent } from '../AdminHooks/useAllstudents'
import { useAllNotes } from '../AdminHooks/useAllNotes'
import { useQueryClient } from '@tanstack/react-query';



export default function AdminDashboard() {
  const {
    data: user
  } = useProfile();

  const {
    data: students,
  } = useAllStudent(user?.role);

  const queryClient = useQueryClient();

  const {
    data: notes
  } = useAllNotes(user?.role)


  const [message, setMessage] = useState('')
  const [removedIds, setRemovedIds] = useState([])

  const pendingNotes = (notes?.pendingNotes ?? []).filter(
    (note) => !removedIds.includes(note._id)
  )

  const updateStatus = async (id, title, nextStatus) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;

      const endpoint = nextStatus === 'Approved'
        ? 'update_approved'
        : 'update_rejected';

      const response = await fetch(
        `${API_URL}/study/notes/admin/${endpoint}/${id}`,
        {
          method: 'PATCH',
          credentials: 'include'
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setRemovedIds((prev) => [...prev, id]);

      // Admin ManageNotes refresh
      await queryClient.invalidateQueries({
        queryKey: ['adminNotes', user?.role]
      });


      setMessage(result.message);

      setTimeout(() => {
        setMessage('');
      }, 1000);

    } catch (err) {
      setMessage(err.message);
    }
  };


  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Overview of platform activity"
      user={user}
    >
      {/* Top Stats */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <motion.div variants={fadeUpItem} whileHover={cardHover} className="rounded-2xl border border-[#d6ece1] bg-white p-5 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
            <Users className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5c7d6e]">Total Students</p>
            <p className="text-2xl font-extrabold text-[#0f291e] tabular-nums">{students?.totalStudents ?? 0}</p>
          </div>
        </motion.div>

        <motion.div variants={fadeUpItem} whileHover={cardHover} className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-white to-emerald-50/40 p-5 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6f7ee] text-[#00894c] border border-emerald-200">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5c7d6e]">Total Notes</p>
            <p className="text-2xl font-extrabold text-[#0f291e] tabular-nums">{notes?.totalNotes ?? 0}</p>
          </div>
        </motion.div>

        <motion.div variants={fadeUpItem} whileHover={cardHover} className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-white to-amber-50/40 p-5 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100/80 text-amber-700 border border-amber-200">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-800/80">Pending Notes</p>
            <p className="text-2xl font-extrabold text-amber-900 tabular-nums">{notes?.totalpendingnotes ?? 0}</p>
          </div>
        </motion.div>
      </motion.section>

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

      {/* Pending Approval List */}
      <section className="rounded-2xl border border-[#dcf0e5] bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#ebf5ef]">
          <h2 className="text-lg font-bold text-[#0f291e]">Pending Approval</h2>
          <Link
            to="/admin/notes"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#00894c] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {pendingNotes.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#5c7d6e]">
            All pending notes have been reviewed!
          </p>
        ) : (
          <div className="divide-y divide-[#ebf5ef]">
            {pendingNotes.map((note) => (
              <motion.div
                key={note._id || note.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0f291e]">{note.title}</p>
                    <p className="text-xs text-[#5c7d6e]">
                      {note.branch} • Sem {note.semester} • By {note.uploadedBy?.firstName} {note.uploadedBy?.lastName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateStatus(note._id, note.title, 'Approved')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#00894c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#00733f] transition-colors cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(note._id, note.title, 'Rejected')}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reject</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </AdminLayout>
  )
}
