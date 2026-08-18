import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/skillPathApi";

export default function Career() {
  const { name } = useParams();

  const [skills, setSkills] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/career/${name}`)
      .then((res) => {
        setSkills(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [name]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "30px",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#2563eb",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        ← Back
      </Link>

      <h1
        style={{
          textAlign: "center",
          color: "#1e293b",
          marginBottom: "20px",
        }}
      >
        {name}
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => navigate(`/roadmap/${name}`)}
          style={{
            background: "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            border: "none",
            padding: "14px 28px",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            boxShadow: "0 6px 18px rgba(37,99,235,0.3)",
            transition: "0.3s",
          }}
        >
          🗺️ View Visual Roadmap
        </button>
      </div>

      <h2
        style={{
          textAlign: "center",
          color: "#475569",
          marginBottom: "20px",
        }}
      >
        Required Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill.name}
            onClick={() => navigate(`/skill/${skill.name}`)}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            <h3
              style={{
                color: "#2563eb",
                marginBottom: "10px",
              }}
            >
              {skill.name}
            </h3>

            <p>
              <strong>Category:</strong> {skill.category}
            </p>

            <p>
              <strong>Level:</strong> {skill.level}
            </p>

            <p
              style={{
                marginTop: "10px",
                color: "#64748b",
                fontSize: "14px",
              }}
            >
              Click to view prerequisites →
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}