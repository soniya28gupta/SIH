import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-heading">MARG Disha</h3>
            <p style={{ color: "#b8b8e0" }}>
              Empowering students to discover their ideal educational and career
              paths through personalized assessment and recommendations.
            </p>
          </div>
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#dashboard">Dashboard</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#progress">Progress</a>
              </li>
              <li>
                <a href="#flashcards">Flashcards</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="footer-links">
              <li>
                <i className="fas fa-map-marker-alt"></i> 123 Education St,
                Learn City
              </li>
              <li>
                <i className="fas fa-phone"></i> +1 (555) 123-4567
              </li>
              <li>
                <i className="fas fa-envelope"></i> info@margdisha.com
              </li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 MARG Disha. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
