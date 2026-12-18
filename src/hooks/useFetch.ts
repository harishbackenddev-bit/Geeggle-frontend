import { websiteApi } from "@/services";
import { useCallback, useEffect, useRef, useState } from "react";

/** Tiny data hook: const { data, loading, error, reload } = useFetch(() => api.get(..), [deps]) */
export function useFetch<T = any>(fn: () => Promise<{ data: any }>, deps: any[] = [], enabled = true) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const run = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fnRef.current();
      setData(res.data);
      setError(null);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, enabled]);

  return { data, loading, error, reload: run, setData };
}

export function useDebounce<T>(value: T, delay = 400) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

/** Distinct locations of active jobs (from the API) for search dropdowns */
export const useLocations = (): string[] => {
  const { data } = useFetch<{ data: string[] }>(() => websiteApi.locations(), []);
  return data?.data || [];
};
