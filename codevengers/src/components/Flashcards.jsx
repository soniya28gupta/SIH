import React, { useState } from 'react';

const FlashcardsSection = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const nextCard = () => {
    alert("Next flashcard would be shown here. This feature is coming soon!");
  };

  return (
    <section className="flashcards-section" id="flashcards">
      <div className="container">
        <h2 className="section-title">Interactive Flashcards</h2>
        <div className="flashcards-container">
          <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
            <div className="flashcard-front">
              <div className="flashcard-icon"><i className="fas fa-atom"></i></div>
              <p className="flashcard-text">What is the smallest unit of matter?</p>
            </div>
            <div className="flashcard-back">
              <p className="flashcard-text">An atom is the smallest unit of ordinary matter that forms a chemical element.</p>
              <div className="flashcard-icon"><i className="fas fa-check-circle"></i></div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button className="btn flashcard-btn" onClick={flipCard}>Flip Card</button>
          <button className="btn" onClick={nextCard}>Next Card</button>
        </div>
      </div>
    </section>
  );
};

export default FlashcardsSection;