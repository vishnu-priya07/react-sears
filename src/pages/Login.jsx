import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("user_" + email);

    if (!savedUser) {
      alert("No account found! Please signup first.");
      navigate("/signup");
      return;
    }

    const userData = JSON.parse(savedUser);
    if (userData.password === password) {
      localStorage.setItem("loggedInUser", email); // store session
      setIsLoggedIn(true);
      alert("Login successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid password!");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        <p> Don’t have an account? <a href="/signup">Signup here</a></p>
      </form>
    </div>
  );
}

export default Login;
