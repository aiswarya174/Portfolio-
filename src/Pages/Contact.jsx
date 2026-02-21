import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0a0a0a, #1a1a1a)",
        color: "#dcdcdc",
        padding: "20px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <h2
          className="text-center mb-5"
          style={{
            color: "#00eaff",
            textShadow: "0 0 12px rgba(0,234,255,0.6)",
            fontSize: "2.2rem",
            textAlign: "center",
          }}
        >
          Contact Me
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <label className="form-label" style={{ color: "#dcdcdc" }}>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              outline: "none",
            }}
          />

          {/* Email */}
          <label className="form-label mt-3" style={{ color: "#dcdcdc" }}>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              outline: "none",
            }}
          />

          {/* Message */}
          <label className="form-label mt-3" style={{ color: "#dcdcdc" }}>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              outline: "none",
            }}
          />

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              borderRadius: "25px",
              border: "1px solid #00eaff",
              background: "transparent",
              color: "#00eaff",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 0 10px rgba(0,234,255,0.4)",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#00eaff";
              e.target.style.color = "#000";
              e.target.style.boxShadow = "0 0 20px #00eaff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#00eaff";
              e.target.style.boxShadow = "0 0 10px rgba(0,234,255,0.4)";
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
