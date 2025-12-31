import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const LoginSign = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Email validation
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // ✅ Password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // ✅ Login success (no backend)
    localStorage.setItem("isLoggedIn", "true");

    // optional: store email
    localStorage.setItem("userEmail", email);

    navigate("/", { replace: true });
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginSign;
