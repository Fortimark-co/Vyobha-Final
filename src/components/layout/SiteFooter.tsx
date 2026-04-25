export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 md:px-10">
      <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.18em] opacity-60 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Vyobha</span>
        <span />
      </div>
    </footer>
  );
}
