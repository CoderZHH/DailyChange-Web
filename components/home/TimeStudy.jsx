"use client";

import { useEffect, useRef } from "react";
import { asset } from "../../lib/paths";
import { mountTimeExperience } from "./timeExperience";

const scenes = [
  { id: "hair", zh: "头发，慢慢留长。", en: "Growing out my hair", caption: "01 / SELF", depth: 30, tilt: -3 },
  { id: "beard", zh: "胡子，一点点蓄起。", en: "My first beard", caption: "02 / CHANGE", depth: -32, tilt: 3 },
  { id: "child", zh: "孩子，悄悄长大。", en: "Growing up", caption: "03 / GROW", depth: 20, tilt: -5 },
  { id: "pet", zh: "陪它，一起长大。", en: "Growing together", depth: -20, tilt: 4 },
  { id: "curls", zh: "卷发，自在生长。", en: "Growing my curls", caption: "05 / CURLS", depth: 24, tilt: 4 },
  { id: "color", zh: "发色，慢慢褪去。", en: "A new shade", caption: "06 / COLOR", depth: -24, tilt: -4 },
];
const images = Object.fromEntries(
  scenes.map(({ id }) => [id, asset(`/media/sequence/${id}-sequence.webp`)]),
);

export default function TimeStudy({ locale = "zh" }) {
  const root = useRef(null);
  const english = locale === "en";

  useEffect(() => mountTimeExperience(root.current, images), []);

  return (
    <div className="photo-journey" ref={root} data-locale={locale}>
      <div className="time-canvas">
        <header className="time-canvas-heading">
          <p>DAILYCHANGE / A LITTLE EVERY DAY</p>
          <h2>
            {english ? "The days pass." : "日子一张张，"}<br />
            <em>{english ? "Changes stay." : "变化一点点。"}</em>
          </h2>
          <div className="time-heading-note">
            <p>{english ? "A little longer. A little older. A little different." : "每天一张，留住那些慢慢发生的改变。"}</p>
            <span>{english ? "SCROLL THROUGH THE DAYS" : "向下滚动，看见这些日子"} ↓</span>
          </div>
        </header>
        <div className="time-constellation">
          {scenes.map(({ id, caption, depth, tilt, ...labels }) => (
            <figure
              className={`time-window window-${id}`}
              data-scene={id}
              key={id}
              style={{ "--depth": `${depth}px`, "--tilt": `${tilt}deg` }}
            >
              <div
                className="window-photo"
                role="img"
                aria-label={labels[locale]}
                style={{ backgroundImage: `url("${images[id]}")` }}
              />
              <figcaption>
                <span>{labels[locale]}</span>
                <small>{caption ?? (english ? "CONCEPT" : "概念场景")}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="time-axis">
          <div className="time-axis-copy">
            <span className="time-caption">{english ? "It starts with one photo." : "从第一张开始。"}</span>
            <span><b className="time-position">01</b> / 24</span>
          </div>
          <div className="time-axis-line"><i /></div>
          <div className="time-axis-ends">
            <span>{english ? "THEN" : "最初"}</span><span>{english ? "LATER" : "后来"}</span>
          </div>
        </div>
        <p className="time-concept-note">
          {english ? "Illustrated scenes. Pet alignment is a concept, not a current feature." : "场景示意 · 宠物自动对齐为概念，当前尚未支持。"}
        </p>
      </div>
    </div>
  );
}
