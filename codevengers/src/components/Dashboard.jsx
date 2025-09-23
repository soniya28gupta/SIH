import React from "react";

const DashboardSection = ({ isLoggedIn }) => {
  const dashboardCards = [
    {
      icon: "fas fa-brain",
      title: "Aptitude Test",
      description:
        "Evaluate your natural abilities and discover where your talents lie.",
      buttonText: "Start Test",
      onClick: () => {
        if (!isLoggedIn) {
          alert("Please login to access the Aptitude Test.");
          return;
        }
        alert("Starting Aptitude Test...");
      },
    },
    {
      icon: "fas fa-trophy",
      title: "Quiz Master",
      description:
        "Challenge yourself with interactive quizzes to test your knowledge.",
      buttonText: "Take Quiz",
      onClick: () => {
        if (!isLoggedIn) {
          alert("Please login to access Quiz Master.");
          return;
        }
        alert("Opening Quiz Master...");
      },
    },
    {
      icon: "fas fa-book",
      title: "Courses",
      description:
        "Access personalized course recommendations based on your profile.",
      buttonText: "View Courses",
      onClick: () => {
        if (!isLoggedIn) {
          alert("Please login to view courses.");
          return;
        }
        alert("Showing Course Recommendations...");
      },
    },
    {
      icon: "fas fa-medal",
      title: "Achiever",
      description:
        "Track your progress, earn badges, and celebrate your achievements.",
      buttonText: "View Progress",
      onClick: () => {
        if (!isLoggedIn) {
          alert("Please login to view your achievements.");
          return;
        }
        alert("Viewing Achiever Dashboard...");
      },
    },
    {
      icon: "fas fa-chart-line",
      title: "Results & Feedback",
      description:
        "Review your assessment results and get personalized feedback.",
      buttonText: "View Results",
      buttonClass: "btn-result",
      onClick: () => {
        if (!isLoggedIn) {
          alert("Please login to view your results.");
          return;
        }
        alert("Showing Results & Feedback...");
      },
    },
  ];

  return (
    <section className="dashboard-section" id="dashboard">
      <div className="container">
        <h2 className="section-title">Student Dashboard</h2>
        <div className="dashboard-cards">
          {dashboardCards.map((card, index) => (
            <div key={index} className="dashboard-card" onClick={card.onClick}>
              <div className="card-icon">
                <i className={card.icon}></i>
              </div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-description">{card.description}</p>
              <button className={`btn ${card.buttonClass || ""}`}>
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
