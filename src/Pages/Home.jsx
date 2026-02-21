import React from "react";
import profile from "../assets/profile.jpg"
function Home({ name, bio }) {
  return (
    <div
      className="home-container"
      style={{
        background: "linear-gradient(135deg, #0a0a0a, #1a1a1a)",
        minHeight: "100vh",
        color: "white",
        padding: "50px 20px",
      }}
    >
      {/* HERO SECTION */}
      <section
        className="hero-section"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          padding: "40px 0",
        }}
      >
        <div className="hero-text" style={{ maxWidth: "600px" }}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "700",
              marginBottom: "10px",
            }}
          >
            Hi, I'm{" "}
            <span
              className="highlight"
              style={{
                color: "#00eaff",
                textShadow: "0 0 10px rgba(0,234,255,0.7)",
              }}
            >
              {name}
            </span>{" "}
            
          </h1>

          <h2 style={{ fontSize: "1.5rem", opacity: 0.85, marginBottom: "15px" }}>
            {bio}
          </h2>

          <p style={{ opacity: 0.8, lineHeight: "1.6" }}>
           I am a passionate and results-driven MEARN Stack Developer with hands-on experience in building scalable, user-friendly, and high-performance web applications. I specialize in developing complete end-to-end solutions using MongoDB, Express.js, Angular/React, and Node.js.

With a strong foundation in JavaScript and modern frameworks, I have successfully created full-stack applications involving dynamic UI, RESTful APIs, authentication, real-time features, and cloud integrations. I enjoy solving real-world problems through clean architecture, reusable components, and efficient database design.

I continuously explore new technologies, follow best coding practices, and apply Agile methodologies to deliver robust and maintainable solutions. My goal is to create seamless digital experiences that combine performance, security, and usability.
          </p>

          <div
            className="hero-buttons"
            style={{ marginTop: "25px", display: "flex", gap: "15px" }}
          >
            <a
              href="/projects"
              className="btn-primary"
              style={{
                padding: "10px 20px",
                background: "#00eaff",
                color: "#000",
                borderRadius: "25px",
                textDecoration: "none",
                fontWeight: "600",
                boxShadow: "0 0 15px rgba(0,234,255,0.6)",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.boxShadow = "0 0 25px #00eaff")}
              onMouseLeave={(e) => (e.target.style.boxShadow = "0 0 15px rgba(0,234,255,0.6)")}
            >
              View My Projects
            </a>

            <a
              href="/contact"
              className="btn-secondary"
              style={{
                padding: "10px 20px",
                borderRadius: "25px",
                border: "1px solid #00eaff",
                color: "#00eaff",
                textDecoration: "none",
                backdropFilter: "blur(5px)",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "white")}
              onMouseLeave={(e) => (e.target.style.color = "#00eaff")}
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* IMAGE */}
        <div className="hero-image" style={{ marginTop: "20px" }}>
          <img
            src="https://static.vecteezy.com/system/resources/previews/038/974/578/non_2x/ai-generated-professional-portrait-of-a-competent-woman-free-photo.jpg"
            alt="profile"
            style={{
              width: "280px",
              height: "280px",
              borderRadius: "50%",
              border: "3px solid #00eaff",
              boxShadow: "0 0 25px rgba(0,234,255,0.4)",
            }}
          />
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" style={{ marginTop: "60px" }}>
        <h2
          style={{
            fontSize: "2rem",
            marginBottom: "10px",
            textShadow: "0 0 10px rgba(0,234,255,0.5)",
          }}
        >
          Skills & Technologies
        </h2>
        <p style={{ opacity: 0.8, marginBottom: "20px" }}>
          These are some of the tools and technologies I work with:
        </p>

        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "15px",
          }}
        >
          {[
            "HTML",
            "CSS",
            "Bootstrap",
            "Tailwind CSS",
            "JavaScript",
            "React",
            "Node.js",
            "MongoDB",
            "Express.js",
            "Python"
          ].map((skill) => (
            <div
              className="skill-card"
              key={skill}
              style={{
                padding: "12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                textAlign: "center",
                fontWeight: "600",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(0,234,255,0.1)";
                e.target.style.border = "1px solid #00eaff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.03)";
                e.target.style.border = "1px solid rgba(255,255,255,0.1)";
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section" style={{ marginTop: "60px" }}>
        <h2
          style={{
            fontSize: "2rem",
            marginBottom: "25px",
            textShadow: "0 0 10px rgba(0,234,255,0.5)",
          }}
        >
          Experience
        </h2>

        <div
          className="exp-card"
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "20px",
            borderRadius: "15px",
            marginBottom: "20px",
            border: "1px solid rgba(255,255,255,0.1)",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.border = "1px solid #00eaff")
          }
          onMouseLeave={(e) =>
            (e.target.style.border = "1px solid rgba(255,255,255,0.1)")
          }
        >
          <h3> MEARN Stack Developer Intern</h3>
          <p style={{ opacity: 0.8 }}>
            Worked on full-stack development projects involving authentication,
            dashboards, UI components, and API integration.
          </p>
        </div>

        <div
          className="exp-card"
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "20px",
            borderRadius: "15px",
            border: "1px solid rgba(255,255,255,0.1)",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.border = "1px solid #00eaff")
          }
          onMouseLeave={(e) =>
            (e.target.style.border = "1px solid rgba(255,255,255,0.1)")
          }
        >
          
        </div>
      </section>

      {/* CTA */}
      <section
        className="cta-section"
        style={{
          textAlign: "center",
          marginTop: "70px",
          padding: "30px",
          background: "rgba(0,234,255,0.05)",
          borderRadius: "20px",
          border: "1px solid rgba(0,234,255,0.2)",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            marginBottom: "15px",
            textShadow: "0 0 10px rgba(0,234,255,0.6)",
          }}
        >
          Interested in Working With Me?
        </h2>
        <p style={{ opacity: 0.8, marginBottom: "20px" }}>
          I’d love to collaborate on exciting projects. Let's build something
          amazing!
        </p>
        <a
          href="/contact"
          className="btn-primary"
          style={{
            padding: "12px 25px",
            background: "#00eaff",
            borderRadius: "25px",
            color: "#000",
            fontWeight: "600",
            textDecoration: "none",
            boxShadow: "0 0 15px rgba(0,234,255,0.5)",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.boxShadow = "0 0 25px #00eaff")
          }
          onMouseLeave={(e) =>
            (e.target.style.boxShadow = "0 0 15px rgba(0,234,255,0.5)")
          }
        >
          Contact Me
        </a>
      </section>
    </div>
  );
}

export default Home;
