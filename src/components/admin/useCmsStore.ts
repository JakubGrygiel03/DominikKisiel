"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchCmsStore, type CmsStoreResponse } from "@/lib/cms/cms-client";

export function useCmsStore() {
  const [data, setData] = useState<CmsStoreResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const store = await fetchCmsStore();
      setData(store);
    } catch {
      setError("Nie udało się wczytać danych CMS.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const store = await fetchCmsStore();
        if (!cancelled) {
          setData(store);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("Nie udało się wczytać danych CMS.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error, reload };
}