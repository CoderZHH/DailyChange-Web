"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import { useChristmasAudio } from "./ChristmasAudioContext";
import "./christmas.css";

// 5-row pyramid (1 + 2 + 3 + 4 + 5 = 15 real physical Polaroid prints with real stickers & dates)
const TREE_ROWS = [
  [{ file: "paper-15.jpg", rot: -1.5, depth: 1.2 }],
  [
    { file: "paper-14.jpg", rot: -4.2, depth: 1.05 },
    { file: "paper-13.jpg", rot: 3.8, depth: 1.05 },
  ],
  [
    { file: "paper-12.jpg", rot: -3.5, depth: 0.9 },
    { file: "paper-11.jpg", rot: 0.8, depth: 0.9 },
    { file: "paper-10.jpg", rot: 4.1, depth: 0.9 },
  ],
  [
    { file: "paper-09.jpg", rot: -4.5, depth: 0.72 },
    { file: "paper-08.jpg", rot: -1.4, depth: 0.72 },
    { file: "paper-07.jpg", rot: 1.9, depth: 0.72 },
    { file: "paper-06.jpg", rot: 4.4, depth: 0.72 },
  ],
  [
    { file: "paper-05.jpg", rot: -4.8, depth: 0.55 },
    { file: "paper-04.jpg", rot: -2.1, depth: 0.55 },
    { file: "paper-03.jpg", rot: 0.5, depth: 0.55 },
    { file: "paper-02.jpg", rot: 2.3, depth: 0.55 },
    { file: "paper-01.jpg", rot: 4.6, depth: 0.55 },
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
  const { playShimmer, playChime } = useChristmasAudio();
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

  const triggerCascade = (e, fromStar = false) => {
    if (fromStar) {
      playShimmer();
    } else {
      playChime();
    }
    if (onSpark) onSpark(e, fromStar);
    for (let r = 0; r < 5; r += 1) {
      setTimeout(() => setWaveRow(r), r * 92);
    }
    setTimeout(() => setWaveRow(-1), 760);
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
          stroke="rgba(214, 174, 96, 0.48)"
          strokeWidth="0.34"
        />
        {FAIRY_BULBS.map((b, i) => (
          <circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r="0.92"
            className="ptree-bulb"
            style={{ animationDelay: b.delay }}
          />
        ))}
      </svg>

      {/* Interactive brass star at apex */}
      <button
        type="button"
        className={waveRow >= 0 ? "ptree-star is-lit" : "ptree-star"}
        onClick={(e) => triggerCascade(e, true)}
        aria-label="Light up the Christmas tree"
        style={{
          transform: `translate3d(${pointer.x * 14}px, ${pointer.y * 8}px, 0)`,
        }}
      >
        <img src={asset("/media/christmas/ornaments/brass-star.webp")} alt="" width="72" height="72" />
      </button>

      {/* 5 Rows of real physical Polaroid prints with stickers & dates */}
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
                className="ptree-card ptree-card-paper"
                key={card.file}
                onClick={(e) => triggerCascade(e, false)}
                style={{
                  "--rot": `${card.rot}deg`,
                  "--card-delay": `${rowIdx * 90 + colIdx * 45}ms`,
                }}
              >
                <span className="ptree-snowcap" aria-hidden="true" />
                <img
                  src={asset(`/media/christmas/papers/${card.file}`)}
                  alt=""
                  width="632"
                  height="768"
                  loading={rowIdx < 2 ? "eager" : "lazy"}
                />
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Handcrafted risograph Christmas ornaments */}
      <div className="ptree-ornaments" aria-hidden="true">
        {ORNAMENTS.map((orn, i) => (
          <img
            key={i}
            src={asset(orn.src)}
            alt={orn.alt}
            width={orn.w}
            height={orn.h}
            className={orn.className}
            loading="lazy"
          />
        ))}
      </div>

      {/* Warm pine base & trunk */}
      <div className="ptree-trunk" aria-hidden="true" />
    </div>
  );
}
