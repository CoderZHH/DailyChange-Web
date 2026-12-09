"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import "./christmas.css";

// 5-row pyramid (1 + 2 + 3 + 4 + 5 = 15 real eye-aligned Polaroids)
const TREE_ROWS = [
  [{ day: "01", rot: -1.5, date: "DEC 25", depth: 1.2 }],
  [
    { day: "02", rot: -4.2, date: "NOV 15", depth: 1.05 },
    { day: "03", rot: 3.8, date: "OCT 28", depth: 1.05 },
  ],
  [
    { day: "04", rot: -3.5, date: "SEP 19", depth: 0.9 },
    { day: "08", rot: 0.8, date: "AUG 07", depth: 0.9 },
    { day: "05", rot: 4.1, date: "JUL 14", depth: 0.9 },
  ],
  [
    { day: "09", rot: -4.5, date: "JUN 21", depth: 0.72 },
    { day: "07", rot: -1.4, date: "MAY 22", depth: 0.72 },
    { day: "11", rot: 1.9, date: "APR 03", depth: 0.72 },
    { day: "12", rot: 4.4, date: "MAR 18", depth: 0.72 },
  ],
  [
    { day: "15", rot: -4.8, date: "FEB 11", depth: 0.55 },
    { day: "13", rot: -2.1, date: "JAN 29", depth: 0.55 },
    { day: "16", rot: 0.5, date: "JAN 14", depth: 0.55 },
    { day: "18", rot: 2.3, date: "JAN 08", depth: 0.55 },
    { day: "21", rot: 4.6, date: "JAN 01", depth: 0.55 },
  ],
];

const ORNAMENTS = [
  { src: "/media/christmas/ornaments/ribbon-bow.webp", w: 160, h: 160, className: "ptree-orn pt-bow-top", alt: "" },
  { src: "/media/christmas/ornaments/brass-bell.webp", w: 140, h: 140, className: "ptree-orn pt-bell-left", alt: "" },
  { src: "/media/christmas/ornaments/glass-bauble.webp", w: 140, h: 140, className: "ptree-orn pt-bauble-right", alt: "" },
  { src: "/media/christmas/ornaments/wax-seal.webp", w: 140, h: 140, className: "ptree-orn pt-wax-mid", alt: "" },
  { src: "/media/christmas/ornaments/dried-orange.webp", w: 140, h: 140, className: "ptree-orn pt-orange-mid", alt: "" },
  { src: "/media/christmas/ornaments/ribbon-bow.webp", w: 160, h: 160, className: "ptree-orn pt-bow-bot", alt: "" },
  { src: "/media/christmas/ornaments/brass-bell.webp", w: 140, h: 140, className: "ptree-orn pt-bell-bot", alt: "" },
];

const FAIRY_BULBS = [
  { cx: 50, cy: 19, delay: "0s" },
  { cx: 38, cy: 33, delay: "0.4s" },
  { cx: 61, cy: 35, delay: "0.9s" },
  { cx: 28, cy: 50, delay: "0.2s" },
  { cx: 50, cy: 52, delay: "1.1s" },
  { cx: 72, cy: 49, delay: "0.6s" },
  { cx: 20, cy: 67, delay: "0.8s" },
  { cx: 41, cy: 69, delay: "0.1s" },
  { cx: 60, cy: 68, delay: "1.3s" },
  { cx: 80, cy: 66, delay: "0.5s" },
  { cx: 14, cy: 84, delay: "0.7s" },
  { cx: 34, cy: 86, delay: "1.2s" },
  { cx: 53, cy: 85, delay: "0.3s" },
  { cx: 72, cy: 86, delay: "0.95s" },
  { cx: 87, cy: 83, delay: "0.25s" },
];

export default function PolaroidChristmasTree({ compact = false, immediate = false, onSpark, label }) {
  const rootRef = useRef(null);
  const [entered, setEntered] = useState(immediate);
  const [waveRow, setWaveRow] = useState(-1);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (immediate) {
      setEntered(true);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  const triggerCascade = (e) => {
    if (onSpark) onSpark(e);
    for (let r = 0; r < 5; r += 1) {
      setTimeout(() => setWaveRow(r), r * 95);
    }
    setTimeout(() => setWaveRow(-1), 720);
  };

  const handlePointerMove = (e) => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <div
      ref={rootRef}
      className={[
        "ptree",
        compact ? "ptree-compact" : "",
        entered ? "is-entered" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={label}
    >
      {/* Twinkling fairy-light wire woven across the Polaroids */}
      <svg className="ptree-lights" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 50 18 Q 36 28 38 34 T 62 35 Q 42 46 28 50 T 72 49 Q 45 62 20 67 T 80 66 Q 48 80 14 84 T 87 83"
          fill="none"
          stroke="rgba(214, 174, 96, 0.42)"
          strokeWidth="0.32"
        />
        {FAIRY_BULBS.map((b, i) => (
          <circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r="0.85"
            className="ptree-bulb"
            style={{ animationDelay: b.delay }}
          />
        ))}
      </svg>

      {/* Interactive brass star at apex */}
      <button
        type="button"
        className={waveRow >= 0 ? "ptree-star is-lit" : "ptree-star"}
        onClick={triggerCascade}
        aria-label="Light up the Christmas tree"
        style={{
          transform: `translate3d(${pointer.x * 14}px, ${pointer.y * 8}px, 0)`,
        }}
      >
        <img src={asset("/media/christmas/ornaments/brass-star.webp")} alt="" width="72" height="72" />
      </button>

      {/* 5 Rows of real individual Polaroid prints */}
      <div className="ptree-rows">
        {TREE_ROWS.map((row, rowIdx) => (
          <div
            className={waveRow === rowIdx ? "ptree-row is-glowing" : "ptree-row"}
            key={rowIdx}
            style={{
              "--row-delay": `${rowIdx * 85}ms`,
              transform: `translate3d(${pointer.x * (14 - rowIdx * 2.1)}px, ${pointer.y * (8 - rowIdx * 1.1)}px, 0)`,
            }}
          >
            {row.map((card, colIdx) => (
              <button
                type="button"
                className="ptree-card"
                key={card.day}
                onClick={triggerCascade}
                style={{
                  "--rot": `${card.rot}deg`,
                  "--card-delay": `${rowIdx * 90 + colIdx * 45}ms`,
                }}
                aria-label={card.date}
              >
                <span className="ptree-photo">
                  <img
                    src={asset(`/media/christmas/days/day-${card.day}.webp`)}
                    alt=""
                    width="220"
                    height="220"
                  />
                </span>
                <span className="ptree-date">{card.date}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Handcrafted risograph ornaments from the real DailyChange app */}
      <div
        className="ptree-ornaments"
        aria-hidden="true"
        style={{
          transform: `translate3d(${pointer.x * 16}px, ${pointer.y * 10}px, 0)`,
        }}
      >
        {ORNAMENTS.map((orn, idx) => (
          <img
            key={idx}
            src={asset(orn.src)}
            alt={orn.alt}
            width={orn.w}
            height={orn.h}
            className={orn.className}
            style={{ animationDelay: `${idx * 0.45}s` }}
          />
        ))}
      </div>

      {/* Minimal warm wood trunk */}
      <div className="ptree-trunk" aria-hidden="true" />
    </div>
  );
}
