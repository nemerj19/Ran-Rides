import React from "react";
import "./Hero.css";
import heroImage from "../assets/Airport.png";

const Hero = () => {
  return (
    <div id="hero" className="hero-container">
      {/* Text above image */}
      <div className="hero-text-above">
        <h1>Premium Chauffeur Services</h1>
        {/* <p>
          Providing premium transportation for business, events, and leisure
          with world-class professionalism.
        </p> */}
      </div>

      {/* Hero Image */}
      <div className="hero-image-wrapper">
        <img src={heroImage} alt="Luxury Chauffeur" className="hero-image" />
      </div>
    </div>
  );
};

export default Hero;
