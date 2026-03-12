// import { X } from "lucide-react";
// import { motion } from "framer-motion";

// export default function AddApplicationModal({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black/60 backdrop-blur-sm
//       flex items-center justify-center z-50 p-4">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         animate={{ opacity: 1, scale: 1 }}
//         exit={{ opacity: 0, scale: 0.95 }}
//         className="bg-card border border-border rounded-2xl
//           p-6 w-full max-w-md"
//       >
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="font-syne font-bold text-xl">
//             Add Application
//           </h2>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-lg bg-surface border border-border
//               flex items-center justify-center text-muted
//               hover:text-white transition-colors"
//           >
//             <X size={16} />
//           </button>
//         </div>
//         <p className="text-muted text-sm">
//           Full form coming in Step 4 — Kanban Board 🚀
//         </p>
//         <button
//           onClick={onClose}
//           className="mt-6 w-full bg-accent hover:bg-accent/90
//             text-white font-semibold rounded-xl py-3 text-sm
//             transition-all"
//         >
//           Got it!
//         </button>
//       </motion.div>
//     </div>
//   );
// }

import { useState } from "react";
import { motion } from "framer-motion";
import { X, Briefcase, Link, MapPin,
  FileText, DollarSign, User, Calendar } from "lucide-react";
import { addApplication } from "../../services/applications";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const PLATFORMS = [
  "LinkedIn", "Naukri", "Internshala",
  "Indeed", "Wellfound", "Company Website",
  "Referral", "Other"
];

const STAGES = [
  "Applied", "Screening", "Interview", "Offer", "Rejected"
];

const RESUME_VERSIONS = [
  "Default", "Resume v1", "Resume v2", "Resume v3"
];

export default function AddApplicationModal({ onClose, onAdded }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    company: "",
    role: "",
    platform: "LinkedIn",
    location: "",
    job_url: "",
    stage: "Applied",
    resume_version: "Default",
    salary: "",
    notes: "",
    contact_name: "",
    contact_email: "",
    follow_up_date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company || !form.role) {
      toast.error("Company and role are required");
      return;
    }
    setLoading(true);
    try {
      const newApp = await addApplication({
        ...form,
        user_id: user.uid,
        follow_up_date: form.follow_up_date || null,
      });
      toast.success("Application added! 🎉");
      onAdded?.(newApp);
      onClose();
    } catch (err) {
      toast.error("Failed to add application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm
      flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl
          w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6
          border-b border-border sticky top-0 bg-card z-10">
          <div>
            <h2 className="font-syne font-bold text-xl">
              Add Application
            </h2>
            <p className="text-muted text-xs mt-0.5">
              Track a new job application
            </p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-lg bg-surface border border-border
              flex items-center justify-center text-muted
              hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Company + Role */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Company *
              </label>
              <div className="relative">
                <Briefcase size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  required
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    placeholder:text-muted"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Role *
              </label>
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Frontend Intern"
                required
                className="w-full bg-surface border border-border
                  rounded-xl py-2.5 px-3 text-sm outline-none
                  focus:border-accent transition-colors
                  placeholder:text-muted"
              />
            </div>
          </div>

          {/* Platform + Stage */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Platform
              </label>
              <select
                name="platform"
                value={form.platform}
                onChange={handleChange}
                className="w-full bg-surface border border-border
                  rounded-xl py-2.5 px-3 text-sm outline-none
                  focus:border-accent transition-colors"
              >
                {PLATFORMS.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Stage
              </label>
              <select
                name="stage"
                value={form.stage}
                onChange={handleChange}
                className="w-full bg-surface border border-border
                  rounded-xl py-2.5 px-3 text-sm outline-none
                  focus:border-accent transition-colors"
              >
                {STAGES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Location + Job URL */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Location
              </label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Pune, Remote"
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    placeholder:text-muted"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Job URL
              </label>
              <div className="relative">
                <Link size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="job_url"
                  value={form.job_url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    placeholder:text-muted"
                />
              </div>
            </div>
          </div>

          {/* Resume + Salary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Resume Version
              </label>
              <div className="relative">
                <FileText size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <select
                  name="resume_version"
                  value={form.resume_version}
                  onChange={handleChange}
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors"
                >
                  {RESUME_VERSIONS.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Salary / Stipend
              </label>
              <div className="relative">
                <DollarSign size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="e.g. ₹15,000/month"
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    placeholder:text-muted"
                />
              </div>
            </div>
          </div>

          {/* Contact + Follow up */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Contact Person
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="contact_name"
                  value={form.contact_name}
                  onChange={handleChange}
                  placeholder="HR name"
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    placeholder:text-muted"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted
                uppercase tracking-wider mb-2 block">
                Follow-up Date
              </label>
              <div className="relative">
                <Calendar size={14} className="absolute left-3
                  top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="date"
                  name="follow_up_date"
                  value={form.follow_up_date}
                  onChange={handleChange}
                  className="w-full bg-surface border border-border
                    rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none
                    focus:border-accent transition-colors
                    [color-scheme:dark]"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-semibold text-muted
              uppercase tracking-wider mb-2 block">
              Notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any extra details about this application..."
              rows={3}
              className="w-full bg-surface border border-border
                rounded-xl py-2.5 px-3 text-sm outline-none
                focus:border-accent transition-colors
                placeholder:text-muted resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-border
                text-sm font-semibold text-muted hover:text-white
                hover:border-accent/30 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-xl bg-accent
                hover:bg-accent/90 text-white text-sm font-semibold
                transition-all disabled:opacity-50
                shadow-lg shadow-accent/20">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30
                    border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : "Add Application ✓"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}