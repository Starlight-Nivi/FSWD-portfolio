import { useAuth } from "./AuthContext";

export default function Navbar() {
  const { user, logout, showLoginForm, isAdmin } = useAuth();

  const navigateToAdmin = () => {
    window.location.href = "/admin";
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top"
      style={{
        background: "linear-gradient(135deg, #a16debff 0%, #65c2f0ff 100%)",
      }}
    >
      <div className="container">
        {/* Website Name / Logo */}
        <a className="navbar-brand fw-bold text-primary" href="#home">
          Portfolio
        </a>

        {/* Hamburger button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Menu links */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {/* Instead of using map(), write links one by one */}
            <li className="nav-item">
              <a className="nav-link" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects">
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#skills">
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#certificates">
                Certificates
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">
                Contact
              </a>
            </li>
            {user ? (
              <>
                {isAdmin && (
                  <li className="nav-item">
                    <button
                      className="btn btn-warning ms-2"
                      onClick={navigateToAdmin}
                      style={{
                        background:
                          "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
                        border: "none",
                        color: "white",
                        fontWeight: "600",
                        boxShadow: "0 4px 15px rgba(255, 107, 107, 0.3)",
                      }}
                    >
                       Admin
                    </button>
                  </li>
                )}
                <li className="nav-item">
                  <button
                    className="btn btn-outline-primary ms-2"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button
                  className="btn btn-primary ms-2"
                  onClick={showLoginForm}
                >
                  Login / Signup
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
