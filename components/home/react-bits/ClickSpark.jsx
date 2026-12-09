"use client";

// Adapted from React Bits Click Spark by David Haz (see THIRD_PARTY_NOTICES.md).
import { useCallback, useEffect, useRef } from "react";

export default function ClickSpark({
  sparkColor = "#e2bc72",
  sparkSize = 10,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 460,
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const draw = (now) => {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.start;
        if (elapsed >= duration) return false;
        const progress = elapsed / duration;
        const eased = progress * (2 - progress);
        const dist = eased * sparkRadius;
        const lineLen = sparkSize * (1 - eased);
        const x1 = spark.x + dist * Math.cos(spark.angle);
        const y1 = spark.y + dist * Math.sin(spark.angle);
        const x2 = spark.x + (dist + lineLen) * Math.cos(spark.angle);
        const y2 = spark.y + (dist + lineLen) * Math.sin(spark.angle);

        ctx.strokeStyle = sparkColor;
        ctx.globalAlpha = 1 - eased;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        return true;
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [duration, sparkColor, sparkRadius, sparkSize]);

  const handleClick = useCallback(
    (e) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      for (let i = 0; i < sparkCount; i += 1) {
        sparksRef.current.push({
          x,
          y,
          angle: (2 * Math.PI * i) / sparkCount + (Math.random() - 0.5) * 0.18,
          start: now,
        });
      }
    },
    [sparkCount],
  );

  return (
    <div ref={wrapRef} onClick={handleClick} style={{ position: "relative" }}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 90,
        }}
      />
      {children}
    </div>
  );
}
