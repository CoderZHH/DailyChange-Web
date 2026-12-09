"use client";

import { useEffect, useRef } from "react";
import { appStoreUrl } from "../../lib/appStore";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import Magnet from "../home/react-bits/Magnet";
import PolaroidChristmasTree from "./PolaroidChristmasTree";

const GARLAND_BULBS = [
  { cx: 70, cy: 36, delay: "0s" },
  { cx: 185, cy: 52, delay: "0.4s" },
  { cx: 310, cy: 34, delay: "0.9s" },
  { cx: 445, cy: 54, delay: "0.2s" },
  { cx: 580, cy: 30, delay: "1.1s" },
  { cx: 720, cy: 52, delay: "0.5s" },
  { cx: 860, cy: 33, delay: "0.8s" },
  { cx: 1000, cy: 52, delay: "0.15s" },
  { cx: 1135, cy: 36, delay: "0.7s" },
  { cx: 1270, cy: 48, delay: "1.2s" },
  { cx: 1380, cy: 32, delay: "0.35s" },
];

export default function ChristmasHeroStage({ copy }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const windRef = useRef(0);
  const fireworksRef = useRef([]);

  const spawnFirework = (cx, cy, count = 48) => {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = 1.2 + Math.random() * 4.4;
      fireworksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.9,
        r: 2.0 + Math.random() * 4.2,
        life: 1,
        decay: 0.011 + Math.random() * 0.008,
        gold: i % 3 !== 0,
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // 3-depth layered snowfall: bokeh foreground, crisp mid snowflakes, fine background dust
    const flakes = Array.from({ length: 56 }, (_, idx) => {
      const depth = idx < 10 ? 2 : idx < 32 ? 1 : 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: depth === 2 ? 3.4 + Math.random() * 2.6 : depth === 1 ? 1.8 + Math.random() * 1.4 : 1.0 + Math.random() * 0.9,
        vy: depth === 2 ? 0.52 + Math.random() * 0.45 : depth === 1 ? 0.3 + Math.random() * 0.35 : 0.16 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.28,
        phase: Math.random() * Math.PI * 2,
        depth,
        gold: idx % 3 === 0,
        alpha: depth === 2 ? 0.26 + Math.random() * 0.2 : 0.28 + Math.random() * 0.4,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      windRef.current *= 0.94;

      for (const f of flakes) {
        f.phase += 0.015;
        const windFactor = f.depth === 2 ? 1.5 : f.depth === 1 ? 1.0 : 0.5;
        f.x += f.vx + Math.sin(f.phase) * 0.32 + windRef.current * windFactor;
        f.y += f.vy;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(208, 162, 74, ${f.alpha})`
          : `rgba(255, 255, 255, ${f.alpha + 0.2})`;
        ctx.fill();
      }

      // Twin golden bokeh fireworks particles
      const next = [];
      for (const p of fireworksRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.036;
        p.life -= p.decay;
        if (p.life > 0) {
          const rad = Math.max(0.6, p.r * (0.45 + p.life * 0.65));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * 2.2);
          if (p.gold) {
            grad.addColorStop(0, `rgba(255, 232, 160, ${p.life * 0.95})`);
            grad.addColorStop(0.5, `rgba(218, 162, 68, ${p.life * 0.6})`);
            grad.addColorStop(1, "rgba(218, 162, 68, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 252, 244, ${p.life * 0.95})`);
            grad.addColorStop(0.5, `rgba(232, 198, 130, ${p.life * 0.45})`);
            grad.addColorStop(1, "rgba(232, 198, 130, 0)");
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          next.push(p);
        }
      }
      fireworksRef.current = next;

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    windRef.current = Math.max(-2.1, Math.min(2.1, nx * 2.4));
  };

  const handleSpark = (e, fromStar = false) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const cx = e?.clientX ? e.clientX - rect.left : rect.width * 0.72;
    const cy = e?.clientY ? e.clientY - rect.top : rect.height * 0.28;

    if (fromStar) {
      // Twin golden bokeh fireworks blooming symmetrically around the Bethlehem star!
      spawnFirework(cx - 110, Math.max(70, cy + 16), 54);
      setTimeout(() => spawnFirework(cx + 115, Math.max(60, cy + 28), 54), 190);
    } else {
      spawnFirework(cx, cy, 34);
    }
  };

  return (
    <section
      className="xmas-hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="xmas-hero-title"
    >
      {/* Draped warm-gold Christmas fairy-light garland along the top */}
      <svg className="xmas-garland" viewBox="0 0 1440 74" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 0 10 Q 180 68 360 22 T 720 48 T 1080 24 T 1440 16"
          fill="none"
          stroke="rgba(176, 134, 62, 0.34)"
          strokeWidth="1.5"
        />
        {GARLAND_BULBS.map((b, i) => (
          <g key={i}>
            <circle cx={b.cx} cy={b.cy} r="9" className="xmas-garland-halo" style={{ animationDelay: b.delay }} />
            <circle cx={b.cx} cy={b.cy} r="3.2" className="xmas-garland-bulb" style={{ animationDelay: b.delay }} />
          </g>
        ))}
      </svg>

      <img
        src={asset("/media/christmas/ornaments/corner-pine.webp")}
        alt=""
        width="260"
        height="255"
        className="xmas-corner-pine xmas-corner-pine-tl"
        aria-hidden="true"
      />
      <img
        src={asset("/media/christmas/ornaments/corner-pine.webp")}
        alt=""
        width="260"
        height="255"
        className="xmas-corner-pine xmas-corner-pine-br"
        aria-hidden="true"
      />

      <canvas ref={canvasRef} className="xmas-snow-canvas" aria-hidden="true" />

      <div className="page-shell xmas-hero-grid">
        <div className="xmas-hero-copy">
          <p className="xmas-kicker">
            <span className="xmas-kicker-rule" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h1 id="xmas-hero-title">
            <BlurText text={copy.title[0]} delay={38} />
            <br />
            <span className="xmas-accent-line">
              <BlurText text={copy.title[1]} delay={42} />
            </span>
          </h1>
          <p className="xmas-hero-lede">{copy.lede}</p>

          <div className="xmas-hero-actions">
            <Magnet padding={48} strength={4.5}>
              <a className="button button-red xmas-primary-cta" href={appStoreUrl}>
                {copy.primaryCta} <span aria-hidden="true">↗</span>
              </a>
            </Magnet>
            <a className="xmas-secondary-cta" href="#time-slices">
              {copy.secondaryCta} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="xmas-hero-stage">
          <PolaroidChristmasTree immediate onSpark={handleSpark} label={copy.treeAlt} />
          <p className="xmas-spark-hint">{copy.sparkHint}</p>
        </div>
      </div>
    </section>
  );
}
