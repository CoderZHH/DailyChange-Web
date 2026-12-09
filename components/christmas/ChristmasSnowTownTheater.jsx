"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import { useChristmasAudio } from "./ChristmasAudioContext";

export default function ChristmasSnowTownTheater({ copy }) {
  const { playShimmer, playChime } = useChristmasAudio();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const phoneRef = useRef(null);
  const burstsRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  const launchSkyFireworks = (playSound = true) => {
    const section = sectionRef.current;
    if (!section) return;
    if (playSound) playShimmer();
    const rect = section.getBoundingClientRect();
    const origins = [
      { x: rect.width * 0.24, y: rect.height * 0.26 },
      { x: rect.width * 0.78, y: rect.height * 0.24 },
    ];
    origins.forEach((origin, oIdx) => {
      setTimeout(() => {
        for (let i = 0; i < 64; i += 1) {
          const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.16;
          const speed = 1.0 + Math.random() * 4.8;
          burstsRef.current.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.6,
            r: 2.2 + Math.random() * 4.6,
            life: 1,
            decay: 0.009 + Math.random() * 0.007,
            gold: i % 4 !== 0,
          });
        }
      }, oIdx * 240);
    });
  };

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
          launchSkyFireworks(false);
          io.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Atmospheric midnight snow, warm bokeh & interactive twin golden fireworks canvas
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

    const particles = Array.from({ length: 58 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: idx < 10 ? 3.5 + Math.random() * 4.5 : 0.9 + Math.random() * 2.0,
      vy: idx < 10 ? 0.14 + Math.random() * 0.18 : 0.28 + Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.26,
      phase: Math.random() * Math.PI * 2,
      bokeh: idx < 10,
      alpha: idx < 10 ? 0.08 + Math.random() * 0.12 : 0.24 + Math.random() * 0.5,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.phase += 0.013;
        p.x += p.vx + Math.sin(p.phase) * 0.24;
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

      const nextBursts = [];
      for (const b of burstsRef.current) {
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.975;
        b.vy = b.vy * 0.975 + 0.032;
        b.life -= b.decay;
        if (b.life > 0) {
          const rad = Math.max(0.8, b.r * (0.4 + b.life * 0.7));
          const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad * 2.4);
          if (b.gold) {
            g.addColorStop(0, `rgba(255, 236, 168, ${b.life * 0.95})`);
            g.addColorStop(0.5, `rgba(238, 184, 88, ${b.life * 0.52})`);
            g.addColorStop(1, "rgba(238, 184, 88, 0)");
          } else {
            g.addColorStop(0, `rgba(255, 255, 255, ${b.life * 0.92})`);
            g.addColorStop(0.5, `rgba(218, 224, 255, ${b.life * 0.4})`);
            g.addColorStop(1, "rgba(218, 224, 255, 0)");
          }
          ctx.beginPath();
          ctx.arc(b.x, b.y, rad * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
          nextBursts.push(b);
        }
      }
      burstsRef.current = nextBursts;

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
    playChime();
    video.currentTime = time;
    setActiveIndex(index);
    setChapterProgress(0);
    if (index === copy.chapters.length - 1) {
      launchSkyFireworks(true);
    }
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
      {/* Subtle atmospheric wide backdrop of the real 3D snowy square & twin fireworks */}
      <div className="xmas-theater-backdrop" aria-hidden="true">
        <img
          src={asset("/media/christmas/snow-square-wide.jpg")}
          alt=""
          width="1600"
          height="900"
          loading="lazy"
        />
      </div>

      <div className="xmas-theater-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="xmas-night-canvas" aria-hidden="true" />

      <div className="page-shell xmas-theater-layout">
        <div className="xmas-theater-heading">
          <p className="xmas-kicker xmas-kicker-gold">
            <span className="xmas-kicker-rule" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h2 id="xmas-theater-title">
            <BlurText text={copy.title[0]} delay={36} />
            <br />
            <BlurText text={copy.title[1]} delay={40} />
          </h2>

          <button
            type="button"
            className="xmas-firework-btn"
            onClick={() => launchSkyFireworks(true)}
          >
            <span aria-hidden="true">✦</span> {copy.fireworksCta}
          </button>

          <div className="xmas-film-index" role="tablist" aria-label={copy.kicker}>
            {copy.chapters.map((ch, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "xmas-film-step is-active" : "xmas-film-step"}
                  onClick={() => jumpTo(ch.time, idx)}
                >
                  <span className="xmas-film-step-label">
                    <em>{ch.label}</em>
                    <strong>{ch.title}</strong>
                  </span>
                  <span className="xmas-film-track" aria-hidden="true">
                    <i
                      style={{
                        transform: `scaleX(${active ? chapterProgress : idx < activeIndex ? 1 : 0})`,
                      }}
                    />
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
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                togglePlayback();
              }
            }}
          >
            <div className="xmas-phone-screen">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster={asset("/media/christmas/snow-town-poster.jpg")}
                aria-label={copy.videoLabel}
              >
                <source src={asset("/media/christmas/snow-town-journey.mp4")} type="video/mp4" />
              </video>
            </div>
          </div>
          <p className="xmas-phone-hint">{paused ? copy.playLabel : copy.pauseLabel}</p>
        </div>
      </div>
    </section>
  );
}
