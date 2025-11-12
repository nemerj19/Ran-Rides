import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Fleets from "./components/Fleets";
import Clients from "./components/Clients";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import airportImg from "./assets/airport.jpg";
import cityImg from "./assets/city.jpg";
import hourlyImg from "./assets/hourly.jpg";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services
        airportImg={airportImg}
        cityImg={cityImg}
        hourlyImg={hourlyImg}
      />
      <Fleets />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
