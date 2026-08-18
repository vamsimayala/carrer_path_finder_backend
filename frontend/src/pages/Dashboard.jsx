import { useEffect, useState } from "react";
import api from "../services/skillPathApi";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";


export default function Dashboard() {
  const [skills, setSkills] = useState([]);
  const [careers, setCareers] = useState([]);
  const [careerData, setCareerData] = useState([]);

  useEffect(() => {
    api.get("/skills")
      .then(res => setSkills(res.data));

    api.get("/careers")
      .then(res => setCareers(res.data));

    api.get("/dashboard/career-stats")
  .then(res => setCareerData(res.data))
  .catch(err => console.log(err));

  }, []);

  const categoryData = Object.entries(
  skills.reduce((acc, skill) => {
    acc[skill.category] =
      (acc[skill.category] || 0) + 1;
    return acc;
  }, {})
).map(([category, count]) => ({
  category,
  count,
}));


  const levelData = [
    {
      name: "Beginner",
      value: skills.filter(
        s => s.level === "Beginner"
      ).length,
    },
    {
      name: "Intermediate",
      value: skills.filter(
        s => s.level === "Intermediate"
      ).length,
    },
    {
      name: "Advanced",
      value: skills.filter(
        s => s.level === "Advanced"
      ).length,
    },
  ];

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#1e293b",
        }}
      >
        📊 Dashboard Analytics
      </h1>

      {/* Stats Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Total Careers</h3>
          <h1 style={{ color: "#2563eb" }}>
            {careers.length}
          </h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Total Skills</h3>
          <h1 style={{ color: "#f97316" }}>
            {skills.length}
          </h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Beginner Skills</h3>
          <h1 style={{ color: "#16a34a" }}>
            {
              skills.filter(
                s => s.level === "Beginner"
              ).length
            }
          </h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Advanced Skills</h3>
          <h1 style={{ color: "#dc2626" }}>
            {
              skills.filter(
                s => s.level === "Advanced"
              ).length
            }
          </h1>
        </div>
      </div>

      {/* Skills By Category */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "40px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2>📊 Skills By Category</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#2563eb"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Skills By Level */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "30px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2>🎯 Skills By Level</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <PieChart>
            <Pie
              data={levelData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
            >
              {levelData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Career Overview */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "30px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2>💼 Career Overview</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={careerData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="skills"
              fill="#7c3aed"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}