// import { useLocation } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { Bell, Plus } from "lucide-react";
// import { useState } from "react";
// import AddApplicationModal from "../kanban/AddApplicationModal";

// const pageTitles = {
//   "/dashboard":       { title: "Overview",          sub: "Welcome back" },
//   "/board":           { title: "My Applications",   sub: "Track your job hunt" },
//   "/find-jobs":       { title: "Find Jobs",          sub: "Search across platforms" },
//   "/resume-manager":  { title: "Resume Manager",     sub: "Manage your versions" },
//   "/analytics":       { title: "Analytics",          sub: "Your job search insights" },
//   "/ai-tools":        { title: "AI Tools",           sub: "Powered by Claude AI" },
//   "/settings":        { title: "Settings",           sub: "Manage your account" },
// };

// export default function TopBar() {
//   const { pathname } = useLocation();
//   const { user } = useAuth();
//   const [showModal, setShowModal] = useState(false);

//   const page = pageTitles[pathname] || { title: "ApplyIQ", sub: "" };

//   // Get time-based greeting
//   const hour = new Date().getHours();
//   const greeting =
//     hour < 12 ? "Good morning" :
//     hour < 17 ? "Good afternoon" :
//     "Good evening";

//   const displayName = user?.displayName?.split(" ")[0] || "there";

//   return (
//     <>
//       <header className="h-16 border-b border-border bg-surface/50
//         backdrop-blur flex items-center justify-between px-6 sticky top-0 z-40">

//         {/* Left — Page info */}
//         <div>
//           <h1 className="font-syne font-bold text-lg leading-tight">
//             {pathname === "/dashboard"
//               ? `${greeting}, ${displayName} 👋`
//               : page.title
//             }
//           </h1>
//           <p className="text-muted text-xs">
//             {pathname === "/dashboard"
//               ? "Here's your job search overview"
//               : page.sub
//             }
//           </p>
//         </div>

//         {/* Right — Actions */}
//         <div className="flex items-center gap-3">

//           {/* Add Application Button */}
//           <button
//             onClick={() => setShowModal(true)}
//             className="flex items-center gap-2 bg-accent hover:bg-accent/90
//               text-white text-sm font-semibold px-4 py-2 rounded-xl
//               transition-all hover:-translate-y-0.5
//               shadow-lg shadow-accent/20 hover:shadow-accent/30"
//           >
//             <Plus size={16} />
//             <span className="hidden sm:inline">Add Application</span>
//           </button>

//           {/* Notifications */}
//           <button className="w-9 h-9 rounded-xl bg-card border border-border
//             flex items-center justify-center text-muted
//             hover:text-white hover:border-accent/30 transition-all relative">
//             <Bell size={16} />
//             {/* Notification dot */}
//             <span className="absolute top-1.5 right-1.5 w-2 h-2
//               bg-accent2 rounded-full border border-surface" />
//           </button>

//           {/* Avatar */}
//           {user?.photoURL ? (
//             <img
//               src={user.photoURL}
//               alt="avatar"
//               className="w-9 h-9 rounded-xl border border-border"
//             />
//           ) : (
//             <div className="w-9 h-9 rounded-xl bg-accent/20
//               border border-accent/30 flex items-center justify-center
//               text-accent font-bold text-sm">
//               {user?.displayName?.[0]?.toUpperCase() || "U"}
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Add Application Modal */}
//       {showModal && (
//         <AddApplicationModal onClose={() => setShowModal(false)} />
//       )}
//     </>
//   );
// }




import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Bell, Plus } from "lucide-react";
import { useState } from "react";
import AddApplicationModal from "../kanban/AddApplicationModal";
// import "./TopBar.css";

const pageTitles = {
  "/dashboard": { title: "Overview", sub: "Welcome back" },
  "/board": { title: "My Applications", sub: "Track your job hunt" },
  "/find-jobs": { title: "Find Jobs", sub: "Search across platforms" },
  "/resume-manager": { title: "Resume Manager", sub: "Manage your versions" },
  "/analytics": { title: "Analytics", sub: "Your job search insights" },
  "/ai-tools": { title: "AI Tools", sub: "Powered by Claude AI" },
  "/settings": { title: "Settings", sub: "Manage your account" },
};

export default function TopBar() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const page = pageTitles[pathname] || { title: "ApplyIQ", sub: "" };

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" :
    hour < 17 ? "Good afternoon" :
    "Good evening";

  const displayName = user?.displayName?.split(" ")[0] || "there";

  return (
    <>
      <header className="topbar">

        {/* Left */}
        <div>
          <h1 className="page-title">
            {pathname === "/dashboard"
              ? `${greeting}, ${displayName} 👋`
              : page.title}
          </h1>

          <p className="page-subtitle">
            {pathname === "/dashboard"
              ? "Here's your job search overview"
              : page.sub}
          </p>
        </div>

        {/* Right */}
        <div className="topbar-actions">

          <button
            onClick={() => setShowModal(true)}
            className="add-btn"
          >
            <Plus size={16} />
            <span className="add-text">Add Application</span>
          </button>

          <button className="notification-btn">
            <Bell size={16} />
            <span className="notification-dot"></span>
          </button>

          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="avatar"
              className="avatar"
            />
          ) : (
            <div className="avatar avatar-placeholder">
              {user?.displayName?.[0]?.toUpperCase() || "U"}
            </div>
          )}
        </div>
      </header>

      {showModal && (
        <AddApplicationModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
}