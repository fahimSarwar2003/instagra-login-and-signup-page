import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [form, setForm] = useState({
    email: "",
    fullname: "",
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check if email already exists
    const emailExists = users.find((u) => u.email === form.email);

    if (emailExists) {
      toast.error("❌ Account already exists with this email!", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    // save new user
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("✅ Signup Successful! You can login now 🎉", {
      position: "top-right",
      autoClose: 3000,
    });

    // clear form
    setForm({ email: "", fullname: "", username: "", password: "" });

    // navigate to login page after 1 sec
    setTimeout(() => {
      navigate("/");
    }, 1200);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="instagram-logo">Instagram</h1>
        <p className="signup-text">
          Sign up to see photos and videos from your friends.
        </p>

        <button className="fb-btn">Log in with Facebook</button>
        <div className="divider">OR</div>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            name="email"
            placeholder="Mobile Number or Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={form.fullname}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="login-btn">
            Sign up
          </button>
        </form>
      </div>

      <div className="auth-box">
        <p>
          Have an account? <Link to="/">Log in</Link>
        </p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Signup;
