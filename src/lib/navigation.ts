import { navigate } from "astro:transitions/client";

/**
 * Navigates using Astro's ClientRouter when available so the in-memory
 * TanStack QueryClient cache survives across page transitions without
 * touching localStorage.
 */
export function navigateTo(url: string) {
  if (typeof window === "undefined") return;
  try {
    navigate(url);
  } catch {
    window.location.href = url;
  }
}

