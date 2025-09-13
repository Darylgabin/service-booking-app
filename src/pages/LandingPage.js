import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/LandingPage.css";

const serviceCards = [
  { title: "Delivery", slug: "delivery" },
  { title: "Transport", slug: "transport" },
  { title: "Training", slug: "training" },
  { title: "Consulting", slug: "consulting" },
  { title: "Cleaning", slug: "cleaning" },
  { title: "Repair", slug: "repair" },
];

const immigrationCards = [
  { name: "Canada", key: "canada" },
  { name: "Russia", key: "russia" },
  { name: "Germany", key: "germany" },
  { name: "Schengen Zone", key: "schengen" },
  { name: "China", key: "china" },
];

export default function LandingPage() {
  return (
    <div className="landing dark-theme">
      <Header />

      {/* Hero */}
      <section className="hero">
        <h1>Find & Book Any Service</h1>
        <p>Delivery, Transport, Training, Consulting, Cleaning, Repair & Immigration</p>
        <input type="text" placeholder="Search for services..." />
      </section>

      {/* Services */}
      <section className="featured">
        <h2>Popular Services</h2>
        <div className="services-grid">
          {serviceCards.map((s) => (
            <Link key={s.slug} to={`/service/${s.slug}`} className="service-card">
              {s.title}
            </Link>
          ))}
        </div>
      </section>

      {/* Immigration */}
      <section className="featured">
        <h2>Immigration Services</h2>
        <div className="services-grid">
          {immigrationCards.map((c) => (
            <Link key={c.key} to={`/immigration/${c.key}`} className="service-card">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" id="testimonials">
        <h2>What Users Say</h2>
        <div className="testimonial">
          <p>"Quick, reliable and easy to use!"</p>
          <span>- A Happy Client</span>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <h2>How It Works</h2>
        <ol>
          <li>1. Choose a service or country</li>
          <li>2. View details</li>
          <li>3. Book & (mock) pay with MTN/Orange Money</li>
          <li>4. Done!</li>
        </ol>
      </section>

      <Footer />
    </div>
  );
}
