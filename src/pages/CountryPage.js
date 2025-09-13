// src/pages/CountryPage.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import immigrationData from '../data/immigrationData';
import ImmigrationServiceCard from '../components/ImmigrationServiceCard';
import '../styles/immigration.css';

export default function CountryPage(){
  const { country } = useParams();
  const data = immigrationData.find(c => c.key === country);

  if(!data) return <div>Country not found</div>;

  return (
    <div className="country-page">
      <h2>{data.name}</h2>
      <p>{data.description}</p>

      <section className="services-grid">
        {data.services.map(s => (
          <ImmigrationServiceCard key={s.id} service={s} countryKey={data.key} />
        ))}
      </section>

      <Link to="/immigration" className="back-link">← Back to immigration</Link>
    </div>
  );
}
