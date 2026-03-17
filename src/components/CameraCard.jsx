import { Play, Square, Trash2, Wifi, WifiOff } from "lucide-react";
import Badge from "./Badge";

export default function CameraCard({ camera, onStart, onStop, onDelete, onSelect, selected }) {
  const active = camera.status === "active";
  return (
    <div onClick={() => onSelect(camera)}
      className={`bg-card border rounded-xl p-4 cursor-pointer transition-all
        ${selected ? "border-accent" : "border-border hover:border-accent/50"}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-white font-medium text-sm">{camera.name}</p>
          <p className="text-muted text-xs mt-0.5">{camera.location ?? "No location"}</p>
        </div>
        <Badge status={camera.status} />
      </div>
      <p className="text-muted text-xs truncate mb-4">{camera.stream_url}</p>
      <div className="flex gap-2">
        {active
          ? <button onClick={e => { e.stopPropagation(); onStop(camera.id); }}
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-warning/10 text-warning hover:bg-warning/20">
              <Square size={12} /> Stop
            </button>
          : <button onClick={e => { e.stopPropagation(); onStart(camera.id); }}
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20">
              <Play size={12} /> Start
            </button>
        }
        <button onClick={e => { e.stopPropagation(); onDelete(camera.id); }}
          className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 ml-auto">
          <Trash2 size={12} /> Delete
        </button>
      </div>
    </div>
  );
}
