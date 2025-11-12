import React from "react";
import "./Clients.css";
import client1 from "../assets/client1.png";
import client2 from "../assets/client2.png";
import client3 from "../assets/client3.png";
import client4 from "../assets/client4.png";
import client5 from "../assets/client5.png";

const Clients = () => {
  return (
    <div className="clients" id="clients">
      <h2>Our Clients</h2>
      <p>
        We are proud to serve these prestigious clients with premium chauffeur
        services.
      </p>
      <div className="client-logos">
        <img src={client1} alt="Client 1" />
        <img src={client2} alt="Client 2" />
        <img src={client3} alt="Client 3" />
        <img src={client4} alt="Client 4" />
        <img src={client5} alt="Client 5" />
      </div>
    </div>
  );
};

export default Clients;
