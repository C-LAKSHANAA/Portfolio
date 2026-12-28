import React, { useEffect, useRef } from 'react';

interface ApertureCursorProps {
  label: string | null;
}

export const ApertureCursor: React.FC<ApertureCursorProps> = ({ label }) => {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const expanded = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed pointer-events-none z-[90] -translate-x-1/2 -translate-y-1/2 hidden pointer-fine:flex items-center justify-center font-mono-tech text-[10px] tracking-[0.14em] uppercase font-medium transition-all duration-200"
      style={{
        width: expanded ? '96px' : '20px',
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
