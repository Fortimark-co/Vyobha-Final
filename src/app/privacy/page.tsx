import type { Metadata } from "next";
import { ScrollSection } from "@/components/scroll/ScrollSection";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Privacy Policy" />
    </>
  );
}
