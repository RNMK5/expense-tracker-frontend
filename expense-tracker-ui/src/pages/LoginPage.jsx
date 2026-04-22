import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(formData);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page auth-page-split">
      <div className="auth-showcase">
        <div className="auth-showcase-content">
          <p className="auth-badge">SpendWise</p>
          <h1>Track your money with clarity and confidence.</h1>
          <p className="auth-description">
            Organize expenses, monitor income, generate monthly reports, and
            understand your financial health in one smart dashboard.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span>✓</span>
              <p>Track daily income and expenses</p>
            </div>
            <div className="auth-feature-item">
              <span>✓</span>
              <p>Download monthly financial reports as PDF</p>
            </div>
            <div className="auth-feature-item">
              <span>✓</span>
              <p>See charts, trends, and spending insights</p>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-card-wrap">
        <div className="auth-card auth-card-modern">
          <div className="auth-card-header">
            <p className="eyebrow">Welcome back</p>
            <h2>Login to your account</h2>
            <p className="auth-subtext">
              Enter your details to continue managing your finances.
            </p>
          </div>

          {error && <p className="error-text">{error}</p>}

          <form onSubmit={handleSubmit} className="auth-form modern-auth-form">
            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password" className="auth-link small-link">
                  Forgot password?
                </Link>
              </div>

              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="auth-submit-btn">
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-footer-text">
            Don’t have an account?{" "}
            <Link to="/register" className="auth-link">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;