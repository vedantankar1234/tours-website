import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Home.css";

function Home() {
  const images = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://i.pinimg.com/1200x/da/b5/23/dab523f7ca7cfe8511749896311a90c5.jpg"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      
      {/* HERO SECTION */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${images[index]})` }}
      >
        <div className="hero-overlay">
          <h1>CRM-Based Travel Management System</h1>
          <p>Manage customers, bookings, and enquiries efficiently</p>
          <a href="/book" className="hero-btn">Book Your Trip</a>
        </div>
      </div>

      {/* FEATURES */}
      <h2 className="section-title">Why Choose Us</h2>

      <div className="features">
        <Link to="/pricing" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="feature-card">
          ✈️
          <h3>Smart Bookings</h3>
          <p>Easy tour booking with transport & pricing details.</p>
        </div>
        </Link>

      <Link to="/admin" className="why-link">
        <div className="feature-card">
          📊
          <h3>CRM Dashboard</h3>
          <p>Track leads, payments, and customer status.</p>
        </div>
        </Link>

      <Link to="/Enquiry" className="why-link">
        <div className="feature-card">
          💬
          <h3>Customer Support</h3>
          <p>Enquiry tracking with real-time status updates.</p>
        </div>
        </Link>

        <div className="feature-card">
          🔐
          <h3>Secure Access</h3>
          <p>Role-based access for Admin and Customers.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
