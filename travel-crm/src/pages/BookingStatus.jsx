import { useState } from "react";
import { getData } from "../utils/storage";

function BookingStatus() {
  const [searchValue, setSearchValue] = useState("");
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");

  /* ================= STYLES ================= */
  const containerStyle = {
    maxWidth: "800px",
    margin: "60px auto",
    padding: "30px",
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    fontFamily: "Poppins, sans-serif"
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "10px",
    color: "#0f172a"
  };

  const subtitleStyle = {
    textAlign: "center",
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "25px"
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #cbd5f5",
    fontSize: "15px",
    outline: "none",
    marginBottom: "20px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #2563eb, #38bdf8)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(37,99,235,0.45)",
    transition: "transform 0.2s"
  };

  const cardStyle = {
    marginTop: "30px",
    padding: "25px",
    borderRadius: "14px",
    background: "#f8fafc",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
  };

  const badge = (status, type = "status") => ({
    padding: "6px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    background:
      type === "payment"
        ? status === "Paid"
          ? "#dcfce7"
          : "#fef3c7"
        : status === "Confirmed"
        ? "#dcfce7"
        : status === "Cancelled"
        ? "#fee2e2"
        : "#dbeafe",
    color:
      type === "payment"
        ? status === "Paid"
          ? "#166534"
          : "#92400e"
        : status === "Confirmed"
        ? "#166534"
        : status === "Cancelled"
        ? "#991b1b"
        : "#1d4ed8"
  });

  /* ================= LOGIC ================= */
  const checkStatus = () => {
    const bookings = getData("bookings");

    const found = bookings.find(
      (b) =>
        b.id.toLowerCase() === searchValue.toLowerCase() ||
        b.name.toLowerCase() === searchValue.toLowerCase()
    );

    if (found) {
      setBooking(found);
      setError("");
    } else {
      setBooking(null);
      setError("No booking found with given ID or Name");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Check Booking Status</h2>
      <p style={subtitleStyle}>
        Search using your <strong>Booking ID</strong> or <strong>Name</strong>
      </p>

      <input
        style={inputStyle}
        placeholder="Enter Booking ID or Your Name"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <button
        style={buttonStyle}
        onClick={checkStatus}
        onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
        onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
      >
        Check Status
      </button>

      {error && (
        <p style={{ color: "#dc2626", marginTop: "20px", textAlign: "center" }}>
          {error}
        </p>
      )}

      {booking && (
        <div style={cardStyle}>
          <h3 style={{ marginBottom: "10px" }}>Booking Summary</h3>

          <p><strong>Customer Name:</strong> {booking.name}</p>
          <p><strong>Destination:</strong> {booking.destination}</p>
          <p>
            <strong>Travel Dates:</strong> {booking.startDate} ({booking.days} days)
          </p>
          <p><strong>Travellers:</strong> {booking.travellers}</p>

          <hr />

          <p>
            <strong>Transport:</strong> {booking.transport} ({booking.transportClass})<br />
            <strong>Provider:</strong> {booking.transportProvider}
          </p>

          <hr />

          <h4>Pricing Details</h4>
          <p><strong>Transport Price:</strong> ₹{booking.transportPrice}</p>
          <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
          <p><strong>Payment Method:</strong> {booking.paymentMethod}</p>

          <hr />

          <p>
            <strong>Booking Status:</strong>{" "}
            <span style={badge(booking.status)}>
              {booking.status}
            </span>
          </p>

          <p>
            <strong>Payment Status:</strong>{" "}
            <span style={badge(booking.paymentStatus, "payment")}>
              {booking.paymentStatus}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default BookingStatus;
