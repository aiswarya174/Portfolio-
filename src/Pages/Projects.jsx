import React, { useState } from "react";

function Projects() {
  const [projects] = useState([
    { title: "Coffee Website", desc: "A responsive showcase website that displays coffee products, their details, and ordering options with an elegant UI.",demo:"https://aiswarya174.github.io/Coffe-shop/" },
    { title: "Budget Calculator", desc: "A simple tool that helps users track income and expenses to manage their monthly budget efficiently.",demo:"https://aiswarya174.github.io/Budget-calculator/" },
    { title: "BMI Calculator", desc: "A quick health tool that calculates Body Mass Index based on height and weight to indicate fitness levels.",demo:"https://aiswarya174.github.io/bmi-calculator/" },
    { title: "Rock-Paper-Scissors", desc: "An application where users can play games.", demo:"https://rockpaper-scissors-game-react.netlify.app/" },
    { title: "Resume Builder", desc: "A web app that allows users to create and download professional resumes using customizable templates.",demo:"resume-builderapp-react.netlify.app" },
    { title: "Furniture Website", desc: "A website that shows different types of website.",demo:"https://aiswarya174.github.io/Furniture-website/" }
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #0d0d0d, #1b1b1b)",
        color: "#dcdcdc",
      }}
    >
      <h2
        className="text-center mb-4"
        style={{
          color: "#00eaff",
          textShadow: "0 0 10px rgba(0,234,255,0.6)",
          letterSpacing: "1px",
          fontSize: "2.2rem",
        }}
      >
        My Projects
      </h2>

      <div className="container">
        <div className="row">
          {projects.map((p, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div
                className="card"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  padding: "20px",
                  color: "#dcdcdc",
                  borderRadius: "12px",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 0 15px rgba(0,234,255,0.4)";
                  e.currentTarget.style.border =
                    "1px solid rgba(0,234,255,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.border =
                    "1px solid rgba(255,255,255,0.1)";
                }}
              >
                <div className="card-body">
                  <h5
                    className="card-title"
                    style={{ color: "#00eaff", textShadow: "0 0 6px #009db2" }}
                  >
                    {p.title}
                  </h5>
                  <p className="card-text text-light">{p.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
