"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";

const ChristmasAudioContext = createContext({
  playing: false,
  toggleMusic: () => {},
  playChime: () => {},
  playShimmer: () => {},
  playSeal: () => {},
});

export function useChristmasAudio() {
  return useContext(ChristmasAudioContext);
}

export function ChristmasAudioProvider({ children, labelPlay, labelPause }) {
  const [playing, setPlaying] = useState(false);
  const loopRef = useRef(null);
  const sfxRef = useRef({});
  const lastChimeRef = useRef(0);

  useEffect(() => {
    return () => {
      if (loopRef.current) {
        loopRef.current.pause();
        loopRef.current = null;
      }
    };
  }, []);

  const ensureLoop = useCallback(() => {
    if (!loopRef.current) {
      const audio = new Audio(asset("/media/christmas/audio/christmas_lullaby_loop.m4a"));
      audio.loop = true;
      audio.volume = 0.34;
      audio.preload = "auto";
      loopRef.current = audio;
    }
    return loopRef.current;
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = ensureLoop();
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [ensureLoop]);

  const playSfx = useCallback((key, path, volume = 0.28, cooldownMs = 80) => {
    if (typeof window === "undefined") return;
    const now = performance.now();
    if (key === "chime" && now - lastChimeRef.current < cooldownMs) return;
    if (key === "chime") lastChimeRef.current = now;
    try {
      let clip = sfxRef.current[key];
      if (!clip) {
        clip = new Audio(asset(path));
        clip.preload = "auto";
        sfxRef.current[key] = clip;
      }
      clip.volume = volume;
      clip.currentTime = 0;
      clip.play().catch(() => {});
    } catch {
      // Ignore autoplay restrictions before first gesture
    }
  }, []);

  const playChime = useCallback(() => {
    playSfx("chime", "/media/christmas/audio/christmas_chime_tap.m4a", 0.2, 110);
  }, [playSfx]);

  const playShimmer = useCallback(() => {
    playSfx("shimmer", "/media/christmas/audio/christmas_tree_shimmer.m4a", 0.32, 200);
  }, [playSfx]);

  const playSeal = useCallback(() => {
    playSfx("seal", "/media/christmas/audio/christmas_paper_seal.m4a", 0.34, 150);
  }, [playSfx]);

  return (
    <ChristmasAudioContext.Provider value={{ playing, toggleMusic, playChime, playShimmer, playSeal }}>
      {children}
      <button
        type="button"
        className={playing ? "xmas-music-pill is-playing" : "xmas-music-pill"}
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label={playing ? labelPause : labelPlay}
      >
        <span className="xmas-music-disc" aria-hidden="true">
          <img src={asset("/media/christmas/ornaments/brass-star.webp")} alt="" width="24" height="24" />
        </span>
        <span className="xmas-music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="xmas-music-label">{playing ? labelPause : labelPlay}</span>
      </button>
    </ChristmasAudioContext.Provider>
  );
}
