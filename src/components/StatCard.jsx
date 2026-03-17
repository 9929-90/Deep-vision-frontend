export default function StatCard({ label, value, icon: Icon, color = "text-accent" }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
      <div className={`p-2 rounded-lg bg-surface ${color}`}><Icon size={20} /></div>
      <div>
        <p className="text-muted text-xs">{label}</p>
        <p className="text-white font-semibold text-xl">{value ?? "—"}</p>
      </div>
    </div>
  );
}
