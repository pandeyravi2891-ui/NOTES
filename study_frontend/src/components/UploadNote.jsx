import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Upload , RotateCcw} from 'lucide-react'
import Navbar from './Navbar'
import { useQueryClient } from '@tanstack/react-query';
import { useProfile } from '../Hooks/userProfile';

const inputClass =
  'w-full rounded-xl border border-[#d3e6dc] bg-[#f9fcfa] px-3.5 py-2.5 text-sm text-[#0f291e] placeholder:text-[#86a194] focus:border-[#00894c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00894c]/20'

export default function UploadNote() {

   const {
      data: user,
    } = useProfile();

  const queryClient = useQueryClient()
  const [form, setForm] = useState({
    title: '',
    subject: '',
    topic: '',
    branch: '',
    semester: '',
    description: '',
    fileName: '',
    file: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];

    setForm((prev) => ({
      ...prev,
      fileName: file ? file.name : '',
      file: file || null
    }));

    if (error) setError('');
  }


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.subject.trim() ||
      !form.branch ||
      !form.semester
    ) {
      setError("Please fill in title, subject, branch, and semester.");
      return;
    }

    if (!form.file) {
      setError("Please choose a file to upload.");
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:3000";

      // Create FormData
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("subject", form.subject);
      formData.append("topic", form.topic || "");
      formData.append("branch", form.branch);
      formData.append("semester", form.semester);
      formData.append("description", form.description || "");

      // Actual file
      formData.append("file", form.file);

      const response = await fetch(
        `${API_URL}/study/notes/upload_note`,
        {
          method: "POST",
          credentials: "include",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      if (response.ok && data.success) {
        setError("");
        setSuccess(data.message);

        setForm({
          title: '',
          subject: '',
          topic: '',
          branch: '',
          semester: '',
          description: '',
          fileName: '',
          file: null,
        });

        await queryClient.invalidateQueries({
          queryKey: ['myNotes']
        });
      }
    } catch (error) {
      console.error("Upload Error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2f5ec] via-[#f4fbf8] to-[#eaf6fb] flex flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-[#d6ece1] bg-white shadow-[0_18px_40px_-16px_rgba(12,68,45,0.2)] overflow-hidden"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-[#0c442d] via-[#0f6b47] to-[#0d9488] px-6 sm:px-8 py-6 text-white">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <h1 className="relative text-2xl sm:text-3xl font-extrabold tracking-tight">
              Upload Notes
            </h1>
            <p className="relative mt-1 text-xs sm:text-sm text-emerald-50/90">
              Share your study material with classmates. Uploaded notes go live after Admin approval.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-red-700"
                >
                  {error}
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#0f5132]"
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                    Note Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. DBMS Complete Unit 1-5 Notes"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                    Subject Name
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Database Management Systems"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                    Branch
                  </label>
                  <select
                    name="branch"
                    value={form.branch}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select Branch</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="EE">EE</option>
                    <option value="ME">ME</option>
                    <option value="CE">CE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                    Semester
                  </label>
                  <select
                    name="semester"
                    value={form.semester}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select Semester</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={String(sem)}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                  Short Description (Optional)
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Topics covered, exam tips, or professor name..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0f291e] mb-1.5">
                  Notes File (PDF / DOC)
                </label>
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#a6dec1] bg-gradient-to-br from-[#f6fcf9] to-[#eef9f7] px-4 py-7 text-center hover:border-[#00894c] transition-colors cursor-pointer">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3f6ec] text-[#00894c]">
                    <Upload className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-2.5 text-sm font-bold text-[#0f291e] break-all max-w-full px-2">
                    {form.fileName || 'Click to choose a file'}
                  </span>
                  <span className="mt-0.5 text-xs text-[#5c7d6e]">
                    PDF, DOC, or DOCX supported
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-xl bg-gradient-to-r from-[#00894c] to-[#0d9488] py-3 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(0,137,76,0.5)] hover:brightness-105 transition-all cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <RotateCcw className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Upload className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{loading ? 'Uploading...' : 'Submit for Admin Approval'}</span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
