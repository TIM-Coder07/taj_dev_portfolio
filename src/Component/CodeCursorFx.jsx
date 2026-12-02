"use client";
import { useEffect, useRef } from "react";

const TOKENS = ["</>", "{ }", "=>", "const", "( )", "[ ]", ";", "&&", "===", "fn()", "<div>", "async", "return", "0", "1"];
const FONT = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const MAX = 140;

const canvasStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  pointerEvents: "none",
  zIndex: 9999,
};

export default function CodeCursorFx() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let raf = 0;
    let w = 0;
    let h = 0;
    let last = { x: -999, y: -999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x, y, burst) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 2 + Math.random() * 4 : 0.3 + Math.random() * 0.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: burst ? Math.sin(angle) * speed : -0.4 - Math.random() * 0.8,
        life: 1,
        decay: burst ? 0.012 + Math.random() * 0.008 : 0.016 + Math.random() * 0.01,
        size: burst ? 14 + Math.random() * 8 : 12 + Math.random() * 4,
        text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
        accent: Math.random() < 0.6,
      });
      if (particles.length > MAX) particles.splice(0, particles.length - MAX);
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(p.life, 0) * 0.9;
        ctx.fillStyle = p.accent ? "#c6f36a" : "#ffffff";
        ctx.font = `${p.size}px ${FONT}`;
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;
      raf = particles.length ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;
      if (Math.hypot(x - last.x, y - last.y) < 24) return;
      last = { x, y };
      spawn(x, y, false);
      start();
    };

    const onDown = (e) => {
      for (let i = 0; i < 16; i++) spawn(e.clientX, e.clientY, true);
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" style={canvasStyle} />;
}