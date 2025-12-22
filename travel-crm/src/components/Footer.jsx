import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>🌍 TravelCRM</h2>
          <p>
            Smart travel booking & CRM platform to manage customers,
            bookings, payments, and journeys seamlessly.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/pricing">Pricing</a>
          <a href="/packages">Packages</a>
          <a href="/book">Book Tour</a>
        </div>

        {/* SERVICES */}
        <div className="footer-links">
          <h4>Services</h4>
          <p>Tour Booking</p>
          <p>CRM Dashboard</p>
          <p>Customer Support</p>
          <p>Payment Tracking</p>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📧 support@travelcrm.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Nagpur, India</p>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} TravelCRM. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
