export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream px-6 py-12 md:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <span className="eyebrow opacity-70">© {new Date().getFullYear()} Vyobha Aerospace</span>
        <span className="font-signature text-saddle-soft text-2xl">V. Vyobha</span>
      </div>
    </footer>
  );
}
