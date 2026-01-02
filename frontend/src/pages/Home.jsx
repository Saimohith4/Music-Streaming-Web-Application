function Home() {
  return (
    <div className="page">
      <h1 style={{ marginBottom: "20px" }}>Good Evening 🎧</h1>

      {/* Recently Played */}
      <section>
        <h3 className="section-title">Recently Played</h3>

        <div className="card-grid">
          <div className="card">🎵 My Playlist</div>
          <div className="card">🔥 Trending Songs</div>
          <div className="card">❤️ Favourites</div>
          <div className="card">🎼 New Releases</div>
        </div>
      </section>

      {/* Recommended */}
      <section style={{ marginTop: "40px" }}>
        <h3 className="section-title">Recommended for you</h3>

        <div className="card-grid">
          <div className="card">Daily Mix 1</div>
          <div className="card">Daily Mix 2</div>
          <div className="card">Chill Hits</div>
          <div className="card">Top 50</div>
        </div>
      </section>
    </div>
  );
}

export default Home;
