import React from 'react';

const WelcomeSection = () => {
  return (
    <section className="welcome-section" id="home">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to MARG Disha!</h1>
        <p className="welcome-subtitle">
          Your personalized educational journey starts here. Discover your path with our advanced assessment and recommendation system.
        </p>
        <div className="welcome-buttons">
          <a href="#dashboard" className="btn">Get Started</a>
          <a href="#process" className="btn">Learn More</a>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;