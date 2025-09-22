import React from "react";

export default function Courses() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Educational Roadmapping & Recommendations</h2>
      <p>Select your preferred streams and courses below:</p>
      <div style={{ marginTop: "20px" }}>
        {["Science", "Commerce", "Arts"].map((stream, idx) => (
          <button key={idx} style={{ margin: "5px", padding: "10px 15px", cursor: "pointer" }}>
            {stream}
          </button>
        ))}
      </div>
    </div>
  );
}
