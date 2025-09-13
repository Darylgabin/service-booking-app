// src/pages/ImmigrationLanding.js
import React from 'react';
import { Link } from 'react-router-dom';
import immigrationData from '../data/immigrationData';
import '../styles/immigration.css';

export default function ImmigrationLanding(){
  return (
    <div className="immigration-page">
      <header className="immig-hero">
        <h1>Immigration & Visas</h1>
        <p>Find tailored help for Canada, Germany, Russia, Schengen & China.</p>
      </header>

      <section className="country-list">
        {immigrationData.map(country => (
          <Link key={country.key} to={`/immigration/${country.key}`} className="country-card">
            <h3>{country.name}</h3>
            <p>{country.description}</p>
            <button>View Services</button>
          </Link>
        ))}
      </section>
    </div>
  )
}
