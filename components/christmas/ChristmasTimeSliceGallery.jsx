"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import { useChristmasAudio } from "./ChristmasAudioContext";

const TIME_SLICES = [
  { id: 1, file: "paper-01.jpg", date: "2026.05.27", tagZh: "第一张相纸", tagEn: "First print" },
  { id: 2, file: "paper-02.jpg", date: "2026.09.27", tagZh: "初秋夜归", tagEn: "Early autumn" },
  { id: 3, file: "paper-03.jpg", date: "2026.10.01", tagZh: "地铁晚班", tagEn: "Subway night" },
  { id: 4, file: "paper-04.jpg", date: "2026.10.10", tagZh: "十月贴纸", tagEn: "October stickers" },
  { id: 5, file: "paper-05.jpg", date: "2026.10.17", tagZh: "夜宵与古楼", tagEn: "Late supper" },
  { id: 6, file: "paper-06.jpg", date: "2026.10.22", tagZh: "生日惊喜", tagEn: "Birthday night" },
  { id: 7, file: "paper-07.jpg", date: "2026.10.31", tagZh: "万圣前夜", tagEn: "Late October" },
  { id: 8, file: "paper-08.jpg", date: "2026.11.05", tagZh: "立冬前夕", tagEn: "Early November" },
  { id: 9, file: "paper-09.jpg", date: "2026.11.09", tagZh: "健身房与猫", tagEn: "Gym & cat" },
  { id: 10, file: "paper-10.jpg", date: "2026.11.14", tagZh: "白毛衣晴天", tagEn: "Crisp sweater" },
  { id: 11, file: "paper-11.jpg", date: "2026.11.17", tagZh: "晚餐小物", tagEn: "Dinner keepsakes" },
  { id: 12, file: "paper-12.jpg", date: "2026.11.22", tagZh: "窗边午后", tagEn: "Window light" },
  { id: 13, file: "paper-13.jpg", date: "2026.11.25", tagZh: "初冬风起", tagEn: "First chill" },
  { id: 14, file: "paper-14.jpg", date: "2026.11.30", tagZh: "十一月尾声", tagEn: "End of November" },
  { id: 15, file: "paper-15.jpg", date: "2026.12.04", tagZh: "十二月将至", tagEn: "December arrives" },
];

export default function ChristmasTimeSliceGallery({ copy, locale = "zh" }) {
  const { playChime } = useChristmasAudio();
  const [activeIndex, setActiveIndex] = useState(null);
  const [lockedIndex, setLockedIndex] = useState(null);
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef(null);

  const focused = activeIndex !== null ? activeIndex : lockedIndex;
  const english = locale === "en";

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
      { threshold: 0.14 },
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
  };

  const handleClick = (idx) => {
    playChime();
    setLockedIndex((prev) => (prev === idx ? null : idx));
    setActiveIndex(idx);
  };

  const stepFocus = (delta) => {
    playChime();
    const base = focused === null ? 7 : focused;
    const next = (base + delta + TIME_SLICES.length) % TIME_SLICES.length;
    setLockedIndex(next);
    setActiveIndex(next);
  };

  const currentItem = focused !== null ? TIME_SLICES[focused] : null;

  return (
    <section
      ref={sectionRef}
      className={entered ? "xmas-slices is-entered" : "xmas-slices"}
      id="time-slices"
      aria-labelledby="xmas-slices-title"
    >
      <div className="page-shell">
        <div className="xmas-slices-head">
          <div>
            <p className="xmas-kicker">
              <span className="xmas-kicker-rule" aria-hidden="true" />
              {copy.kicker}
            </p>
            <h2 id="xmas-slices-title">
              <BlurText text={copy.title[0]} delay={32} />
              <span className="xmas-accent-inline">
                <BlurText text={copy.title[1]} delay={38} />
              </span>
            </h2>
          </div>

          <div className="xmas-slices-meta">
            <p className="xmas-slices-lede">{copy.lede}</p>
            <div className="xmas-slices-controls">
              <button
                type="button"
                className="xmas-slice-nav"
                onClick={() => stepFocus(-1)}
                aria-label={copy.prevLabel}
              >
                ←
              </button>
              <span className="xmas-slice-readout" aria-live="polite">
                {currentItem ? (
                  <>
                    <strong>{String(currentItem.id).padStart(2, "0")}</strong> / 15 · {currentItem.date} ·{" "}
                    {english ? currentItem.tagEn : currentItem.tagZh}
                  </>
                ) : (
                  copy.idleHint
                )}
              </span>
              <button
                type="button"
                className="xmas-slice-nav"
                onClick={() => stepFocus(1)}
                aria-label={copy.nextLabel}
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Disney 12-Principles Time-Slice Ribbon:
            Collapsed into a unified eye-aligned strip at rest;
            springs open with anticipation, overshoot & wave follow-through on hover/tap */}
        <div
          className={focused !== null ? "tslice-deck is-expanded" : "tslice-deck"}
          onPointerLeave={handleLeaveDeck}
          role="region"
          aria-label={copy.deckLabel}
        >
          {TIME_SLICES.map((item, idx) => {
            const dist = focused === null ? 99 : idx - focused;
            const absDist = Math.abs(dist);
            const isActive = dist === 0;
            const isNear = absDist === 1;
            const isMid = absDist === 2;

            // Overlapping action & gentle arc: neighbors fan outward with staggered spring delay
            const tilt =
              focused === null
                ? 0
                : isActive
                  ? 0
                  : dist < 0
                    ? Math.max(-4.5, dist * 1.45)
                    : Math.min(4.5, dist * 1.45);
            const lift =
              focused === null
                ? 0
                : isActive
                  ? -18
                  : isNear
                    ? -7
                    : isMid
                      ? -2
                      : 2;
            const flexGrow =
              focused === null
                ? 1
                : isActive
                  ? 5.0
                  : isNear
                    ? 1.45
                    : isMid
                      ? 1.05
                      : 0.86;
            const delayMs = focused === null ? Math.abs(idx - 7) * 14 : Math.min(absDist, 5) * 18;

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
                  "--enter-delay": `${idx * 36}ms`,
                  zIndex: isActive ? 30 : 20 - Math.min(absDist, 15),
                }}
                onPointerEnter={() => handleEnter(idx)}
                onFocus={() => handleEnter(idx)}
                onClick={() => handleClick(idx)}
                aria-pressed={isActive}
                aria-label={`${item.date} ${english ? item.tagEn : item.tagZh}`}
              >
                <span className="tslice-sheen" aria-hidden="true" />
                <img
                  src={asset(`/media/christmas/papers/${item.file}`)}
                  alt={`${copy.cardAltPrefix} ${item.date}`}
                  width="632"
                  height="768"
                  loading="lazy"
                />
                <span className="tslice-pill" aria-hidden="true">
                  <span className="tslice-pill-num">{String(item.id).padStart(2, "0")}</span>
                  <span className="tslice-pill-date">{item.date}</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="xmas-slices-foot">{copy.footHint}</p>
      </div>
    </section>
  );
}
