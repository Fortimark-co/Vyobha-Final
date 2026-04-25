import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="About hero" />
      <ScrollSection className="min-h-screen" aria-label="Story" />
      <ScrollSection className="min-h-screen" aria-label="Team" />
    </>
  );
}
