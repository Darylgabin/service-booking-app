// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <h1>ServiceHub</h1>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/service/delivery">Delivery</Link>
        <Link to="/service/transport">Transport</Link>
        <Link to="/immigration/canada">Immigration: Canada</Link>
      </nav>
    </header>
  );
}
