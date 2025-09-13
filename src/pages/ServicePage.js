import React from "react";
import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";
import BookingForm from "../components/BookingForm";
import "../styles/immigration.css"; // reuse dark styles

export default function ServicePage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <div style={{ padding: 20, color: "#fff" }}>Service not found</div>;

  return (
    <div className="booking-page">
      <h2>{service.title}</h2>
      <p>{service.description}</p>

      <div className="immig-card" style={{ marginTop: 16 }}>
        <h3>Book {service.title}</h3>
        <BookingForm price={service.basePrice} label={`Book ${service.title}`} />
      </div>

      <Link to="/" className="back-link" style={{ display: "inline-block", marginTop: 16 }}>
        ← Back to Home
      </Link>
    </div>
  );
}
