import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Contact hero" />
      <ScrollSection className="min-h-screen" aria-label="Form" />
    </>
  );
}
