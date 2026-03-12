import { useState, useEffect } from "react";
import {
  DndContext, DragOverlay, closestCorners,
  PointerSensor, useSensor, useSensors
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { motion } from "framer-motion";
import DashboardLayout from "../components/layout/DashboardLayout";
import KanbanColumn from "../components/kanban/KanbanColumn";
import AddApplicationModal from "../components/kanban/AddApplicationModal";
import JobCard from "../components/kanban/JobCard";
import {
  getApplications, updateStage
} from "../services/applications";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { LayoutGrid, List, Filter, Search } from "lucide-react";

const STAGES = ["Applied", "Screening", "Interview", "Offer", "Rejected"];

export default function Board() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [activeApp, setActiveApp] = useState(null);
  const [search, setSearch] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }
    })
  );

  // Load applications
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getApplications(user.uid);
        setApplications(data);
      } catch {
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  // Filter by search
  const filtered = applications.filter(app =>
    app.company.toLowerCase().includes(search.toLowerCase()) ||
    app.role.toLowerCase().includes(search.toLowerCase())
  );

  // Group by stage
  const byStage = (stage) =>
    filtered.filter(app => app.stage === stage);

  // Drag start
  const handleDragStart = ({ active }) => {
    const app = applications.find(a => a.id === active.id);
    setActiveApp(app);
  };

  // Drag end
  const handleDragEnd = async ({ active, over }) => {
    setActiveApp(null);
    if (!over) return;

    const activeApp = applications.find(a => a.id === active.id);
    const newStage = STAGES.includes(over.id)
      ? over.id
      : applications.find(a => a.id === over.id)?.stage;

    if (!newStage || activeApp.stage === newStage) return;

    // Optimistic update
    setApplications(prev =>
      prev.map(a => a.id === active.id
        ? { ...a, stage: newStage }
        : a
      )
    );

    try {
      await updateStage(active.id, newStage);
      toast.success(`Moved to ${newStage}`);
    } catch {
      toast.error("Failed to update stage");
      // Revert
      setApplications(prev =>
        prev.map(a => a.id === active.id
          ? { ...a, stage: activeApp.stage }
          : a
        )
      );
    }
  };

  const handleAdded = (newApp) => {
    setApplications(prev => [newApp, ...prev]);
  };

  const handleDelete = (id) => {
    setApplications(prev => prev.filter(a => a.id !== id));
  };

  const handleUpdate = (updated) => {
    setApplications(prev =>
      prev.map(a => a.id === updated.id ? updated : a)
    );
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-border
            border-t-accent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-4">

        {/* Top Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3
                top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applications..."
                className="bg-card border border-border rounded-xl
                  py-2 pl-9 pr-4 text-sm outline-none
                  focus:border-accent transition-colors
                  placeholder:text-muted w-56"
              />
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="font-semibold text-white">
                {applications.length}
              </span>
              total
              <span className="text-border">·</span>
              <span className="font-semibold text-accent3">
                {byStage("Offer").length}
              </span>
              offers
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 overflow-x-auto pb-4">
            {STAGES.map(stage => (
              <KanbanColumn
                key={stage}
                stage={stage}
                applications={byStage(stage)}
                onDelete={handleDelete}
                onEdit={(app) => {
                  setEditingApp(app);
                  setShowModal(true);
                }}
                onUpdate={handleUpdate}
                onAddClick={() => setShowModal(true)}
              />
            ))}
          </div>

          {/* Drag Overlay */}
          <DragOverlay>
            {activeApp && (
              <div className="rotate-3 scale-105 opacity-90">
                <JobCard
                  app={activeApp}
                  onDelete={() => {}}
                  onEdit={() => {}}
                  onUpdate={() => {}}
                />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Modal */}
      {showModal && (
        <AddApplicationModal
          onClose={() => {
            setShowModal(false);
            setEditingApp(null);
          }}
          onAdded={handleAdded}
        />
      )}
    </DashboardLayout>
  );
}