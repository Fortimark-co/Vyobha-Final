import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Experience hero" />
      <ScrollSection className="min-h-screen" aria-label="Cabin" />
      <ScrollSection className="min-h-screen" aria-label="Journey" />
      <ScrollSection className="min-h-screen" aria-label="Arrival" />
    </>
  );
}
