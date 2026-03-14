// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ExternalLink, Plus, MapPin,
//   Clock, Building2, Check
// } from "lucide-react";

// const PLATFORM_STYLES = {
//   Remotive:   { bg: "bg-green-500/10",  text: "text-green-400",  border: "border-green-500/20"  },
//   "The Muse": { bg: "bg-pink-500/10",   text: "text-pink-400",   border: "border-pink-500/20"   },
//   Adzuna:     { bg: "bg-blue-500/10",   text: "text-blue-400",   border: "border-blue-500/20"   },
//   LinkedIn:   { bg: "bg-blue-600/10",   text: "text-blue-300",   border: "border-blue-600/20"   },
//   Naukri:     { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
//   Internshala:{ bg: "bg-teal-500/10",   text: "text-teal-400",   border: "border-teal-500/20"   },
// };

// function timeAgo(dateStr) {
//   if (!dateStr) return "Recently";
//   const days = Math.floor(
//     (new Date() - new Date(dateStr)) / (1000 * 60 * 60 * 24)
//   );
//   if (days === 0) return "Today";
//   if (days === 1) return "1 day ago";
//   if (days < 30) return `${days} days ago`;
//   return "1 month ago";
// }

// export default function JobListCard({ job, onAddToBoard, index }) {
//   const [added, setAdded] = useState(false);
//   const style = PLATFORM_STYLES[job.platform] || PLATFORM_STYLES.Remotive;

//   const handleAdd = () => {
//     onAddToBoard(job);
//     setAdded(true);
//     setTimeout(() => setAdded(false), 2000);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 16 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: index * 0.05 }}
//       className="bg-card border border-border rounded-2xl p-5
//         hover:border-accent/40 transition-all hover:-translate-y-1 group"
//     >
//       {/* Top */}
//       <div className="flex items-start justify-between gap-3 mb-3">
//         <div className="flex items-center gap-3">
//           {/* Logo / Initial */}
//           <div className="w-10 h-10 rounded-xl bg-surface border
//             border-border flex items-center justify-center
//             text-sm font-bold text-accent overflow-hidden flex-shrink-0">
//             {job.logo ? (
//               <img
//                 src={job.logo}
//                 alt={job.company}
//                 className="w-full h-full object-contain p-1"
//                 onError={(e) => {
//                   e.target.style.display = "none";
//                   e.target.nextSibling.style.display = "flex";
//                 }}
//               />
//             ) : null}
//             <span>{job.company?.[0]?.toUpperCase()}</span>
//           </div>

//           <div>
//             <h3 className="font-semibold text-sm leading-tight
//               group-hover:text-accent transition-colors">
//               {job.title}
//             </h3>
//             <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
//               <Building2 size={10} />
//               {job.company}
//             </p>
//           </div>
//         </div>

//         {/* Platform badge */}
//         <span className={`text-xs font-semibold px-2.5 py-1
//           rounded-full border flex-shrink-0
//           ${style.bg} ${style.text} ${style.border}`}>
//           {job.platform}
//         </span>
//       </div>

//       {/* Meta */}
//       <div className="flex flex-wrap gap-2 mb-4">
//         <span className="text-xs text-muted flex items-center gap-1">
//           <MapPin size={10} /> {job.location}
//         </span>
//         <span className="text-border">·</span>
//         <span className="text-xs text-muted flex items-center gap-1">
//           <Clock size={10} /> {timeAgo(job.posted)}
//         </span>
//         {job.type && (
//           <>
//             <span className="text-border">·</span>
//             <span className="text-xs bg-surface border border-border
//               px-2 py-0.5 rounded-full text-muted">
//               {job.type}
//             </span>
//           </>
//         )}
//         {job.salary && (
//           <>
//             <span className="text-border">·</span>
//             <span className="text-xs text-accent3 font-medium">
//               {job.salary}
//             </span>
//           </>
//         )}
//       </div>

