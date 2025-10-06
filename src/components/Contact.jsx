import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function send(e) {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus(data.error || "Server error, please try again later.");
      }
    } catch {
      setStatus("Server error, please try again later.");
    }
  }

  return (
    <section
      id="contact"
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #53cafaff, #106af2ff)", // gradient background
        color: "black",
      }}
    >
      <div className="container" style={{ maxWidth: "720px" }}>
        <h2
          className="h1 text-center mb-4 fw-bold"
          style={{ color: "black", letterSpacing: "1px" }}
        >
          Contact
        </h2>

        <form
          onSubmit={send}
          className="row g-3 p-4 rounded shadow-lg"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Name */}
          <div className="col-md-6 d-flex align-items-center">
            <label
              className="form-label me-2 mb-0 fw-semibold"
              style={{ width: "80px", color: "black" }}
            >
              Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />
          </div>

          {/* Email */}
          <div className="col-md-6 d-flex align-items-center">
            <label
              className="form-label me-2 mb-0 fw-semibold"
              style={{ width: "80px", color: "black" }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />
          </div>

          {/* Message */}
          <div className="col-12">
            <label
              className="form-label fw-semibold"
              style={{ color: "black" }}
            >
              Message
            </label>
            <textarea
              rows="4"
              name="message"
              value={form.message}
              onChange={handleChange}
              className="form-control"
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />
          </div>

          <div className="col-12 text-center">
            <button
              className="btn btn-dark btn-lg px-4 py-2"
              style={{
                borderRadius: "30px",
                fontWeight: "600",
                color: "#eceff4ff",
              }}
            >
              Send
            </button>
          </div>
        </form>

        <div className="text-center mt-5">
          <h3 className="fw-bold" style={{ color: "black" }}>
            Contact Me
          </h3>
          <div className="mt-3">
            <p className="mb-1">
              <i className="bi bi-telephone-fill me-2"></i> +91 7418349855
            </p>
            <p>
              <i className="bi bi-envelope-fill me-2"></i> nivi4225@gmail.com
            </p>
          </div>

          {/* ✅ Social Media Links */}
          <div className="d-flex justify-content-center gap-4 mt-4">
            <a
              href="https://github.com/Starlight-Nivi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              <i className="bi bi-github fs-2"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/nivethini-n-g-80a849266"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              <i className="bi bi-linkedin fs-2"></i>
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              <i className="bi bi-twitter fs-2"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
