// Importa o componente de moldura estilo HUD (interface tática)
import HudFrame from "./HudFrame";

// Importa a imagem do avatar do desenvolvedor
import devAvatar from "@/assets/dev-avatar-placeholder.jpg";

// Hook customizado para animação ao aparecer na tela (scroll)
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Componente principal da seção "Sobre"
const AboutSection = () => {
  // Hook que retorna a referência do elemento e se ele está visível
  const { ref, isVisible } = useScrollReveal();

  return (
    // Seção principal com animação de entrada baseada na visibilidade
    <section
      id="about"
      ref={ref}
      className={`py-24 relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Efeito visual de scanline por cima da seção */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-30" />

      {/* Container centralizado */}
      <div className="container mx-auto px-6 relative z-10">

        {/* Cabeçalho da seção */}
        <div className="flex items-center gap-4 mb-16">
          {/* Linha decorativa esquerda */}
          <div className="w-12 h-px bg-tactical" />

          {/* Título */}
          <h2 className="font-orbitron text-2xl font-bold text-foreground uppercase tracking-wider">
            Intel
          </h2>

          {/* Linha decorativa direita */}
          <div className="flex-1 h-px bg-border" />

          {/* Subtítulo estilo terminal */}
          <span className="font-mono text-xs text-muted-foreground">
            OPERATIVE_PROFILE
          </span>
        </div>

        {/* Foto do desenvolvedor */}
        <div className="flex justify-center mb-12">
          <HudFrame
            label="OPERATIVE"
            className="p-2 bg-card/50 backdrop-blur-sm inline-block"
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56 overflow-hidden border border-tactical/30">
              
              {/* Imagem com efeito grayscale e transição no hover */}
              <img
                src={devAvatar}
                alt="Developer photo"
                loading="lazy"
                width={512}
                height={512}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />

              {/* Overlay de scanline na imagem */}
              <div className="absolute inset-0 scanline pointer-events-none opacity-40" />

              {/* Codinome exibido na base da imagem */}
              <div className="absolute bottom-0 left-0 right-0 bg-background/80 px-3 py-1.5 font-mono text-xs text-tactical text-center tracking-widest">
                ◆ NAME:Luis Bacelar ◆
              </div>
            </div>
          </HudFrame>
        </div>

        {/* Grid principal: bio + estatísticas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* BIO (ocupa 2 colunas no desktop) */}
          <div className="lg:col-span-2">
            <HudFrame label="BIO" className="p-8 bg-card/50 backdrop-blur-sm">

              {/* Texto principal */}
              <p className="text-foreground text-lg font-rajdhani leading-relaxed mb-4">
                SOBRE
              </p>

              {/* Texto secundário */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sou um desenvolvedor full-stack com uma paixão por criar soluções inovadoras e eficientes. 
                Estou em busca de novos desafios que me permitam aplicar minha criatividade e habilidades técnicas.
              </p>

              {/* Status de disponibilidade */}
              <div className="flex items-center gap-3">
                {/* Indicador visual animado */}
                <div className="w-2 h-2 bg-tactical animate-scan-pulse" />

                {/* Texto de status */}
                <span className="font-mono text-xs text-tactical">
                  DISPONÍVEL PARA NOVOS PROJETOS
                </span>
              </div>
            </HudFrame>
          </div>

          {/* Estatísticas */}
          <div className="space-y-6">
            {[
              { label: "ANOS EXP.", value: "5+", icon: "◆" },
              { label: "PROJETOS", value: "30+", icon: "◆" },
              { label: "RANK", value: "S", icon: "◆" },
            ].map((stat) => (
              <HudFrame
                key={stat.label}
                className="p-5 bg-card/50 backdrop-blur-sm text-center"
              >
                {/* Valor da estatística */}
                <div className="font-orbitron text-3xl font-bold text-tactical text-glow-tactical mb-1 glitch" data-text={stat.value}>
                  {stat.value}
                </div>

                {/* Label da estatística */}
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

// Exporta o componente
export default AboutSection;