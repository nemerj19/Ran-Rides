import React from "react";
import "./Fleets.css";
import tahoe from "../assets/tahoe.png";
import mercedes from "../assets/mercedes.png";
import bmw from "../assets/bmw.png";
import lexus from "../assets/lexus.png";
import range from "../assets/range.png";

const Fleets = () => {
  return (
    <div className="fleets" id="fleets">
      <h2>Our Fleet</h2>
      <p>
        We offer a range of premium vehicles to match your style and needs. All
        vehicles are meticulously maintained for your comfort and safety.
      </p>
      <div className="fleet-cards">
        <div className="fleet-card">
          <img src={tahoe} alt="Chevrolet Tahoe" />
          <h3>Chevrolet Tahoe</h3>
        </div>
        <div className="fleet-card">
          <img src={mercedes} alt="Mercedes S-Class" />
          <h3>Mercedes S-Class</h3>
        </div>
        <div className="fleet-card">
          <img src={bmw} alt="BMW 7 Series" />
          <h3>BMW Series</h3>
        </div>
        <div className="fleet-card">
          <img src={lexus} alt="Lexus" />
          <h3>Lexus Sedan</h3>
        </div>
        <div className="fleet-card">
          <img src={range} alt="Range Rover 2025" />
          <h3>Range Rover</h3>
        </div>
      </div>
    </div>
  );
};

export default Fleets;
