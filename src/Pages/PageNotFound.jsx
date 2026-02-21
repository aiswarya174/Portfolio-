import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  const particleCount = 50;

  // Generate random particle positions and animation durations
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    left: Math.random() * 100 + "%",
    size: Math.random() * 4 + 2 + "px",
    duration: Math.random() * 10 + 8 + "s",
    delay: Math.random() * 5 + "s",
  }));

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0a0a0a, #1a1a1a)",
        color: "#dcdcdc",
        overflow: "hidden",
        flexDirection: "column",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "#00eaff",
            opacity: 0.7,
            left: p.left,
            top: "100%",
            animation: `float-${i} ${p.duration} linear infinite`,
            animationDelay: p.delay,
          }}
        >
          <style>
            {`
              @keyframes float-${i} {
                0% { transform: translateY(100vh) scale(0.5); opacity: 0.7; }
                50% { opacity: 1; }
                100% { transform: translateY(-100vh) scale(1); opacity: 0; }
              }
            `}
          </style>
        </div>
      ))}

      {/* Content */}
      <h1
        style={{
          fontSize: "8rem",
          color: "#00eaff",
          textShadow: "0 0 20px rgba(0,234,255,0.7)",
          marginBottom: "20px",
          zIndex: 10,
        }}
      >
        404
      </h1>
      <p
        style={{
          fontSize: "1.5rem",
          marginBottom: "30px",
          color: "#dcdcdc",
          opacity: 0.8,
          zIndex: 10,
        }}
      >
        Oops! Page not found
      </p>
      <Link
        to="/"
        style={{
          padding: "12px 25px",
          borderRadius: "25px",
          border: "1px solid #00eaff",
          color: "#00eaff",
          textDecoration: "none",
          fontWeight: "600",
          boxShadow: "0 0 10px rgba(0,234,255,0.5)",
          transition: "0.3s",
          zIndex: 10,
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "#00eaff";
          e.target.style.color = "#000";
          e.target.style.boxShadow = "0 0 20px #00eaff";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "transparent";
          e.target.style.color = "#00eaff";
          e.target.style.boxShadow = "0 0 10px rgba(0,234,255,0.5)";
        }}
      >
        Go Home
      </Link>
    </div>
  );
}

export default PageNotFound;
