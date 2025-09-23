import React, { useState } from "react";

const Chatbot = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm here to help with your career guidance questions. How can I assist you today?",
      isUser: false,
    },
  ]);
  const [input, setInput] = useState("");

  const toggleChatbot = () => {
    setShowChatbot((prev) => !prev);
  };

  const getBotResponse = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes("assessment") || msg.includes("quiz")) {
      return "Our assessment takes about 20 minutes and evaluates your skills, interests, and personality traits to recommend suitable career paths.";
    } else if (msg.includes("course") || msg.includes("recommend")) {
      return "Based on your assessment results, we recommend courses that align with your strengths and career goals. You can view them in your dashboard.";
    } else if (msg.includes("roadmap") || msg.includes("plan")) {
      return "The educational roadmap helps you plan your learning journey step by step, including courses, skills to develop, and milestones to achieve.";
    } else if (msg.includes("career") || msg.includes("job")) {
      return "We provide career recommendations based on your assessment results, market trends, and your personal preferences.";
    } else if (msg.includes("login") || msg.includes("account")) {
      return "You can login using your email or social media accounts. If you don't have an account yet, you can register for free.";
    } else {
      return "I'm here to help with career guidance questions. You can ask me about assessments, courses, roadmaps, or career recommendations.";
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input.trim(), isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const botResponse = getBotResponse(userMessage.text);
      setMessages((prev) => [...prev, { text: botResponse, isUser: false }]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-button" onClick={toggleChatbot}>
        <i className="fas fa-comment-dots"></i>
      </div>

      {showChatbot && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>MARG Disha Assistant</h3>
            <span onClick={toggleChatbot} style={{ cursor: "pointer" }}>
              <i className="fas fa-times"></i>
            </span>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${
                  message.isUser ? "user-message" : "bot-message"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your question here..."
              aria-label="Chatbot input"
            />
            <button onClick={sendMessage}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
