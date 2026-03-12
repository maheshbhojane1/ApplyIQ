// import DashboardLayout from "../components/layout/DashboardLayout";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import {
//   Briefcase, TrendingUp,
//   Calendar, Trophy,
//   Clock, ArrowUpRight
// } from "lucide-react";

// // Stat Card
// function StatCard({ icon: Icon, label, value, trend, color, delay }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay }}
//       className="bg-card border border-border rounded-2xl p-5
//         hover:border-accent/30 transition-all hover:-translate-y-1 group"
//     >
//       <div className="flex items-start justify-between mb-4">
//         <div className={`w-10 h-10 rounded-xl flex items-center
//           justify-center ${color}`}>
//           <Icon size={18} />
//         </div>
//         {trend && (
//           <span className="text-xs text-accent3 font-semibold
//             flex items-center gap-1">
//             <ArrowUpRight size={12} />
//             {trend}
//           </span>
//         )}
//       </div>
//       <p className="font-syne font-black text-3xl mb-1">{value}</p>
//       <p className="text-muted text-sm">{label}</p>
//     </motion.div>
//   );
// }

// // Follow-up item
// function FollowUpItem({ company, role, daysAgo, urgent }) {
//   return (
//     <div className="flex items-center justify-between py-3
//       border-b border-border last:border-0">
//       <div className="flex items-center gap-3">
//         <div className="w-8 h-8 rounded-lg bg-accent/10
//           border border-accent/20 flex items-center justify-center
//           text-accent font-bold text-xs">
//           {company[0]}
//         </div>
//         <div>
//           <p className="text-sm font-medium">{role}</p>
//           <p className="text-xs text-muted">{company}</p>
//         </div>
//       </div>
//       <span className={`text-xs font-semibold px-2.5 py-1 rounded-full
//         ${urgent
//           ? "bg-accent2/10 text-accent2 border border-accent2/20"
//           : "bg-accent/10 text-accent border border-accent/20"
//         }`}>
//         {daysAgo}
//       </span>
//     </div>
//   );
// }

// // Stage pill
// function StagePill({ stage }) {
//   const styles = {
//     Applied:   "bg-blue-500/10 text-blue-400 border-blue-500/20",
//     Screening: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
//     Interview: "bg-accent/10 text-accent border-accent/20",
//     Offer:     "bg-accent3/10 text-accent3 border-accent3/20",
//     Rejected:  "bg-accent2/10 text-accent2 border-accent2/20",
//   };
//   return (
//     <span className={`text-xs font-semibold px-2 py-0.5
//       rounded-full border ${styles[stage] || styles.Applied}`}>
//       {stage}
//     </span>
//   );
// }

// // Recent application item
// function RecentItem({ company, role, stage, platform }) {
//   return (
//     <div className="flex items-center justify-between py-3
//       border-b border-border last:border-0">
//       <div className="flex items-center gap-3">
//         <div className="w-8 h-8 rounded-lg bg-surface
//           border border-border flex items-center justify-center
//           text-muted font-bold text-xs">
//           {company[0]}
//         </div>
//         <div>
//           <p className="text-sm font-medium">{role}</p>
//           <p className="text-xs text-muted">{company} · {platform}</p>
//         </div>
//       </div>
//       <StagePill stage={stage} />
//     </div>
//   );
// }

// // Sample data
// const stats = [
//   {
//     icon: Briefcase, label: "Total Applications",
//     value: "0", trend: null,
//     color: "bg-blue-500/10 text-blue-400", delay: 0.1
//   },
//   {
//     icon: TrendingUp, label: "Response Rate",
//     value: "0%", trend: null,
//     color: "bg-accent3/10 text-accent3", delay: 0.2
//   },
//   {
//     icon: Calendar, label: "Interviews Scheduled",
//     value: "0", trend: null,
//     color: "bg-accent/10 text-accent", delay: 0.3
//   },
//   {
//     icon: Trophy, label: "Offers Received",
//     value: "0", trend: null,
//     color: "bg-yellow-500/10 text-yellow-400", delay: 0.4
//   },
// ];

// export default function Dashboard() {
//   return (
//     <DashboardLayout>
//       <div className="max-w-7xl mx-auto space-y-6">

//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {stats.map((s, i) => (
//             <StatCard key={i} {...s} />
//           ))}
//         </div>

//         {/* Main Content */}
//         <div className="grid lg:grid-cols-5 gap-6">

