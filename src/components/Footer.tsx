import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-white/60">
          <Zap className="h-4 w-4 text-accent" />
          <span>Velocity</span>
          <span className="text-white/30">· © 2026</span>
        </div>
        <nav className="flex gap-6 text-sm text-white/50">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
