import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { getCameras, createCamera, deleteCamera, startStream, stopStream } from "../api/cameras";
import CameraCard from "../components/CameraCard";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { useAppStore } from "../store";

export default function Cameras() {
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", stream_url: "", location: "" });
  const { selectedCamera, setSelectedCamera } = useAppStore();

  const { data: cameras = [], isLoading } = useQuery({ queryKey: ["cameras"], queryFn: getCameras, refetchInterval: 8000 });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["cameras"] });

  const addMut    = useMutation({ mutationFn: createCamera, onSuccess: () => { invalidate(); setShowAdd(false); toast.success("Camera added"); } });
  const delMut    = useMutation({ mutationFn: deleteCamera, onSuccess: () => { invalidate(); toast.success("Camera deleted"); } });
  const startMut  = useMutation({ mutationFn: startStream,  onSuccess: () => { invalidate(); toast.success("Stream started"); } });
  const stopMut   = useMutation({ mutationFn: stopStream,   onSuccess: () => { invalidate(); toast.success("Stream stopped"); } });

  const handleSubmit = () => {
    if (!form.name || !form.stream_url) return toast.error("Name and URL required");
    addMut.mutate(form);
  };

  return (
    <div>
      <PageHeader title="Cameras" subtitle={`${cameras.length} registered`}
        action={
          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm">
            <Plus size={16} /> Add Camera
          </button>
        }
      />

      {isLoading ? (
        <p className="text-muted">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cameras.map(cam => (
            <CameraCard key={cam.id} camera={cam}
              selected={selectedCamera?.id === cam.id}
              onSelect={setSelectedCamera}
              onStart={startMut.mutate}
              onStop={stopMut.mutate}
              onDelete={delMut.mutate}
            />
          ))}
        </div>
      )}

      {showAdd && (
        <Modal title="Add Camera" onClose={() => setShowAdd(false)}>
          <div className="flex flex-col gap-3">
            {[["name","Camera Name","Front Door"],["stream_url","Stream URL","rtsp://..."],["location","Location (optional)","Building A"]].map(([k,l,p]) => (
              <div key={k}>
                <label className="text-muted text-xs mb-1 block">{l}</label>
                <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                  placeholder={p}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-accent" />
              </div>
            ))}
            <button onClick={handleSubmit} disabled={addMut.isPending}
              className="mt-2 w-full py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm">
              {addMut.isPending ? "Adding…" : "Add Camera"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
