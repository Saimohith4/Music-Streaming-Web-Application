import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let role = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.sub?.role;

    } catch (err) {
      console.error("Invalid token");
      localStorage.removeItem("token");
    }
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="logo">🎵 Musique</h2>

      <nav className="nav-links">
        {token ? (
          <>
            <Link to="/">🏠 Home</Link>
            <Link to="/songs">🎧 Songs</Link>
            <Link to="/favourites">❤️ Favourites</Link>
            <Link to="/profile">👤 Profile</Link>


            {/* ✅ ADMIN ONLY */}
            {role === "admin" && (
              <Link to="/admin">🛠 Admin</Link>
            )}
          </>
        ) : (
          <>
            <Link to="/login">🔐 Login</Link>
            <Link to="/register">📝 Register</Link>
          </>
        )}
      </nav>

      {token && (
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      )}
    </div>
  );
}

export default Navbar;
