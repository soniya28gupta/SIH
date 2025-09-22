import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Welcome from './components/Welcome';
import Process from './components/Process';
import Dashboard from './components/Dashboard';
import Progress from './components/Progress';
import Flashcards from './components/Flashcards';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import LoginModal from './components/LoginModal';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
    alert("Login successful! Welcome to MARG Disha.");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("You have been logged out.");
  };

  const handleLoginClick = () => {
    if (isLoggedIn) {
      handleLogout();
    } else {
      setShowLoginModal(true);
    }
  };

  if (showSplash) {
    return (
      <div id="splash">
        <div id="logo">
          <span className="hindi">मार्ग</span>
          <span className="eng">Disha</span>
          <span className="infinity">∞</span>
        </div>
        <div id="tagline">Guiding Careers. Shaping Futures.</div>
      </div>
    );
  }

  return (
    <div id="main">
      <Header 
        isLoggedIn={isLoggedIn} 
        onLoginClick={handleLoginClick} 
      />
      <Welcome />
      <Process />
      <Dashboard isLoggedIn={isLoggedIn} />
      <Progress />
      <Flashcards />
      <About />
      <Contact />
      <Footer />
      <Chatbot />
      <LoginModal 
        show={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;