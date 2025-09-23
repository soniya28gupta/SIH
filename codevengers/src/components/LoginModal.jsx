import React from "react";

const LoginModal = ({ onClose, onLogin }) => {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={onClose}>
          &times;
        </span>
        <h2 className="modal-title">Login to MARG Disha</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin(); // use the prop correctly
          }}
        >
          <div className="form-group">
            <label htmlFor="username">Username or Email</label>
            <input type="text" id="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" required />
          </div>
          <button type="submit" className="modal-btn">
            Login
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "15px", color: "#b8b8e0" }}>
          Don&apos;t have an account?{" "}
          <a href="#" style={{ color: "#6a11cb" }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
