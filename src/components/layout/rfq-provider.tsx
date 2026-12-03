"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/content/products";
import type { RfqItem } from "@/lib/types";

const STORAGE_KEY = "guanjinlin-rfq-v1";

interface RfqContextValue {
  items: RfqItem[];
  count: number;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  toast: string | null;
}

const RfqContext = createContext<RfqContextValue | null>(null);

export function RfqProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<RfqItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter((item): item is RfqItem => {
              if (!item || typeof item !== "object") return false;
              const candidate = item as RfqItem;
              return (
                typeof candidate.slug === "string" &&
                typeof candidate.qty === "number" &&
                products.some((product) => product.slug === candidate.slug)
              );
            })
            .map((item) => ({
              ...item,
              qty: Math.min(999, Math.max(1, Math.round(item.qty))),
            }));
          // Hydrate the client-only quote list after mount.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(valid);
        }
      }
    } catch {
      // Ignore storage errors.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable.
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const add = useCallback(
    (slug: string, qty = 1) => {
      const product = products.find((item) => item.slug === slug);
      if (!product) return;
      setItems((current) => {
        const existing = current.find((item) => item.slug === slug);
        if (existing) {
          return current.map((item) =>
            item.slug === slug
              ? { ...item, qty: Math.min(999, item.qty + qty) }
              : item,
          );
        }
        return [...current, { slug, qty: Math.max(1, Math.min(999, qty)) }];
      });
      showToast(`${product.name} added to your quote list`);
    },
    [showToast],
  );

  const remove = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    const next = Math.max(
      1,
      Math.min(999, Number.isFinite(qty) ? Math.round(qty) : 1),
    );
    setItems((current) =>
      current.map((item) =>
        item.slug === slug ? { ...item, qty: next } : item,
      ),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      count,
      add,
      remove,
      setQty,
      clear,
      open,
      setOpen,
      toast,
    }),
    [items, count, add, remove, setQty, clear, open, toast],
  );

  return (
    <RfqContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 border border-orange/40 bg-panel-raised px-4 py-3 text-sm text-ink shadow-2xl"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          {toast}
        </div>
      )}
    </RfqContext.Provider>
  );
}

export function useRfq(): RfqContextValue {
  const context = useContext(RfqContext);
  if (!context) {
    throw new Error("useRfq must be used inside RfqProvider");
  }
  return context;
}
