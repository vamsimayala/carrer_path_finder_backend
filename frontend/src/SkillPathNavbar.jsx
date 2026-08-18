import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "linear-gradient(135deg,#2563eb,#7c3aed)",
        padding: "18px 50px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          color: "white",
          margin: 0,
          fontSize: "24px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        🚀 Skill Path Finder
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          Home
        </Link>

        <Link
          to="/recommend"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          Skill Gap Analyzer
        </Link>

        <Link
          to="/career-recommendation"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          Career Recommendation
        </Link>
      </div>
    </nav>
  );
}