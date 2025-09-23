import React, { useState } from "react";

const FlashcardsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const flashcards = [
    {
      question: "What is the smallest unit of matter?",
      answer:
        "An atom is the smallest unit of ordinary matter that forms a chemical element.",
      iconFront: "fas fa-atom",
      iconBack: "fas fa-check-circle",
    },
    {
      question: "Who is known as the father of computers?",
      answer: "Charles Babbage is considered the father of the computer.",
      iconFront: "fas fa-desktop",
      iconBack: "fas fa-user",
    },
    {
      question: "What does HTTP stand for?",
      answer: "HyperText Transfer Protocol.",
      iconFront: "fas fa-globe",
      iconBack: "fas fa-network-wired",
    },
  ];

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const nextCard = () => {
    setIsFlipped(false); // reset to front when moving to next
    setCurrentIndex((prevIndex) => (prevIndex + 1) % flashcards.length);
  };

  const { question, answer, iconFront, iconBack } = flashcards[currentIndex];

  return (
    <section className="flashcards-section py-16 bg-gray-50" id="flashcards">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold text-center text-blue-700 mb-10">
          Interactive Flashcards
        </h2>

        <div className="flashcards-container flex justify-center">
          <div
            className={`flashcard relative w-80 h-48 cursor-pointer transition-transform duration-500 transform-style-preserve-3d ${
              isFlipped ? "rotate-y-180" : ""
            }`}
            onClick={flipCard}
          >
            {/* Front */}
            <div className="flashcard-front absolute w-full h-full flex flex-col justify-center items-center bg-white rounded-xl shadow p-6 backface-hidden">
              <div className="flashcard-icon text-4xl text-blue-600 mb-4">
                <i className={iconFront}></i>
              </div>
              <p className="flashcard-text text-lg font-medium">{question}</p>
            </div>

            {/* Back */}
            <div className="flashcard-back absolute w-full h-full flex flex-col justify-center items-center bg-blue-600 text-white rounded-xl shadow p-6 rotate-y-180 backface-hidden">
              <p className="flashcard-text text-lg mb-4">{answer}</p>
              <div className="flashcard-icon text-3xl">
                <i className={iconBack}></i>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            className="btn px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            onClick={flipCard}
          >
            Flip Card
          </button>
          <button
            className="btn px-5 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition"
            onClick={nextCard}
          >
            Next Card
          </button>
        </div>
      </div>
    </section>
  );
};

export default FlashcardsSection;
