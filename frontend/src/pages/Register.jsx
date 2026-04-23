import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const res = await API.post("/register", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("student", JSON.stringify(res.data.student));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page register-page">
      <div className="auth-bg"></div>
      <form className="auth-card glass" onSubmit={handleSubmit}>
        <p className="eyebrow">Create Account</p>
        <h1>Student Registration</h1>
        <p className="subtext">Register once and start raising grievances with real-time control.</p>

        {error && <div className="error-box">{error}</div>}

        <input type="text" name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Create password" value={form.password} onChange={handleChange} required />
        <button type="submit">{loading ? "Please wait..." : "Register"}</button>

        <p className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}