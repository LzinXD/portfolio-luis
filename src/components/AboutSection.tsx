import HudFrame from "./HudFrame";
import devAvatar from "@/assets/dev-avatar-placeholder.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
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
