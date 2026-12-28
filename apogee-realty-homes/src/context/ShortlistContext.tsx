'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export const MAX_SHORTLIST_ITEMS = 3;
const STORAGE_KEY = 'apogee_shortlist_slugs_v1';
const SHORTLIST_EVENT = 'apogee-shortlist-change';
const EMPTY_LIST: string[] = [];

export type ShortlistMutationResult =
  | { ok: true; action: 'added' | 'removed' }
  | { ok: false; reason: 'max_reached' };

interface ShortlistContextValue {
  items: string[];
  count: number;
  maxItems: number;
  isMaxReached: boolean;
  isHydrated: boolean;
  feedbackMessage: string | null;
  clearFeedback: () => void;
  hasItem: (slugOrId: string) => boolean;
  addItem: (slugOrId: string) => ShortlistMutationResult;
  removeItem: (slugOrId: string) => void;
  toggleItem: (slugOrId: string) => ShortlistMutationResult;
  clearShortlist: () => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

let cachedRawValue: string | null = null;
let cachedParsedItems: string[] = EMPTY_LIST;

function parseStoredShortlist(raw: string | null): string[] {
  if (!raw) return EMPTY_LIST;
  if (raw === cachedRawValue) return cachedParsedItems;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedRawValue = raw;
      cachedParsedItems = EMPTY_LIST;
      return EMPTY_LIST;
    }
    const normalized = parsed
      .map((item) => String(item).trim())
      .filter(Boolean)
      .slice(0, MAX_SHORTLIST_ITEMS);
    cachedRawValue = raw;
    cachedParsedItems = normalized;
    return normalized;
  } catch {
    cachedRawValue = raw;
    cachedParsedItems = EMPTY_LIST;
    return EMPTY_LIST;
  }
}

function getClientSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_LIST;
  try {
    return parseStoredShortlist(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return EMPTY_LIST;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_LIST;
}

function subscribeShortlist(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const onLocalUpdate = () => callback();

  window.addEventListener('storage', onStorage);
  window.addEventListener(SHORTLIST_EVENT, onLocalUpdate);

  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(SHORTLIST_EVENT, onLocalUpdate);
  };
}

function subscribeHydration(): () => void {
  return () => {};
}

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeShortlist,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const persist = useCallback((next: string[]) => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRawValue = serialized;
      cachedParsedItems = next;
      window.dispatchEvent(new Event(SHORTLIST_EVENT));
    } catch {
      // Ignore storage quota / privacy mode write errors
    }
  }, []);

  const clearFeedback = useCallback(() => {
    setFeedbackMessage(null);
  }, []);

  const hasItem = useCallback(
    (slugOrId: string) => items.includes(slugOrId),
    [items]
  );

  const addItem = useCallback(
    (slugOrId: string): ShortlistMutationResult => {
      if (items.includes(slugOrId)) {
        return { ok: true, action: 'added' };
      }
      if (items.length >= MAX_SHORTLIST_ITEMS) {
        setFeedbackMessage(
          `You can save up to ${MAX_SHORTLIST_ITEMS} properties to compare side by side. Remove one listing before adding another.`
        );
        return { ok: false, reason: 'max_reached' };
      }
      const next = [...items, slugOrId];
      persist(next);
      setFeedbackMessage(null);
      return { ok: true, action: 'added' };
    },
    [items, persist]
  );

  const removeItem = useCallback(
    (slugOrId: string) => {
      const next = items.filter((item) => item !== slugOrId);
      persist(next);
      setFeedbackMessage(null);
    },
    [items, persist]
  );

  const toggleItem = useCallback(
    (slugOrId: string): ShortlistMutationResult => {
      if (items.includes(slugOrId)) {
        removeItem(slugOrId);
        return { ok: true, action: 'removed' };
      }
      return addItem(slugOrId);
    },
    [items, addItem, removeItem]
  );

  const clearShortlist = useCallback(() => {
    persist([]);
    setFeedbackMessage(null);
  }, [persist]);

  const value = useMemo<ShortlistContextValue>(
    () => ({
      items,
      count: items.length,
      maxItems: MAX_SHORTLIST_ITEMS,
      isMaxReached: items.length >= MAX_SHORTLIST_ITEMS,
      isHydrated,
      feedbackMessage,
      clearFeedback,
      hasItem,
      addItem,
      removeItem,
      toggleItem,
      clearShortlist,
    }),
    [
      items,
      isHydrated,
      feedbackMessage,
      clearFeedback,
      hasItem,
      addItem,
      removeItem,
      toggleItem,
      clearShortlist,
    ]
  );

  return (
    <ShortlistContext.Provider value={value}>{children}</ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used within a ShortlistProvider.');
  }
  return ctx;
}
