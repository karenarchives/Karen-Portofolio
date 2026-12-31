"use client";
import { useEffect, useState } from "react";

// Cahaya hijau mengikuti kursor di atas kartu
export function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>(".lift");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}

const roles = ["Informatics student", "Freelance web developer", "Content creator"];

export function Typing() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = roles[0].length, dir = -1, wait = 20, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (wait > 0) wait--;
      else {
        n += dir;
        setText(roles[i].slice(0, n));
        if (n === 0) { dir = 1; i = (i + 1) % roles.length; }
        else if (dir === 1 && n === roles[i].length) { dir = -1; wait = 20; }
      }
      t = setTimeout(tick, 80);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  return <span className="caret">{text}</span>;
}

export function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / 1200));
      setN(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}
