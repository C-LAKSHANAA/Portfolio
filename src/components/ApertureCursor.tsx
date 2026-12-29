import React, { useEffect, useRef } from 'react';

interface ApertureCursorProps {
  label: string | null;
  reducedMotion: boolean;
}

export const ApertureCursor: React.FC<ApertureCursorProps> = ({ label, reducedMotion }) => {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.5;
    let tx = x;
    let ty = y;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (reducedMotion) {
        el.style.left = `${tx}px`;
        el.style.top = `${ty}px`;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    if (!reducedMotion) {
      const tick = () => {
        x += (tx - x) * 0.24;
        y += (ty - y) * 0.24;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reducedMotion]);

  const expanded = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed pointer-events-none z-[90] -translate-x-1/2 -translate-y-1/2 hidden pointer-fine:flex items-center justify-center font-mono-tech text-[10px] tracking-[0.14em] uppercase font-medium transition-[width,height,background-color,border-color] duration-200 ease-out"
      style={{
        width: expanded ? '98px' : '20px',
        height: expanded ? '28px' : '20px',
        backgroundColor: expanded ? '#EDEAE2' : 'transparent',
        border: expanded ? '1px solid #EDEAE2' : '1px solid rgba(216, 220, 227, 0.6)',
        color: '#0B0B0D',
      }}
    >
      {label && <span>{label}</span>}
    </div>
  );
};
