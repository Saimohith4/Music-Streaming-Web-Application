import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("http://127.0.0.1:5000/auth/register", {
        email,
        password,
      });

      navigate("/login");
    } catch {
      setError("Registration failed. Try another email.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign up for Musique</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Sign Up</button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

        <div className="auth-link">
          Already have an account?{" "}
          <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
