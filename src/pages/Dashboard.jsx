import { useQuery } from "@tanstack/react-query";
import { Camera, Activity, AlertTriangle, CheckCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getCameras } from "../api/cameras";
import { getHealth } from "../api/health";
import { logout } from "../api/auth";
import { useAuthStore } from "../store/auth";
import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
  const nav       = useNavigate();
  const clearUser = useAuthStore(s => s.clearUser);
  const user      = useAuthStore(s => s.user);

  const { data: cameras = [] } = useQuery({ queryKey: ["cameras"], queryFn: getCameras, refetchInterval: 10000 });
  const { data: health }       = useQuery({ queryKey: ["health"],  queryFn: getHealth,  refetchInterval: 15000 });

  const active   = cameras.filter(c => c.status === "active").length;
  const inactive = cameras.length - active;

  const handleLogout = async () => {
    try { await logout(); } catch {}
    clearUser();
    toast.success("Logged out successfully");
    nav("/login");
  };

  return (
    <div>
      {/* Header with logout */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-white text-xl font-bold">Dashboard</h1>
          <p className="text-muted text-sm mt-0.5">
            System overview
            {user && <span className="ml-2 text-accent">· {user}</span>}
          </p>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-card hover:bg-danger/10 border border-border hover:border-danger/30 text-muted hover:text-danger rounded-lg text-sm transition-all">
          <LogOut size={15} />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Cameras"  value={cameras.length}        icon={Camera}        color="text-accent"  />
        <StatCard label="Active Streams" value={active}                icon={Activity}      color="text-success" />
        <StatCard label="Inactive"       value={inactive}              icon={AlertTriangle} color="text-warning" />
        <StatCard label="System Status"  value={health?.status ?? "…"} icon={CheckCircle}   color="text-accent"  />
      </div>

      {health && (
        <div className="bg-card border border-border rounded-xl p-5 mb-8">
          <h2 className="text-white font-semibold mb-4">Component Health</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(health.components ?? {}).map(([name, comp]) => (
              <div key={name} className="bg-surface rounded-lg p-3">
                <p className="text-muted text-xs capitalize mb-1">{name}</p>
                <Badge status={comp.status} />
                {comp.detail && <p className="text-muted text-xs mt-1 truncate">{comp.detail}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4">Camera Overview</h2>
        {cameras.length === 0 ? (
          <p className="text-muted text-sm">No cameras registered yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted border-b border-border">
                <th className="text-left pb-2">Name</th>
                <th className="text-left pb-2">Location</th>
                <th className="text-left pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {cameras.map(c => (
                <tr key={c.id} className="border-b border-border/50 hover:bg-surface/50">
                  <td className="py-2 text-white">{c.name}</td>
                  <td className="py-2 text-muted">{c.location ?? "—"}</td>
                  <td className="py-2"><Badge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
