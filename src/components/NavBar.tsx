import { useState } from "react";

const navItems = [
  { label: "SKILLS", href: "#skills" },
  { label: "MISSÕES", href: "#projects" },
  { label: "INTEL", href: "#about" },
  { label: "CONTATO", href: "#contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <a href="#" className="font-orbitron text-sm font-bold text-tactical tracking-widest">
          ◆ DIAMOND DEV
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-tactical transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden font-mono text-xs text-tactical"
        >
          {open ? "[FECHAR]" : "[MENU]"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-tactical border-b border-border/50 transition-colors"
            >
              ▸ {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
