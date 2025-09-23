import React from "react";

const ProcessSection = () => {
  const steps = [
    {
      number: "1",
      icon: "fas fa-clipboard-list",
      title: "Discover Your Potential",
      description:
        "Take our comprehensive assessment to uncover your unique strengths, interests, and learning preferences.",
    },
    {
      number: "2",
      icon: "fas fa-chart-pie",
      title: "Receive Personalized Insights",
      description:
        "Get detailed analysis and recommendations tailored specifically to your profile and aspirations.",
    },
    {
      number: "3",
      icon: "fas fa-graduation-cap",
      title: "Explore Career Pathways",
      description:
        "Discover exciting career options and educational paths that align with your strengths and goals.",
    },
    {
      number: "4",
      icon: "fas fa-rocket",
      title: "Launch Your Future",
      description:
        "Take actionable steps with our guidance to pursue your chosen path with confidence and clarity.",
    },
  ];

  return (
    <section className="process-section" id="process">
      <div className="container">
        <h2 className="section-title">Your Journey to Success</h2>
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">
                <i className={step.icon}></i>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
