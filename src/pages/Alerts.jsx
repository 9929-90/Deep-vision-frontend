import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { Bell, CheckCheck, AlertTriangle } from "lucide-react";
import { getCameras } from "../api/cameras";
import { getAlerts, getEvents, ackEvent } from "../api/events";
import Badge from "../components/Badge";
import PageHeader from "../components/PageHeader";

export default function Alerts() {
  const qc = useQueryClient();
  const [camId, setCamId] = useState("");
  const [tab, setTab]     = useState("events");

  const { data: cameras = [] } = useQuery({ queryKey: ["cameras"], queryFn: getCameras });
  const { data: events  = [] } = useQuery({ queryKey: ["events",  camId], queryFn: () => getEvents(camId),  enabled: !!camId, refetchInterval: 10000 });
  const { data: alerts  = [] } = useQuery({ queryKey: ["alerts",  camId], queryFn: () => getAlerts(camId),  enabled: !!camId, refetchInterval: 10000 });

  const ackMut = useMutation({
    mutationFn: ({ cid, eid }) => ackEvent(cid, eid),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["events", camId] }); toast.success("Event acknowledged"); },
  });

  return (
    <div>
      <PageHeader title="Alerts & Events" subtitle="Security events and notifications" />

      <div className="flex gap-3 mb-6">
        <select value={camId} onChange={e => setCamId(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-accent">
          <option value="">Select camera…</option>
          {cameras.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <div className="flex bg-card border border-border rounded-lg overflow-hidden">
          {["events","alerts"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm capitalize transition-colors ${tab === t ? "bg-accent text-white" : "text-muted hover:text-white"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {!camId && (
        <div className="text-center py-20 text-muted"><p>Select a camera to view {tab}</p></div>
      )}

      {camId && tab === "events" && (
        <div className="flex flex-col gap-3">
          {events.length === 0 && <p className="text-muted text-sm">No events found.</p>}
          {events.map(ev => (
            <div key={ev.id} className="bg-card border border-border rounded-xl p-4 flex items-start gap-4">
              <div className="p-2 rounded-lg bg-warning/10 text-warning mt-0.5"><AlertTriangle size={16} /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white text-sm font-medium capitalize">{ev.event_type?.replace(/_/g," ")}</p>
                  <Badge status={ev.acknowledged ? "ok" : "warning"} />
                </div>
                <p className="text-muted text-xs">{formatDistanceToNow(new Date(ev.created_at), { addSuffix: true })}</p>
                {ev.metadata && <p className="text-muted text-xs mt-1 truncate">{JSON.stringify(ev.metadata)}</p>}
              </div>
              {!ev.acknowledged && (
                <button onClick={() => ackMut.mutate({ cid: camId, eid: ev.id })}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20 shrink-0">
                  <CheckCheck size={12} /> Ack
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {camId && tab === "alerts" && (
        <div className="flex flex-col gap-3">
          {alerts.length === 0 && <p className="text-muted text-sm">No alerts found.</p>}
          {alerts.map(al => (
            <div key={al.id} className="bg-card border border-border rounded-xl p-4 flex items-start gap-4">
              <div className="p-2 rounded-lg bg-danger/10 text-danger mt-0.5"><Bell size={16} /></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white text-sm font-medium capitalize">{al.channel} alert</p>
                  <Badge status={al.status} />
                </div>
                <p className="text-muted text-xs">{formatDistanceToNow(new Date(al.created_at), { addSuffix: true })}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
