// Header.js
import React from "react";

const Header = ({
  isLoggedIn,
  onLoginClick,
  activeSection,
  setActiveSection,
}) => {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Dashboard" },
    { id: "process", label: "Process" },
    { id: "progress", label: "Progress" },
    { id: "flashcards", label: "Flashcards" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header>
      <div className="logo">
        <span className="logo-hindi">मार्ग</span>
        <span className="logo-eng">Disha</span>
      </div>
      <nav>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
        <button
          className={isLoggedIn ? "logout-btn" : "login-btn"}
          onClick={onLoginClick}
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </nav>
    </header>
  );
};

export default Header;
