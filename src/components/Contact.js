import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact" id="contact">
      <h2>Contact Us</h2>
      <p>Get in touch with us to book your luxury ride or ask any questions.</p>

      <div className="contact-container">
        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone Number" required />
          <textarea placeholder="Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        {/* Contact Info */}
        <div className="contact-info">
          <p>Phone: +966 59 8828 999</p>
          <p>Email: info@ranrides.com</p>
          <p>Location: Hay Al Sulay, 11711, Riyadh, Saudi Arabia</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
