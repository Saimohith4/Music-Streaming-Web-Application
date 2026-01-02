import { useEffect, useState } from "react";

function PlaybackVisualizer({ isPlaying }) {
  const [bars, setBars] = useState(
    Array.from({ length: 32 }, () => Math.random() * 40 + 10)
  );

  const [hue, setHue] = useState(120); // start green

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // animate bar heights
      setBars(bars.map(() => Math.random() * 45 + 8));

      // slowly rotate color hue
      setHue((prev) => (prev + 2) % 360);
    }, 180);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        height: "64px",
        gap: "4px",
        marginBottom: "10px",
        padding: "6px 6px",
        borderRadius: "12px",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0))",
      }}
    >
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: "4px",
            height: `${isPlaying ? h : 10}px`,
            borderRadius: "6px",

            /* 🌈 Dynamic color using HSL */
            background: `linear-gradient(
              180deg,
              hsl(${hue}, 90%, 55%),
              hsl(${(hue + 40) % 360}, 90%, 50%)
            )`,

            /* ✨ Glow follows the color */
            boxShadow: isPlaying
              ? `0 0 10px hsl(${hue}, 90%, 60%),
                 0 0 20px hsl(${(hue + 40) % 360}, 90%, 55%)`
              : "none",

            opacity: isPlaying ? 1 : 0.4,
            transition: "height 0.18s ease, box-shadow 0.18s ease",
          }}
        />
      ))}
    </div>
  );
}

export default PlaybackVisualizer;
