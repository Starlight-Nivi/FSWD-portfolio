import { useEffect, useState } from "react";

export default function Skills() {
  const [skills, setSkills] = useState(null);
  const [loading, setLoading] = useState(true);

  const education = [
    {
      school: "Government College of Technology, Coimbatore",
      degree: "B.Tech Information Technology",
      period: "Nov 2022 – May 2026",
      score: "CGPA: 7.9/10.00",
    },
    {
      school: "Sowdambikaa Matric Girls Hr Sec School",
      degree: "Class XII",
      period: "June 2021 – May 2022",
      score: "Percentage: 95.17%",
    },
  ];

  useEffect(() => {
    fetch("http://localhost:5000/api/skills")
      .then((res) => res.json())
      .then((data) => {
        // Transform the backend data into the expected format
        const skillsMap = {};
        data.forEach((skill) => {
          if (!skillsMap[skill.category]) {
            skillsMap[skill.category] = [];
          }
          skillsMap[skill.category].push(skill.name);
        });
        setSkills(skillsMap);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching skills:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!skills || Object.keys(skills).length === 0)
    return <p>No skills found</p>;

  return (
    <section
      id="skills"
      className="py-5 bg-light"
      style={{
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
      }}
    >
      <div className="container">
        <h2 className="h1 text-center mb-5 fw-bold text-black">Skills</h2>
        <div className="row g-4">
          {Object.entries(skills).map(([category, items]) => (
            <div className="col-md-6" key={category}>
              <div
                className="p-4 skill-card h-100"
                style={{
                  borderRadius: "15px",
                  background: "white",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                  transition: "transform 0.3s ease",
                }}
              >
                <h5 className="fw-bold mb-3" style={{ color: "#0d6efd" }}>
                  {category}
                </h5>

                <div className="d-flex gap-2 flex-wrap mt-3">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="badge d-flex justify-content-center align-items-center px-3 py-2 rounded-pill"
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: "500",
                        background: "#0d6efd",
                        color: "white",
                        minWidth: "80px",
                        textAlign: "center",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education Section */}
        <h2 className="h1 text-center mt-5 mb-5 fw-bold">Education</h2>
        <div className="row g-4 container mx-auto">
          {education.map((edu) => (
            <div className="col-md-6" key={edu.degree}>
              <div
                className="p-4 edu-card h-100"
                style={{
                  borderRadius: "15px",
                  background: "white",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                }}
              >
                <h5 className="fw-bold text-primary">{edu.school}</h5>
                <p className="mb-1">{edu.degree}</p>
                <small className="text-muted">{edu.period}</small>
                <p className="mb-0 fw-semibold text-dark">{edu.score}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hover Effects */}
      <style>
        {`
          .skill-card:hover, .edu-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 25px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </section>
  );
}
