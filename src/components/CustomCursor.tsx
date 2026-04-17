import { useEffect, useRef, useState, useCallback } from 'react';

// ─── Constants ────────────────────────────────────────────────────────────────

const RING_SIZE        = 40;
const DOT_SIZE         = 8;
const RING_LERP        = 0.09;   // lower = more lag (smoother trail)
const MAGNETIC_RADIUS  = 90;
const MAGNETIC_PULL    = 0.28;

const C = {
  primary   : '#16a34a',
  secondary : '#22c55e',
  glow      : 'rgba(34, 197, 94, 0.45)',
  ringBg    : 'rgba(22, 163, 74, 0.10)',
  ringBgHov : 'rgba(22, 163, 74, 0.16)',
} as const;

// ─── Types ────────────────────────────────────────────────────────────────────

interface Vec2 { x: number; y: number }

// ─── Component ────────────────────────────────────────────────────────────────

export default function CustomCursor() {
  // ── Visibility / interaction state (drives CSS only, no RAF re-renders) ──
  const [visible,  setVisible]  = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [mobile,   setMobile]   = useState(false);

  // ── DOM refs ──
  const ringRef  = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null); // ring inner div for scale

  // ── Position refs (no state → zero re-renders in hot path) ──
  const mouse   = useRef<Vec2>({ x: -200, y: -200 }); // start offscreen
  const ringPos = useRef<Vec2>({ x: -200, y: -200 });
  const target  = useRef<Vec2>({ x: -200, y: -200 });
  const rafId   = useRef<number>(0);

  // ── Magnetic anchor ref ──
  const magEl  = useRef<HTMLElement | null>(null);
  const magRect = useRef<DOMRect | null>(null);

  // ── Linear interpolation helper (inline for perf) ──
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  // ─── Mobile detection ────────────────────────────────────────────────────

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

  // ─── RAF animation loop ─────────────────────────────────────────────────

  const tick = useCallback(() => {
    // ── Magnetic pull: nudge target toward nearby element center ──
    if (magEl.current && magRect.current) {
      const r  = magRect.current;
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const dx = target.current.x - cx;
      const dy = target.current.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < MAGNETIC_RADIUS) {
        const f = (1 - dist / MAGNETIC_RADIUS) * MAGNETIC_PULL;
        target.current.x -= dx * f;
        target.current.y -= dy * f;
      }
    }

    // ── Lerp ring toward (possibly nudged) target ──
    ringPos.current.x = lerp(ringPos.current.x, target.current.x, RING_LERP);
    ringPos.current.y = lerp(ringPos.current.y, target.current.y, RING_LERP);

    // ── Apply transforms directly (bypass React state entirely) ──
    if (ringRef.current) {
      ringRef.current.style.transform =
        `translate3d(${ringPos.current.x - RING_SIZE / 2}px, ${ringPos.current.y - RING_SIZE / 2}px, 0)`;
    }
    if (dotRef.current) {
      dotRef.current.style.transform =
        `translate3d(${mouse.current.x - DOT_SIZE / 2}px, ${mouse.current.y - DOT_SIZE / 2}px, 0)`;
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  // ─── Event listeners ────────────────────────────────────────────────────

  useEffect(() => {
    if (mobile) return;

    const onMove = (e: MouseEvent) => {
      mouse.current  = { x: e.clientX, y: e.clientY };
      target.current = { x: e.clientX, y: e.clientY };

      if (!visible) setVisible(true);

      // Detect interactive elements
      const el = (e.target as HTMLElement).closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select, label, [data-magnetic]'
      );

      if (el) {
        setHovering(true);
        magEl.current   = el;
        magRect.current = el.getBoundingClientRect();
      } else {
        setHovering(false);
        magEl.current   = null;
        magRect.current = null;
        // restore exact mouse position (no pull)
        target.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onDown  = () => setClicking(true);
    const onUp    = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove',   onMove,  { passive: true });
    window.addEventListener('mousedown',   onDown);
    window.addEventListener('mouseup',     onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove',   onMove);
      window.removeEventListener('mousedown',   onDown);
      window.removeEventListener('mouseup',     onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId.current);
    };
  }, [mobile, visible, tick]);

  // ─── Don't render on touch/mobile ───────────────────────────────────────

  if (mobile) return null;

  // ─── Derived visual states ───────────────────────────────────────────────

  // Ring inner scale
  const ringScale = clicking ? 0.72 : hovering ? 1.52 : 1;

  // Ring border + bg
  const ringBorder  = C.primary;
  const ringBg      = hovering ? C.ringBgHov : 'transparent';
  const ringGlow    = hovering
    ? `0 0 18px ${C.glow}, 0 0 36px ${C.glow}`
    : `0 0 8px ${C.glow}`;

  // Dot scale — vanish when hovering, pulse when clicking
  const dotScale = hovering ? 0 : clicking ? 2.0 : 1;

  return (
    <>
      {/* ── Outer lagging ring ── */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position : 'fixed',
          top      : 0,
          left     : 0,
          width    : RING_SIZE,
          height   : RING_SIZE,
          pointerEvents : 'none',
          zIndex   : 9999,
          willChange: 'transform',
          opacity  : visible ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
      >
        {/* Inner ring div — handles scale/glow via CSS transition */}
        <div
          ref={innerRef}
          style={{
            width       : '100%',
            height      : '100%',
            borderRadius: '50%',
            border      : `2px solid ${ringBorder}`,
            background  : ringBg,
            boxShadow   : ringGlow,
            backdropFilter: hovering ? 'blur(3px)' : 'none',
            transform   : `scale(${ringScale})`,
            transition  :
              'transform 0.28s cubic-bezier(0.34,1.56,0.64,1), ' +
              'background 0.22s ease, ' +
              'box-shadow 0.22s ease, ' +
              'border-color 0.22s ease',
          }}
        >
          {/* Ping animation on hover */}
          {hovering && (
            <span
              style={{
                position      : 'absolute',
                inset         : 0,
                borderRadius  : '50%',
                background    : `radial-gradient(circle, ${C.glow} 0%, transparent 70%)`,
                opacity       : 0.22,
                animation     : 'cursor-ping 2s ease-out infinite',
                pointerEvents : 'none',
              }}
            />
          )}

          {/* Leaf / seedling icon visible on hover */}
          {hovering && !clicking && (
            <span
              style={{
                position   : 'absolute',
                inset      : 0,
                display    : 'flex',
                alignItems : 'center',
                justifyContent: 'center',
                fontSize   : '11px',
                lineHeight : 1,
                opacity    : 0.7,
                userSelect : 'none',
                pointerEvents: 'none',
                animation  : 'cursor-fade-in 0.18s ease forwards',
              }}
            >
              🌿
            </span>
          )}
        </div>
      </div>

      {/* ── Inner dot (sticks exactly to pointer) ── */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position : 'fixed',
          top      : 0,
          left     : 0,
          width    : DOT_SIZE,
          height   : DOT_SIZE,
          pointerEvents : 'none',
          zIndex   : 9999,
          willChange: 'transform',
          opacity  : visible ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      >
        <div
          style={{
            width       : '100%',
            height      : '100%',
            borderRadius: '50%',
            background  : `radial-gradient(circle, ${C.secondary} 0%, ${C.primary} 100%)`,
            boxShadow   : `0 0 8px ${C.glow}, 0 0 4px ${C.secondary}`,
            transform   : `scale(${dotScale})`,
            transition  :
              'transform 0.22s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        />
      </div>

      {/* ── Keyframe injection (no styled-jsx, plain <style> tag) ── */}
      <style>{`
        @keyframes cursor-ping {
          0%   { transform: scale(1);   opacity: 0.22; }
          70%  { transform: scale(1.8); opacity: 0; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes cursor-fade-in {
          from { opacity: 0; transform: scale(0.6); }
          to   { opacity: 0.7; transform: scale(1); }
        }
      `}</style>
    </>
  );
}