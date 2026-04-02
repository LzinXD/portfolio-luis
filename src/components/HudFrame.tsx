import { cn } from "@/lib/utils";

interface HudFrameProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

const HudFrame = ({ children, className, label }: HudFrameProps) => (
  <div className={cn("relative border border-border hud-corner", className)}>
    {label && (
      <div className="absolute -top-3 left-4 bg-background px-2">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-tactical">{label}</span>
      </div>
    )}
    {children}
  </div>
);

export default HudFrame;
