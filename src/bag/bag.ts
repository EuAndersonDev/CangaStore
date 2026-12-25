import { createContext, useContext } from "react";
import { getProductBySlug } from "@/data/products";
import type { Product } from "@/types/product";

export interface BagItem {
  slug: string;
  /** Aro do anel; vazio quando a pessoa ainda não sabe ou a peça não usa. */
  size: string;
  qty: number;
}

export interface BagLine extends BagItem {
  product: Product;
}

export interface BagContextValue {
  lines: BagLine[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (slug: string, size?: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
}

export const MAX_QTY = 10;
const STORAGE_KEY = "canga-store:sacola";

/** Lê a sacola salva e descarta o que não existe mais no catálogo. */
export function loadBag(): BagItem[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i): i is BagItem =>
        typeof i?.slug === "string" &&
        typeof i.size === "string" &&
        Number.isInteger(i.qty) &&
        i.qty > 0 &&
        i.qty <= MAX_QTY &&
        Boolean(getProductBySlug(i.slug)?.available),
    );
  } catch {
    return [];
  }
}

export function saveBag(items: BagItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Navegação privada ou armazenamento cheio: a sacola vale só nesta visita.
  }
}

export const BagContext = createContext<BagContextValue | null>(null);

export function useBag(): BagContextValue {
  const value = useContext(BagContext);
  if (!value) throw new Error("useBag precisa estar dentro de <BagProvider>");
  return value;
}
