"use client";
import { useEffect, useRef } from "react";

/** ฝุ่นหน้างานลอยช้า ๆ บนภาพ · หยุดเมื่อพ้นจอหรือเครื่องตั้งค่าลดการเคลื่อนไหว */
export function Dust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const c = cv?.getContext("2d");
    if (!cv || !c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const css = getComputedStyle(document.documentElement);
    const colors = [css.getPropertyValue("--white"), css.getPropertyValue("--amber-400")];
    const motes = Array.from({ length: 70 }, (_, i) => {
      const z = Math.random();
      return { x: Math.random(), y: Math.random(), r: 0.8 + z * z * 3.4, v: 0.15 + z * 0.55, p: Math.random() * 6.3, color: colors[i % 4 ? 0 : 1] };
    });
    let raf = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio, 2);
      cv.width = cv.clientWidth * d;
      cv.height = cv.clientHeight * d;
      c.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (t: number) => {
      const [w, h] = [cv.clientWidth, cv.clientHeight];
      c.clearRect(0, 0, w, h);
      for (const m of motes) {
        const x = ((m.x * w + (t / 16) * m.v) % (w + 20)) - 10;
        const y = (((m.y * h - (t / 60) * m.v) % h) + h) % h + Math.sin(t / 1800 + m.p) * 12;
        c.globalAlpha = 0.18 + 0.34 * (0.5 + 0.5 * Math.sin(t / 1300 + m.p));
        c.fillStyle = m.color;
        c.beginPath();
        c.arc(x, y, m.r, 0, 6.3);
        c.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
