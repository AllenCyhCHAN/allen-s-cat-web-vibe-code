import React, { useState } from "react";
import MatrixCatRain from "@/components/cats/MatrixCatRain";
import { TraceCursor } from "@/components/cats/TraceCursor";
import { Hero } from "@/components/cats/Hero";
import { Gallery } from "@/components/cats/Gallery";
import CatSlider from "@/components/cats/CatSlider";
import ChaoticMeow from "@/components/cats/ChaoticMeow";

export default function Index() {
  const [trace, setTrace] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Background grid and vignette */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(57,255,136,0.15),transparent),radial-gradient(800px_400px_at_110%_10%,rgba(57,255,136,0.08),transparent)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.4),transparent_20%),linear-gradient(180deg,rgba(0,0,0,0.4),transparent_25%)]" />

      {/* Matrix cat rain */}
      <MatrixCatRain density={120} />

      {/* Content overlay */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <img src="/images/logo-cat.svg" alt="logo" className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider text-emerald-300/90">
            喵喵怪 & 黑鼆鼆
          </span>
        </div>
        <nav className="hidden gap-6 text-sm text-emerald-200/80 sm:flex">
          <a href="#gallery" className="hover:text-emerald-200">Gallery</a>
          <button
            onClick={() => setTrace((t) => !t)}
            className="rounded-md border border-emerald-700/40 bg-secondary/40 px-3 py-1.5 text-emerald-200 hover:bg-secondary/60"
          >
            {trace ? "Disable Trace" : "Enable Trace"}
          </button>
        </nav>
      </header>

      <main>
        <Hero onToggleTrace={() => setTrace((t) => !t)} traceEnabled={trace} />
        {/* Slider between hero and gallery */}
        <CatSlider />
        {/* Chaotic Meow section */}
        <ChaoticMeow />
        <Gallery />
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-6 py-12 text-sm text-muted-foreground">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p>
            © {new Date().getFullYear()} 喵喵怪 & 黑鼆鼆 • Built with love and neon.
          </p>
          <p className="text-emerald-300/80">Matrix Cat Rain • Purely static</p>
        </div>
      </footer>

      {/* Trace mode */}
      <TraceCursor enabled={trace} />
    </div>
  );
}
