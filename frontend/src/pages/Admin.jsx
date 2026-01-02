import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [tracks, setTracks] = useState([]);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Fetch all songs
  const fetchTracks = async () => {
    const res = await axios.get("http://127.0.0.1:5000/tracks/");
    setTracks(res.data);
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  // Upload song
  const handleUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("artist", artist);
    formData.append("file", file);

    try {
      await axios.post(
        "http://127.0.0.1:5000/tracks/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Song uploaded successfully");
      setTitle("");
      setArtist("");
      setFile(null);
      fetchTracks();
    } catch {
      setMessage("❌ Upload failed");
    }
  };

  // Delete song (FIXED)
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this song?")) return;

    await axios.delete(
      `http://127.0.0.1:5000/tracks/${id}`,
      {
       headers: {
        Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTracks();
  };


  return (
    <div className="page">
      <h1 style={{ marginBottom: "20px" }}>Admin Dashboard 🛠</h1>

      {/* Stats */}
      <div className="card-grid">
        <div className="card stat-card">
          <h2>{tracks.length}</h2>
          <p>Total Songs</p>
        </div>

        <div className="card stat-card">
          <h2>⬆</h2>
          <p>Upload Songs</p>
        </div>

        <div className="card stat-card">
          <h2>🗑</h2>
          <p>Manage Songs</p>
        </div>
      </div>

      {/* Upload Section */}
      <section style={{ marginTop: "40px" }}>
        <h3 className="section-title">Upload New Song</h3>

        <div className="card">
          <form onSubmit={handleUpload}>
            <input
              placeholder="Song Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            /><br /><br />

            <input
              placeholder="Artist Name"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              required
            /><br /><br />

            <input
              type="file"
              accept=".mp3"
              onChange={(e) => setFile(e.target.files[0])}
              required
            /><br /><br />

            <button type="submit">Upload</button>
          </form>

          {message && <p style={{ marginTop: "10px" }}>{message}</p>}
        </div>
      </section>

      {/* Song Management */}
      <section style={{ marginTop: "40px" }}>
        <h3 className="section-title">All Songs</h3>

        {tracks.map((track) => (
          <div key={track.id} className="card" style={{ marginBottom: "10px" }}>
            <b>{track.title}</b> — {track.artist}
            <button
              style={{ float: "right" }}
              className="delete-btn"
              onClick={() => handleDelete(track.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Admin;
