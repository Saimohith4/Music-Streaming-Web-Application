import { useEffect, useRef, useState } from "react";
import PlaybackVisualizer from "./PlaybackVisualizer";

function Player({ currentSong }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🔹 Keep your original autoplay logic
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();   // force reload
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [currentSong]);

  if (!currentSong) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: "220px",
        right: 0,
        background: "#181818",
        padding: "15px",
        borderTop: "1px solid #333",
        zIndex: 1000,
      }}
    >
      {/* 🎵 Playback Visualizer (Spotify-style, UI only) */}
      <PlaybackVisualizer isPlaying={isPlaying} />

      {/* Song Info */}
      <div>
        <b>{currentSong.title}</b>
        <p style={{ color: "#b3b3b3", margin: 0 }}>
          {currentSong.artist}
        </p>
      </div>

      {/* Audio player (UNCHANGED, stable) */}
      <audio
        ref={audioRef}
        controls
        style={{ width: "100%", marginTop: "6px" }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={currentSong.url} type="audio/mpeg" />
      </audio>
    </div>
  );
}

export default Player;
