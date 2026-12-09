// Adapted from React Bits Shiny Text by David Haz (see THIRD_PARTY_NOTICES.md).

export default function ShinyText({ text, className = "", speed = 4.5 }) {
  return (
    <span
      className={`rb-shiny-text ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
