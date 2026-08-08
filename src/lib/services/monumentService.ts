import { useEffect, useState } from "react";
import type { Monument, MonumentDetail } from "../types";
import { MONUMENTS, getMonument } from "../data/monuments";
import { KONARK } from "../data/konark";
import { NALANDA } from "../data/nalanda";

/**
 * Mock service layer. Mirrors the planned REST API
 * (GET /monuments, GET /monuments/{id}, GET /reconstruction, …) so a real
 * FastAPI backend can replace it later without touching the UI.
 */

const MOCK_DELAY = 650;

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export async function fetchMonuments(): Promise<Monument[]> {
  await delay(MOCK_DELAY);
  return MONUMENTS;
}

export async function fetchMonument(id: string): Promise<Monument | undefined> {
  await delay(MOCK_DELAY);
  return getMonument(id);
}

export async function fetchMonumentDetail(id: string): Promise<MonumentDetail | null> {
  await delay(MOCK_DELAY);
  if (id === "konark") return KONARK;
  if (id === "nalanda") return NALANDA;
  return null;
}

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export function useAsyncData<T>(fetcher: () => Promise<T>): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    fetcher()
      .then((d) => alive && setData(d))
      .catch((e: unknown) => alive && setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  return { data, loading, error, reload: () => setTick((t) => t + 1) };
}
