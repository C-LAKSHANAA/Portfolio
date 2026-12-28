import React, { useEffect, useRef } from 'react';

interface AtmosphereLayerProps {
  xrayGrid: boolean;
  reducedMotion: boolean;
}

export const AtmosphereLayer: React.FC<AtmosphereLayerProps> = ({ xrayGrid, reducedMotion }) => {
  const lightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      if (lightRef.current) {
        lightRef.current.style.left = `${e.clientX}px`;
        lightRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  return (
    <>
      <div className="atmospheric-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      {!reducedMotion && (
        <div
          ref={lightRef}
          aria-hidden="true"
          className="fixed hidden pointer-fine:block w-[540px] h-[540px] pointer-events-none z-[5] -translate-x-1/2 -translate-y-1/2"
          style={{
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(216, 220, 227, 0.08) 0%, rgba(11, 11, 13, 0) 68%)',
          }}
        />
      )}

      {/* Architectural Swiss Hairline Grid Overlay */}
      <div className={`swiss-grid ${xrayGrid ? 'xray-active' : ''}`} aria-hidden="true">
        <div className="w-full h-full grid grid-cols-4 md:grid-cols-12 px-4 sm:px-8">
          <div className="border-l grid-line h-full relative">
            <span className="crosshair-mark absolute top-14 sm:top-16 -left-[4px] font-mono-tech">+</span>
            <span className="crosshair-mark absolute bottom-14 sm:bottom-16 -left-[4px] font-mono-tech">+</span>
          </div>
          <div className="hidden md:block border-l grid-line h-full col-span-3 relative">
            <span className="crosshair-mark absolute top-1/2 -left-[4px] font-mono-tech">+</span>
          </div>
          <div className="hidden md:block border-l grid-line h-full col-span-4 relative">
            <span className="crosshair-mark absolute top-14 sm:top-16 -left-[4px] font-mono-tech">+</span>
            <span className="crosshair-mark absolute bottom-14 sm:bottom-16 -left-[4px] font-mono-tech">+</span>
          </div>
          <div className="col-span-3 md:col-span-4 border-l border-r grid-line h-full relative">
            <span className="crosshair-mark absolute top-14 sm:top-16 -right-[4px] font-mono-tech">+</span>
            <span className="crosshair-mark absolute bottom-14 sm:bottom-16 -right-[4px] font-mono-tech">+</span>
          </div>
        </div>
        <div className="absolute top-14 sm:top-16 left-0 right-0 border-t grid-line" />
        <div className="absolute bottom-14 sm:bottom-16 left-0 right-0 border-t grid-line" />
      </div>
    </>
  );
};
