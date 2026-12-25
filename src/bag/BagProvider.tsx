import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProductBySlug } from "@/data/products";
import {
  BagContext,
  MAX_QTY,
  loadBag,
  saveBag,
  type BagItem,
  type BagLine,
} from "./bag";

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(loadBag);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => saveBag(items), [items]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const add = useCallback((slug: string, size = "") => {
    setItems((prev) => {
      const found = prev.some((i) => i.slug === slug && i.size === size);
      if (!found) return [...prev, { slug, size, qty: 1 }];
      return prev.map((i) =>
        i.slug === slug && i.size === size
          ? { ...i, qty: Math.min(i.qty + 1, MAX_QTY) }
          : i,
      );
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.slug === slug && i.size === size
            ? { ...i, qty: Math.min(qty, MAX_QTY) }
            : i,
        )
        .filter((i) => i.qty > 0),
    );
  }, []);

  const value = useMemo(() => {
    const lines = items.flatMap<BagLine>((item) => {
      const product = getProductBySlug(item.slug);
      return product ? [{ ...item, product }] : [];
    });
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      total: lines.reduce((sum, l) => sum + l.qty * l.product.price, 0),
      isOpen,
      open,
      close,
      add,
      setQty,
    };
  }, [items, isOpen, open, close, add, setQty]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}
