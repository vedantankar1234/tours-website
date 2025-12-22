import "./Pricing.css";

function Pricing() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pricing-hero">
        <div className="pricing-overlay">
          <h1>Travel Pricing</h1>
          <p>Transparent transport prices for your journey</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="pricing-page">
        
        <div className="pricing-grid">

          {/* FLIGHT CARD */}
          <div className="price-card flight">
            <h3>✈️ Flight</h3>
            <ul>
              <li>
                Economy Class
                <span>₹6,000</span>
              </li>
              <li>
                Premium Economy
                <span>₹8,500</span>
              </li>
              <li>
                Business Class
                <span>₹12,000</span>
              </li>
            </ul>
          </div>

          {/* TRAIN CARD */}
          <div className="price-card train">
            <h3>🚆 Train</h3>
            <ul>
              <li>
                Sleeper Class
                <span>₹1,200</span>
              </li>
              <li>
                3AC
                <span>₹2,000</span>
              </li>
              <li>
                2AC
                <span>₹2,800</span>
              </li>
            </ul>
          </div>

          {/* BUS CARD */}
          <div className="price-card bus">
            <h3>🚌 Bus</h3>
            <ul>
              <li>
                Non-AC
                <span>₹800</span>
              </li>
              <li>
                AC Seater
                <span>₹1,200</span>
              </li>
              <li>
                AC Sleeper
                <span>₹1,600</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </>
  );
}

export default Pricing;
