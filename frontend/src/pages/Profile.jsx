import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return null;
  }

  const decoded = jwtDecode(token);
  const user = decoded.sub; // ✅ important

  return (
    <div className="page">
      <h2>👤 Profile</h2>

      <div className="profile-card">
        <div className="avatar">
          {user.email.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <p><b>Email:</b> {user.email}</p>
          <p><b>Role:</b> {user.role}</p>
        </div>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
