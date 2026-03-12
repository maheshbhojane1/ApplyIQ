import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy }
  from "@dnd-kit/sortable";
import JobCard from "./JobCard";
import { Plus } from "lucide-react";

const COLUMN_STYLES = {
  Applied:   { dot: "bg-blue-400",   border: "border-t-blue-400/50" },
  Screening: { dot: "bg-yellow-400", border: "border-t-yellow-400/50" },
  Interview: { dot: "bg-accent",     border: "border-t-accent/50" },
  Offer:     { dot: "bg-accent3",    border: "border-t-accent3/50" },
  Rejected:  { dot: "bg-accent2",    border: "border-t-accent2/50" },
};

export default function KanbanColumn({
  stage, applications,
  onDelete, onEdit, onUpdate, onAddClick
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const style = COLUMN_STYLES[stage] || COLUMN_STYLES.Applied;

  return (
    <div className="flex flex-col min-w-[280px] max-w-[280px]">

      {/* Column Header */}
      <div className={`bg-card border border-border border-t-2
        ${style.border} rounded-xl p-3 mb-3`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${style.dot}`} />
            <span className="text-sm font-semibold">{stage}</span>
            <span className="text-xs bg-surface border border-border
              px-1.5 py-0.5 rounded-full text-muted font-medium">
              {applications.length}
            </span>
          </div>
          <button
            onClick={onAddClick}
            className="w-6 h-6 rounded-lg flex items-center justify-center
              text-muted hover:text-accent hover:bg-accent/10
              transition-all"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={setNodeRef}
        className={`flex-1 flex flex-col gap-2 min-h-[200px]
          rounded-xl p-2 transition-colors
          ${isOver ? "bg-accent/5 border border-accent/20 border-dashed" : ""}`}
      >
        <SortableContext
          items={applications.map(a => a.id)}
          strategy={verticalListSortingStrategy}
        >
          {applications.map(app => (
            <JobCard
              key={app.id}
              app={app}
              onDelete={onDelete}
              onEdit={onEdit}
              onUpdate={onUpdate}
            />
          ))}
        </SortableContext>

        {/* Empty state */}
        {applications.length === 0 && !isOver && (
          <div className="flex-1 flex flex-col items-center
            justify-center py-8 text-center border border-dashed
            border-border rounded-xl">
            <p className="text-xs text-muted">Drop jobs here</p>
          </div>
        )}
      </div>
    </div>
  );
}