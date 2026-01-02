import { useEffect, useState } from "react";
import axios from "axios";

function Favourites() {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/favourites/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then(res => setSongs(res.data));
  }, []);

  return (
    <div>
      <h2>My Favourites</h2>

      {songs.map(song => (
        <div key={song.id}>
          <p>
            <b>{song.title}</b> — {song.artist}
          </p>

          <audio controls>
            <source
              src={`http://127.0.0.1:5000/tracks/stream/${song.id}`}
              type="audio/mpeg"
            />
          </audio>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Favourites;
