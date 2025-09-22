import React from "react";

const members = [
  { name: "Soniya Gupta", role: "AI/ML Developer", photo: "https://via.placeholder.com/100" },
  { name: "Radhika Poonia", role: "Development Lead", photo: "https://via.placeholder.com/100" },
  { name: "Pratyusha Mishra", role: "Backend Developer", photo: "https://via.placeholder.com/100" },
  { name: "Gargi Shrivastava", role: "UI/UX Developer", photo: "https://via.placeholder.com/100" },
  { name: "Manas Upadhyay", role: "Frontend Developer", photo: "https://via.placeholder.com/100" },
  { name: "Krishiv Purohit", role: "Database Lead", photo: "https://via.placeholder.com/100" },
];

export default function Team() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Meet Our Team</h2>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", marginTop: "20px" }}>
        {members.map((member, idx) => (
          <div key={idx} style={{ margin: "10px", textAlign: "center" }}>
            <img src={member.photo} alt={member.name} style={{ borderRadius: "50%" }} />
            <p style={{ margin: "5px 0 0 0", fontWeight: "bold" }}>{member.name}</p>
            <p style={{ margin: "0", color: "#555" }}>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
