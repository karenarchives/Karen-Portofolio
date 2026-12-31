"use client";
import { useEffect, useRef } from "react";

// Graf simpul bergerak; simpul dekat kursor ikut tersambung.
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -999, y: -999 };
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    let last = 0, scrolled = -1000;
    const onScroll = () => { scrolled = performance.now(); };
    const draw = (t = 0) => {
      if (!still) raf = requestAnimationFrame(draw);
      if (t && (t - last < 50 || t - scrolled < 150)) return; // 20 fps, jeda saat scroll
      last = t;
      x.clearRect(0, 0, w, h);
      nodes.forEach((a, i) => {
        if (!still) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        x.fillStyle = "rgba(51,224,146,.6)";
        x.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
        for (const b of [...nodes.slice(i + 1), mouse]) {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            x.strokeStyle = `rgba(51,224,146,${0.25 * (1 - d / 130)})`;
            x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          }
        }
      });
    };
    const size = () => {
      cancelAnimationFrame(raf);
      w = c.width = innerWidth; h = c.height = innerHeight;
      nodes = Array.from({ length: Math.min(28, Math.floor((w * h) / 40000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      }));
      last = 0;
      draw();
    };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    // di HP graf digambar diam saja
    size();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("scroll", onScroll); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="fixed inset-0 -z-10 pointer-events-none" />;
}
