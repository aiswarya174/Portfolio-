import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ toggleTheme, theme }) {
  const location = useLocation();

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 20px",
        background: "linear-gradient(135deg, #0f0f0f, #1c1c1c)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Brand */}
      <Link
        to="/"
        style={{
          color: "#00eaff",
          fontWeight: 650,
          fontSize: "1.5rem",
          letterSpacing: "1px",
          textShadow: "0 0 10px rgba(0,234,255,0.6)",
          transition: "0.3s",
        }}
      >
        Portfolio
      </Link>

      {/* Navigation */}
      <ul
        style={{
          display: "flex",
          gap: "20px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.link;
          return (
            <li key={item.name}>
              <Link
                to={item.link}
                style={{
                  color: isActive ? "#00eaff" : "#dcdcdc",
                  fontSize: "1.1rem",
                  transition: "color 0.3s, text-shadow 0.3s, border-bottom 0.3s",
                  borderBottom: isActive ? "2px solid #00eaff" : "2px solid transparent",
                  paddingBottom: "5px",
                  textShadow: isActive ? "0 0 8px #00eaff" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.target.style.color = "#00eaff";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.target.style.color = "#dcdcdc";
                }}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        style={{
          background: theme === "light" ? "#fff" : "rgba(255,255,255,0.1)",
          color: theme === "light" ? "#000" : "#00eaff",
          border: "1px solid #00eaff",
          padding: "6px 18px",
          borderRadius: "20px",
          cursor: "pointer",
          backdropFilter: "blur(8px)",
          transition: "0.3s",
          fontWeight: 600,
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "#00eaff";
          e.target.style.color = "#000";
          e.target.style.boxShadow = "0 0 10px #00eaff";
        }}
        onMouseLeave={(e) => {
          e.target.style.background =
            theme === "light" ? "#fff" : "rgba(255,255,255,0.1)";
          e.target.style.color = theme === "light" ? "#000" : "#00eaff";
          e.target.style.boxShadow = "none";
        }}
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
