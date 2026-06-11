export function SiteFooter() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 grayscale opacity-60">
          <div className="size-6 rounded-sm bg-obsidian flex items-center justify-center text-white font-bold text-[10px] font-display">C</div>
          <span className="font-display text-sm font-bold tracking-tight">CHARVEX GLOBAL LLP</span>
        </div>
        <p className="text-[10px] font-medium text-brand-muted uppercase tracking-widest">
          © {new Date().getFullYear()} International Career Standards
        </p>
        <div className="flex gap-6 text-[10px] font-bold uppercase tracking-wider text-obsidian">
          <a href="#" className="hover:text-brand-accent transition-colors">Terms</a>
          <a href="#" className="hover:text-brand-accent transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-accent transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
