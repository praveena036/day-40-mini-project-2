import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (!email || !password) {
      setError("⚠️ Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("⚠️ Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("⚠️ Password must contain at least 6 characters");
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="app">

      <div className="login-card">

        <div className="icon">
          🔐
        </div>

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Login to continue to your account
        </p>

        <form onSubmit={handleSubmit}>

          {/* Email */}

          <div className="input-box">

            <label>📧 Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
                setSuccess(false);
              }}
            />

          </div>

          {/* Password */}

          <div className="input-box">

            <label>🔒 Password</label>

            <div className="password-box">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                  setSuccess(false);
                }}
              />

              <button
                type="button"
                className="eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "🙈" : "👁️"}
              </button>

            </div>

          </div>

          {/* Error */}

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {/* Button */}

          <button
            type="submit"
            className="login-btn"
          >
            🚀 Login
          </button>

        </form>

        {/* Success */}

        {success && (
          <div className="success">
            🎉 Login Successful!
          </div>
        )}

        <p className="bottom-text">
          Don't have an account?
          <span> Create Account</span>
        </p>

      </div>

    </div>
  );
}

export default App;