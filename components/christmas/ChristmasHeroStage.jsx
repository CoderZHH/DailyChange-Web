"use client";

import { useEffect, useRef } from "react";
import { appStoreUrl } from "../../lib/appStore";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import Magnet from "../home/react-bits/Magnet";
import PolaroidChristmasTree from "./PolaroidChristmasTree";

export default function ChristmasHeroStage({ copy }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const windRef = useRef(0);
  const burstRef = useRef([]);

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

    const flakes = Array.from({ length: 40 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.6,
      vy: 0.25 + Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.28,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.42,
      alpha: 0.25 + Math.random() * 0.42,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      windRef.current *= 0.94;

      for (const f of flakes) {
        f.phase += 0.014;
        f.x += f.vx + Math.sin(f.phase) * 0.26 + windRef.current;
        f.y += f.vy;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x < -8) f.x = width + 8;
        if (f.x > width + 8) f.x = -8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(206, 165, 88, ${f.alpha})`
          : `rgba(255, 255, 255, ${f.alpha + 0.18})`;
        ctx.fill();
      }

      const nextBursts = [];
      for (const p of burstRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.life -= 0.017;
        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? `rgba(216, 168, 72, ${p.life * 0.9})`
            : `rgba(255, 253, 247, ${p.life * 0.92})`;
          ctx.fill();
          nextBursts.push(p);
        }
      }
      burstRef.current = nextBursts;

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
    windRef.current = Math.max(-1.8, Math.min(1.8, nx * 2.2));
  };

  const handleSpark = (e) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const cx = e?.clientX ? e.clientX - rect.left : rect.width * 0.72;
    const cy = e?.clientY ? e.clientY - rect.top : rect.height * 0.36;

    for (let i = 0; i < 32; i += 1) {
      const angle = (Math.PI * 2 * i) / 32 + Math.random() * 0.25;
      const speed = 1.4 + Math.random() * 3.2;
      burstRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        r: 2.2 + Math.random() * 2.8,
        life: 1,
        gold: i % 2 === 0,
      });
    }
  };

  return (
    <section
      className="xmas-hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="xmas-hero-title"
    >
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
            <a className="xmas-secondary-cta" href="#winter-film">
              {copy.secondaryCta} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="xmas-hero-tree">
          <PolaroidChristmasTree immediate onSpark={handleSpark} label={copy.treeAlt} />
          <span className="xmas-tree-hint">{copy.sparkHint}</span>
        </div>
      </div>
    </section>
  );
}
