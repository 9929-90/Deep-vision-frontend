import { useEffect } from "react";
import { useAppStore } from "../store";
import { getHealth } from "../api/health";

export function useHealth() {
  const setSystemHealth = useAppStore(s => s.setSystemHealth);
  useEffect(() => {
    const fetch = () => getHealth().then(setSystemHealth).catch(() => {});
    fetch();
    const id = setInterval(fetch, 15000);
    return () => clearInterval(id);
  }, []);
}
