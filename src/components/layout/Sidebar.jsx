// import { NavLink, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { useAuth } from "../../context/AuthContext";
// import toast from "react-hot-toast";
// import {
//   LayoutDashboard, Kanban, Search,
//   FileText, BarChart2, Cpu,
//   Settings, LogOut, ChevronLeft,
//   ChevronRight
// } from "lucide-react";

// const navItems = [
//   { icon: LayoutDashboard, label: "Overview",        path: "/dashboard" },
//   { icon: Kanban,          label: "My Applications", path: "/board" },
//   { icon: Search,          label: "Find Jobs",        path: "/find-jobs" },
//   { icon: FileText,        label: "Resume Manager",   path: "/resume-manager" },
//   { icon: BarChart2,       label: "Analytics",        path: "/analytics" },
//   { icon: Cpu,             label: "AI Tools",         path: "/ai-tools" },
//   { icon: Settings,        label: "Settings",         path: "/settings" },
// ];

// export default function Sidebar({ collapsed, setCollapsed }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await logout();
//       toast.success("Logged out successfully");
//       navigate("/login");
//     } catch {
//       toast.error("Failed to logout");
//     }
//   };

//   return (
//     <motion.aside
//       animate={{ width: collapsed ? 64 : 240 }}
//       transition={{ duration: 0.25, ease: "easeInOut" }}
//       className="fixed left-0 top-0 h-full bg-surface border-r
//         border-border flex flex-col z-50 overflow-hidden"
//     >
//       {/* Logo + Collapse */}
//       <div className="flex items-center justify-between px-4 py-5
//         border-b border-border min-h-[64px]">
//         <AnimatePresence>
//           {!collapsed && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="font-syne font-black text-xl"
//             >
//               Apply<span className="text-accent">IQ</span>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="w-7 h-7 rounded-lg bg-card border border-border
//             flex items-center justify-center text-muted
//             hover:text-white hover:border-accent/50 transition-all ml-auto"
//         >
//           {collapsed
//             ? <ChevronRight size={14} />
//             : <ChevronLeft size={14} />
//           }
//         </button>
//       </div>

//       {/* Nav Items */}
//       <nav className="flex-1 py-4 flex flex-col gap-1 px-2 overflow-hidden">
//         {navItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             title={collapsed ? item.label : ""}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2.5 rounded-xl
//               text-sm font-medium transition-all duration-150 group
//               ${isActive
//                 ? "bg-accent/15 text-accent border border-accent/20"
//                 : "text-muted hover:text-white hover:bg-card"
//               }`
//             }
//           >
//             {({ isActive }) => (
//               <>
//                 <item.icon
//                   size={18}
//                   className={`min-w-[18px] transition-colors
//                     ${isActive ? "text-accent" : "text-muted group-hover:text-white"}`}
//                 />
//                 <AnimatePresence>
//                   {!collapsed && (
//                     <motion.span
//                       initial={{ opacity: 0, width: 0 }}
//                       animate={{ opacity: 1, width: "auto" }}
//                       exit={{ opacity: 0, width: 0 }}
//                       className="whitespace-nowrap overflow-hidden"
//                     >
//                       {item.label}
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </>
//             )}
//           </NavLink>
//         ))}
//       </nav>

//       {/* User + Logout */}
//       <div className="border-t border-border p-3">
//         {/* User Info */}
//         <div className="flex items-center gap-3 px-2 py-2 mb-1">
//           {user?.photoURL ? (
//             <img
//               src={user.photoURL}
//               alt="avatar"
//               className="w-8 h-8 rounded-full min-w-[32px] border border-border"
//             />
//           ) : (
//             <div className="w-8 h-8 rounded-full min-w-[32px]
//               bg-accent/20 border border-accent/30
//               flex items-center justify-center
//               text-accent font-bold text-sm">
//               {user?.displayName?.[0]?.toUpperCase() || "U"}
//             </div>
//           )}

//           <AnimatePresence>
//             {!collapsed && (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="overflow-hidden"
//               >
//                 <p className="text-sm font-medium truncate max-w-[130px]">
//                   {user?.displayName || "User"}
//                 </p>
//                 <p className="text-xs text-muted truncate max-w-[130px]">
//                   {user?.email}
//                 </p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Logout */}
//         <button
//           onClick={handleLogout}
//           title={collapsed ? "Logout" : ""}
//           className="w-full flex items-center gap-3 px-3 py-2.5
//             rounded-xl text-sm text-muted hover:text-accent2
//             hover:bg-accent2/10 transition-all"
//         >
//           <LogOut size={16} className="min-w-[16px]" />
//           <AnimatePresence>
//             {!collapsed && (
//               <motion.span
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//               >
//                 Logout
//               </motion.span>
//             )}
//           </AnimatePresence>
//         </button>
//       </div>
//     </motion.aside>
//   );
// }



import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
// import "./Sidebar.css";

import {
  LayoutDashboard, Kanban, Search,
  FileText, BarChart2, Cpu,
  Settings, LogOut, ChevronLeft,
  ChevronRight
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: Kanban, label: "My Applications", path: "/board" },
  { icon: Search, label: "Find Jobs", path: "/find-jobs" },
  { icon: FileText, label: "Resume Manager", path: "/resume-manager" },
  { icon: BarChart2, label: "Analytics", path: "/analytics" },
  { icon: Cpu, label: "AI Tools", path: "/ai-tools" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      toast.error("Failed to logout");
    }
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="sidebar"
    >

      {/* Logo */}
      <div className="sidebar-header">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="logo"
            >
              Apply<span className="logo-accent">IQ</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="collapse-btn"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={collapsed ? item.label : ""}
            className={({ isActive }) =>
              `nav-item ${isActive ? "nav-active" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`nav-icon ${isActive ? "icon-active" : ""}`} />
                {!collapsed && (
                  <span className="nav-label">{item.label}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-footer">

        <div className="user-info">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="avatar" className="user-avatar" />
          ) : (
            <div className="user-avatar user-placeholder">
              {user?.displayName?.[0]?.toUpperCase() || "U"}
            </div>
          )}

          {!collapsed && (
            <div className="user-text">
              <p className="user-name">{user?.displayName || "User"}</p>
              <p className="user-email">{user?.email}</p>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : ""}
          className="logout-btn"
        >
          <LogOut size={16} />
          {!collapsed && <span>Logout</span>}
        </button>

      </div>

    </motion.aside>
  );
}