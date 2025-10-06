export default function About() {
  return (
    <section
      id="about"
      className="py-5 bg-light"
      style={{
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
      }}
    >
      <div className="container">
        <h2 className="h1 text-center mb-4">About Me</h2>

        {/* Center row content */}
        <div className="row justify-content-center align-items-center g-4 text-center">
          <div className="col-md-4">
            <img
              src="/images/image.png"
              alt="Profile"
              className="img-fluid rounded-circle shadow"
              style={{ maxWidth: "300px", width: "60%", height: "220px" }}
            />
          </div>

          <div className="col-md-6">
            <p className="text-center">
              Passionate about creating clean, responsive websites with React
              and modern JS. I love turning ideas into delightful interfaces and
              care deeply about accessibility and performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
