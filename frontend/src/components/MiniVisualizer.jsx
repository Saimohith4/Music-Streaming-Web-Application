import { useEffect, useState } from "react";

function MiniVisualizer({ active }) {
  const [bars, setBars] = useState(
    Array.from({ length: 8 }, () => Math.random() * 16 + 4)
  );

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setBars(bars.map(() => Math.random() * 16 + 4));
    }, 200);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <div style={{ display: "flex", gap: "2px", height: "20px" }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: "3px",
            height: `${active ? h : 6}px`,
            background: active
              ? "linear-gradient(180deg, #1db954, #1ed760)"
              : "#555",
            borderRadius: "2px",
            transition: "height 0.2s ease",
            opacity: active ? 1 : 0.5,
          }}
        />
      ))}
    </div>
  );
}

export default MiniVisualizer;
