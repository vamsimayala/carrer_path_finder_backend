import { useEffect, useState } from "react";
import api from "../services/skillPathApi";

export default function Recommend() {

  const [careers, setCareers] = useState([]);
  const [skills, setSkills] = useState([]);

  const [career, setCareer] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);

  const [result, setResult] = useState([]);

  useEffect(() => {

    api.get("/careers")
      .then(res => setCareers(res.data));

    api.get("/skills")
      .then(res => setSkills(res.data));

  }, []);

  const handleSkill = (skillName) => {

    if (selectedSkills.includes(skillName)) {

      setSelectedSkills(
        selectedSkills.filter(
          item => item !== skillName
        )
      );

    } else {

      setSelectedSkills([
        ...selectedSkills,
        skillName
      ]);

    }

  };

  const generateRoadmap = async () => {

    const response = await api.post(
      "/recommend",
      {
        career,
        knownSkills: selectedSkills
      }
    );

    setResult(response.data.missingSkills);

  };

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "#f4f7fc",
      padding: "40px",
    }}
  >
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1>🎯 Skill Gap Analyzer</h1>
        <p>
          Select your target career and current skills
          to discover what you need to learn next.
        </p>
      </div>

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow:
            "0 5px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Select Career</h2>

        <select
          value={career}
          onChange={(e) =>
            setCareer(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            marginBottom: "25px",
            fontSize: "16px",
          }}
        >
          <option value="">
            Select Career
          </option>

          {careers.map((c) => (
            <option
              key={c.name}
              value={c.name}
            >
              {c.name}
            </option>
          ))}
        </select>

        <h2>Your Skills</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {skills.map((skill) => (
            <label
              key={skill.name}
              style={{
                background: "#f8fafc",
                padding: "15px",
                borderRadius: "12px",
                cursor: "pointer",
                border:
                  selectedSkills.includes(
                    skill.name
                  )
                    ? "2px solid #2563eb"
                    : "2px solid transparent",
              }}
            >
              <input
                type="checkbox"
                checked={selectedSkills.includes(
                  skill.name
                )}
                onChange={() =>
                  handleSkill(skill.name)
                }
                style={{
                  marginRight: "10px",
                }}
              />

              {skill.name}
            </label>
          ))}
        </div>

        <button
          onClick={generateRoadmap}
          style={{
            marginTop: "30px",
            width: "100%",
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
          Analyze Skill Gap
        </button>
      </div>

      {result.length > 0 && (
        <div
          style={{
            background: "white",
            marginTop: "30px",
            padding: "30px",
            borderRadius: "20px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              color: "#dc2626",
              marginBottom: "20px",
            }}
          >
            Missing Skills
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: "15px",
            }}
          >
            {result.map((skill) => (
              <div
                key={skill}
                style={{
                  background: "#fee2e2",
                  color: "#991b1b",
                  padding: "15px",
                  borderRadius: "12px",
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);
}