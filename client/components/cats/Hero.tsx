import React from "react";
import { Button } from "@/components/ui/button";

export interface HeroProps {
  onToggleTrace: () => void;
  traceEnabled: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onToggleTrace, traceEnabled }) => {
  return (
    <section className="relative z-10 mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
      <img
        src="/images/logo-cat.svg"
        alt="logo"
        className="mb-6 h-16 w-16 animate-float"
      />
      <h1 className="text-balance bg-gradient-to-b from-primary to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
        喵喵怪 & 黑鼆鼆’s World
      </h1>
      <p className="mt-4 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
        A playful, Matrix-inspired space where cat photos cascade like digital rain.
        Dive into a neon night of whiskers and wonder.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="#gallery">
          <Button className="bg-primary text-primary-foreground shadow-[0_0_20px_rgba(57,255,136,0.35)] hover:shadow-[0_0_24px_rgba(57,255,136,0.55)]">
            Enter Gallery
          </Button>
        </a>
        <Button
          variant="secondary"
          onClick={onToggleTrace}
          className="border border-emerald-700/50 bg-secondary/40 text-emerald-200 hover:bg-secondary/60"
        >
          {traceEnabled ? "Disable Trace Mode" : "Enable Trace Mode"}
        </Button>
        <Button
          variant="ghost"
          className="text-emerald-300 hover:bg-emerald-500/10"
          onClick={() => {}}
        >
          Sound
        </Button>
      </div>

      <div className="pointer-events-none mt-8 text-sm text-emerald-300/70">
        Tip: Toggle Trace Mode and move your cursor — the cat will chase it!
      </div>
    </section>
  );
};

export default Hero;
