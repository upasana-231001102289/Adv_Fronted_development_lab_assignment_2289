
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

import { login } from "../features/auth/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    dispatch(
      login({
        name: email.split("@")[0],
        email,
      })
    );

    navigate(location.state?.from || "/");
  };

  return (
    <div className="login-container">

      <form className="login-card" onSubmit={handleLogin}>

        <h1>Welcome Back!</h1>
        <p>Login to your ShopEase account</p>

        {error && <p className="error">{error}</p>}

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="checkout-btn">
          Login
        </button>

        <p className="login-note">
          Demo login: Enter any valid email and non-empty password.
        </p>

      </form>

    </div>
  );
}

export default Login;
