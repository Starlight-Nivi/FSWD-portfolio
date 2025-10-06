export default function Certificates() {
  // Static, frontend-only certificate list (no backend dependency)
  const certs = [
    {
      _id: "static-cert-1",
      title: "Sample Certificate",
      issuer: "Demo",
      date: "Sep 2025",
      imageUrl: "/certificates/certificate.pdf",
    },
  ];

  return (
    <section id="certificates" className="py-5">
      <div className="container">
        <h2 className="h1 text-center mb-5 fw-bold text-black">Certificates</h2>
        <div className="row g-4">
          {certs.map((c) => {
            const isPdf = typeof c.imageUrl === "string" && c.imageUrl.toLowerCase().endsWith(".pdf");
            return (
              <div key={c._id} className="col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 shadow-sm">
                  {isPdf ? (
                    <div
                      className="d-flex align-items-center justify-content-center bg-light"
                      style={{ height: "200px", position: "relative" }}
                    >
                      <span
                        className="badge bg-danger"
                        style={{ position: "absolute", top: 8, right: 8 }}
                      >
                        PDF
                      </span>
                      <div className="text-center">
                        <div style={{ fontSize: 48 }}>📄</div>
                        <div className="text-muted" style={{ fontSize: "0.9rem" }}>
                          Certificate File
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={c.imageUrl}
                      alt={c.title}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title mb-1">{c.title}</h6>
                    <p className="card-text text-muted mb-2" style={{ fontSize: "0.9rem" }}>
                      {c.issuer} {c.date ? `- ${c.date}` : ""}
                    </p>
                    {isPdf && (
                      <a
                        href={c.imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary btn-sm mt-auto"
                      >
                        View PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
