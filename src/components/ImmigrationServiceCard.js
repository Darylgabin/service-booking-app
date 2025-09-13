// src/components/ImmigrationServiceCard.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function ImmigrationServiceCard({ service, countryKey }){
  return (
    <div className="immig-card">
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
      <p><strong>Price:</strong> {service.price.toLocaleString()} FCFA</p>
      <div className="card-actions">
        <Link to={`/immigration/${countryKey}/book/${service.id}`} className="btn">Book Consultation</Link>
        <button className="btn ghost">Save</button>
      </div>
    </div>
  );
}
