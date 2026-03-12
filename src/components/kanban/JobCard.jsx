import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import {
  ExternalLink, Star, MoreVertical,
  Trash2, Edit, Clock
} from "lucide-react";
import { deleteApplication, toggleStar } from "../../services/applications";
import toast from "react-hot-toast";

const PLATFORM_COLORS = {
  LinkedIn:    "bg-blue-500/10 text-blue-400",
  Naukri:      "bg-orange-500/10 text-orange-400",
  Internshala: "bg-green-500/10 text-green-400",
  Indeed:      "bg-purple-500/10 text-purple-400",
  Wellfound:   "bg-pink-500/10 text-pink-400",
  Default:     "bg-accent/10 text-accent",
};

export default function JobCard({ app, onDelete, onEdit, onUpdate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [starring, setStarring] = useState(false);

  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging
  } = useSortable({ id: app.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const handleDelete = async () => {
    try {
      await deleteApplication(app.id);
      onDelete(app.id);
      toast.success("Application removed");
    } catch {
      toast.error("Failed to delete");
    }
    setMenuOpen(false);
  };

  const handleStar = async (e) => {
    e.stopPropagation();
    setStarring(true);
    try {
      const updated = await toggleStar(app.id, !app.is_starred);
      onUpdate(updated);
    } catch {
      toast.error("Failed to update");
    } finally {
      setStarring(false);
    }
  };

  const platformColor =
    PLATFORM_COLORS[app.platform] || PLATFORM_COLORS.Default;

  const isOverdue = app.follow_up_date &&
    new Date(app.follow_up_date) < new Date();

  const daysAgo = () => {
    const days = Math.floor(
      (new Date() - new Date(app.applied_date)) / (1000 * 60 * 60 * 24)
    );
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-surface border border-border rounded-xl p-4
        cursor-grab active:cursor-grabbing group
        hover:border-accent/40 transition-all hover:-translate-y-0.5
        relative"
      {...attributes}
      {...listeners}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted mb-0.5 truncate">
            {app.company}
          </p>
          <p className="text-sm font-semibold leading-tight truncate">
            {app.role}
          </p>
        </div>

        <div className="flex items-center gap-1 ml-2">
          {/* Star */}
          <button
            onClick={handleStar}
            onPointerDown={(e) => e.stopPropagation()}
            className={`w-6 h-6 flex items-center justify-center
              rounded-md transition-all
              ${app.is_starred
                ? "text-yellow-400"
                : "text-muted opacity-0 group-hover:opacity-100"
              }`}
          >
            <Star
              size={13}
              fill={app.is_starred ? "currentColor" : "none"}
            />
          </button>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(!menuOpen);
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="w-6 h-6 flex items-center justify-center
                rounded-md text-muted opacity-0 group-hover:opacity-100
                hover:text-white hover:bg-card transition-all"
            >
              <MoreVertical size={13} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-7 bg-card border
                border-border rounded-xl shadow-xl z-20 py-1 w-36"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(app);
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2
                    text-xs hover:bg-surface transition-colors"
                >
                  <Edit size={12} /> Edit
                </button>
                
                {app.job_url && (
                  
                    <a href={app.job_url}
                    target="_blank"
                    rel="noreferrer"
                    onPointerDown={(e) => e.stopPropagation()}
                    className="w-full flex items-center gap-2 px-3 py-2
                      text-xs hover:bg-surface transition-colors"
                  >
                    <ExternalLink size={12} /> View Job
                  </a>
                )}
                <button
                  onClick={handleDelete}
                  className="w-full flex items-center gap-2 px-3 py-2
                    text-xs text-accent2 hover:bg-accent2/10
                    transition-colors"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`text-xs px-2 py-0.5 rounded-full
          font-medium ${platformColor}`}>
          {app.platform}
        </span>
        {app.resume_version && app.resume_version !== "Default" && (
          <span className="text-xs px-2 py-0.5 rounded-full
            bg-surface border border-border text-muted">
            {app.resume_version}
          </span>
        )}
        {app.salary && (
          <span className="text-xs px-2 py-0.5 rounded-full
            bg-accent3/10 text-accent3 border border-accent3/20">
            {app.salary}
          </span>
        )}
      </div>

      {/* Bottom */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted flex items-center gap-1">
          <Clock size={10} />
          {daysAgo()}
        </span>
        {isOverdue && (
          <span className="text-xs text-accent2 font-semibold
            flex items-center gap-1">
            🔴 Follow up
          </span>
        )}
      </div>
    </div>
  );
}