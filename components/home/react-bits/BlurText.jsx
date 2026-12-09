"use client";

// Adapted from React Bits Blur Text by David Haz (see THIRD_PARTY_NOTICES.md).
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function BlurText({
  text = "",
  delay = 45,
  className = "",
  direction = "bottom",
  threshold = 0.15,
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  // Split by words if ASCII/English with spaces, otherwise by CJK characters
  const isLatin = /^[\x00-\x7F\u2014\u2013\u2018\u2019\u201C\u201D\s]+$/.test(text);
  const tokens = isLatin ? text.split(" ") : Array.from(text);

  useEffect(() => {
    if (reduced) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, threshold]);

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const yOffset = direction === "top" ? -18 : 18;

  return (
    <span ref={ref} className={`rb-blur-text ${className}`} aria-label={text}>
      {tokens.map((token, idx) => (
        <motion.span
          key={`${token}-${idx}`}
          aria-hidden="true"
          style={{ display: "inline-block", willChange: "transform, filter, opacity" }}
          initial={{ filter: "blur(9px)", opacity: 0, y: yOffset }}
          animate={
            inView
              ? { filter: "blur(0px)", opacity: 1, y: 0 }
              : { filter: "blur(9px)", opacity: 0, y: yOffset }
          }
          transition={{
            duration: 0.62,
            delay: (idx * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {token}
          {isLatin && idx < tokens.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
