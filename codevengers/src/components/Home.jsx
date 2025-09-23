import React from "react";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
        Welcome to Margdisha!
      </h1>
      <p style={{ fontSize: "20px", marginTop: "20px" }}>
        Your pathway to career guidance, personalized assessments, and
        educational planning.
      </p>
      <div style={{ marginTop: "40px" }}>
        {[
          "Take Quiz",
          "View Personalized Report",
          "Get Recommendations",
          "Connect with Mentors",
        ].map((step, idx) => (
          <div key={idx} style={{ margin: "20px", fontSize: "18px" }}>
            {idx + 1}. {step}
          </div>
        ))}
      </div>
    </div>
  );
}
