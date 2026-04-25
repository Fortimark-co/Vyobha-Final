import { ScrollSection } from "@/components/scroll/ScrollSection";

export default function HomePage() {
  return (
    <>
      <ScrollSection className="min-h-screen" aria-label="Hero" />
      <ScrollSection className="min-h-screen" aria-label="Intro" />
      <ScrollSection className="min-h-screen" aria-label="Highlights" />
      <ScrollSection className="min-h-screen" aria-label="Outro" />
    </>
  );
}
