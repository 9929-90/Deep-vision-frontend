import { NavLink } from "react-router-dom";
import { LayoutDashboard, Camera, Video, BarChart2, Bell, Activity, Eye } from "lucide-react";
import { useAppStore } from "../store";

const links = [
  { to: "/dashboard",  icon: LayoutDashboard, label: "Dashboard"   },
  { to: "/cameras",    icon: Camera,          label: "Cameras"     },
  { to: "/stream",     icon: Video,           label: "Live Stream" },
  { to: "/analytics",  icon: BarChart2,       label: "Analytics"   },
  { to: "/alerts",     icon: Bell,            label: "Alerts"      },
];

const dot = s => s === "ok" ? "bg-success" : s === "degraded" ? "bg-warning" : "bg-danger";

export default function Sidebar() {
  const health = useAppStore(s => s.systemHealth);
  return (
    <aside className="w-16 md:w-56 h-screen bg-surface border-r border-border flex flex-col py-6 px-2 md:px-4 fixed left-0 top-0 z-20">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
          <Eye size={16} className="text-white" />
        </div>
        <span className="hidden md:block font-bold text-white text-sm">DeepVision <span className="text-accent">AI</span></span>
      </div>
      <nav className="flex flex-col gap-1 flex-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm transition-colors
               ${isActive ? "bg-accent text-white" : "text-muted hover:text-white hover:bg-card"}`
            }>
            <Icon size={18} />
            <span className="hidden md:block">{label}</span>
          </NavLink>
        ))}
      </nav>
      {health && (
        <div className="hidden md:flex items-center gap-2 px-2 py-2 rounded-lg bg-card mt-4">
          <span className={`w-2 h-2 rounded-full ${dot(health.status)}`} />
          <span className="text-xs text-muted capitalize">{health.status}</span>
          <Activity size={12} className="text-muted ml-auto" />
        </div>
      )}
    </aside>
  );
}
