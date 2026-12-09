"use client";

// Adapted from React Bits Stack by David Haz (see THIRD_PARTY_NOTICES.md).
import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { asset } from "../../../lib/paths";

const CARD_ANGLES = [-5.5, 4.2, -3.1, 2.2, 0];

function DraggablePolaroid({ item, depthFromTop, onSendToBack }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateZ = useTransform(x, [-160, 160], [-14, 14]);
  const isTop = depthFromTop === 0;
  const baseAngle = CARD_ANGLES[Math.max(0, CARD_ANGLES.length - 1 - depthFromTop)] ?? 0;

  const handleDragEnd = (_, info) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 72) {
      onSendToBack(item.day);
    }
  };

  return (
    <motion.div
      className={isTop ? "rb-stack-card is-top" : "rb-stack-card"}
      style={{
        x: isTop ? x : 0,
        y: isTop ? y : 0,
        rotate: isTop ? rotateZ : baseAngle,
        zIndex: 10 - depthFromTop,
      }}
      initial={false}
      animate={{
        scale: 1 - depthFromTop * 0.045,
        y: depthFromTop * 5,
        rotate: baseAngle,
        opacity: depthFromTop > 4 ? 0 : 1 - depthFromTop * 0.08,
      }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      drag={isTop}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.68}
      whileTap={isTop ? { cursor: "grabbing", scale: 1.03 } : undefined}
      onDragEnd={isTop ? handleDragEnd : undefined}
      onClick={isTop ? () => onSendToBack(item.day) : undefined}
    >
      <span className="rb-stack-photo">
        <img
          src={asset(`/media/christmas/days/day-${item.dayStr}.webp`)}
          alt={`December ${item.day}`}
          width="220"
          height="220"
          draggable={false}
        />
      </span>
      <span className="rb-stack-foot">
        <b>DEC {item.dayStr}</b>
        <small>{item.day} / 21</small>
      </span>
    </motion.div>
  );
}

export default function PolaroidStack({ days, activeDay, onTopChange, hint }) {
  const [deck, setDeck] = useState(() =>
    days.map((day) => ({ day, dayStr: String(day).padStart(2, "0") })),
  );

  // Sync when user selects or hovers a day directly on the 5x5 Advent board
  useEffect(() => {
    if (!activeDay) return;
    setDeck((prev) => {
      if (prev[prev.length - 1]?.day === activeDay) return prev;
      const target = prev.find((c) => c.day === activeDay);
      if (!target) return prev;
      return [...prev.filter((c) => c.day !== activeDay), target];
    });
  }, [activeDay]);

  const sendToBack = (day) => {
    setDeck((prev) => {
      const idx = prev.findIndex((c) => c.day === day);
      if (idx === -1) return prev;
      const copy = [...prev];
      const [picked] = copy.splice(idx, 1);
      copy.unshift(picked);
      const nextTop = copy[copy.length - 1];
      if (nextTop && onTopChange) {
        onTopChange(nextTop.day);
      }
      return copy;
    });
  };

  // Render only the top 5 cards for ultra-smooth 60fps performance
  const visibleSlice = deck.slice(-5);

  return (
    <div className="rb-stack-wrap">
      <div className="rb-stack-stage" aria-label={hint}>
        {visibleSlice.map((item, idx) => {
          const depthFromTop = visibleSlice.length - 1 - idx;
          return (
            <DraggablePolaroid
              key={item.day}
              item={item}
              depthFromTop={depthFromTop}
              onSendToBack={sendToBack}
            />
          );
        })}
      </div>
    </div>
  );
}
