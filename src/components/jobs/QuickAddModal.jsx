// import { useState } from "react";
// import { motion } from "framer-motion";
// import { X, Plus } from "lucide-react";
// import { addApplication } from "../../services/applications";
// import { useAuth } from "../../context/AuthContext";
// import toast from "react-hot-toast";

// const STAGES = ["Applied", "Interested", "Screening", "Interview"];
// const RESUME_VERSIONS = ["Default", "Resume v1", "Resume v2", "Resume v3"];

// export default function QuickAddModal({ job, onClose, onAdded }) {
//   const { user } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [form, setForm] = useState({
//     stage: "Applied",
//     resume_version: "Default",
//     notes: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const newApp = await addApplication({
//         company: job.company,
//         role: job.title,
//         platform: job.platform,
//         location: job.location,
//         job_url: job.url,
//         stage: form.stage,
//         resume_version: form.resume_version,
//         notes: form.notes,
//         salary: job.salary || "",
//         user_id: user.uid,
//       });
//       toast.success("Added to your board! 🎉");
//       onAdded?.(newApp);
//       onClose();
//     } catch {
//       toast.error("Failed to add to board");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm
//       flex items-center justify-center z-50 p-4">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         className="bg-card border border-border rounded-2xl
//           w-full max-w-md"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between p-5
//           border-b border-border">
//           <div>
//             <h2 className="font-syne font-bold text-lg">
//               Add to Board
//             </h2>
//             <p className="text-muted text-xs mt-0.5">
//               {job.title} at {job.company}
//             </p>
//           </div>
//           <button onClick={onClose}
//             className="w-8 h-8 rounded-lg bg-surface border border-border
//               flex items-center justify-center text-muted
//               hover:text-white transition-colors">
//             <X size={16} />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="p-5 space-y-4">

//           {/* Job preview */}
//           <div className="bg-surface border border-border rounded-xl p-3">
//             <p className="text-sm font-semibold">{job.title}</p>
//             <p className="text-xs text-muted mt-0.5">
//               {job.company} · {job.location} · {job.platform}
//             </p>
//           </div>

//           {/* Stage */}
//           <div>
//             <label className="text-xs font-semibold text-muted
//               uppercase tracking-wider mb-2 block">
//               Stage
//             </label>
//             <select
//               value={form.stage}
//               onChange={(e) =>
//                 setForm({ ...form, stage: e.target.value })}
//               className="w-full bg-surface border border-border
//                 rounded-xl py-2.5 px-3 text-sm outline-none
//                 focus:border-accent transition-colors"
//             >
//               {STAGES.map((s) => (
//                 <option key={s} value={s}>{s}</option>
//               ))}
//             </select>
//           </div>

//           {/* Resume Version */}
//           <div>
//             <label className="text-xs font-semibold text-muted
//               uppercase tracking-wider mb-2 block">
//               Resume Version
//             </label>
//             <select
//               value={form.resume_version}
//               onChange={(e) =>
//                 setForm({ ...form, resume_version: e.target.value })}
//               className="w-full bg-surface border border-border
//                 rounded-xl py-2.5 px-3 text-sm outline-none
//                 focus:border-accent transition-colors"
//             >
//               {RESUME_VERSIONS.map((r) => (
//                 <option key={r} value={r}>{r}</option>
//               ))}
//             </select>
//           </div>

//           {/* Notes */}
//           <div>
//             <label className="text-xs font-semibold text-muted
//               uppercase tracking-wider mb-2 block">
//               Notes
//             </label>
//             <textarea
//               value={form.notes}
//               onChange={(e) =>
//                 setForm({ ...form, notes: e.target.value })}
//               placeholder="Any notes about this job..."
//               rows={2}
//               className="w-full bg-surface border border-border
//                 rounded-xl py-2.5 px-3 text-sm outline-none
//                 focus:border-accent transition-colors
//                 placeholder:text-muted resize-none"
//             />
//           </div>

//           {/* Buttons */}
//           <div className="flex gap-3 pt-1">
//             <button type="button" onClick={onClose}
//               className="flex-1 py-2.5 rounded-xl border border-border
//                 text-sm font-semibold text-muted hover:text-white
//                 hover:border-accent/30 transition-all">
//               Cancel
//             </button>
//             <button type="submit" disabled={loading}
//               className="flex-1 py-2.5 rounded-xl bg-accent
//                 hover:bg-accent/90 text-white text-sm font-semibold
//                 flex items-center justify-center gap-2
//                 transition-all disabled:opacity-50
//                 shadow-lg shadow-accent/20">
//               {loading ? (
//                 <div className="w-4 h-4 border-2 border-white/30
//                   border-t-white rounded-full animate-spin" />
//               ) : (
//                 <><Plus size={14} /> Save to Board</>
//               )}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   );
// }




import { useState } from "react";
import { motion } from "framer-motion";
import { X, Plus } from "lucide-react";
import { addApplication } from "../../services/applications";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
// import "./QuickAddModal.css";

const STAGES = ["Applied", "Interested", "Screening", "Interview"];
const RESUME_VERSIONS = ["Default", "Resume v1", "Resume v2", "Resume v3"];

export default function QuickAddModal({ job, onClose, onAdded }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    stage: "Applied",
    resume_version: "Default",
    notes: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newApp = await addApplication({
        company: job.company,
        role: job.title,
        platform: job.platform,
        location: job.location,
        job_url: job.url,
        stage: form.stage,
        resume_version: form.resume_version,
        notes: form.notes,
        salary: job.salary || "",
        user_id: user.uid,
      });

      toast.success("Added to your board! 🎉");
      onAdded?.(newApp);
      onClose();

    } catch {
      toast.error("Failed to add to board");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="modal-card"
      >
        {/* Header */}

        <div className="modal-header">

          <div>
            <h2 className="modal-title">
              Add to Board
            </h2>

            <p className="modal-subtitle">
              {job.title} at {job.company}
            </p>
          </div>

          <button
            onClick={onClose}
            className="close-btn"
          >
            <X size={16} />
          </button>

        </div>

        <form onSubmit={handleSubmit} className="modal-form">

          {/* Job preview */}

          <div className="job-preview">

            <p className="job-title">
              {job.title}
            </p>

            <p className="job-meta">
              {job.company} · {job.location} · {job.platform}
            </p>

          </div>

          {/* Stage */}

          <div className="form-group">

            <label className="form-label">
              Stage
            </label>

            <select
              value={form.stage}
              onChange={(e) =>
                setForm({ ...form, stage: e.target.value })
              }
              className="form-select"
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

          </div>

          {/* Resume Version */}

          <div className="form-group">

            <label className="form-label">
              Resume Version
            </label>

            <select
              value={form.resume_version}
              onChange={(e) =>
                setForm({ ...form, resume_version: e.target.value })
              }
              className="form-select"
            >
              {RESUME_VERSIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

          </div>

          {/* Notes */}

          <div className="form-group">

            <label className="form-label">
              Notes
            </label>

            <textarea
              value={form.notes}
              onChange={(e) =>
                setForm({ ...form, notes: e.target.value })
              }
              placeholder="Any notes about this job..."
              rows={2}
              className="form-textarea"
            />

          </div>

          {/* Buttons */}

          <div className="modal-buttons">

            <button
              type="button"
              onClick={onClose}
              className="btn-cancel"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="btn-save"
            >
              {loading ? (
                <div className="spinner"></div>
              ) : (
                <>
                  <Plus size={14} />
                  Save to Board
                </>
              )}
            </button>

          </div>

        </form>
      </motion.div>
    </div>
  );
}