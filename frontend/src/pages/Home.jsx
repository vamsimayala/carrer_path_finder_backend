import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/skillPathApi";

export default function Home() {
  const [careers, setCareers] = useState([]);
  const [search, setSearch] = useState("");
  const [skillsCount, setSkillsCount] = useState(0);

  const navigate = useNavigate();

  const careerIcons = {
    "Frontend Developer": "🎨",
    "Backend Developer": "⚙️",
    "Full Stack Developer": "🚀",
    "Data Analyst": "📊",
    "UI/UX Designer": "🖌️",
    "DevOps Engineer": "☁️",
    "Cloud Engineer": "🌩️",
    "Mobile App Developer": "📱",
    "Machine Learning Engineer": "🤖",
    "Cyber Security Analyst": "🔐",
  };

  useEffect(() => {
    api
      .get("/careers")
      .then((res) => {
        setCareers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    api
      .get("/skills")
      .then((res) => {
        setSkillsCount(res.data.length);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "30px",
      }}
    >
      {/* Hero Section */}
      <div
  style={{
    background:
      "linear-gradient(135deg,#2563eb,#7c3aed)",
    borderRadius: "25px",
    padding: "60px 40px",
    color: "white",
    textAlign: "center",
    marginBottom: "40px",
    boxShadow:
      "0 15px 40px rgba(37,99,235,0.3)",
  }}
>
  <h1
    style={{
      fontSize: "3.5rem",
      marginBottom: "15px",
      fontWeight: "700",
    }}
  >
    🚀 Skill Path Finder
  </h1>

  <p
    style={{
      fontSize: "18px",
      maxWidth: "700px",
      margin: "0 auto",
      opacity: 0.9,
      lineHeight: "1.7",
    }}
  >
    Discover career paths, analyze your skill
    gaps, generate roadmaps and track your
    learning journey with interactive analytics.
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      marginTop: "35px",
      flexWrap: "wrap",
    }}
  >
    <button
      onClick={() => navigate("/recommend")}
      style={{
        padding: "14px 28px",
        borderRadius: "12px",
        border: "none",
        background: "white",
        color: "#2563eb",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      🎯 Skill Gap Analyzer
    </button>

    <button
      onClick={() =>
        navigate("/career-recommendation")
      }
      style={{
        padding: "14px 28px",
        borderRadius: "12px",
        border: "none",
        background: "#16a34a",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      🚀 Career Match
    </button>

    <button
      onClick={() => navigate("/dashboard")}
      style={{
        padding: "14px 28px",
        borderRadius: "12px",
        border: "none",
        background: "#f97316",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      📊 Dashboard
    </button>
  </div>
</div>

      {/* Stats Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {[
          {
            title: "Total Careers",
            value: careers.length,
            color: "#2563eb",
          },
          {
            title: "Total Skills",
            value: skillsCount,
            color: "#f97316",
          },
          {
            title: "Feature",
            value: "Roadmaps",
            color: "#16a34a",
          },
        ].map((item, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.title}</h3>

            <h1
              style={{
                color: item.color,
              }}
            >
              {item.value}
            </h1>
          </div>
        ))}
      </div>

      {/* Featured Careers */}
      <div
        style={{
          marginBottom: "40px",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            color: "#1e293b",
          }}
        >
          ⭐ Featured Careers
        </h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          {[
            "Frontend Developer",
            "Full Stack Developer",
            "Machine Learning Engineer",
            "Cyber Security Analyst",
          ].map((career) => (
            <button
              key={career}
              onClick={() =>
                navigate(`/career/${career}`)
              }
              style={{
                border: "none",
                padding: "12px 20px",
                borderRadius: "10px",
                background: "#2563eb",
                color: "white",
                cursor: "pointer",
              }}
            >
              {career}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search Career..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "12px",
          border: "1px solid #ddd",
          marginBottom: "30px",
          fontSize: "16px",
          boxShadow:
            "0 4px 15px rgba(37,99,235,0.15)",
          outline: "none",
        }}
      />

      {/* Career Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        {careers
          .filter((career) =>
            career.name
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((career) => (
            <div
              key={career.name}
              onClick={() =>
                navigate(`/career/${career.name}`)
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0)";
              }}
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "15px",
                cursor: "pointer",
                textAlign: "center",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.1)",
                transition: "0.3s ease",
              }}
            >
              <h1>
                {careerIcons[career.name] || "💼"}
              </h1>

              <h2
                style={{
                  color: "#1e293b",
                  marginBottom: "10px",
                }}
              >
                {career.name}
              </h2>

              <p
                style={{
                  color: "#64748b",
                }}
              >
                Explore skills and roadmap →
              </p>
            </div>
          ))}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "70px",
          textAlign: "center",
          color: "#64748b",
          borderTop: "1px solid #ddd",
          paddingTop: "25px",
        }}
      >
       <h3
  style={{
    color: "#2563eb",
    marginBottom: "10px",
  }}
>
  🚀 Skill Path Finder
</h3>

<p>
  Discover Careers • Analyze Skills • Build
  Roadmaps
</p>

<p
  style={{
    marginTop: "10px",
    fontSize: "14px",
  }}
>
  © 2026 All Rights Reserved
</p>
      </div>
    </div>
  );
}