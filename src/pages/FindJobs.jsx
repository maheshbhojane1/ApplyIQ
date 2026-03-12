import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import JobListCard from "../components/jobs/JobListCard";
import PlatformLinks from "../components/jobs/PlatformLinks";
import QuickAddModal from "../components/jobs/QuickAddModal";
import { fetchAllJobs } from "../services/jobs";
import { motion } from "framer-motion";
import {
  Search, Loader2, RefreshCw,
  Globe, Zap
} from "lucide-react";

const JOB_TYPES = ["All", "Full-time", "Part-time",
  "Contract", "Internship", "Remote"];

export default function FindJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const loadJobs = useCallback(async (searchTerm) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const data = await fetchAllJobs(searchTerm);
      setJobs(data);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search);
    loadJobs(search);
  };

  // Filter jobs by type
  const filtered = filter === "All"
    ? jobs
    : jobs.filter((j) =>
        j.type?.toLowerCase().includes(filter.toLowerCase()) ||
        (filter === "Remote" &&
          j.location?.toLowerCase().includes("remote"))
      );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h2 className="font-syne font-black text-2xl mb-1">
            Find Jobs
          </h2>
          <p className="text-muted text-sm">
            Search across top platforms and add directly to your board
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch}>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4
                top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search roles, skills, companies... e.g. React Developer"
                className="w-full bg-card border border-border rounded-xl
                  py-3.5 pl-11 pr-4 text-sm outline-none
                  focus:border-accent transition-colors
                  placeholder:text-muted"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 bg-accent hover:bg-accent/90 text-white
                font-semibold rounded-xl text-sm transition-all
                disabled:opacity-50 flex items-center gap-2
                shadow-lg shadow-accent/20 whitespace-nowrap"
            >
              {loading
                ? <Loader2 size={16} className="animate-spin" />
                : <Zap size={16} />
              }
              Search Jobs
            </button>
          </div>
        </form>

        {/* Filter Chips */}
        <div className="flex gap-2 flex-wrap">
          {JOB_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold
                border transition-all
                ${filter === type
                  ? "bg-accent text-white border-accent shadow-lg shadow-accent/20"
                  : "bg-card border-border text-muted hover:border-accent/40 hover:text-white"
                }`}
            >
              {type}
            </button>
          ))}
          {jobs.length > 0 && (
            <span className="ml-auto text-xs text-muted self-center">
              {filtered.length} jobs found
            </span>
          )}
        </div>

        {/* Platform Links Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Globe size={14} className="text-accent" />
            <h3 className="text-sm font-semibold">
              Browse by Platform
            </h3>
            <span className="text-xs text-muted">
              — Opens in new tab with your search
            </span>
          </div>
          <PlatformLinks searchQuery={query || "frontend developer"} />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted font-medium px-2">
            {hasSearched ? "Search Results" : "Featured Remote Jobs"}
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Load featured on mount */}
        {!hasSearched && (
          <div className="text-center py-4">
            <button
              onClick={() => loadJobs("developer")}
              className="flex items-center gap-2 mx-auto text-sm
                text-accent hover:text-accent/80 font-semibold
                transition-colors"
            >
              <RefreshCw size={14} />
              Load featured jobs
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card border border-border
                rounded-2xl p-5 animate-pulse">
                <div className="flex gap-3 mb-4">
                  <div className="w-10 h-10 bg-surface rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-surface rounded w-3/4" />
                    <div className="h-3 bg-surface rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-surface rounded w-full" />
                  <div className="h-3 bg-surface rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Jobs Grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((job, i) => (
              <JobListCard
                key={job.id}
                job={job}
                index={i}
                onAddToBoard={(job) => setSelectedJob(job)}
              />
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && hasSearched && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-4xl mb-4">🔍</div>
            <p className="font-syne font-bold text-lg mb-2">
              No jobs found
            </p>
            <p className="text-muted text-sm mb-6">
              Try a different search term or browse platforms above
            </p>
            <button
              onClick={() => {
                setSearch("");
                setJobs([]);
                setHasSearched(false);
              }}
              className="text-sm text-accent hover:underline"
            >
              Clear search
            </button>
          </motion.div>
        )}

      </div>

      {/* Quick Add Modal */}
      {selectedJob && (
        <QuickAddModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onAdded={() => setSelectedJob(null)}
        />
      )}
    </DashboardLayout>
  );
}