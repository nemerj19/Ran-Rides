import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">RANRIDES</div>

      {/* Desktop & Mobile Links */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="hero" spy={true} smooth={true} offset={-70} duration={500}>
          Home
        </Link>
        <Link
          to="services"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
        >
          Services
        </Link>
        <Link to="fleets" spy={true} smooth={true} offset={-70} duration={500}>
          Fleets
        </Link>
        <Link to="clients" spy={true} smooth={true} offset={-70} duration={500}>
          Clients
        </Link>
        <Link to="contact" spy={true} smooth={true} offset={-70} duration={500}>
          Contact
        </Link>
      </div>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </nav>
  );
};

export default Navbar;