//       {/* Tags */}
//       {job.tags?.length > 0 && (
//         <div className="flex flex-wrap gap-1.5 mb-4">
//           {job.tags.slice(0, 3).map((tag, i) => (
//             <span key={i} className="text-xs bg-accent/10
//               text-accent border border-accent/20
//               px-2 py-0.5 rounded-full">
//               {tag}
//             </span>
//           ))}
//         </div>
//       )}

//       {/* Actions */}
//       <div className="flex gap-2">
        
//           href={job.url}
//           target="_blank"
//           rel="noreferrer"
//           className="flex-1 flex items-center justify-center gap-1.5
//             border border-border rounded-xl py-2 text-xs font-semibold
//             text-muted hover:text-white hover:border-accent/40
//             transition-all"
//         <a>
//           <ExternalLink size={12} />
//           View Job
//         </a>
//         <button
//           onClick={handleAdd}
//           className={`flex-1 flex items-center justify-center gap-1.5
//             rounded-xl py-2 text-xs font-semibold transition-all
//             ${added
//               ? "bg-accent3/20 text-accent3 border border-accent3/30"
//               : "bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20"
//             }`}
//         >
//           {added ? (
//             <><Check size={12} /> Added!</>
//           ) : (
//             <><Plus size={12} /> Add to Board</>
//           )}
//         </button>
//       </div>
//     </motion.div>
//   );
// }





import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink, Plus, MapPin,
  Clock, Building2, Check
} from "lucide-react";
// import "./JobListCard.css";

const PLATFORM_CLASS = {
  Remotive: "platform-remotive",
  "The Muse": "platform-muse",
  Adzuna: "platform-adzuna",
  LinkedIn: "platform-linkedin",
  Naukri: "platform-naukri",
  Internshala: "platform-internshala",
};

function timeAgo(dateStr) {
  if (!dateStr) return "Recently";
  const days = Math.floor(
    (new Date() - new Date(dateStr)) / (1000 * 60 * 60 * 24)
  );
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  return "1 month ago";
}

export default function JobListCard({ job, onAddToBoard, index }) {
  const [added, setAdded] = useState(false);

  const platformClass =
    PLATFORM_CLASS[job.platform] || "platform-remotive";

  const handleAdd = () => {
    onAddToBoard(job);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="job-card"
    >

      {/* Top */}
      <div className="job-card-top">

        <div className="job-company">

          <div className="job-logo">
            {job.logo ? (
              <img src={job.logo} alt={job.company} />
            ) : null}

            <span>{job.company?.[0]?.toUpperCase()}</span>
          </div>

          <div>
            <h3 className="job-title">{job.title}</h3>

            <p className="job-company-name">
              <Building2 size={10} /> {job.company}
            </p>
          </div>

        </div>

        <span className={`platform-badge ${platformClass}`}>
          {job.platform}
        </span>

      </div>

      {/* Meta */}
      <div className="job-meta">

        <span className="meta-item">
          <MapPin size={10} /> {job.location}
        </span>

        <span className="meta-divider">·</span>

        <span className="meta-item">
          <Clock size={10} /> {timeAgo(job.posted)}
        </span>

        {job.type && (
          <>
            <span className="meta-divider">·</span>
            <span className="job-type">{job.type}</span>
          </>
        )}

        {job.salary && (
          <>
            <span className="meta-divider">·</span>
            <span className="job-salary">{job.salary}</span>
          </>
        )}

      </div>

      {/* Tags */}
      {job.tags?.length > 0 && (
        <div className="job-tags">
          {job.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="job-tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="job-actions">

        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="view-job-btn"
        >
          <ExternalLink size={12} />
          View Job
        </a>

        <button
          onClick={handleAdd}
          className={added ? "add-btn added" : "add-btn"}
        >
          {added ? (
            <>
              <Check size={12} /> Added!
            </>
          ) : (
            <>
              <Plus size={12} /> Add to Board
            </>
          )}
        </button>

      </div>

    </motion.div>
  );
}