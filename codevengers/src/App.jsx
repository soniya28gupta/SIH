// App.js
import { useState, useEffect, useCallback, useMemo, memo } from "react";
import Header from "./components/Header";
import WelcomeSection from "./components/Welcome";
import ProcessSection from "./components/Process";
import DashboardSection from "./components/Dashboard";
import ProgressSection from "./components/Progress";
import FlashcardsSection from "./components/Flashcards";
import AboutSection from "./components/About";
import ContactSection from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import LoginModal from "./components/LoginModal";
import "./App.css";

const SPLASH_DURATION = 3000;
const STORAGE_KEY = "isLoggedIn";

// Helpers
const getStoredLoginState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || false;
  } catch {
    return false;
  }
};

const setStoredLoginState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
};

// Splash Screen
const SplashScreen = memo(() => (
  <div className="splash" role="img" aria-label="MARG Disha loading screen">
    <div className="logo">
      <span className="hindi" lang="hi">
        मार्ग
      </span>
      <span className="eng" lang="en">
        Disha
      </span>
      <span className="infinity" aria-label="infinity symbol">
        ∞
      </span>
    </div>
    <div className="tagline">Guiding Careers. Shaping Futures.</div>
  </div>
));
SplashScreen.displayName = "SplashScreen";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => getStoredLoginState());
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Splash timer
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), SPLASH_DURATION);
    return () => clearTimeout(timer);
  }, []);

  // Persist login
  useEffect(() => {
    setStoredLoginState(isLoggedIn);
  }, [isLoggedIn]);

  // Handlers
  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setShowLoginModal(false);
  }, []);

  const handleLoginClick = useCallback(() => {
    if (isLoggedIn) {
      handleLogout();
    } else {
      setShowLoginModal(true);
    }
  }, [isLoggedIn, handleLogout]);

  const closeLoginModal = useCallback(() => setShowLoginModal(false), []);

  // Static sections
  const staticComponents = useMemo(
    () => (
      <>
        <WelcomeSection />
        <ProcessSection />
        <ProgressSection />
        <FlashcardsSection />
        <AboutSection />
        <ContactSection />
      </>
    ),
    []
  );

  // Main content
  const mainContent = useMemo(
    () => (
      <>
        <Header
          isLoggedIn={isLoggedIn}
          onLoginClick={handleLoginClick}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
        <main>
          {staticComponents}
          {isLoggedIn && <DashboardSection />}
        </main>
        <Footer />
        <Chatbot />
      </>
    ),
    [isLoggedIn, handleLoginClick, activeSection, staticComponents]
  );

  if (showSplash) return <SplashScreen />;

  return (
    <div className="main">
      {mainContent}
      {showLoginModal && (
        <LoginModal onClose={closeLoginModal} onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
