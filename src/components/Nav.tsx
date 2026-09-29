import { useEffect, useState } from "react";

const links = [
  { href: "#pfadfinden", label: "Pfadfinden" },
  { href: "#stamm", label: "Unser Stamm" },
  { href: "#mitmachen", label: "Mitmachen" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-green/95 text-sand backdrop-blur-md" : "bg-transparent text-white"
      }`}
    >
      <div className="px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img src="/vcp-logo.svg" alt="" className="h-9 w-9 rounded-lg brightness-0 invert" />
            <span className="text-lg font-bold tracking-tight md:text-xl">Stamm Hasalaha</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-bold tracking-wide opacity-90 transition hover:opacity-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="rounded-full bg-gold px-4 py-2 text-sm font-bold text-green-deep transition hover:bg-gold-soft"
            >
              Schnuppern
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="mb-1.5 block h-0.5 w-6 bg-current" />
            <span className="mb-1.5 block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 py-6 md:hidden md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-lg font-bold"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
