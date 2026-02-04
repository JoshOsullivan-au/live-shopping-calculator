"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const inMemoryStore = new Map<string, string>();
const subscribers = new Map<string, Set<() => void>>();
/** Cache parsed value per key so getSnapshot returns stable reference when string unchanged (avoids useSyncExternalStore re-render loop). */
const parsedCache = new Map<string, { serialized: string; value: unknown }>();

function getServerSnapshot<T>(initial: T): T {
  return initial;
}

function getSubscribers(key: string): Set<() => void> {
  let set = subscribers.get(key);
  if (!set) {
    set = new Set();
    subscribers.set(key, set);
  }
  return set;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  function getSnapshot(): T {
    if (typeof window === "undefined" || !mounted) return initialValue;
    try {
      let serialized: string | undefined = inMemoryStore.get(key);
      if (serialized === undefined) {
        const item = window.localStorage.getItem(key);
        if (!item) return initialValue;
        inMemoryStore.set(key, item);
        serialized = item;
      }
      const cached = parsedCache.get(key);
      if (cached && cached.serialized === serialized) return cached.value as T;
      const value = JSON.parse(serialized) as T;
      parsedCache.set(key, { serialized, value });
      return value;
    } catch {
      return initialValue;
    }
  }

  function subscribe(callback: () => void): () => void {
    const set = getSubscribers(key);
    set.add(callback);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) {
        inMemoryStore.delete(key);
        callback();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      set.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  }

  const stored = useSyncExternalStore(subscribe, getSnapshot, () =>
    getServerSnapshot(initialValue)
  );

  const getSnapshotRef = useRef(getSnapshot);
  useEffect(() => {
    getSnapshotRef.current = getSnapshot;
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        const next =
          typeof value === "function"
            ? (value as (prev: T) => T)(getSnapshotRef.current())
            : value;
        const serialized = JSON.stringify(next);
        window.localStorage.setItem(key, serialized);
        inMemoryStore.set(key, serialized);
        parsedCache.set(key, { serialized, value: next });
        getSubscribers(key).forEach((cb) => cb());
      } catch {
        // ignore
      }
    },
    [key]
  );

  return [stored, setValue];
}
