import { useEffect, useRef, useState, useCallback } from 'react';

const RING_SIZE = 28;
const DOT_SIZE = 8;
const HOVER_COLOR = '#ffcc00';
const RING_LERP = 0.12;

interface Vec2 {
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [mobile, setMobile] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const mouse = useRef<Vec2>({ x: -200, y: -200 });
  const ringPos = useRef<Vec2>({ x: -200, y: -200 });
  const rafId = useRef<number>(0);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  useEffect(() => {
    const check = () =>
      setMobile(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
      );
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const handlePointer = useCallback((x: number, y: number) => {
    mouse.current = { x, y };
    if (!visible) setVisible(true);
  }, [visible]);

  const checkHover = useCallback((target: EventTarget) => {
    const el = (target as HTMLElement).closest<HTMLElement>(
      'a, button, [role="button"], input, textarea, select, label, [data-magnetic], .cursor-pointer'
    );
    setHovering(!!el);
  }, []);

  const tick = useCallback(() => {
    ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, RING_LERP);
    ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, RING_LERP);

    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${ringPos.current.x - RING_SIZE / 2}px, ${ringPos.current.y - RING_SIZE / 2}px, 0)`;
    }
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${mouse.current.x - DOT_SIZE / 2}px, ${mouse.current.y - DOT_SIZE / 2}px, 0)`;
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (mobile) return;

    const onMove = (e: MouseEvent) => {
      handlePointer(e.clientX, e.clientY);
      checkHover(e.target);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId.current);
    };
  }, [mobile, visible, tick, handlePointer, checkHover]);

  if (mobile) return null;

  const ringScale = hovering ? 1.2 : 1;
  const ringColor = hovering ? HOVER_COLOR : '#4caf80';
  const ringGlow = `0 0 10px rgba(76, 175, 80, 0.4)`;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease',
          mixBlendMode: 'difference',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: `2px solid ${ringColor}`,
            boxShadow: ringGlow,
            transform: `scale(${ringScale})`,
            transition:
              'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s ease, box-shadow 0.2s ease',
          }}
        />
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: '#4caf80',
            boxShadow: '0 0 6px rgba(76, 175, 80, 0.6)',
          }}
        />
      </div>
    </>
  );
}