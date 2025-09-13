// src/pages/ImmigrationBooking.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import immigrationData from '../data/immigrationData';
import DocumentUploader from '../components/DocumentUploader';
import '../styles/immigration.css';

export default function ImmigrationBooking(){
  const { country, serviceId } = useParams();
  const countryData = immigrationData.find(c => c.key === country);
  const service = countryData?.services.find(s => s.id === serviceId);

  const [form, setForm] = useState({ name:'', email:'', phone:'', note:'' });
  const [docs, setDocs] = useState([]);
  const [paid, setPaid] = useState(false);

  if(!service) return <div>Service not found</div>;

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = e => {
    e.preventDefault();
    // For now we mock booking creation
    alert(`Booking requested for ${service.title}. Payment done: ${paid}`);
  };

  return (
    <div className="booking-page">
      <h2>Book: {service.title} ({countryData.name})</h2>
      <p>Price: {service.price.toLocaleString()} FCFA</p>

      <form onSubmit={handleSubmit} className="booking-form">
        <input name="name" placeholder="Full name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="phone" placeholder="Phone (+237...)" onChange={handleChange} required />
        <textarea name="note" placeholder="Notes or documents needed" onChange={handleChange} />

        <DocumentUploader onChange={setDocs} />

        <div className="payments">
          <p>Choose payment (mock):</p>
          <button type="button" onClick={() => setPaid(true)}>Pay with MTN Mobile Money</button>
          <button type="button" onClick={() => setPaid(true)}>Pay with Orange Money</button>
          <p>{paid ? 'Payment simulated — marked as paid.' : 'Not paid yet.'}</p>
        </div>

        <button type="submit" className="confirm-btn">Confirm Booking</button>
      </form>

      <Link to={`/immigration/${country}`}>← Back to services</Link>
    </div>
  );
}