//           {/* Left — Follow ups */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="lg:col-span-2 bg-card border border-border
//               rounded-2xl p-5"
//           >
//             <div className="flex items-center justify-between mb-4">
//               <div className="flex items-center gap-2">
//                 <Clock size={16} className="text-accent2" />
//                 <h3 className="font-syne font-bold text-sm">
//                   Follow-ups Due
//                 </h3>
//               </div>
//               <span className="text-xs text-muted">Today</span>
//             </div>

//             {/* Empty state */}
//             <div className="flex flex-col items-center justify-center
//               py-8 text-center">
//               <div className="w-12 h-12 rounded-2xl bg-surface
//                 border border-border flex items-center justify-center
//                 text-2xl mb-3">
//                 🎉
//               </div>
//               <p className="text-sm font-medium mb-1">All caught up!</p>
//               <p className="text-xs text-muted">
//                 No follow-ups due today
//               </p>
//             </div>
//           </motion.div>

//           {/* Right — Recent Applications */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6 }}
//             className="lg:col-span-3 bg-card border border-border
//               rounded-2xl p-5"
//           >
//             <div className="flex items-center justify-between mb-4">
//               <div className="flex items-center gap-2">
//                 <Briefcase size={16} className="text-accent" />
//                 <h3 className="font-syne font-bold text-sm">
//                   Recent Applications
//                 </h3>
//               </div>
//               <a href="/board"
//                 className="text-xs text-accent hover:underline">
//                 View all →
//               </a>
//             </div>

//             {/* Empty state */}
//             <div className="flex flex-col items-center justify-center
//               py-8 text-center">
//               <div className="w-12 h-12 rounded-2xl bg-surface
//                 border border-border flex items-center justify-center
//                 text-2xl mb-3">
//                 📋
//               </div>
//               <p className="text-sm font-medium mb-1">
//                 No applications yet
//               </p>
//               <p className="text-xs text-muted mb-4">
//                 Start tracking by adding your first application
//               </p>
//               <a href="/board"
//                 className="text-xs bg-accent hover:bg-accent/90
//                 text-white font-semibold px-4 py-2 rounded-xl
//                 transition-all">
//                 Add First Application →
//               </a>
//             </div>
//           </motion.div>
//         </div>

//         {/* Getting Started Banner */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.7 }}
//           className="bg-gradient-to-r from-accent/10 to-purple-500/5
//             border border-accent/20 rounded-2xl p-6
//             flex items-center justify-between flex-wrap gap-4"
//         >
//           <div>
//             <h3 className="font-syne font-bold text-lg mb-1">
//               🚀 Ready to start your job search?
//             </h3>
//             <p className="text-muted text-sm">
//               Add your first application or search jobs
//               across top platforms.
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <a href="/find-jobs"
//               className="text-sm font-semibold px-4 py-2.5
//               border border-accent/40 text-accent rounded-xl
//               hover:bg-accent/10 transition-all">
//               Find Jobs
//             </a>
//             <a href="/board"
//               className="text-sm font-semibold px-4 py-2.5
//               bg-accent text-white rounded-xl
//               hover:bg-accent/90 transition-all">
//               Go to Board →
//             </a>
//           </div>
//         </motion.div>

//       </div>
//     </DashboardLayout>
//   );
// }



import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getAnalyticsData } from "../services/analytics";
import { getApplications } from "../services/applications";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Briefcase, TrendingUp, Calendar,
  Trophy, Clock, ArrowUpRight,
  Search, Plus
} from "lucide-react";

// ─── Stat Card ───────────────────────────────────────────
function StatCard({ icon: Icon, label, value, trend, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-2xl p-5
        hover:border-accent/30 transition-all hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center
          justify-center ${color}`}>
          <Icon size={18} />
        </div>
        {trend && (
          <span className="text-xs text-accent3 font-semibold
            flex items-center gap-1">
            <ArrowUpRight size={12} />
            {trend}
          </span>
        )}
      </div>
      <p className="font-syne font-black text-3xl mb-1">{value}</p>
      <p className="text-muted text-sm">{label}</p>
    </motion.div>
  );
}

// ─── Stage Pill ───────────────────────────────────────────
function StagePill({ stage }) {
  const styles = {
    Applied:   "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Screening: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Interview: "bg-accent/10 text-accent border-accent/20",
    Offer:     "bg-accent3/10 text-accent3 border-accent3/20",
    Rejected:  "bg-accent2/10 text-accent2 border-accent2/20",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1
      rounded-full border ${styles[stage] || styles.Applied}`}>
      {stage}
    </span>
  );
}

