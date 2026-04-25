"use client";

import { LenisProvider } from "@/lib/lenis-context";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <LenisProvider>{children}</LenisProvider>;
}
