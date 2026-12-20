import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, ShieldBan, ShieldCheck, Users } from 'lucide-react'
import AdminLayout from './AdminLayout'
import { useProfile } from '../Hooks/userProfile'
import { useAllStudent } from '../AdminHooks/useAllstudents'
import { useQueryClient } from "@tanstack/react-query";




export default function AdminUsers() {

  const queryClient = useQueryClient();
  const {
    data: user,
  } = useProfile();

  const {
    data: students,
    isLoading,
    isError,
    error
  } = useAllStudent(user?.role);

  const [statusOverrides, setStatusOverrides] = useState({})
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  const users = (students?.allUsers ?? []).map((u) =>
    statusOverrides[u._id]
      ? { ...u, status: statusOverrides[u._id] }
      : u
  )


  const filteredUsers = users?.filter((u) => {
    const q = search.trim().toLowerCase();

    return (
      !q ||
      `${u?.firstName ?? ''} ${u?.lastName ?? ''}`.toLowerCase().includes(q) ||
      u?.email?.toLowerCase().includes(q) ||
      u?.branch?.toLowerCase().includes(q)
    );
  });

  const toggleStatus = async (id, name, currentStatus) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;

      const endpoint = currentStatus === "Active"
        ? "block"
        : "unblock";

      const response = await fetch(
        `${API_URL}/study/notes/admin/update_status_user/${endpoint}/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      await queryClient.invalidateQueries({
        queryKey: ["allstudent", user?.role]
      });

      const nextStatus = currentStatus === "Active"
        ? "Blocked"
        : "Active";

      // Immediately update frontend
      setStatusOverrides((prev) => ({
        ...prev,
        [id]: nextStatus,
      }));

      setMessage(`${name} is now ${nextStatus}.`);

      setTimeout(() => {
        setMessage("");
      }, 500);

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <AdminLayout
      title="Manage Users"
      subtitle="View and manage registered college students"
      user={user}
    >
      <div className="rounded-2xl border border-[#dcf0e5] bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6c8c7d]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student by name, email, or branch..."
            className="w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] pl-10 pr-3.5 py-2.5 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20"
          />
        </div>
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

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="rounded-2xl border border-[#d6ece1] bg-white shadow-sm overflow-hidden"
      >
        {isLoading ? (
          <div className="p-10 text-center text-sm font-semibold text-[#00894c]">
            Loading students...
          </div>
        ) : isError ? (
          <div className="p-10 text-center text-sm font-semibold text-red-600">
            {error.message}
          </div>
        ) : filteredUsers?.length === 0 ? (
          <div className="p-10 text-center">
            <Users className="mx-auto h-10 w-10 text-[#86a194]" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-[#5c7d6e]">
              No matching students found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e1efe8] bg-[#f7fcf9] text-xs font-bold text-[#456859] uppercase tracking-wider">
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Branch / Sem</th>
                  <th className="px-5 py-3.5">Uploads</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebf5ef] text-sm">
                {filteredUsers?.map((student) => (
                  <tr key={student._id} className="hover:bg-[#f9fcfa]">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-[#0f291e]">{student.name}</div>
                      <div className="text-xs text-[#5c7d6e]">{student.email}</div>
                    </td>
                    <td className="px-5 py-3.5 text-[#3f5e50]">
                      {student.branch} • Sem {student.semester}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#0f291e]">
                      {student.uploads}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${student.status === 'Active'
                          ? 'bg-emerald-50 text-[#0f5132] border-emerald-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                          }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          toggleStatus(student._id, student.firstName, student.status)
                        }
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${student.status === 'Active'
                          ? 'bg-red-50 border border-red-200 text-red-700 hover:bg-red-100'
                          : 'bg-[#e7f7ee] text-[#115e3b] hover:bg-[#d5f1e2]'
                          }`}
                      >
                        {student.status === 'Active' ? (
                          <>
                            <ShieldBan className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Block</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Unblock</span>
                          </>
                        )}
                      </button>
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
