"use client";

// Adapted from React Bits Magnet by David Haz (see THIRD_PARTY_NOTICES.md).
import { useRef, useState } from "react";

export default function Magnet({
  children,
  padding = 56,
  strength = 4.2,
  className = "",
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    if (Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding) {
      setActive(true);
      setPos({ x: dx / strength, y: dy / strength });
    }
  };

  const handleLeave = () => {
    setActive(false);
    setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={`rb-magnet ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ display: "inline-block" }}
    >
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: active
            ? "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
