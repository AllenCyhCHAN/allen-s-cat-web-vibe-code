import React, { useEffect, useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  img: `/images/placeholder-cat-${(i % 6) + 1}.svg`,
  title: i % 2 === 0 ? "喵喵怪" : "黑鼆鼆",
  caption: "Neon purrfection captured in motion.",
}));

export const CatSlider: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const items = useMemo(() => slides, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf: number;
    let last = performance.now();
    const speed = 60; // px per second

    const step = (ts: number) => {
      const dt = (ts - last) / 1000;
      last = ts;
      if (!ref.current) return;
      const node = ref.current;
      node.scrollLeft += speed * dt;
      if (node.scrollLeft + node.clientWidth >= node.scrollWidth - 2) {
        node.scrollTo({ left: 0, behavior: "auto" });
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollBy = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("[data-slide]") as HTMLElement | null;
    const width = card?.offsetWidth ?? 280;
    el.scrollBy({ left: dir * (width + 16), behavior: "smooth" });
  };

  return (
    <section aria-label="Featured Cats" className="relative z-10 mx-auto max-w-6xl px-6 py-12">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-emerald-300 sm:text-3xl">Featured Moments</h2>
          <p className="text-muted-foreground">Swipe to explore highlight shots.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            aria-label="Previous"
            onClick={() => scrollBy(-1)}
            className="rounded-md border border-emerald-700/40 bg-secondary/40 p-2 text-emerald-200 hover:bg-secondary/60"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next"
            onClick={() => scrollBy(1)}
            className="rounded-md border border-emerald-700/40 bg-secondary/40 p-2 text-emerald-200 hover:bg-secondary/60"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
        <div
          ref={ref}
          className="scrollbar-none -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2"
        >
          {items.map((s) => (
            <figure
              key={s.id}
              data-slide
              className="group relative h-56 w-[82%] shrink-0 snap-start overflow-hidden rounded-xl border border-emerald-700/40 bg-card/40 sm:w-[48%] md:h-64 md:w-[38%]"
            >
              <img
                src={s.img}
                alt={s.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <div className="text-emerald-200">{s.title}</div>
                <div className="text-xs text-emerald-300/70">{s.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CatSlider;
