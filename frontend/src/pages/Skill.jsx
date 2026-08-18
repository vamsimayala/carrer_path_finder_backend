import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/skillPathApi";

export default function Skill() {
  const { name } = useParams();

  const [skill, setSkill] = useState({});
  const [prerequisites, setPrerequisites] = useState([]);
  const [resources, setResources] = useState(null);

  useEffect(() => {
    api
      .get(`/skill/${name}`)
      .then((res) => setSkill(res.data))
      .catch((err) => console.log(err));

    api
      .get(`/skill/${name}/prerequisites`)
      .then((res) => setPrerequisites(res.data))
      .catch((err) => console.log(err));

    api
      .get(`/resources/${name}`)
      .then((res) => setResources(res.data))
      .catch(() => {});
  }, [name]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "40px",
      }}
    >
      {/* Back Button */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#2563eb",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        ← Back Home
      </Link>

      {/* Hero Section */}
      <div
        style={{
          marginTop: "25px",
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          borderRadius: "20px",
          padding: "40px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "10px",
          }}
        >
          🚀 {skill.name}
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: 0.9,
          }}
        >
          Learn this skill and unlock exciting
          opportunities in your career journey.
        </p>
      </div>

      {/* Info Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>📂 Category</h3>
          <h2 style={{ color: "#2563eb" }}>
            {skill.category}
          </h2>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🎯 Level</h3>
          <h2 style={{ color: "#16a34a" }}>
            {skill.level}
          </h2>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>📚 Prerequisites</h3>
          <h2 style={{ color: "#7c3aed" }}>
            {prerequisites.length}
          </h2>
        </div>
      </div>

      {/* Learning Path */}
      <div style={{ marginTop: "50px" }}>
        <h2
          style={{
            marginBottom: "25px",
            color: "#1e293b",
          }}
        >
          📖 Learning Path
        </h2>

        {prerequisites.length === 0 ? (
          <div
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "20px",
              borderRadius: "12px",
              fontWeight: "bold",
            }}
          >
            No prerequisites required. Start
            learning immediately.
          </div>
        ) : (
          prerequisites.map((item, index) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#2563eb",
                  color: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "bold",
                  marginRight: "15px",
                }}
              >
                {index + 1}
              </div>

              <div
                style={{
                  flex: 1,
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "12px",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                {item.name}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Learning Resources */}
      <div style={{ marginTop: "60px" }}>
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          📚 Learning Resources
        </h2>

        {resources ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            <a
              href={resources.video}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "15px",
                textDecoration: "none",
                color: "#111",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
              🎥 Video Tutorials
            </a>

            <a
              href={resources.docs}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "15px",
                textDecoration: "none",
                color: "#111",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
              📄 Documentation
            </a>
          </div>
        ) : (
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            Resources will be available soon.
          </div>
        )}
      </div>

      {/* Projects */}
      <div style={{ marginTop: "60px" }}>
  <h2>💻 Practice Project</h2>

  <div
    style={{
      background: "#fff",
      padding: "25px",
      borderRadius: "15px",
      marginTop: "20px",
      boxShadow:
        "0 4px 12px rgba(0,0,0,0.08)",
    }}
  >
    {resources?.project ? (
      <h3>{resources.project}</h3>
    ) : (
      <p>No project available.</p>
    )}
  </div>
</div>

      {/* Interview Questions */}
      <div style={{ marginTop: "60px" }}>
  <h2>❓ Interview Preparation</h2>

  <div
    style={{
      background: "#fff",
      padding: "25px",
      borderRadius: "15px",
      marginTop: "20px",
      boxShadow:
        "0 4px 12px rgba(0,0,0,0.08)",
    }}
  >
    {resources?.interview ? (
      <ul>
        {resources.interview.map((question,index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px"
            }}
          >
            {question}
          </li>
        ))}
      </ul>
    ) : (
      <p>No interview questions available.</p>
    )}
  </div>
</div>
    </div>
  );
}