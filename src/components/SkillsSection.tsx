import HudFrame from "./HudFrame";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const skills = [
  { category: "LINGUAGENS", items: ["TypeScript", "JavaScript", "Python", "Rust", "Go"] },
  { category: "FRONTEND", items: ["React", "Next.js", "Vue", "Tailwind CSS", "Three.js"] },
  { category: "BACKEND", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis"] },
  { category: "DEVOPS", items: ["Docker", "AWS", "CI/CD", "Kubernetes", "Linux"] },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="skills" ref={ref} className={`py-24 relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div className="absolute inset-0 scanline pointer-events-none opacity-50" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-danger" />
          <h2 className="font-orbitron text-2xl font-bold text-foreground uppercase tracking-wider">
            Arsenal
          </h2>
          <div className="flex-1 h-px bg-border" />
          <span className="font-mono text-xs text-muted-foreground">SKILL_MATRIX</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, idx) => (
            <HudFrame key={group.category} label={`0${idx + 1}`} className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="font-mono text-sm text-tactical mb-4 tracking-widest">{group.category}</h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="text-danger text-xs">▸</span>
                    <span className="font-rajdhani">{item}</span>
                  </li>
                ))}
              </ul>
              {/* Progress bar decoration */}
              <div className="mt-5 h-1 bg-muted overflow-hidden">
                <div
                  className="h-full bg-tactical transition-all duration-1000"
                  style={{ width: `${75 + idx * 7}%` }}
                />
              </div>
            </HudFrame>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
