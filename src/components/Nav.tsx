import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";

type link = {
  label: string;
  href: string;
};

const links: link[] = [
  { label: "Features", 
    href: "#features" 
  },
  { label: "Pricing", 
    href: "#pricing" 
  },
  { label: "FAQ", 
    href: "#faq" 
  },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header 
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled 
            ? "border-b border-white/10 bg-canvas/80 backdrop-blur-md" 
            : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 font-semibold text-white">
          <Zap className="h-5 w-5 text-accent" />
          Velocity
        </a>

        <ul className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>


        <div className="hidden items-center gap-3 md:flex">
            <a href="#" className="text-sm text-white/70 transition hover:text-white">
                Sign in
            </a>
            <a
                href="#cta"
                className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-lg 
                shadow-accent/20 transition hover:bg-accent/90"
            >
                Get started
            </a>
        </div>
          
        <button
          className="rounded-md p-2 text-white/80 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-canvas px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4 text-sm text-white/80">
            {links.map((link) => (
              <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
              </li>
            ))}
            <li>
                <a
                    href="#cta"
                    onClick={() => setOpen(false)}
                    className="inline-block rounded-full bg-accent px-4 py-2 text-white"
                >
                    Get started
                </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}       