import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Dashboard() {
  const { user, logout, showPortfolio, setShowPortfolio, login, signup } =
    useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (isLogin) {
      const result = await login(formData.email, formData.password);
      if (!result.success) {
        setError(result.error);
      }
    } else {
      const result = await signup(
        formData.name,
        formData.email,
        formData.password
      );
      if (!result.success) {
        setError(result.error);
      }
    }
    setLoading(false);
  };

  if (!user) {
    return (
      <div className="dashboard">
        <div className="dashboard-content">
          <div className="welcome-header">
            <h1>Welcome to My Portfolio</h1>
            <p className="welcome-subtitle">
              Please login or sign up to access the portfolio.
            </p>
          </div>

          <div className="auth-container">
            <div className="auth-tabs">
              <button
                className={`auth-tab ${isLogin ? "active" : ""}`}
                onClick={() => {
                  setIsLogin(true);
                  setError(null);
                }}
              >
                Login
              </button>
              <button
                className={`auth-tab ${!isLogin ? "active" : ""}`}
                onClick={() => {
                  setIsLogin(false);
                  setError(null);
                }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                    placeholder="Enter your full name"
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  placeholder="Enter your password"
                />
              </div>

              {error && <p className="error-message">{error}</p>}

              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-content">
        <div className="success-header">
          <h1>Welcome back, {user.name}!</h1>
          <p className="success-subtitle">You have successfully logged in.</p>
        </div>

        <div className="user-info">
          <div className="user-details">
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className="status-active">Active</span>
            </p>
          </div>
        </div>

        <div className="dashboard-buttons">
          <button
            onClick={() => setShowPortfolio(true)}
            className="btn-primary"
          >
            View Portfolio
          </button>

          {/* Enhanced Admin Panel Button - For both admin emails */}
          {user &&
            (user.email === "nivi422@gmail.com" ||
              user.email === "admin@example.com") && (
              <button
                onClick={() => (window.location.href = "/admin")}
                style={{
                  background:
                    "linear-gradient(135deg, #a16deb 0%, #65c2f0 100%)",
                  color: "white",
                  padding: "1rem 2rem",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(161, 109, 235, 0.3)",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 12px 30px rgba(161, 109, 235, 0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 8px 20px rgba(161, 109, 235, 0.3)";
                }}
              >
                 Admin Panel
              </button>
            )}

          <button onClick={logout} className="btn-secondary">
            Logout
          </button>
        </div>

        {/* Debug info for admin users */}
        {user &&
          (user.email === "nivi422@gmail.com" ||
            user.email === "admin@example.com") && (
            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                background: "rgba(161, 109, 235, 0.1)",
                borderRadius: "8px",
                border: "1px solid rgba(161, 109, 235, 0.3)",
              }}
            >
              <h3 style={{ color: "#a16deb", marginBottom: "0.5rem" }}>
                 Admin Access
              </h3>
              <p style={{ margin: "0.25rem 0", color: "#666" }}>
                 You have admin privileges
              </p>
              <p style={{ margin: "0.25rem 0", color: "#666" }}>
                 Click the " Admin Panel" button above to access admin
                features
              </p>
              <p style={{ margin: "0.25rem 0", color: "#666" }}>
                 In admin panel, look for " Add New" buttons in top-right
                corners
              </p>
            </div>
          )}
      </div>
    </div>
  );
}
