"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";

export default function ChristmasSnowTownTheater({ copy }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const phoneRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  // Entrance reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Atmospheric midnight snow & warm bokeh canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: 48 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: idx < 8 ? 3.5 + Math.random() * 4.5 : 0.9 + Math.random() * 1.9,
      vy: idx < 8 ? 0.12 + Math.random() * 0.16 : 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.24,
      phase: Math.random() * Math.PI * 2,
      bokeh: idx < 8,
      alpha: idx < 8 ? 0.08 + Math.random() * 0.12 : 0.22 + Math.random() * 0.48,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.phase += 0.012;
        p.x += p.vx + Math.sin(p.phase) * 0.22;
        p.y += p.vy;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.bokeh
          ? `rgba(236, 198, 122, ${p.alpha})`
          : `rgba(244, 239, 230, ${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Video chapter timeline sync
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      setPaused(true);
    }

    const onTimeUpdate = () => {
      const t = video.currentTime;
      let idx = 0;
      for (let i = 0; i < copy.chapters.length; i += 1) {
        if (t >= copy.chapters[i].time - 0.1) idx = i;
      }
      setActiveIndex(idx);
      const ch = copy.chapters[idx];
      const span = Math.max(0.5, ch.end - ch.time);
      setChapterProgress(Math.max(0, Math.min(1, (t - ch.time) / span)));
    };

    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [copy.chapters]);

  const jumpTo = (time, index) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    setActiveIndex(index);
    setChapterProgress(0);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handlePhoneTilt = (e) => {
    const phone = phoneRef.current;
    if (!phone || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = phone.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    phone.style.transform = `perspective(1100px) rotateY(${nx * 8}deg) rotateX(${-ny * 6}deg)`;
  };

  const resetPhoneTilt = () => {
    const phone = phoneRef.current;
    if (phone) phone.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section
      className={visible ? "xmas-theater is-visible" : "xmas-theater"}
      id="winter-film"
      ref={sectionRef}
      aria-labelledby="xmas-theater-title"
    >
      <canvas ref={canvasRef} className="xmas-night-canvas" aria-hidden="true" />
      <div className="xmas-theater-glow" aria-hidden="true" />

      <div className="page-shell xmas-theater-layout">
        <div className="xmas-theater-heading">
          <p className="xmas-kicker xmas-kicker-gold">{copy.kicker}</p>
          <h2 id="xmas-theater-title">
            <BlurText text={copy.title[0]} delay={40} />
            <br />
            <BlurText text={copy.title[1]} delay={44} />
          </h2>

          {/* Pure typographic hairline index — zero AI pills */}
          <div className="xmas-film-index" role="tablist" aria-label={copy.kicker}>
            {copy.chapters.map((chapter, index) => {
              const active = index === activeIndex;
              const passed = index < activeIndex;
              const fill = active ? chapterProgress : passed ? 1 : 0;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "xmas-film-step is-active" : "xmas-film-step"}
                  onClick={() => jumpTo(chapter.time, index)}
                >
                  <span className="xmas-film-step-label">
                    <em>{chapter.label}</em>
                    <strong>{chapter.title}</strong>
                  </span>
                  <span className="xmas-film-track" aria-hidden="true">
                    <i style={{ transform: `scaleX(${fill})` }} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="xmas-phone-stage">
          <div
            className="xmas-phone-shell"
            ref={phoneRef}
            onPointerMove={handlePhoneTilt}
            onPointerLeave={resetPhoneTilt}
            onClick={togglePlayback}
            role="button"
            tabIndex={0}
            aria-label={paused ? copy.playLabel : copy.pauseLabel}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                togglePlayback();
              }
            }}
          >
            <div className="xmas-phone-screen">
              <video
                ref={videoRef}
                src={asset("/media/christmas/snow-town-journey.mp4")}
                poster={asset("/media/christmas/snow-town-poster.webp")}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={copy.videoLabel}
              />
            </div>
          </div>
          <span className="xmas-phone-hint">{paused ? copy.playLabel : copy.pauseLabel}</span>
        </div>
      </div>
    </section>
  );
}
