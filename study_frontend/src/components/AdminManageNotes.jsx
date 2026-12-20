import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Clock, FileText, X, XCircle } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useProfile } from '../Hooks/userProfile'
import { useAllNotes } from '../AdminHooks/useAllNotes';
import { useQueryClient } from '@tanstack/react-query';


const statusStyles = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Approved: 'bg-emerald-50 text-[#0f5132] border-emerald-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
}

export default function AdminManageNotes() {
  const queryClient = useQueryClient();

  const {
    data: user,
  } = useProfile();

  const {
    data,
    isLoading,
    isError,
    error
  } = useAllNotes(user?.role);

  const [activeTab, setActiveTab] = useState('Pending')
  const [message, setMessage] = useState('')
  const [statusOverrides, setStatusOverrides] = useState({})

  const notes = (data?.notes ?? []).map((note) =>
    statusOverrides[note._id]
      ? { ...note, status: statusOverrides[note._id] }
      : note
  )


  const counts = {
    Pending: notes.filter((n) => n.status === 'Pending').length,
    Approved: notes.filter((n) => n.status === 'Approved').length,
    Rejected: notes.filter((n) => n.status === 'Rejected').length,
  }

  const visibleNotes = notes.filter((note) => note.status === activeTab)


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

      await queryClient.invalidateQueries({
        queryKey: ['adminNotes', user?.role]
      });

      // Immediately update frontend
      setStatusOverrides((prev) => ({
        ...prev,
        [id]: nextStatus,
      }));

      

      setMessage(result.message);

      setTimeout(()=>{
        setMessage('');
      },1000);

    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout
      title="Manage Notes"
      subtitle="Review and manage uploaded notes"
      user={user}
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['Pending', 'Approved', 'Rejected'].map((tab) => (
          <motion.button
            key={tab}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveTab(tab)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${activeTab === tab
              ? 'bg-gradient-to-r from-[#00894c] to-[#0d9488] text-white shadow-sm'
              : 'bg-white border border-[#d3e6dc] text-[#355949] hover:bg-[#e7f6ee]'
              }`}
          >
            {tab} ({counts[tab]})
          </motion.button>
        ))}
      </div>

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

      {/* Notes Table */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="rounded-2xl border border-[#d6ece1] bg-white shadow-sm overflow-hidden"
      >
        {isLoading ? (
          <div className="p-10 text-center text-sm font-semibold text-[#00894c]">
            Loading notes...
          </div>
        ) : isError ? (
          <div className="p-10 text-center text-sm font-semibold text-red-600">
            {error.message}
          </div>
        ) : visibleNotes.length === 0 ? (
          <div className="p-10 text-center">
            <FileText className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-[#5c7d6e]">
              No {activeTab.toLowerCase()} notes found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e1efe8] bg-[#f7fcf9] text-xs font-bold text-[#456859] uppercase tracking-wider">
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Uploaded By</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebf5ef] text-sm">
                {visibleNotes.map((note) => (
                  <tr key={note._id || note.id} className="hover:bg-[#f9fcfa]">
                    <td className="px-5 py-3.5 font-bold text-[#0f291e]">
                      <div>{note.title}</div>
                      <div className="text-xs font-normal text-[#5c7d6e]">
                        {note.branch} • Sem {note.semester}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[#3f5e50]">{note.subject}</td>
                    <td className="px-5 py-3.5 text-[#3f5e50]">{note.uploadedBy?.firstName} {note.uploadedBy?.lastName}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[note.status]
                          }`}
                      >
                        {note.status === 'Pending' && <Clock className="h-3 w-3" aria-hidden="true" />}
                        {note.status === 'Approved' && (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        {note.status === 'Rejected' && (
                          <XCircle className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{note.status}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {note.status !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() => updateStatus(note._id, note.title, 'Approved')}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#00894c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#00733f] cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Approve</span>
                          </button>
                        )}
                        {note.status !== 'Rejected' && (
                          <button
                            type="button"
                            onClick={() => updateStatus(note._id, note.title, 'Rejected')}
                            className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Reject</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.section>
    </AdminLayout>
  )
}
