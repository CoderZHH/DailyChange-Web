"use client";

// Adapted from React Bits Bounce Cards by David Haz (see THIRD_PARTY_NOTICES.md).
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { appImage } from "../../../lib/imageAssets";
import { asset } from "../../../lib/paths";

// Base desktop fan poses: x offset (px), y offset (px), rotation (deg)
const BASE_POSES = [
  { x: -340, y: 26, rotate: -7.5 },
  { x: -115, y: -6, rotate: -2.4 },
  { x: 115, y: -6, rotate: 2.4 },
  { x: 340, y: 26, rotate: 7.5 },
];

const SPRING = { type: "spring", stiffness: 250, damping: 23, mass: 0.9 };

export default function BounceFeatureCards({ features, cardsCopy }) {
  const reduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(3); // Default highlight on the real live timelapse video
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 960px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const activeIdx = hoveredIdx ?? selectedIdx;
  const activeFeature = features[activeIdx];
  const activeCopy = cardsCopy[activeFeature.id];

  const getPose = (idx) => {
    const base = BASE_POSES[idx];
    if (hoveredIdx === null) {
      return {
        x: base.x,
        y: base.y,
        rotate: base.rotate,
        scale: 1,
        zIndex: idx === selectedIdx ? 6 : idx + 1,
      };
    }
    if (idx === hoveredIdx) {
      return {
        x: base.x * 0.86,
        y: -26,
        rotate: 0,
        scale: 1.09,
        zIndex: 20,
      };
    }
    const push = idx < hoveredIdx ? -78 : 78;
    return {
      x: base.x + push,
      y: base.y + 10,
      rotate: base.rotate * 1.15,
      scale: 0.95,
      zIndex: idx + 1,
    };
  };

  if (isCompact) {
    return (
      <div className="bounce-mobile-grid">
        {features.map(({ id, image, label }) => {
          const card = cardsCopy[id];
          const isVideo = id === "video";
          return (
            <article className="bounce-mobile-card" key={id}>
              <div className="bounce-mobile-stage">
                <div className={isVideo ? "bounce-screen bounce-screen-video" : "bounce-screen"}>
                  {isVideo ? (
                    <video
                      src={asset("/media/stories/dailychange-selfie-timelapse.mp4")}
                      poster={asset("/media/stories/dailychange-selfie-timelapse.jpg")}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={card.imageAlt}
                    />
                  ) : (
                    <img {...appImage(image, "78vw")} alt={card.imageAlt} />
                  )}
                </div>
              </div>
              <div className="bounce-mobile-copy">
                <span className="detail-count">{label}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bounce-showcase">
      <div
        className="bounce-fan-stage"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {features.map(({ id, image, label }, idx) => {
          const card = cardsCopy[id];
          const isVideo = id === "video";
          const pose = getPose(idx);
          const isFocused = idx === activeIdx;

          return (
            <motion.button
              key={id}
              type="button"
              className={isFocused ? "bounce-card is-focused" : "bounce-card"}
              initial={false}
              animate={
                reduced
                  ? { x: BASE_POSES[idx].x, y: BASE_POSES[idx].y, rotate: BASE_POSES[idx].rotate, scale: 1 }
                  : { x: pose.x, y: pose.y, rotate: pose.rotate, scale: pose.scale }
              }
              style={{ zIndex: pose.zIndex }}
              transition={SPRING}
              onMouseEnter={() => {
                setHoveredIdx(idx);
                setSelectedIdx(idx);
              }}
              onFocus={() => {
                setHoveredIdx(idx);
                setSelectedIdx(idx);
              }}
              onClick={() => setSelectedIdx(idx)}
              aria-label={`${label} ${card.title}`}
            >
              <span className={isVideo ? "bounce-screen bounce-screen-video" : "bounce-screen"}>
                {isVideo ? (
                  <video
                    src={asset("/media/stories/dailychange-selfie-timelapse.mp4")}
                    poster={asset("/media/stories/dailychange-selfie-timelapse.jpg")}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={card.imageAlt}
                  />
                ) : (
                  <img {...appImage(image, "300px")} alt={card.imageAlt} />
                )}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Editorial caption rail synced with the bounced card */}
      <div className="bounce-caption-bar">
        <div className="bounce-caption-active">
          <span className="detail-count">{activeFeature.label}</span>
          <h3>{activeCopy.title}</h3>
          <p>{activeCopy.description}</p>
        </div>

        <div className="bounce-index-tabs" role="tablist">
          {features.map(({ id, label }, idx) => {
            const card = cardsCopy[id];
            const isSelected = idx === activeIdx;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? "bounce-tab is-active" : "bounce-tab"}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setSelectedIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setSelectedIdx(idx)}
              >
                <em>{label.split(" ")[0]}</em>
                <span>{card.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
