import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Admin from "./components/Admin";
import { AuthProvider, useAuth } from "./components/AuthContext";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
import { useEffect, useState } from "react";

function PortfolioContent() {
  const { showPortfolio, user, loading } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  useEffect(() => {
    if (showPortfolio) {
      fetch(`${API_BASE}/api/contacts`)
        .then((res) => res.json())
        .then((data) => setContacts(data))
        .catch((err) => console.error("Error fetching contacts:", err));
    }
  }, [showPortfolio]);

  useEffect(() => {
    // Check if current path is admin route
    setIsAdminRoute(window.location.pathname === "/admin");

    // Listen for navigation changes
    const handleLocationChange = () => {
      setIsAdminRoute(window.location.pathname === "/admin");
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-content">
          <h1>Loading...</h1>
          <p>Please wait while we check your authentication status.</p>
        </div>
      </div>
    );
  }

  // Show Admin Panel if on admin route
  if (isAdminRoute) {
    return <Admin />;
  }

  // Show Dashboard if not showing portfolio (this includes login/signup)
  if (!showPortfolio) {
    return <Dashboard />;
  }

  return (
    <section
      id="skills"
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
      }}
    >
      <Navbar />
      <main>
        <center>
          <Home />
          <About />
          <Projects />
          <Skills />
          <Certificates />
          <Contact />
        </center>
      </main>
      <Footer />
      {user && (
        <div>
          <h2>Contact Submissions</h2>
          <ul>
            {contacts.map((contact) => (
              <li key={contact._id}>
                <strong>{contact.name}</strong> ({contact.email}):{" "}
                {contact.message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PortfolioContent />
    </AuthProvider>
  );
}
