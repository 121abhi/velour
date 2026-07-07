// app/context/CartContext.tsx
"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Product } from "../lib/products";

// ── Types ──────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD";        product: Product; qty: number }
  | { type: "REMOVE";     productId: string }
  | { type: "UPDATE_QTY"; productId: string; qty: number }
  | { type: "CLEAR" }
  | { type: "OPEN_DRAWER" }
  | { type: "CLOSE_DRAWER" }
  | { type: "HYDRATE";    items: CartItem[] };

export interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

// ── Reducer — pure function, easy to test ──────────────────
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {

    case "HYDRATE":
      return { ...state, items: action.items };

    case "ADD": {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id
      );
      // Cap qty at 10 per item — prevents abuse
      const newQty = Math.min((existing?.qty ?? 0) + action.qty, 10);
      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((i) =>
            i.product.id === action.product.id ? { ...i, qty: newQty } : i
          ),
        };
      }
      return {
        ...state,
        isOpen: true,
        items: [...state.items, { product: action.product, qty: newQty }],
      };
    }

    case "REMOVE":
      return {
        ...state,
        items: state.items.filter((i) => i.product.id !== action.productId),
      };

    case "UPDATE_QTY": {
      // qty <= 0 removes item; cap at 10
      const safeQty = Math.min(Math.max(0, action.qty), 10);
      if (safeQty === 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.product.id !== action.productId),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId ? { ...i, qty: safeQty } : i
        ),
      };
    }

    case "CLEAR":
      return { ...state, items: [] };

    case "OPEN_DRAWER":
      return { ...state, isOpen: true };

    case "CLOSE_DRAWER":
      return { ...state, isOpen: false };

    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────
const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "velour_cart_v1";

// ── Safe localStorage helpers — never throws ──────────────
function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // Validate structure before trusting storage
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.qty === "number" &&
        item.qty > 0 &&
        item.product &&
        typeof item.product.id === "string"
    );
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or disabled — fail silently
  }
}

// ── Provider ───────────────────────────────────────────────
export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  // Hydrate from localStorage on mount (client only)
  useEffect(() => {
    const stored = loadCart();
    if (stored.length > 0) {
      dispatch({ type: "HYDRATE", items: stored });
    }
  }, []);

  // Persist to localStorage whenever items change
  useEffect(() => {
    saveCart(state.items);
  }, [state.items]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = state.isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [state.isOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && state.isOpen) {
        dispatch({ type: "CLOSE_DRAWER" });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state.isOpen]);

  // Derived values
  const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal  = state.items.reduce(
    (sum, i) => sum + i.product.price * i.qty, 0
  );

  // Stable callbacks — won't cause unnecessary re-renders
  const addItem = useCallback((product: Product, qty = 1) => {
    dispatch({ type: "ADD", product, qty });
  }, []);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "REMOVE", productId });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    dispatch({ type: "UPDATE_QTY", productId, qty });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const openCart = useCallback(() => {
    dispatch({ type: "OPEN_DRAWER" });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: "CLOSE_DRAWER" });
  }, []);

  return (
    <CartContext.Provider value={{
      items:      state.items,
      isOpen:     state.isOpen,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      openCart,
      closeCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

// ── Hook — throws if used outside provider ─────────────────
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}