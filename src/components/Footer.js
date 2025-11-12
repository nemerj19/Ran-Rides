import React from "react";
import "./Footer.css";
import { FaXTwitter, FaInstagram, FaFacebookF } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h3>RANRIDES - Reem Al Njoom for Contracting</h3>
        </div>

        {/* <div className="footer-contact">
          <p>Phone: +966 59 8828 999</p>
          <p>Email: info@ranrides.com</p>
        </div> */}

        <div className="footer-social">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter />
            </a>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RANRIDES. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
