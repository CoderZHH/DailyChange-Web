// Deliberately uneven tabletop positions: x, y, angle, scale, travel bend.
// Stable between visits, so reversing the scroll retraces each photograph.
const desktopPositions = [
  [0.44, 0.51, -8, 1.06, -65],
  [0.61, 0.64, 13, 0.98, 75],
  [0.245, 0.635, -14, 0.94, -100],
  [0.90, 0.64, 16, 0.87, 60],
  [0.085, 0.455, -11, 0.91, -45],
  [0.80, 0.47, 8, 0.96, 90],
];
const mobilePositions = [
  [0.49, 0.415, -8, 1.04, -20],
  [0.40, 0.70, 11, 1.03, 24],
  [0.16, 0.58, -13, 0.94, -28],
  [0.81, 0.735, 14, 0.90, 18],
  [0.14, 0.345, -10, 0.87, -16],
  [0.82, 0.445, 9, 0.97, 22],
];
const stackOrder = [6, 3, 5, 2, 1, 4];
const scatterEnd = 0.32;
const changeStart = 0.38;
const frameCount = 24;
const captions = {
  zh: {
    scattering: "把这些日子，散落在眼前。",
    settled: "继续滚动，看见变化。",
    changing: "慢慢发生的变化，一起看见。",
    finished: "连起来，才看见变化。",
  },
  en: {
    scattering: "Lay out the days.",
    settled: "Keep scrolling. Watch the changes.",
    changing: "Watch the little changes, together.",
    finished: "Look how much has changed.",
  },
};

function clampProgress(value) {
  return Math.min(1, Math.max(0, value));
}

export function mountTimeExperience(root, assets) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = root.querySelector(".time-constellation");
  const position = root.querySelector(".time-position");
  const caption = root.querySelector(".time-caption");
  const copy = root.dataset.locale === "en" ? captions.en : captions.zh;
  const cards = Array.from(root.querySelectorAll(".time-window"), (card) => {
    const photo = card.querySelector(".window-photo");
    const image = new Image();
    image.src = assets[card.dataset.scene];
    photo.style.backgroundImage = `url("${image.src}")`;
    return { card, photo };
  });
  let animationFrame = 0;
  let active = true;

  function update() {
    animationFrame = 0;
    if (!active) return;

    const { top } = root.getBoundingClientRect();
    const mobile = root.clientWidth <= 700;
    const positions = mobile ? mobilePositions : desktopPositions;
    const progress = clampProgress(-top / Math.max(1, root.offsetHeight - innerHeight));
    const time = clampProgress((progress - changeStart) / 0.56);
    const frame = Math.round(time * (frameCount - 1));
    const scatterProgress = clampProgress(progress / scatterEnd);
    const spread = motion.matches ? 1 : scatterProgress * scatterProgress * (3 - 2 * scatterProgress);
    const phase = progress < scatterEnd ? "scattering" : progress < changeStart ? "settled" : "changing";
    const spritePosition = `${frame % 3 * 50}% ${Math.floor(frame / 3) * 100 / 7}%`;

    root.dataset.frame = frame;
    root.dataset.progress = progress.toFixed(3);
    root.dataset.phase = phase;
    root.style.setProperty("--time", time);
    root.style.setProperty("--spread", spread);

    // The travel curve applies only while the cards scatter, before time advances.
    const flight = motion.matches ? 0 : Math.sin(Math.PI * spread);
    const { clientWidth: width, clientHeight: height } = stage;
    cards.forEach(({ card, photo }, index) => {
      const [targetX, targetY, angle, size, bend] = positions[index];
      const layer = stackOrder[index];
      const stackOffset = 6 - layer;
      const x = stackOffset * 5 * (1 - spread) + (targetX - 0.5) * width * spread + bend * flight;
      const y = stackOffset * 4 * (1 - spread)
        + (targetY - (mobile ? 0.56 : 0.55)) * height * spread - Math.abs(bend) * 0.45 * flight;
      const rotation = stackOffset * -3 * (1 - spread) + angle * spread;
      const scale = (mobile ? 1.55 : 1.22) * (1 - spread) + size * spread;

      card.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${rotation}deg) scale(${scale})`;
      card.style.zIndex = String(layer);
      card.dataset.frame = frame;
      photo.style.backgroundPosition = spritePosition;
    });

    position.textContent = String(frame + 1).padStart(2, "0");
    caption.textContent = phase === "changing" && time > 0.9 ? copy.finished : copy[phase];
  }

  function queueUpdate() {
    if (!animationFrame) animationFrame = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  motion.addEventListener("change", queueUpdate);
  const observer = new ResizeObserver(queueUpdate);
  observer.observe(stage);
  update();

  return () => {
    active = false;
    cancelAnimationFrame(animationFrame);
    observer.disconnect();
    window.removeEventListener("scroll", queueUpdate);
    window.removeEventListener("resize", queueUpdate);
    motion.removeEventListener("change", queueUpdate);
  };
}
