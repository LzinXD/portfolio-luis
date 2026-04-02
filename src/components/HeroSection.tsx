import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 scanline pointer-events-none" />
      </div>

      {/* HUD decorations */}
      <div className="absolute top-6 left-6 font-mono text-xs text-tactical/50 animate-scan-pulse">
        ▸ SYSTEM ONLINE
      </div>
      <div className="absolute top-6 right-6 font-mono text-xs text-muted-foreground">
        STATUS: <span className="text-tactical">ACTIVE</span>
      </div>
      <div className="absolute bottom-6 left-6 font-mono text-xs text-muted-foreground">
        LAT 00.0000 / LON 00.0000
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-3xl">
          {/* Codename label */}
          <div className="flex items-center gap-3 mb-4 animate-slide-in">
            <div className="w-8 h-px bg-tactical" />
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-tactical">
              Codename: Developer
            </span>
          </div>

          {/* Main title */}
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-foreground mb-2 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            VENOM
          </h1>
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-tactical text-glow-tactical mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            DEVELOPER
          </h1>

          {/* Subtitle */}
          <p className="font-rajdhani text-xl md:text-2xl text-sand font-light mb-2 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            Full Stack Developer — Tactical Solutions Architect
          </p>
          <p className="font-mono text-sm text-muted-foreground max-w-lg animate-fade-up" style={{ animationDelay: '0.4s' }}>
            &gt; Construindo software que faz a diferença. Especializado em
            aplicações web de alta performance e sistemas escaláveis.
          </p>

          {/* CTA */}
          <div className="flex gap-4 mt-10 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <a href="#projects" className="inline-flex items-center gap-2 bg-tactical text-tactical-foreground font-mono text-sm uppercase tracking-widest px-6 py-3 border border-tactical-glow/30 hover:bg-tactical-glow hover:shadow-[0_0_20px_hsl(80_60%_45%/0.3)] transition-all duration-300">
              ▸ VER PROJETOS
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 border border-border text-foreground font-mono text-sm uppercase tracking-widest px-6 py-3 hover:border-tactical hover:text-tactical transition-all duration-300">
              CONTATO
            </a>
          </div>
        </div>
      </div>

      {/* Side decoration */}
      <div className="hidden md:block absolute right-12 top-1/2 -translate-y-1/2">
        <div className="flex flex-col items-center gap-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-1 h-6 bg-tactical/20" style={{ opacity: 0.2 + i * 0.1 }} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
