import HudFrame from "./HudFrame";

const projects = [
  {
    codename: "PHANTOM PAIN",
    title: "E-Commerce Platform",
    description: "Plataforma de comércio eletrônico de alta performance com pagamentos integrados e gestão de inventário em tempo real.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    status: "DEPLOYED",
  },
  {
    codename: "GROUND ZEROES",
    title: "Dashboard Analytics",
    description: "Painel de análise de dados com visualizações interativas e relatórios automatizados para tomada de decisão.",
    tech: ["Next.js", "D3.js", "Python", "AWS"],
    status: "ACTIVE",
  },
  {
    codename: "PEACE WALKER",
    title: "Social Network API",
    description: "API RESTful para rede social com autenticação, feeds em tempo real e sistema de mensagens.",
    tech: ["Go", "Redis", "Docker", "gRPC"],
    status: "DEPLOYED",
  },
  {
    codename: "SNAKE EATER",
    title: "AI Code Assistant",
    description: "Assistente de código com IA integrada para revisão automática, sugestões de refactoring e documentação.",
    tech: ["Python", "TypeScript", "OpenAI", "VSCode"],
    status: "IN_DEV",
  },
];

const statusColor: Record<string, string> = {
  DEPLOYED: "text-tactical",
  ACTIVE: "text-tactical",
  IN_DEV: "text-danger",
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-muted/30 relative">
      <div className="absolute inset-0 scanline pointer-events-none opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-tactical" />
          <h2 className="font-orbitron text-2xl font-bold text-foreground uppercase tracking-wider">
            Missões
          </h2>
          <div className="flex-1 h-px bg-border" />
          <span className="font-mono text-xs text-muted-foreground">PROJECT_LOG</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <HudFrame key={project.codename} className="p-8 bg-card/60 backdrop-blur-sm group hover:border-tactical/50 transition-all duration-500">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-muted-foreground">MISSION_{String(idx + 1).padStart(2, "0")}</span>
                <span className={`font-mono text-xs ${statusColor[project.status] || "text-muted-foreground"}`}>
                  [{project.status}]
                </span>
              </div>

              {/* Codename */}
              <h3 className="font-orbitron text-lg font-bold text-danger mb-1 tracking-wide">
                {project.codename}
              </h3>
              <h4 className="font-rajdhani text-xl text-foreground font-semibold mb-3">
                {project.title}
              </h4>

              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs px-2 py-1 border border-border text-tactical bg-muted/50">
                    {t}
                  </span>
                ))}
              </div>

              {/* Bottom line decoration */}
              <div className="mt-6 h-px bg-border group-hover:bg-tactical/40 transition-colors duration-500" />
            </HudFrame>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
