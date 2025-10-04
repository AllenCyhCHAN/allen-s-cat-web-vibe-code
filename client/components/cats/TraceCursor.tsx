import React, { useEffect, useRef } from "react";

export interface TraceCursorProps {
  enabled: boolean;
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export const TraceCursor: React.FC<TraceCursorProps> = ({ enabled }) => {
  const target = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const pos = useRef({ x: target.current.x, y: target.current.y });
  const rafRef = useRef<number | null>(null);
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        target.current.x = e.touches[0].clientX;
        target.current.y = e.touches[0].clientY;
      }
    };
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch as any);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (elRef.current) elRef.current.style.opacity = "0";
      return;
    }

    const step = () => {
      const ease = 0.15;
      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      pos.current.x += dx * ease;
      pos.current.y += dy * ease;

      const angle = Math.atan2(dy, dx);
      if (elRef.current) {
        elRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%) rotate(${angle}rad)`;
        elRef.current.style.opacity = "1";
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  return (
    <div
      ref={elRef}
      className="pointer-events-none fixed left-0 top-0 z-[60] opacity-0 drop-shadow-[0_0_10px_rgba(57,255,136,0.6)]"
      aria-hidden
    >
      <img
        src="/images/placeholder-cat-2.svg"
        alt="trace cat"
        className="h-10 w-10 -rotate-12 select-none"
      />
    </div>
  );
};

export default TraceCursor;
