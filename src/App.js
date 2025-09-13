import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ServicePage from "./pages/ServicePage";
import ImmigrationCountry from "./pages/ImmigrationCountry";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Generic services: delivery, transport, training, consulting, cleaning, repair */}
        <Route path="/service/:slug" element={<ServicePage />} />

        {/* Immigration countries */}
        <Route path="/immigration/:country" element={<ImmigrationCountry />} />
      </Routes>
    </Router>
  );
}

export default App;
