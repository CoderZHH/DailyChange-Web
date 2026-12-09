"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import { useChristmasAudio } from "./ChristmasAudioContext";
import { REAL_PAPERS_2026 } from "./christmasPapers";

export default function ChristmasTimeSliceGallery({ copy }) {
  const { playChime } = useChristmasAudio();
  const [activeIndex, setActiveIndex] = useState(null);
  const [lockedIndex, setLockedIndex] = useState(null);
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef(null);

  const focused = activeIndex !== null ? activeIndex : lockedIndex;
  const total = REAL_PAPERS_2026.length;

  useEffect(() => {
    const el = sectionRef.current;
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
  }, []);

  const handleEnter = (idx) => {
    if (activeIndex !== idx) {
      setActiveIndex(idx);
      playChime();
    }
  };

  const handleLeaveDeck = () => {
    setActiveIndex(null);
    setLockedIndex(null);
  };

  const handleClick = (idx) => {
    playChime();
    setLockedIndex((prev) => (prev === idx ? null : idx));
    setActiveIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      className={entered ? "xmas-slices is-entered" : "xmas-slices"}
      id="time-slices"
      aria-labelledby="xmas-slices-title"
    >
      <div className="xmas-slices-shell">
        <div className="xmas-slices-head-clean">
          <h2 id="xmas-slices-title">
            <BlurText text={copy.title[0]} delay={30} />
            <span className="xmas-accent-inline">
              <BlurText text={copy.title[1]} delay={36} />
            </span>
          </h2>
        </div>

        {/* Full-bleed 68-Photo Disney-Motion Time-Slice Accordion:
            At rest: 68 real 2026 Polaroids pack into one continuous eye-aligned year ribbon.
            On hover/tap: active Polaroid springs open with overshoot & sheen; neighbors ripple in a bell-curve arc. */}
        <div
          className={focused !== null ? "tslice-deck tslice-deck-full is-expanded" : "tslice-deck tslice-deck-full"}
          onPointerLeave={handleLeaveDeck}
          role="region"
          aria-label={copy.deckLabel}
        >
          {REAL_PAPERS_2026.map((item, idx) => {
            const dist = focused === null ? 99 : idx - focused;
            const absDist = Math.abs(dist);
            const isActive = dist === 0;
            const isNear = absDist === 1;
            const isMid = absDist === 2;
            const isOuter = absDist === 3;

            // Disney 12-Principles Gaussian bell-curve expansion + arc + overlapping follow-through
            const flexGrow =
              focused === null
                ? 1
                : isActive
                  ? 22
                  : isNear
                    ? 4.2
                    : isMid
                      ? 2.1
                      : isOuter
                        ? 1.25
                        : 0.72;
            const tilt =
              focused === null
                ? 0
                : isActive
                  ? 0
                  : dist < 0
                    ? Math.max(-4.2, -1.6 * Math.min(absDist, 3))
                    : Math.min(4.2, 1.6 * Math.min(absDist, 3));
            const lift =
              focused === null
                ? 0
                : isActive
                  ? -22
                  : isNear
                    ? -9
                    : isMid
                      ? -4
                      : 0;
            const delayMs = focused === null ? Math.min(Math.abs(idx - Math.floor(total / 2)), 20) * 6 : Math.min(absDist, 6) * 14;

            return (
              <button
                key={item.id}
                type="button"
                className={[
                  "tslice-card",
                  isActive ? "is-active" : "",
                  isNear ? "is-near" : "",
                  focused !== null && !isActive ? "is-dimmed" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  "--slice-flex": flexGrow,
                  "--slice-tilt": `${tilt}deg`,
                  "--slice-lift": `${lift}px`,
                  "--slice-delay": `${delayMs}ms`,
                  "--enter-delay": `${Math.min(idx, 34) * 18}ms`,
                  zIndex: isActive ? 40 : Math.max(1, 25 - absDist),
                }}
                onPointerEnter={() => handleEnter(idx)}
                onFocus={() => handleEnter(idx)}
                onClick={() => handleClick(idx)}
                aria-pressed={isActive}
                aria-label={`${copy.cardAltPrefix} ${item.date}`}
              >
                <span className="tslice-sheen" aria-hidden="true" />
                <img
                  src={asset(`/media/christmas/papers/${item.file}`)}
                  alt={`${copy.cardAltPrefix} ${item.date}`}
                  width="520"
                  height="632"
                  loading="eager"
                />
                <span className="tslice-pill" aria-hidden="true">
                  <span className="tslice-pill-date">{item.date}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
