import { ShoppingBag, Orbit, Wallet } from "lucide-react";
import type { Product } from "@/lib/products";
export function Brand() {
  return (
    <span className="brand">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="var(--blue)"
        aria-hidden
      >
        <path d="M0 10 7 0H36L29 10ZM0 23 7 13H28L21 23ZM0 36 7 26H17L10 36Z" />
      </svg>
      FalaTech
    </span>
  );
}
export function Icon({ p }: { p: Product }) {
  const I = { bag: ShoppingBag, ai: Orbit, finance: Wallet, cow: null }[p.icon];
  return (
    <span className="icon" style={{ background: p.accentColor }} aria-hidden>
      {I ? (
        <I />
      ) : (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 10Q2 11 3 3Q6 8 12 7H20Q26 8 29 3Q30 11 23 10M9 10L11 21M23 10L21 21M10 12Q6 10 2 13Q5 18 10 16M22 12Q26 10 30 13Q27 18 22 16" />
          <rect x="9" y="20" width="14" height="8" rx="4" />
          <path d="M13 24h.3M19 24h-.3" />
        </svg>
      )}
    </span>
  );
}
