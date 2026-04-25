import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Terms & Conditions" />
    </>
  );
}
