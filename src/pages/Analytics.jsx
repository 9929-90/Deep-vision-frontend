import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { getCameras } from "../api/cameras";
import { getAnalytics } from "../api/detections";
import PageHeader from "../components/PageHeader";

const COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#a855f7","#06b6d4","#f97316","#84cc16"];

export default function Analytics() {
  const [camId, setCamId]   = useState("");
  const [hours, setHours]   = useState(24);

  const { data: cameras = [] } = useQuery({ queryKey: ["cameras"], queryFn: getCameras });
  const { data: analytics }    = useQuery({
    queryKey: ["analytics", camId, hours],
    queryFn: () => getAnalytics(camId, hours),
    enabled: !!camId,
  });

  const chartData = analytics?.by_class ?? [];

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Detection class breakdown" />

      <div className="flex gap-3 mb-6">
        <select value={camId} onChange={e => setCamId(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-accent">
          <option value="">Select camera…</option>
          {cameras.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={hours} onChange={e => setHours(Number(e.target.value))}
          className="bg-card border border-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-accent">
          {[1,6,12,24,48,168].map(h => <option key={h} value={h}>Last {h}h</option>)}
        </select>
      </div>

      {analytics && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-card border border-border rounded-xl p-4">
              <p className="text-muted text-xs">Total Detections</p>
              <p className="text-white text-2xl font-bold mt-1">{analytics.total_detections}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <p className="text-muted text-xs">Classes Detected</p>
              <p className="text-white text-2xl font-bold mt-1">{chartData.length}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <p className="text-muted text-xs">Time Range</p>
              <p className="text-white text-2xl font-bold mt-1">{hours}h</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-5">
              <h2 className="text-white font-semibold mb-4">Detections by Class</h2>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData}>
                  <XAxis dataKey="class_name" stroke="#6b7280" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#1a1a26", border: "1px solid #2a2a3d", borderRadius: 8 }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h2 className="text-white font-semibold mb-4">Distribution</h2>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={chartData} dataKey="count" nameKey="class_name" cx="50%" cy="50%" outerRadius={90} label={({ class_name, percent }) => `${class_name} ${(percent*100).toFixed(0)}%`}>
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#1a1a26", border: "1px solid #2a2a3d", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {!camId && (
        <div className="text-center py-20 text-muted">
          <p>Select a camera to view analytics</p>
        </div>
      )}
    </div>
  );
}
