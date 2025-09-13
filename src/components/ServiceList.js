import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  { id: 1, name: 'Delivery Service' },
  { id: 2, name: 'Transport Service' },
  { id: 3, name: 'Training Service' },
  { id: 4, name: 'Consulting Service' },
  { id: 5, name: 'Cleaning Service' },
  { id: 6, name: 'Repair Service' },
];

function ServiceList() {
  return (
    <div>
      <h2>Available Services</h2>
      <ul>
        {services.map(service => (
          <li key={service.id}>
            <Link to={`/provider/${service.id}`}>{service.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ServiceList;
