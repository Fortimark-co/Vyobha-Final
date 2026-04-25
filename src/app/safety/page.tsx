import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "Safety" };

export default function SafetyPage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Safety hero" />
      <ScrollSection className="min-h-screen" aria-label="Redundancy" />
      <ScrollSection className="min-h-screen" aria-label="Certification" />
      <ScrollSection className="min-h-screen" aria-label="Operations" />
    </>
  );
}
