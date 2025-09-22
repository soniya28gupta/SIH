import React, { useEffect } from "react";

function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById("splash").style.display = "none";
      document.getElementById("main").style.display = "block";
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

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

export default Splash;
