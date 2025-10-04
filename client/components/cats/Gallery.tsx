import React, { useEffect, useRef, useState } from "react";

const items = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  img: `/images/placeholder-cat-${(i % 6) + 1}.svg`,
  name: i % 2 === 0 ? "喵喵怪" : "黑鼆鼆",
  desc: "Curious, cuddly, and always camera-ready.",
}));

export const Gallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const nodes = containerRef.current?.querySelectorAll('[data-card]') ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.index);
          if (entry.isIntersecting) {
            setVisible((v) => ({ ...v, [idx]: true }));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section id="gallery" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold text-emerald-300 sm:text-4xl">Gallery</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Snapshots of 喵喵怪 and 黑鼆鼆 in their neon playground.
      </p>

      <div
        ref={containerRef}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
      >
        {items.map((item, idx) => (
          <article
            key={item.id}
            data-card
            data-index={idx}
            className={`group relative overflow-hidden rounded-xl border border-emerald-700/40 bg-card/40 p-3 shadow-[0_0_10px_rgba(57,255,136,0.12)] transition-all duration-700 ${
              visible[idx]
                ? "animate-fade-in-up opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            <div className="relative aspect-square overflow-hidden rounded-lg bg-black">
              <img
                src={item.img}
                alt={`${item.name} photo`}
                className="h-full w-full scale-105 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(57,255,136,0.15),transparent_40%)]" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-emerald-200">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <span className="rounded-md border border-emerald-700/40 bg-secondary/30 px-2 py-1 text-xs text-emerald-300">
                #{String(item.id + 1).padStart(2, "0")}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
