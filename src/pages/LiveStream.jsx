import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCameras } from "../api/cameras";
import { Maximize2, VideoOff } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Badge from "../components/Badge";

export default function LiveStream() {
  const [selectedId, setSelectedId] = useState(null);
  const { data: cameras = [] } = useQuery({ queryKey: ["cameras"], queryFn: getCameras, refetchInterval: 8000 });

  const activeCameras = cameras.filter(c => c.status === "active");
  const selected = cameras.find(c => c.id === selectedId) ?? activeCameras[0];

  return (
    <div>
      <PageHeader title="Live Stream" subtitle="Real-time camera feeds with AI detection" />

      <div className="flex gap-6">
        <div className="flex-1">
          {selected ? (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                  <span className="text-white font-medium text-sm">{selected.name}</span>
                  <Badge status={selected.status} />
                </div>
                <a href={"/api/v1/cameras/" + selected.id + "/stream"} target="_blank" rel="noreferrer" className="text-muted hover:text-white">
                  <Maximize2 size={16} />
                </a>
              </div>

              <div className="relative bg-black" style={{ minHeight: 400 }}>
                <img
                  key={selected.id}
                  src={"/api/v1/cameras/" + selected.id + "/stream"}
                  alt="Live stream"
                  className="w-full object-contain"
                  style={{ maxHeight: 540 }}
                  onError={e => { e.target.style.display = "none"; }}
                />
                <div className="absolute top-3 left-3 bg-danger text-white text-xs px-2 py-0.5 rounded font-semibold">
                  LIVE
                </div>
              </div>

              <div className="px-4 py-3 border-t border-border text-xs text-muted">
                {selected.location && <span>{selected.location} · </span>}
                <span className="truncate">{selected.stream_url}</span>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl flex flex-col items-center justify-center py-32 text-muted gap-3">
              <VideoOff size={32} />
              <p>No active streams</p>
              <p className="text-xs">Start a camera stream from the Cameras page</p>
            </div>
          )}
        </div>

        <div className="w-56 shrink-0 flex flex-col gap-2">
          <p className="text-muted text-xs mb-1">ALL CAMERAS</p>
          {cameras.length === 0 && <p className="text-muted text-xs">No cameras registered.</p>}
          {cameras.map(cam => (
            <button
              key={cam.id}
              onClick={() => setSelectedId(cam.id)}
              disabled={cam.status !== "active"}
              className={"text-left rounded-xl border p-3 transition-all " +
                ((selected?.id === cam.id) ? "border-accent bg-accent/10 " : "border-border bg-card hover:border-accent/50 ") +
                (cam.status !== "active" ? "opacity-40 cursor-not-allowed" : "cursor-pointer")}
            >
              <p className="text-white text-xs font-medium truncate">{cam.name}</p>
              <p className="text-muted text-xs truncate mt-0.5">{cam.location ?? "—"}</p>
              <div className="mt-2">
                <Badge status={cam.status} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
