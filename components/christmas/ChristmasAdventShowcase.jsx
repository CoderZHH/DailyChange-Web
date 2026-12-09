"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import PolaroidStack from "../home/react-bits/PolaroidStack";
import { useChristmasAudio } from "./ChristmasAudioContext";

const PHOTO_DAYS = Array.from({ length: 21 }, (_, i) => i + 1);
const DOOR_DAYS = [22, 23, 24, 25];

export default function ChristmasAdventShowcase({ copy }) {
  const { playChime, playShimmer } = useChristmasAudio();
  const sectionRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [openDoors, setOpenDoors] = useState({});
  const [lastDoor, setLastDoor] = useState(null);
  const [celebrate, setCelebrate] = useState(false);
  const [activePhotoDay, setActivePhotoDay] = useState(1);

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

  const toggleDoor = (day) => {
    setLastDoor(day);
    setOpenDoors((prev) => {
      const willOpen = !prev[day];
      if (day === 25 && willOpen) {
        playShimmer();
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 1200);
      } else {
        playChime();
      }
      return { ...prev, [day]: willOpen };
    });
  };

  return (
    <section
      className={entered ? "xmas-advent is-entered" : "xmas-advent"}
      ref={sectionRef}
      aria-labelledby="xmas-advent-title"
    >
      <div className="page-shell xmas-advent-grid">
        <div className="xmas-advent-copy">
          <p className="xmas-kicker">{copy.kicker}</p>
          <h2 id="xmas-advent-title">
            <BlurText text={copy.title[0]} delay={40} />
            <br />
            <em>
              <BlurText text={copy.title[1]} delay={45} />
            </em>
          </h2>
          <p className="xmas-advent-lede">{copy.lede}</p>

          {/* React Bits Draggable Polaroid Stack synced two-way with the 5x5 Advent board */}
          <div className="xmas-stack-row">
            <PolaroidStack
              days={PHOTO_DAYS}
              activeDay={activePhotoDay}
              onTopChange={(day) => setActivePhotoDay(day)}
              hint={copy.playHint}
            />
            <p className="xmas-advent-cue">
              {lastDoor && openDoors[lastDoor]
                ? `${copy.openedHint} ${lastDoor} ${copy.openedSuffix} · ${copy.doors[lastDoor].insideTitle}`
                : copy.playHint}
            </p>
          </div>
        </div>

        <div className="xmas-advent-stage">
          <div
            className={celebrate ? "xmas-advent-board is-celebrating" : "xmas-advent-board"}
            role="group"
            aria-label={copy.gridAlt}
          >
            {PHOTO_DAYS.map((day, index) => {
              const r = Math.floor(index / 5);
              const c = index % 5;
              const isHighlighted = day === activePhotoDay;
              const dayStr = String(day).padStart(2, "0");
              return (
                <button
                  key={day}
                  type="button"
                  className={isHighlighted ? "xmas-day-tile is-highlighted" : "xmas-day-tile"}
                  style={{ "--tile-delay": `${(r + c) * 35}ms` }}
                  onMouseEnter={() => setActivePhotoDay(day)}
                  onFocus={() => setActivePhotoDay(day)}
                  onClick={() => setActivePhotoDay(day)}
                  aria-label={`December ${day}`}
                >
                  <img
                    src={asset(`/media/christmas/days/day-${dayStr}.webp`)}
                    alt=""
                    width="220"
                    height="220"
                  />
                </button>
              );
            })}

            {DOOR_DAYS.map((day, idx) => {
              const door = copy.doors[day];
              const isOpen = Boolean(openDoors[day]);
              const r = 4;
              const c = idx + 1;
              return (
                <button
                  key={day}
                  type="button"
                  className={isOpen ? `xmas-door xmas-door-${door.tone} is-open` : `xmas-door xmas-door-${door.tone}`}
                  style={{ "--tile-delay": `${(r + c) * 35}ms` }}
                  onClick={() => toggleDoor(day)}
                  aria-expanded={isOpen}
                  aria-label={`December ${day}`}
                >
                  <span className="xmas-door-inside">
                    <strong>{door.insideTitle}</strong>
                    <small>{door.insideNote}</small>
                  </span>
                  <span className="xmas-door-flap">
                    {door.tone === "star" ? (
                      <span className="xmas-door-star-face">
                        <img
                          src={asset("/media/christmas/ornaments/brass-star.webp")}
                          alt=""
                          width="46"
                          height="46"
                        />
                        <b>{door.label}</b>
                      </span>
                    ) : (
                      <b>{door.label}</b>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
