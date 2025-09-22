import React from 'react';

const ProgressSection = () => {
  const badges = [
    { icon: 'fas fa-award', title: 'Quiz Master' },
    { icon: 'fas fa-star', title: 'Pathfinder' },
    { icon: 'fas fa-medal', title: 'Course Completer' },
    { icon: 'fas fa-trophy', title: 'Achiever' }
  ];

  return (
    <section className="progress-section" id="progress">
      <div className="container">
        <h2 className="section-title">Your Progress</h2>
        <div className="progress-container">
          <h3>Current Level: Explorer</h3>
          <p>65% to next level</p>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          
          <div className="badges-container">
            {badges.map((badge, index) => (
              <div key={index} className="badge">
                <div className="badge-icon"><i className={badge.icon}></i></div>
                <h4 className="badge-title">{badge.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgressSection;