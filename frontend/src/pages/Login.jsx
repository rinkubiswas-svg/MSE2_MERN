import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const res = await API.post("/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("student", JSON.stringify(res.data.student));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg"></div>
      <form className="auth-card glass" onSubmit={handleSubmit}>
        <p className="eyebrow">Secure Access</p>
        <h1>Student Login</h1>
        <p className="subtext">Access your grievance dashboard and track all complaints easily.</p>

        {error && <div className="error-box">{error}</div>}

        <input type="email" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Enter password" value={form.password} onChange={handleChange} required />
        <button type="submit">{loading ? "Please wait..." : "Login"}</button>

        <p className="switch-text">
          New student? <Link to="/register">Create account</Link>
        </p>
      </form>
    </div>
  );
}