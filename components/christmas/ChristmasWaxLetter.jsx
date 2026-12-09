"use client";

import { useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import { useChristmasAudio } from "./ChristmasAudioContext";

export default function ChristmasWaxLetter({ copy }) {
  const { playSeal, playShimmer } = useChristmasAudio();
  const [opened, setOpened] = useState(false);
  const [sealedBack, setSealedBack] = useState(false);
  const [note, setNote] = useState(copy.defaultNote);

  const handleUnseal = () => {
    playSeal();
    setSealedBack(false);
    setOpened(true);
  };

  const handleSealAgain = () => {
    playShimmer();
    setOpened(false);
    setSealedBack(true);
  };

  return (
    <section className="xmas-letter-band" aria-labelledby="xmas-letter-title">
      <div className="page-shell xmas-letter-grid">
        <div className="xmas-letter-copy">
          <p className="xmas-kicker">
            <span className="xmas-kicker-rule" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h2 id="xmas-letter-title">
            <BlurText text={copy.title[0]} delay={32} />
            <br />
            <span className="xmas-accent-line">
              <BlurText text={copy.title[1]} delay={38} />
            </span>
          </h2>
          <p className="xmas-letter-lede">{copy.lede}</p>
          <p className="xmas-letter-status" aria-live="polite">
            {opened ? copy.openedHint : sealedBack ? copy.sealedHint : copy.closedHint}
          </p>
        </div>

        <div className="xmas-letter-stage">
          <div className={opened ? "wax-envelope is-open" : sealedBack ? "wax-envelope is-sealed" : "wax-envelope"}>
            {/* Back envelope interior */}
            <div className="wax-env-back" aria-hidden="true" />

            {/* Sliding holiday stationery letter with real 2026 twin-fireworks tree stamp */}
            <div className="wax-letter-sheet" aria-hidden={!opened}>
              <div className="wax-sheet-top">
                <div className="wax-sheet-meta">
                  <span className="wax-sheet-to">{copy.letterTo}</span>
                  <span className="wax-sheet-date">{copy.letterDate}</span>
                </div>
                <div className="wax-sheet-stamp">
                  <img
                    src={asset("/media/christmas/snow-tree-finale.jpg")}
                    alt={copy.stampAlt}
                    width="810"
                    height="1440"
                    loading="lazy"
                  />
                </div>
              </div>

              <label className="sr-only" htmlFor="xmas-2027-note">
                {copy.inputLabel}
              </label>
              <textarea
                id="xmas-2027-note"
                className="wax-sheet-input"
                rows={3}
                maxLength={120}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={!opened}
              />

              <div className="wax-sheet-footer">
                <span className="wax-sheet-sign">DailyChange · 2026</span>
                <button type="button" className="wax-seal-btn" onClick={handleSealAgain}>
                  {copy.sealCta}
                </button>
              </div>
            </div>

            {/* Front pocket folds */}
            <div className="wax-env-front" aria-hidden="true" />

            {/* 3D hinged top flap */}
            <div className="wax-env-flap" aria-hidden="true" />

            {/* Interactive real red wax seal */}
            <button
              type="button"
              className={opened ? "wax-seal-trigger is-hidden" : "wax-seal-trigger"}
              onClick={handleUnseal}
              aria-label={copy.unsealAria}
            >
              <img
                src={asset("/media/christmas/ornaments/wax-seal.webp")}
                alt=""
                width="140"
                height="140"
              />
              <span className="wax-seal-tip">{copy.tapToOpen}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
