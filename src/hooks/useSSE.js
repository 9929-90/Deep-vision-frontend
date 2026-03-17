import { useEffect, useRef, useState } from "react";

export function useSSE(cameraId) {
  const [frame, setFrame] = useState(null);
  const esRef = useRef(null);

  useEffect(() => {
    if (!cameraId) return;
    const es = new EventSource(`/api/v1/detect/${cameraId}/live`);
    esRef.current = es;
    es.onmessage = e => { try { setFrame(JSON.parse(e.data)); } catch {} };
    es.onerror   = () => es.close();
    return () => es.close();
  }, [cameraId]);

  return frame;
}
