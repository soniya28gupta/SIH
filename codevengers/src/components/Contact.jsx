import React from "react";

const ContactSection = ({
  email = "info@margdisha.com",
  phone = "+15551234567",
}) => {
  return (
    <section className="contact-section py-16 bg-gray-50" id="contact">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="section-title text-3xl font-bold text-blue-700 mb-6">
          Contact Us
        </h2>
        <div className="contact-content space-y-4">
          <p className="contact-text text-lg text-gray-700">
            Have questions or need support? Reach out to our team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <a
              href={`mailto:${email}`}
              className="btn bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
              aria-label={`Send an email to ${email}`}
            >
              Email Us
            </a>
            <a
              href={`tel:${phone}`}
              className="btn bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
              aria-label={`Call us at ${phone}`}
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
