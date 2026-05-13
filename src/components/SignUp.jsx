import React, { useState } from "react";
import "./SignUp.css";
function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email.";
    if (!form.password) newErrors.password = "Password is required.";
    else if (form.password.length < 6) newErrors.password = "Min 6 characters.";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page">
        <div className="card">
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "3rem" }}>🎉</div>
            <h2 style={styles.title}>Account Created!</h2>
            <p style={styles.sub}>Welcome to Trippy, {form.name}!</p>
            <button className="btn" onClick={() => setSubmitted(false)}>
              Back to Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <div className="logoRow">
          <span style={{ fontSize: "1.6rem" }}>✈️</span>
          <span style={styles.logo}>Trippy</span>
        </div>

        <h2 className="title">Create Account</h2>
        <p className="sub">Start your journey today.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="group">
            <label className="label">Full Name</label>
            <input
              className="input"
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span style={styles.err}>{errors.name}</span>}
          </div>

          <div className="group">
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              name="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span style={styles.err}>{errors.email}</span>}
          </div>

          <div className="group">
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              name="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && (
              <span style={styles.err}>{errors.password}</span>
            )}
          </div>

          <div className="group">
            <label className="label">Confirm Password</label>
            <input
              className="input"
              type="password"
              name="confirmPassword"
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <span className="err">{errors.confirmPassword}</span>
            )}
          </div>

          <button type="submit" className="btn">
            Sign Up
          </button>
        </form>

        <p className="footer">
          Already have an account?{" "}
          <a href="/login" style={styles.link}>
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
