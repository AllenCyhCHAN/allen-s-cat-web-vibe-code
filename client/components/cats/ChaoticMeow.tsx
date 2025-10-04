import React, { useEffect, useMemo, useRef, useState } from "react";

type Wanderer = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  el?: HTMLImageElement | null;
  imgIndex: number;
  opacity: number;
};

const imgs = [
  "/images/placeholder-cat-1.svg",
  "/images/placeholder-cat-2.svg",
  "/images/placeholder-cat-3.svg",
  "/images/placeholder-cat-4.svg",
  "/images/placeholder-cat-5.svg",
  "/images/placeholder-cat-6.svg",
];

export const ChaoticMeow: React.FC = () => {
  const wrap = useRef<HTMLDivElement | null>(null);
  const walkers = useRef<Wanderer[]>([]);
  const rafRef = useRef<number | null>(null);
  const last = useRef<number>(0);
  const bounds = useRef({ w: 0, h: 0 });
  const [, force] = useState(0);

  const random = (a: number, b: number) => Math.random() * (b - a) + a;

  const init = () => {
    const rect = wrap.current?.getBoundingClientRect();
    bounds.current = { w: rect?.width ?? 800, h: rect?.height ?? 360 };
    const count = Math.floor((bounds.current.w * bounds.current.h) / 18000);
    walkers.current = new Array(Math.min(36, Math.max(12, count))).fill(0).map(() => ({
      x: random(0, bounds.current.w),
      y: random(0, bounds.current.h),
      vx: random(-60, 60),
      vy: random(-60, 60),
      size: random(28, 80),
      rot: random(0, 360),
      rotSpeed: random(-45, 45),
      imgIndex: Math.floor(random(0, imgs.length)),
      opacity: random(0.55, 0.95),
      el: null,
    }));
    force((v) => v + 1);
    requestAnimationFrame(() => {
      const nodes = wrap.current?.querySelectorAll("img[data-meow]") ?? [];
      nodes.forEach((n, i) => (walkers.current[i] && (walkers.current[i].el = n as HTMLImageElement)));
    });
  };

  const step = (ts: number) => {
    if (!last.current) last.current = ts;
    const dt = Math.min(0.032, (ts - last.current) / 1000);
    last.current = ts;

    const { w, h } = bounds.current;

    for (const s of walkers.current) {
      // subtle acceleration noise
      s.vx += random(-10, 10) * dt;
      s.vy += random(-10, 10) * dt;
      // clamp velocity
      const max = 90;
      s.vx = Math.max(-max, Math.min(max, s.vx));
      s.vy = Math.max(-max, Math.min(max, s.vy));

      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.rot += s.rotSpeed * dt;

      // bounce on edges within viewport
      if (s.x < 0) { s.x = 0; s.vx = Math.abs(s.vx); }
      if (s.x > w - s.size) { s.x = w - s.size; s.vx = -Math.abs(s.vx); }
      if (s.y < 0) { s.y = 0; s.vy = Math.abs(s.vy); }
      if (s.y > h - s.size) { s.y = h - s.size; s.vy = -Math.abs(s.vy); }

      if (s.el) {
        s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
        s.el.style.width = `${s.size}px`;
        s.el.style.opacity = `${s.opacity}`;
      }
    }

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    init();
    const onResize = () => {
      init();
      requestAnimationFrame(() => {
        const nodes = wrap.current?.querySelectorAll("img[data-meow]") ?? [];
        nodes.forEach((n, i) => (walkers.current[i].el = n as HTMLImageElement));
      });
    };
    window.addEventListener("resize", onResize);
    rafRef.current = requestAnimationFrame(step);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const nodes = wrap.current?.querySelectorAll("img[data-meow]") ?? [];
    nodes.forEach((n, i) => (walkers.current[i].el = n as HTMLImageElement));
  }, []);

  const spriteImages = useMemo(() => imgs, []);

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 pb-8">
      <h2 className="text-3xl font-bold text-emerald-300 sm:text-4xl">Chaotic Meow</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        A lively playground where every cat roams freely in neon space.
      </p>
      <div
        ref={wrap}
        className="relative mt-8 h-[360px] w-full overflow-hidden rounded-2xl border border-emerald-700/40 bg-[radial-gradient(circle_at_50%_10%,rgba(57,255,136,0.12),transparent_40%)]"
      >
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_95%)]" />
        {walkers.current.map((w, i) => (
          <img
            key={i}
            data-meow
            alt="chaotic cat"
            src={spriteImages[w.imgIndex % spriteImages.length]}
            className="pointer-events-none absolute left-0 top-0 select-none drop-shadow-[0_0_8px_rgba(57,255,136,0.45)]"
            style={{
              transform: `translate3d(${w.x}px, ${w.y}px, 0) rotate(${w.rot}deg)`,
              width: w.size,
              opacity: w.opacity,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default ChaoticMeow;
