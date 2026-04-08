import { useEffect, useState } from "react";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING SYSTEMS...");

  useEffect(() => {
    const messages = [
      { at: 15, text: "ESTABLISHING SECURE LINK..." },
      { at: 35, text: "LOADING OPERATIVE DATA..." },
      { at: 55, text: "DECRYPTING INTEL..." },
      { at: 75, text: "CALIBRATING iDROID..." },
      { at: 90, text: "SYSTEM READY" },
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 4 + 1;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const msg = [...messages].reverse().find((m) => next >= m.at);
        if (msg) setStatusText(msg.text);
        return next;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center gap-8 transition-opacity duration-500"
      style={{ opacity: progress >= 100 ? 0 : 1 }}
    >
      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-20" />

      {/* Diamond Dogs logo text */}
      <div className="text-center">
        <div className="font-orbitron text-4xl md:text-5xl font-bold text-tactical text-glow-tactical mb-2">
          ◆
        </div>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold text-foreground tracking-[0.3em] uppercase">
          Diamond Dogs
        </h1>
        <p className="font-mono text-xs text-muted-foreground mt-2 tracking-widest">
          PORTFOLIO SYSTEM
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-80">
        <div className="h-1 bg-border overflow-hidden">
          <div
            className="h-full bg-tactical transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between mt-2 font-mono text-xs">
          <span className="text-tactical animate-scan-pulse">{statusText}</span>
          <span className="text-muted-foreground">{Math.floor(progress)}%</span>
        </div>
      </div>

      <div className="text-center">
        <p className="font-mono text-xs text-muted-foreground mt-2 tracking-widest">
          by LzinXD
        </p>
      </div>

      {/* HUD corners */}
      <div className="absolute top-4 left-4 font-mono text-xs text-tactical/40">▸ SYS_BOOT</div>
      <div className="absolute bottom-4 right-4 font-mono text-xs text-muted-foreground">v1.0.0</div>
    </div>
  );
};

export default LoadingScreen;
