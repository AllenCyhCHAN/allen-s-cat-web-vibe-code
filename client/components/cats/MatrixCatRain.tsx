import React, { useEffect, useMemo, useRef } from "react";

type Sprite = {
  x: number;
  y: number;
  size: number;
  speed: number; // px per second
  rot: number; // deg
  rotSpeed: number; // deg per second
  opacity: number;
  imgIndex: number;
  el?: HTMLImageElement | null;
};

export interface MatrixCatRainProps {
  images?: string[];
  density?: number; // number of sprites
  className?: string;
}

const defaultImages = [
  "/images/placeholder-cat-1.svg",
  "/images/placeholder-cat-2.svg",
  "/images/placeholder-cat-3.svg",
  "/images/placeholder-cat-4.svg",
  "/images/placeholder-cat-5.svg",
  "/images/placeholder-cat-6.svg",
];

export const MatrixCatRain: React.FC<MatrixCatRainProps> = ({
  images = defaultImages,
  density = 96,
  className,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sprites = useRef<Sprite[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTs = useRef<number>(0);
  const viewport = useRef({ w: 0, h: 0 });
  const [, force] = React.useState(0);

  const count = Math.max(24, Math.min(240, density));

  const random = (min: number, max: number) => Math.random() * (max - min) + min;

  const initSprites = () => {
    const { w, h } = viewport.current;
    sprites.current = new Array(count).fill(0).map(() => ({
      x: random(0, w),
      y: random(-h, 0),
      size: random(24, 96),
      speed: random(40, 140),
      rot: random(0, 360),
      rotSpeed: random(-30, 30),
      opacity: random(0.35, 0.95),
      imgIndex: Math.floor(random(0, images.length)),
      el: null,
    }));
    // trigger a render so <img> nodes mount
    force((v) => v + 1);
  };

  const handleResize = () => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    viewport.current = {
      w: rect?.width ?? window.innerWidth,
      h: rect?.height ?? window.innerHeight,
    };
  };

  const animate = (ts: number) => {
    if (!lastTs.current) lastTs.current = ts;
    const dt = (ts - lastTs.current) / 1000; // seconds
    lastTs.current = ts;
    const { h, w } = viewport.current;

    for (const s of sprites.current) {
      s.y += s.speed * dt;
      s.rot += s.rotSpeed * dt;
      if (s.y - s.size > h) {
        // reset to the top with slight randomness
        s.y = -random(20, h * 0.5);
        s.x = random(0, w);
        s.speed = random(40, 140);
        s.size = random(24, 96);
        s.opacity = random(0.35, 0.95);
        s.rotSpeed = random(-30, 30);
        s.imgIndex = Math.floor(random(0, images.length));
      }
      if (s.el) {
        s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
        s.el.style.width = `${s.size}px`;
        s.el.style.opacity = `${s.opacity}`;
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    handleResize();
    initSprites();

    const onResize = () => {
      handleResize();
      // reinit to fill new space smoothly
      initSprites();
      // re-bind element refs after next paint
      requestAnimationFrame(() => {
        const nodes = wrapperRef.current?.querySelectorAll("img[data-sprite]") ?? [];
        nodes.forEach((node, i) => {
          sprites.current[i] && (sprites.current[i].el = node as HTMLImageElement);
        });
      });
    };

    window.addEventListener("resize", onResize);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [density, images.length]);

  // Bind refs once mounted
  useEffect(() => {
    const nodes = wrapperRef.current?.querySelectorAll("img[data-sprite]") ?? [];
    nodes.forEach((node, i) => {
      sprites.current[i] && (sprites.current[i].el = node as HTMLImageElement);
    });
  }, []);

  const spriteImages = useMemo(() => images, [images]);

  return (
    <div
      ref={wrapperRef}
      className={
        "pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] " +
        (className || "")
      }
      aria-hidden
    >
      {sprites.current.length === 0
        ? null
        : sprites.current.map((s, i) => (
            <img
              key={i}
              data-sprite
              alt="cat rain"
              src={spriteImages[s.imgIndex % spriteImages.length]}
              className="absolute top-0 left-0 select-none opacity-70 drop-shadow-[0_0_6px_rgba(57,255,136,0.35)]"
              style={{
                transform: `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`,
                width: s.size,
                opacity: s.opacity,
              }}
            />
          ))}
    </div>
  );
};

export default MatrixCatRain;
