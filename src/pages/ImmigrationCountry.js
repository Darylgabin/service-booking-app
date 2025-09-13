import React from "react";
import { useParams, Link } from "react-router-dom";
import immigrationData from "../data/immigrationData";
import BookingForm from "../components/BookingForm";
import "../styles/immigration.css";

export default function ImmigrationCountry() {
  const { country } = useParams();
  const data = immigrationData.find((c) => c.key === country);

  if (!data) return <div style={{ padding: 20, color: "#fff" }}>Country not found</div>;

  return (
    <div className="country-page">
      <h2>{data.name} — Immigration</h2>
      <p>{data.description}</p>

      <section className="services-grid">
        {data.services.map((s) => (
          <div key={s.id} className="immig-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <p><strong>Price:</strong> {s.price.toLocaleString()} FCFA</p>

            <div className="card-actions" style={{ marginTop: 10 }}>
              <BookingForm price={s.price} label={`Book ${s.title}`} compact />
            </div>
          </div>
        ))}
      </section>

      <Link to="/" className="back-link" style={{ display: "inline-block", marginTop: 16 }}>
        ← Back to Home
      </Link>
    </div>
  );
}
