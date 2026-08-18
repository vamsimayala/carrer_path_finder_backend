import { useEffect, useState } from "react";
import api from "../services/skillPathApi";

export default function CareerRecommendation() {
  const [skills, setSkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [result, setResult] = useState([]);

  useEffect(() => {
    api.get("/skills")
      .then((res) => setSkills(res.data))
      .catch((err) => console.log(err));
  }, []);

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(
        selectedSkills.filter((s) => s !== skill)
      );
    } else {
      setSelectedSkills([
        ...selectedSkills,
        skill,
      ]);
    }
  };

  const getRecommendations = async () => {
    try {
      const response = await api.post(
        "/career-recommendation",
        {
          skills: selectedSkills,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "40px",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "50px",
          borderRadius: "20px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "15px",
          }}
        >
          🎯 Career Recommendation Engine
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: 0.9,
          }}
        >
          Select your skills and discover the
          best matching careers.
        </p>
      </div>

      {/* Skill Selection */}
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            color: "#1e293b",
          }}
        >
          🛠 Select Your Skills
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "15px",
          }}
        >
          {skills.map((skill) => (
            <div
              key={skill.name}
              onClick={() =>
                toggleSkill(skill.name)
              }
              style={{
                background:
                  selectedSkills.includes(
                    skill.name
                  )
                    ? "#2563eb"
                    : "#f8fafc",

                color:
                  selectedSkills.includes(
                    skill.name
                  )
                    ? "white"
                    : "#1e293b",

                padding: "15px",
                borderRadius: "12px",
                cursor: "pointer",
                textAlign: "center",
                border:
                  selectedSkills.includes(
                    skill.name
                  )
                    ? "2px solid #2563eb"
                    : "1px solid #e2e8f0",

                transition: "0.3s",
              }}
            >
              {skill.name}
            </div>
          ))}
        </div>

        <button
          onClick={getRecommendations}
          style={{
            width: "100%",
            marginTop: "25px",
            padding: "15px",
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🚀 Recommend Career
        </button>
      </div>

      {/* Results */}
      {result.length > 0 && (
        <div
          style={{
            marginTop: "40px",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#1e293b",
            }}
          >
            📊 Recommended Careers
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(300px,1fr))",
              gap: "20px",
            }}
          >
            {result.map((item) => (
              <div
                key={item.career}
                style={{
                  background: "#fff",
                  padding: "25px",
                  borderRadius: "15px",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                <h3
                  style={{
                    color: "#2563eb",
                    marginBottom: "15px",
                  }}
                >
                  {item.career}
                </h3>

                <div
                  style={{
                    background: "#e2e8f0",
                    height: "12px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      width: `${item.score}%`,
                      height: "100%",
                      background:
                        item.score >= 70
                          ? "#16a34a"
                          : item.score >= 40
                          ? "#f59e0b"
                          : "#dc2626",
                    }}
                  />
                </div>

                <h2
                  style={{
                    color:
                      item.score >= 70
                        ? "#16a34a"
                        : item.score >= 40
                        ? "#f59e0b"
                        : "#dc2626",
                  }}
                >
                  {item.score}% Match
                </h2>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}