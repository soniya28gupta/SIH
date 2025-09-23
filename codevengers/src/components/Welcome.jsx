import React from "react";

const WelcomeSection = () => {
  const handleGetStarted = (e) => {
    e.preventDefault();
    const dashboardElement = document.getElementById("dashboard");
    if (dashboardElement) {
      dashboardElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleLearnMore = (e) => {
    e.preventDefault();
    const processElement = document.getElementById("process");
    if (processElement) {
      processElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="welcome-section" id="home">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to MARG Disha!</h1>
        <p className="welcome-subtitle">
          Your personalized educational journey starts here. Discover your path
          with our advanced assessment and recommendation system.
        </p>
        <div className="welcome-buttons">
          <button
            onClick={handleGetStarted}
            className="btn btn-primary"
            type="button"
            aria-label="Get started with your educational journey"
          >
            Get Started
          </button>
          <button
            onClick={handleLearnMore}
            className="btn btn-secondary"
            type="button"
            aria-label="Learn more about our process"
          >
            Learn More
          </button>
        </div>
      </div>
    </header>
  );
};

export default WelcomeSection;
