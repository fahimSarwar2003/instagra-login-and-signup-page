import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [success, setSuccess] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) {
      setSuccess(true);
      setCurrentUser(savedUser);
    }
  }, []);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.username === loginData.username &&
        u.password === loginData.password
    );

    if (user) {
      setSuccess(true);
      setCurrentUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));
      toast.success("✅ Login Successful! Welcome back 🎉", {
        position: "top-right",
        autoClose: 3000,
      });
    } else {
      toast.error("❌ Invalid Username or Password!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setSuccess(false);
    setCurrentUser(null);
    toast.info("👋 You have logged out!", {
      position: "top-right",
      autoClose: 3000,
    });
    navigate("/");
  };

  if (success && currentUser) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1 className="instagram-logo">Instagram</h1>
          <h2>Welcome to Instagram 🎉</h2>
          <p>Hello, {currentUser.username}!</p>
          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="instagram-logo">Instagram</h1>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={loginData.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="login-btn">
            Log in
          </button>
        </form>
        <div className="divider">OR</div>
        <button className="fb-btn">Log in with Facebook</button>
        <a href="#" className="forgot">
          Forgot password?
        </a>
      </div>

      <div className="auth-box">
        <p>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
