// import { useState } from "react";
// import Sidebar from "./Sidebar";
// import TopBar from "./TopBar";

// export default function DashboardLayout({ children }) {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <div className="min-h-screen bg-bg flex">

//       <Sidebar
//         collapsed={collapsed}
//         setCollapsed={setCollapsed}
//       />

//       <div
//         className="flex-1 flex flex-col transition-all duration-300"
//         style={{ marginLeft: collapsed ? "64px" : "240px" }}
//       >
//         <TopBar />
//         <main className="flex-1 p-6 overflow-auto">
//           {children}
//         </main>
//       </div>

//     </div>
//   );
// }



import { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="dashboard-container">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div
        className="dashboard-content"
        style={{ marginLeft: collapsed ? "64px" : "240px" }}
      >
        <TopBar />

        <main className="dashboard-main">
          {children}
        </main>

      </div>

    </div>
  );
}