// ─── Follow Up Item ───────────────────────────────────────
function FollowUpItem({ app }) {
  const dueDate = new Date(app.follow_up_date);
  const today = new Date();
  const diffDays = Math.ceil(
    (dueDate - today) / (1000 * 60 * 60 * 24)
  );
  const isOverdue = diffDays < 0;
  const isDueToday = diffDays === 0;

  return (
    <div className="flex items-center justify-between py-3
      border-b border-border last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent/10
          border border-accent/20 flex items-center
          justify-center text-accent font-bold text-xs">
          {app.company?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-medium leading-tight">
            {app.role}
          </p>
          <p className="text-xs text-muted">{app.company}</p>
        </div>
      </div>
      <span className={`text-xs font-semibold px-2.5 py-1
        rounded-full border flex-shrink-0
        ${isOverdue
          ? "bg-accent2/10 text-accent2 border-accent2/20"
          : isDueToday
          ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
          : "bg-accent/10 text-accent border-accent/20"
        }`}>
        {isOverdue
          ? `${Math.abs(diffDays)}d overdue`
          : isDueToday
          ? "Due today"
          : `In ${diffDays}d`
        }
      </span>
    </div>
  );
}

// ─── Recent Application Item ──────────────────────────────
function RecentItem({ app }) {
  const daysAgo = Math.floor(
    (new Date() - new Date(app.applied_date)) /
    (1000 * 60 * 60 * 24)
  );

  return (
    <div className="flex items-center justify-between py-3
      border-b border-border last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-surface
          border border-border flex items-center
          justify-center text-muted font-bold text-xs">
          {app.company?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-medium leading-tight">
            {app.role}
          </p>
          <p className="text-xs text-muted">
            {app.company} · {app.platform}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <StagePill stage={app.stage} />
        <span className="text-xs text-muted">
          {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
        </span>
      </div>
    </div>
  );
}

// ─── Mini Stat ────────────────────────────────────────────
function MiniStat({ label, value, color }) {
  return (
    <div className="bg-surface border border-border
      rounded-xl p-3 text-center">
      <p className={`font-syne font-black text-xl ${color}`}>
        {value}
      </p>
      <p className="text-xs text-muted mt-0.5">{label}</p>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [analyticsData, allApps] = await Promise.all([
          getAnalyticsData(user.uid),
          getApplications(user.uid),
        ]);

        setAnalytics(analyticsData);

        // Recent 5 applications
        setRecentApps(allApps.slice(0, 5));

        // Follow-ups due
        const today = new Date();
        const dueSoon = allApps
          .filter((a) => a.follow_up_date)
          .filter((a) => {
            const due = new Date(a.follow_up_date);
            const diff = Math.ceil(
              (due - today) / (1000 * 60 * 60 * 24)
            );
            return diff <= 3; // due in next 3 days or overdue
          })
          .sort(
            (a, b) =>
              new Date(a.follow_up_date) -
              new Date(b.follow_up_date)
          )
          .slice(0, 5);

        setFollowUps(dueSoon);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  // Greeting
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" :
    hour < 17 ? "Good afternoon" :
    "Good evening";
  const firstName =
    user?.displayName?.split(" ")[0] || "there";

  // Stats config
  const stats = [
    {
      icon: Briefcase,
      label: "Total Applications",
      value: analytics?.total ?? 0,
      trend: analytics?.total > 0 ? "Tracking" : null,
      color: "bg-blue-500/10 text-blue-400",
      delay: 0.1,
    },
    {
      icon: TrendingUp,
      label: "Response Rate",
      value: `${analytics?.responseRate ?? 0}%`,
      trend: analytics?.responseRate >= 20 ? "↑ Good" : null,
      color: "bg-accent3/10 text-accent3",
      delay: 0.2,
    },
    {
      icon: Calendar,
      label: "Interviews",
      value: analytics?.interviews ?? 0,
      trend: analytics?.interviews > 0 ? "Active" : null,
      color: "bg-accent/10 text-accent",
      delay: 0.3,
    },
    {
      icon: Trophy,
      label: "Offers Received",
      value: analytics?.offers ?? 0,
      trend: analytics?.offers > 0 ? "🎉 Amazing" : null,
      color: "bg-yellow-500/10 text-yellow-400",
      delay: 0.4,
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── Welcome Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between
            flex-wrap gap-4"
        >
          <div>
            <h2 className="font-syne font-black text-3xl mb-1">
              {greeting}, {firstName} 👋
            </h2>
            <p className="text-muted text-sm">
              {followUps.length > 0
                ? `You have ${followUps.length} follow-up${followUps.length > 1 ? "s" : ""} due soon`
                : "Here's your job search overview"
              }
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/find-jobs"
              className="flex items-center gap-2 border border-border
                bg-card hover:border-accent/40 text-sm font-semibold
                px-4 py-2.5 rounded-xl transition-all text-muted
                hover:text-white"
            >
              <Search size={15} />
              Find Jobs
            </Link>
            <Link
              to="/board"
              className="flex items-center gap-2 bg-accent
                hover:bg-accent/90 text-white text-sm font-semibold
                px-4 py-2.5 rounded-xl transition-all
                shadow-lg shadow-accent/20"
            >
              <Plus size={15} />
              Add Application
            </Link>
          </div>
        </motion.div>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>

        {/* ── Mini Stats Row ── */}
        {analytics?.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-3"
          >
            <MiniStat
              label="Interview Rate"
              value={`${analytics?.interviewRate ?? 0}%`}
              color="text-accent"
            />
            <MiniStat
              label="Avg Response"
              value={analytics?.avgResponseTime
                ? `${analytics.avgResponseTime}d`
                : "N/A"
              }
              color="text-yellow-400"
            />
            <MiniStat
              label="Rejected"
              value={
                analytics?.byStage?.find(
                  (s) => s.stage === "Rejected"
                )?.count ?? 0
              }
              color="text-accent2"
            />
          </motion.div>
        )}

        {/* ── Main Content Grid ── */}
        <div className="grid lg:grid-cols-5 gap-6">

          {/* Follow Ups — left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-card border border-border
              rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-accent2" />
                <h3 className="font-syne font-bold text-sm">
                  Follow-ups Due
                </h3>
              </div>
              <Link
                to="/board"
                className="text-xs text-muted hover:text-accent
                  transition-colors"
              >
                View board →
              </Link>
            </div>

            {followUps.length > 0 ? (
              <div>
                {followUps.map((app) => (
                  <FollowUpItem key={app.id} app={app} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center
                justify-center py-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-surface
                  border border-border flex items-center
                  justify-center text-2xl mb-3">
                  🎉
                </div>
                <p className="text-sm font-medium mb-1">
                  All caught up!
                </p>
                <p className="text-xs text-muted">
                  No follow-ups due soon
                </p>
              </div>
            )}
          </motion.div>

          {/* Recent Applications — right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-3 bg-card border border-border
              rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase size={15} className="text-accent" />
                <h3 className="font-syne font-bold text-sm">
                  Recent Applications
                </h3>
              </div>
              <Link
                to="/board"
                className="text-xs text-muted hover:text-accent
                  transition-colors"
              >
                View all →
              </Link>
            </div>

            {recentApps.length > 0 ? (
              <div>
                {recentApps.map((app) => (
                  <RecentItem key={app.id} app={app} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center
                justify-center py-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-surface
                  border border-border flex items-center
                  justify-center text-2xl mb-3">
                  📋
                </div>
                <p className="text-sm font-medium mb-1">
                  No applications yet
                </p>
                <p className="text-xs text-muted mb-4">
                  Start tracking your job search today
                </p>
                <Link
                  to="/board"
                  className="text-xs bg-accent hover:bg-accent/90
                    text-white font-semibold px-4 py-2 rounded-xl
                    transition-all"
                >
                  Add First Application →
                </Link>
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Getting Started Banner (only if no apps) ── */}
        {analytics?.total === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-accent/10
              to-purple-500/5 border border-accent/20
              rounded-2xl p-6 flex items-center
              justify-between flex-wrap gap-4"
          >
            <div>
              <h3 className="font-syne font-bold text-lg mb-1">
                🚀 Ready to start your job search?
              </h3>
              <p className="text-muted text-sm">
                Add your first application or search jobs
                across top platforms — all free.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to="/find-jobs"
                className="text-sm font-semibold px-4 py-2.5
                  border border-accent/40 text-accent rounded-xl
                  hover:bg-accent/10 transition-all"
              >
                Find Jobs
              </Link>
              <Link
                to="/board"
                className="text-sm font-semibold px-4 py-2.5
                  bg-accent text-white rounded-xl
                  hover:bg-accent/90 transition-all"
              >
                Go to Board →
              </Link>
            </div>
          </motion.div>
        )}

      </div>
    </DashboardLayout>
  );
}
