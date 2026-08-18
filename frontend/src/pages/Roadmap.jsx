import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/skillPathApi";

export default function Roadmap() {

  const { career } = useParams();

  const [roadmap, setRoadmap] = useState([]);

  useEffect(() => {

    api.get(`/roadmap/${career}`)
      .then(res => setRoadmap(res.data))
      .catch(err => console.log(err));

  }, [career]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: "#f4f7fc"
      }}
    >

      <h1>{career} Roadmap</h1>

      {roadmap.map((skill, index) => (
  <div
    key={index}
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}
  >
    <div
      style={{
        background: "white",
        width: "300px",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: "#2563eb",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 10px",
          fontWeight: "bold",
        }}
      >
        {index + 1}
      </div>

      <h3>{skill}</h3>
    </div>

    {index !== roadmap.length - 1 && (
      <div
        style={{
          fontSize: "30px",
          margin: "10px 0",
          color: "#2563eb",
        }}
      >
        ↓
      </div>
    )}
  </div>
))}

    </div>
  );
}