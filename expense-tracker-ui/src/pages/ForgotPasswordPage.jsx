import { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
  };

  return (
    <div className="auth-page auth-page-split">
      <div className="auth-showcase">
        <div className="auth-showcase-content">
          <p className="auth-badge">SpendWise</p>
          <h1>Reset your password and get back in control.</h1>
          <p className="auth-description">
            Don’t worry if you forgot your password. We’ll help you regain
            access to your account and continue managing your personal finances.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span>✓</span>
              <p>Secure password recovery flow</p>
            </div>
            <div className="auth-feature-item">
              <span>✓</span>
              <p>Continue tracking expenses without losing your data</p>
            </div>
            <div className="auth-feature-item">
              <span>✓</span>
              <p>Fast and simple account access recovery</p>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-card-wrap">
        <div className="auth-card auth-card-modern">
          <div className="auth-card-header">
            <p className="eyebrow">Password recovery</p>
            <h2>Forgot your password?</h2>
            <p className="auth-subtext">
              Enter your email address and we’ll send you reset instructions.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="auth-form modern-auth-form">
              <div className="auth-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="auth-submit-btn">
                Send reset link
              </button>
            </form>
          ) : (
            <div className="auth-success-box">
              <div className="auth-success-icon">✓</div>
              <h3>Reset link sent</h3>
              <p>
                If an account exists for <strong>{email}</strong>, a password
                reset link has been sent.
              </p>
            </div>
          )}

          <p className="auth-footer-text">
            Remembered your password?{" "}
            <Link to="/login" className="auth-link">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;