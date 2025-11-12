import React from "react";
import "./Services.css";

const Services = ({ airportImg, cityImg, hourlyImg }) => {
  return (
    <div id="services" className="services-section">
      <h2>Our Services</h2>
      <p>
        Ran Rides is a premium luxury chauffeur service based in Riyadh,
        dedicated to providing world-class transportation for business, events,
        and leisure. We specialize in airport transfers, city rides, and
        inside-Riyadh transfers, ensuring a safe, comfortable, and elegant
        experience for every client.
      </p>

      <div className="services-cards">
        <div className="service-card">
          <img src={airportImg} alt="Airport Transfer" />
          <h3>Airport Transfer</h3>
        </div>

        <div className="service-card">
          <img src={cityImg} alt="City to City Transfers" />
          <h3>City to City Transfers</h3>
        </div>

        <div className="service-card">
          <img src={hourlyImg} alt="Hourly & Full Day Hire" />
          <h3>Hourly & Full Day Hire</h3>
        </div>
      </div>
    </div>
  );
};

export default Services;
