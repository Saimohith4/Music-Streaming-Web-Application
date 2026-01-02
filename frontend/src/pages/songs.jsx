import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import MiniVisualizer from "../components/MiniVisualizer";

function Songs({ setCurrentSong, currentSong }) {
  const [songs, setSongs] = useState([]);
  const token = localStorage.getItem("token");

  let role = "";
  if (token) {
    role = jwtDecode(token).role;
  }

  const fetchSongs = async () => {
    const res = await axios.get("http://127.0.0.1:5000/tracks/");
    setSongs(res.data);
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const deleteSong = async (id) => {
    if (!window.confirm("Delete this song?")) return;

    await axios.delete(`http://127.0.0.1:5000/tracks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchSongs();
  };

  const addToFavourites = async (id) => {
    await axios.post(
      `http://127.0.0.1:5000/favourites/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    alert("Added to favourites ❤️");
  };

  return (
    <div className="page">
      <h2 style={{ marginBottom: "20px" }}>🎧 Songs</h2>

      <div className="song-grid">
        {songs.map((song) => {
          const isActive = currentSong?.id === song.id;

          return (
            <div
              className="song-card"
              key={song.id}
              style={{
                border: isActive ? "1px solid #1db954" : "1px solid #333",
              }}
            >
              <div className="album-art">🎵</div>

              <h4>{song.title}</h4>
              <p className="artist">{song.artist}</p>

              {/* 🎶 Mini Visualizer */}
              <MiniVisualizer active={isActive} />

              {/* ▶ Play */}
              <button
                onClick={() =>
                  setCurrentSong({
                    id: song.id,
                    title: song.title,
                    artist: song.artist,
                    url: `http://127.0.0.1:5000/tracks/stream/${song.id}`,
                  })
                }
                style={{ marginTop: "8px" }}
              >
                ▶ Play
              </button>

              <div className="song-actions">
                {token && (
                  <button onClick={() => addToFavourites(song.id)}>
                    ❤️
                  </button>
                )}

                {role === "admin" && (
                  <button
                    className="delete-btn"
                    onClick={() => deleteSong(song.id)}
                  >
                    🗑
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Songs;
