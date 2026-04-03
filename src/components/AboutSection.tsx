import HudFrame from "./HudFrame";
import devAvatar from "@/assets/dev-avatar-placeholder.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="about" ref={ref} className={`py-24 relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div className="absolute inset-0 scanline pointer-events-none opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-tactical" />
          <h2 className="font-orbitron text-2xl font-bold text-foreground uppercase tracking-wider">
            Intel
          </h2>
          <div className="flex-1 h-px bg-border" />
          <span className="font-mono text-xs text-muted-foreground">OPERATIVE_PROFILE</span>
        </div>

        {/* Dev Photo */}
        <div className="flex justify-center mb-12">
          <HudFrame label="OPERATIVE" className="p-2 bg-card/50 backdrop-blur-sm inline-block">
            <div className="relative w-48 h-48 md:w-56 md:h-56 overflow-hidden border border-tactical/30">
              <img
                src={devAvatar}
                alt="Developer photo"
                loading="lazy"
                width={512}
                height={512}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 scanline pointer-events-none opacity-40" />
              <div className="absolute bottom-0 left-0 right-0 bg-background/80 px-3 py-1.5 font-mono text-xs text-tactical text-center tracking-widest">
                ◆ CODENAME: VENOM ◆
              </div>
            </div>
          </HudFrame>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main bio */}
          <div className="lg:col-span-2">
            <HudFrame label="BIO" className="p-8 bg-card/50 backdrop-blur-sm">
              <p className="text-foreground text-lg font-rajdhani leading-relaxed mb-4">
                Desenvolvedor Full Stack com mais de 5 anos de experiência criando soluções
                digitais robustas e escaláveis. Apaixonado por código limpo, arquitetura
                de software e por transformar ideias complexas em aplicações elegantes.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Cada linha de código é uma missão. Cada projeto é uma operação tática que
                exige planejamento, execução precisa e adaptabilidade. Minha abordagem
                combina criatividade com disciplina técnica para entregar resultados
                que superam expectativas.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-tactical animate-scan-pulse" />
                <span className="font-mono text-xs text-tactical">DISPONÍVEL PARA NOVOS PROJETOS</span>
              </div>
            </HudFrame>
          </div>

          {/* Stats */}
          <div className="space-y-6">
            {[
              { label: "ANOS EXP.", value: "5+", icon: "◆" },
              { label: "PROJETOS", value: "30+", icon: "◆" },
              { label: "RANK", value: "S", icon: "◆" },
            ].map((stat) => (
              <HudFrame key={stat.label} className="p-5 bg-card/50 backdrop-blur-sm text-center">
                <div className="font-orbitron text-3xl font-bold text-tactical text-glow-tactical mb-1">
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-muted-foreground tracking-widest">
                  {stat.label}
                </div>
              </HudFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
