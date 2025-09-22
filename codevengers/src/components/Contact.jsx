import React from 'react';

const ContactSection = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <div className="contact-content">
          <p className="contact-text">Have questions or need support? Reach out to our team.</p>
          <a href="mailto:info@margdisha.com" className="btn">Email Us</a>
          <a href="tel:+15551234567" className="btn">Call Us</a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;