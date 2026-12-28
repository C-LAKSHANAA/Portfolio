import React, { useEffect, useRef } from 'react';
import { ArtworkType } from '../data/portfolio';

interface GenerativeArtworkProps {
  type: ArtworkType;
  width: number;
  height: number;
  blueprint?: boolean;
  reducedMotion?: boolean;
  active?: boolean;
  className?: string;
}

export function drawArtworkFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  type: ArtworkType,
  time: number,
  blueprint: boolean,
  reducedMotion: boolean
) {
  const t = reducedMotion ? 1.2 : time * 0.001;
  ctx.fillStyle = blueprint ? '#080A0F' : '#0B0B0D';
  ctx.fillRect(0, 0, w, h);

  const primary = blueprint ? '#FF3E24' : '#EDEAE2';
  const secondary = blueprint ? 'rgba(255, 62, 36, 0.42)' : 'rgba(216, 220, 227, 0.4)';

  if (type === 'topography') {
    for (let row = 0; row < 16; row++) {
      ctx.beginPath();
      const baseY = h * 0.22 + row * (h * 0.045);
      for (let x = 0; x <= w; x += 8) {
        const dist = Math.abs(x - w * 0.5) / (w * 0.5);
        const amp = Math.max(0, 1 - dist * 0.9) * (h * 0.14);
        const y = baseY - Math.sin(x * 0.03 + t * 1.3 + row * 0.45) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = row % 4 === 0 ? primary : secondary;
      ctx.lineWidth = row % 4 === 0 ? 1.3 : 0.7;
      ctx.stroke();
    }
    ctx.fillStyle = '#FF3E24';
    ctx.fillRect(w * 0.5 - 3, h * 0.38 - 3, 6, 6);
  } else if (type === 'constructivist') {
    ctx.strokeStyle = secondary;
    ctx.lineWidth = 1;
    ctx.strokeRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);
    ctx.beginPath();
    ctx.moveTo(w * 0.48, 0);
    ctx.lineTo(w * 0.48, h);
    ctx.moveTo(0, h * 0.58);
    ctx.lineTo(w, h * 0.58);
    ctx.stroke();

    const pulse = Math.sin(t * 1.4) * (h * 0.02);
    ctx.fillStyle = '#FF3E24';
    ctx.beginPath();
    ctx.arc(w * 0.48, h * 0.58, Math.min(w, h) * 0.14 + pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = primary;
    ctx.fillRect(w * 0.18, h * 0.22, w * 0.24, Math.max(6, h * 0.05));
    ctx.fillRect(w * 0.54, h * 0.22, w * 0.28, 3);
    ctx.fillRect(w * 0.54, h * 0.28, w * 0.2, 3);
  } else if (type === 'wireframe3d') {
    const verts = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    const angY = t * 0.7;
    const angX = 0.45 + Math.sin(t * 0.5) * 0.18;

    const proj = verts.map(([x, y, z]) => {
      const x1 = x * Math.cos(angY) - z * Math.sin(angY);
      const z1 = z * Math.cos(angY) + x * Math.sin(angY);
      const y2 = y * Math.cos(angX) - z1 * Math.sin(angX);
      const z2 = z1 * Math.cos(angX) + y * Math.sin(angX);
      const scale = (Math.min(w, h) * 0.62) / (3.2 - z2);
      return [w * 0.5 + x1 * scale, h * 0.48 + y2 * scale];
    });

    ctx.strokeStyle = primary;
    ctx.lineWidth = 1.1;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(proj[a][0], proj[a][1]);
      ctx.lineTo(proj[b][0], proj[b][1]);
      ctx.stroke();
    });
    ctx.fillStyle = '#FF3E24';
    proj.forEach(([px, py]) => ctx.fillRect(px - 2, py - 2, 4, 4));
  } else {
    for (let i = 0; i < 18; i++) {
      const x = (w / 18) * i;
      const barH = h * (0.35 + 0.35 * Math.sin(t * 1.6 + i * 0.45));
      const y = (h - barH) * 0.5;
      ctx.fillStyle = i === 9 ? '#FF3E24' : i % 2 === 0 ? primary : secondary;
      ctx.fillRect(x + 2, y, Math.max(2, w / 18 - 5), barH);
    }
  }
}

export const GenerativeArtwork: React.FC<GenerativeArtworkProps> = ({
  type,
  width,
  height,
  blueprint = false,
  reducedMotion = false,
  active = true,
  className = 'w-full h-full block',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    if (!active || reducedMotion) {
      drawArtworkFrame(ctx, width, height, type, 1200, blueprint, true);
      return;
    }

    let rafId = 0;
    const render = (now: number) => {
      drawArtworkFrame(ctx, width, height, type, now, blueprint, false);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [type, width, height, blueprint, reducedMotion, active]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};
