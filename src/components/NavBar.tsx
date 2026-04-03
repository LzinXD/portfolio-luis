import { useState, useCallback } from "react";

const navItems = [
  { label: "SKILLS", href: "#skills" },
  { label: "MISSÕES", href: "#projects" },
  { label: "INTEL", href: "#about" },
  { label: "CONTATO", href: "#contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const handleNav = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="container mx-auto px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleNav(e, "#")}
          className="font-orbitron text-sm font-bold text-tactical tracking-widest hover:text-glow-tactical transition-all duration-300"
        >
          ◆ DIAMOND DEV
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="relative font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-tactical transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-tactical after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden font-mono text-xs text-tactical transition-all duration-200"
        >
          {open ? "[FECHAR]" : "[MENU]"}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden border-t border-border bg-background/95 backdrop-blur-md overflow-hidden transition-all duration-400 ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {navItems.map((item, idx) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleNav(e, item.href)}
            className="block px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-tactical border-b border-border/50 transition-all duration-300"
            style={{ transitionDelay: open ? `${idx * 50}ms` : "0ms" }}
          >
            ▸ {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;
