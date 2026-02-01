"use client";

import { useEffect, useRef } from "react";
import {
  hashString,
  deriveVisualParams,
  type VisualParams,
} from "@/lib/hash";

interface DuckCanvasProps {
  input: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  alpha: number;
}

function toHsl(h: number, s: number, l: number): string {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

function drawDuck(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  time: number,
  params: VisualParams
) {
  const floatOffset = Math.sin(time * 0.002 * params.speed) * 15;
  const wobble = Math.sin(time * 0.003 * params.breathingRate) * 0.15;
  const breath = 1 + Math.sin(time * 0.002 * params.breathingRate) * 0.08;

  const y = centerY + floatOffset;
  const scale = breath;

  ctx.save();
  ctx.translate(centerX, y);
  ctx.rotate(wobble);
  ctx.scale(scale, scale);

  // Body - ellipse
  ctx.fillStyle = toHsl(params.hue, 70, 55);
  ctx.beginPath();
  ctx.ellipse(0, 0, 40, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body outline
  ctx.strokeStyle = toHsl(params.hue, 60, 40);
  ctx.lineWidth = 2;
  ctx.stroke();

  // Head
  ctx.fillStyle = toHsl(params.hue, 70, 60);
  ctx.beginPath();
  ctx.arc(35, -15, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Beak
  ctx.fillStyle = toHsl(40, 90, 55);
  ctx.beginPath();
  ctx.ellipse(50, -12, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = toHsl(35, 80, 45);
  ctx.stroke();

  // Eye
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.arc(42, -18, 4, 0, Math.PI * 2);
  ctx.fill();

  // Wing
  ctx.fillStyle = toHsl(params.hue, 65, 50);
  ctx.beginPath();
  ctx.ellipse(-5, -5, 15, 25, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export default function DuckCanvas({ input }: DuckCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const hash = hashString(input || " ");
    const params = deriveVisualParams(hash);

    const particleCount = Math.min(
      Math.max(params.particleDensity, 50),
      150
    );
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * params.speed * 0.5,
        vy: (Math.random() - 0.5) * params.speed * 0.5,
        size: 1 + Math.random() * 2,
        hue: (params.hue + (Math.random() - 0.5) * 30 + 360) % 360,
        alpha: 0.3 + Math.random() * 0.4,
      });
    }

    let animationId: number;
    const startTime = performance.now();

    const animate = () => {
      const time = performance.now() - startTime;
      const w = canvas.width;
      const h = canvas.height;

      // Clear with subtle gradient background
      const gradient = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        Math.max(w, h)
      );
      gradient.addColorStop(0, toHsl(params.hue, 30, 8));
      gradient.addColorStop(0.5, toHsl((params.hue + 30) % 360, 25, 5));
      gradient.addColorStop(1, toHsl((params.hue + 60) % 360, 20, 3));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Update and draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        const waveX =
          Math.sin(time * 0.001 * params.speed + p.x * 0.01) *
          params.distortion *
          5;
        const waveY =
          Math.cos(time * 0.001 * params.speed + p.y * 0.01) *
          params.distortion *
          5;

        ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x + waveX, p.y + waveY, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw duck
      const centerX = w / 2;
      const centerY = h / 2 - 80;
      drawDuck(ctx, centerX, centerY, time, params);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [input]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
