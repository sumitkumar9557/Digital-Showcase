import { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const TRAIL_COUNT = 12;

    // Create trail dots
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden';
    document.body.appendChild(container);

    trailsRef.current = Array.from({ length: TRAIL_COUNT }, (_, i) => {
      const el = document.createElement('div');
      const scale = 1 - i / TRAIL_COUNT;
      const size = Math.round(6 * scale);
      el.style.cssText = `
        position:fixed;
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        pointer-events:none;
        transform:translate(-50%,-50%);
        background:radial-gradient(circle, rgba(139,92,246,${0.8 * scale}), rgba(6,182,212,${0.4 * scale}));
        filter:blur(${1 + i * 0.3}px);
        transition:opacity 0.1s;
        left:-100px;top:-100px;
      `;
      container.appendChild(el);
      return el;
    });

    const trail: { x: number; y: number }[] = Array(TRAIL_COUNT).fill({ x: -100, y: -100 });

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    const onEnter = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };
    const onLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      trailsRef.current.forEach(t => (t.style.opacity = '0'));
    };
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);

    const onDown = () => ring.style.transform = 'translate(-50%,-50%) scale(0.7)';
    const onUp = () => ring.style.transform = 'translate(-50%,-50%) scale(1)';
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    // Detect hoverable elements for ring expansion
    const onHoverIn = () => ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
    const onHoverOut = () => ring.style.transform = 'translate(-50%,-50%) scale(1)';
    const hoverables = document.querySelectorAll('a,button,[role="button"]');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', onHoverIn);
      el.addEventListener('mouseleave', onHoverOut);
    });

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      // Snap dot to cursor
      dot.style.left = `${posRef.current.x}px`;
      dot.style.top = `${posRef.current.y}px`;

      // Lerp ring
      ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.12;
      ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.12;
      ring.style.left = `${ringPosRef.current.x}px`;
      ring.style.top = `${ringPosRef.current.y}px`;

      // Shift trail positions
      trail.unshift({ x: posRef.current.x, y: posRef.current.y });
      trail.pop();

      trailsRef.current.forEach((el, i) => {
        const pos = trail[i] ?? trail[trail.length - 1];
        el.style.left = `${pos.x}px`;
        el.style.top = `${pos.y}px`;
        el.style.opacity = '1';
      });
    };
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      hoverables.forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
      });
      document.body.removeChild(container);
    };
  }, []);

  return (
    <>
      {/* Inner dot — snaps instantly */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: 8,
          height: 8,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, #fff 0%, #a78bfa 60%)',
          boxShadow: '0 0 10px 3px rgba(167,139,250,0.8)',
          opacity: 0,
          transition: 'opacity 0.3s',
          left: -100,
          top: -100,
        }}
      />
      {/* Outer ring — lags behind */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          width: 36,
          height: 36,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%, -50%) scale(1)',
          border: '1.5px solid rgba(139,92,246,0.6)',
          boxShadow: '0 0 12px rgba(139,92,246,0.3), inset 0 0 8px rgba(6,182,212,0.1)',
          opacity: 0,
          transition: 'transform 0.15s ease, opacity 0.3s',
          left: -100,
          top: -100,
        }}
      />
    </>
  );
}
