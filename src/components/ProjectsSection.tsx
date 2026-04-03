import HudFrame from "./HudFrame";
import { Button } from "./ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    codename: "PHANTOM PAIN",
    title: "E-Commerce Platform",
    description: "Plataforma de comércio eletrônico de alta performance com pagamentos integrados e gestão de inventário em tempo real.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    status: "DEPLOYED",
    image: "/placeholder.svg",
    github: "https://github.com",
  },
  {
    codename: "GROUND ZEROES",
    title: "Dashboard Analytics",
    description: "Painel de análise de dados com visualizações interativas e relatórios automatizados para tomada de decisão.",
    tech: ["Next.js", "D3.js", "Python", "AWS"],
    status: "ACTIVE",
    image: "/placeholder.svg",
    github: "https://github.com",
  },
  {
    codename: "PEACE WALKER",
    title: "Social Network API",
    description: "API RESTful para rede social com autenticação, feeds em tempo real e sistema de mensagens.",
    tech: ["Go", "Redis", "Docker", "gRPC"],
    status: "DEPLOYED",
    image: "/placeholder.svg",
    github: "https://github.com",
  },
  {
    codename: "SNAKE EATER",
    title: "AI Code Assistant",
    description: "Assistente de código com IA integrada para revisão automática, sugestões de refactoring e documentação.",
    tech: ["Python", "TypeScript", "OpenAI", "VSCode"],
    status: "IN_DEV",
    image: "/placeholder.svg",
    github: "https://github.com",
  },
];

const statusColor: Record<string, string> = {
  DEPLOYED: "text-tactical",
  ACTIVE: "text-tactical",
  IN_DEV: "text-danger",
};

const ProjectCard = ({ project, idx }: { project: typeof projects[number]; idx: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"}`}
      style={{ transitionDelay: `${idx * 150}ms` }}
    >
      <HudFrame className="p-0 bg-card/60 backdrop-blur-sm group hover:border-tactical/50 hover:scale-[1.02] transition-all duration-500 overflow-hidden h-full">
        {/* Project image */}
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />
          <div className="absolute top-3 left-3">
            <span className="font-mono text-xs text-muted-foreground bg-background/70 px-2 py-1 border border-border">
              MISSION_{String(idx + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className={`font-mono text-xs px-2 py-1 bg-background/70 border border-border ${statusColor[project.status] || "text-muted-foreground"}`}>
              [{project.status}]
            </span>
          </div>
        </div>

        <div className="p-8 pt-5">
          <h3 className="font-orbitron text-lg font-bold text-danger mb-1 tracking-wide">
            {project.codename}
          </h3>
          <h4 className="font-rajdhani text-xl text-foreground font-semibold mb-3">
            {project.title}
          </h4>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="font-mono text-xs px-2 py-1 border border-border text-tactical bg-muted/50 hover:bg-tactical/10 transition-colors duration-300">
                {t}
              </span>
            ))}
          </div>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Button variant="tactical" size="sm" className="w-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
              Ver Repositório
            </Button>
          </a>
          <div className="mt-5 h-px bg-border group-hover:bg-tactical/40 transition-colors duration-500" />
        </div>
      </HudFrame>
    </div>
  );
};

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollReveal();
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
            <HudFrame key={project.codename} className="p-0 bg-card/60 backdrop-blur-sm group hover:border-tactical/50 transition-all duration-500 overflow-hidden">
              {/* Project image */}
              <div className="relative w-full h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-xs text-muted-foreground bg-background/70 px-2 py-1 border border-border">
                    MISSION_{String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`font-mono text-xs px-2 py-1 bg-background/70 border border-border ${statusColor[project.status] || "text-muted-foreground"}`}>
                    [{project.status}]
                  </span>
                </div>
              </div>

              <div className="p-8 pt-5">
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
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-xs px-2 py-1 border border-border text-tactical bg-muted/50">
                      {t}
                    </span>
                  ))}
                </div>

                {/* GitHub button */}
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="tactical" size="sm" className="w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                    Ver Repositório
                  </Button>
                </a>

                {/* Bottom line decoration */}
                <div className="mt-5 h-px bg-border group-hover:bg-tactical/40 transition-colors duration-500" />
              </div>
            </HudFrame>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
