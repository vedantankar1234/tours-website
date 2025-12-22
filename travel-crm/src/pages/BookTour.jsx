import { useState, useEffect } from "react";
import { getData, saveData } from "../utils/storage";

function BookTour() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone] = useState(localStorage.getItem("userPhone") || "");
  const [boardingFrom, setBoardingFrom] = useState("");
  const [pickupTime, setPickupTime] = useState("");


  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [days, setDays] = useState("");
  const [travellers, setTravellers] = useState(1);

  const [transport, setTransport] = useState("");
  const [transportClass, setTransportClass] = useState("");
  const [transportProvider, setTransportProvider] = useState("");

  const [transportPrice, setTransportPrice] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("Pending");
  const [isPaid, setIsPaid] = useState(false);

  const [notes, setNotes] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ================= CONFIG ================= */
  const transportConfig = {
    Road: {
      classes: ["AC Bus", "Non-AC Bus"],
      providers: ["MSRTC", "RedBus"]
    },
    Train: {
      classes: ["Sleeper", "3A", "2A"],
      providers: ["Indian Railways"]
    },
    Flight: {
      classes: ["Economy", "Business"],
      providers: ["Indigo", "Air India"]
    }
  };

  const basePackagePrice = {
    Goa: 19000,
    Manali: 21000,
    Kerala: 23000
  };

  const transportPricing = {
    Goa: { Flight: 5500, Train: 2200, Road: 3500 },
    Manali: { Flight: 6500, Train: 3000, Road: 4000 },
    Kerala: { Flight: 6000, Train: 2500, Road: 3800 }
  };

  /* ================= AUTO PRICING ================= */
  useEffect(() => {
    if (destination && transport) {
      const tPrice = transportPricing[destination]?.[transport] || 0;
      const basePrice = basePackagePrice[destination] || 0;
      setTransportPrice(tPrice);
      setTotalAmount(basePrice + tPrice);
    } else {
      setTransportPrice(0);
      setTotalAmount(0);
    }
  }, [destination, transport]);

  /* ================= STYLES ================= */
  const container = {
    maxWidth: "900px",
    margin: "60px auto",
    padding: "40px",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
    fontFamily: "Poppins, sans-serif"
  };

  const title = {
    textAlign: "center",
    fontSize: "30px",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#0f172a"
  };

  const input = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #cbd5f5",
    marginBottom: "16px",
    fontSize: "14px"
  };

  const label = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "6px",
    display: "block"
  };

  const priceBox = {
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "14px",
    marginTop: "20px",
    boxShadow: "inset 0 0 10px rgba(0,0,0,0.05)"
  };

  const button = {
    width: "100%",
    padding: "16px",
    marginTop: "30px",
    background: "linear-gradient(135deg, #2563eb, #38bdf8)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 15px 35px rgba(37,99,235,0.45)",
    transition: "transform 0.2s"
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = () => {
    if (
      !name || !email || !boardingFrom ||!pickupTime ||!destination || !startDate ||
      !days || !transport || !transportClass ||
      !transportProvider || !paymentMethod
    ) {
      alert("Please fill all required fields");
      alert("Please select pickup time");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email address");
      return;
    }

    const bookings = getData("bookings");
    const seatNumber = "S" + Math.floor(1 + Math.random() * 60);
    const pnrNumber = "PNR" + Math.floor(100000 + Math.random() * 900000);

    const newBooking = {
      id: "TRIP" + Date.now(),
      pnrNumber,
      seatNumber,
      name,
      email,
      customerPhone: phone,
      boardingFrom,  
      destination,
      startDate,
      days,
      travellers,
      transport,
      transportClass,
      transportProvider,
      transportPrice,
      totalAmount,
      paymentMethod,
      status: "New",
      paymentStatus,
      notes
    };

    bookings.push(newBooking);
    saveData("bookings", bookings);

    alert("Booking created with auto-quoted price");

    setName("");
    setEmail("");
    setDestination("");
    setStartDate("");
    setDays("");
    setTravellers(1);
    setTransport("");
    setTransportClass("");
    setTransportProvider("");
    setPaymentMethod("");
    setNotes("");
  };

  return (
    <div style={container}>
      <h2 style={title}>Book Your Tour</h2>

      <label style={label}>Full Name</label>
      <input style={input} value={name} onChange={(e) => setName(e.target.value)} />

      <label style={label}>Email Address</label>
      <input style={input} value={email} onChange={(e) => setEmail(e.target.value)} />

      <label style={label}>Phone Number</label>
      <input style={input} value={phone} readOnly />

      <label style={label}>Boarding From</label>
     <input style={input} placeholder="Enter boarding city (e.g. Nagpur)" value={boardingFrom}
      onChange={(e) => setBoardingFrom(e.target.value)}
      />

      <label style={label}>Pickup Time</label>
      <input type="time"style={input} value={pickupTime}
      onChange={(e) => setPickupTime(e.target.value)}
      />

      <label style={label}>Destination</label>
      <select style={input} value={destination} onChange={(e) => setDestination(e.target.value)}>
        <option value="">Select Destination</option>
        <option>Goa</option>
        <option>Manali</option>
        <option>Kerala</option>
      </select>

      <label style={label}>Start Date</label>
      <input style={input} type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />

      <label style={label}>Number of Days</label>
      <input style={input} type="number" value={days} onChange={(e) => setDays(e.target.value)} />

      <label style={label}>Travellers</label>
      <input style={input} type="number" min="1" value={travellers} onChange={(e) => setTravellers(e.target.value)} />

      <label style={label}>Transport Mode</label>
      <select
        style={input}
        value={transport}
        onChange={(e) => {
          setTransport(e.target.value);
          setTransportClass("");
          setTransportProvider("");
        }}
      >
        <option value="">Select Transport</option>
        <option>Road</option>
        <option>Train</option>
        <option>Flight</option>
      </select>

      {transport && (
        <>
          <label style={label}>Transport Class</label>
          <select style={input} value={transportClass} onChange={(e) => setTransportClass(e.target.value)}>
            <option value="">Select Class</option>
            {transportConfig[transport].classes.map((cls) => (
              <option key={cls}>{cls}</option>
            ))}
          </select>

          <label style={label}>Transport Provider</label>
          <select style={input} value={transportProvider} onChange={(e) => setTransportProvider(e.target.value)}>
            <option value="">Select Provider</option>
            {transportConfig[transport].providers.map((prov) => (
              <option key={prov}>{prov}</option>
            ))}
          </select>
        </>
      )}

      <div style={priceBox}>
        <p><strong>Transport Price:</strong> ₹{transportPrice}</p>
        <p><strong>Total Package Amount:</strong> ₹{totalAmount}</p>
      </div>

      <label style={label}>Payment Method</label>
<select style={input} value={paymentMethod} onChange={(e) => {
    setPaymentMethod(e.target.value);
    setIsPaid(false);
    setPaymentStatus("Pending");
  }}
>
  <option value="">Select Payment</option>
  <option>UPI</option>
  <option>Net Banking</option>
  <option>Cash</option>
</select>

{(paymentMethod === "UPI" || paymentMethod === "Net Banking") && !isPaid && (
  <button
    style={{
      width: "100%",
      padding: "14px",
      background: "linear-gradient(135deg, #16a34a, #22c55e)",
      color: "white",
      border: "none",
      borderRadius: "999px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      marginBottom: "15px"
    }}
    onClick={() => {
      setPaymentStatus("Paid");
      setIsPaid(true);
      alert("Payment Successful (Simulated)");
    }}
  >
    Pay Now
  </button>
)}

{paymentMethod && (
  <p style={{
    fontWeight: "600",
    color: paymentStatus === "Paid" ? "#16a34a" : "#dc2626"
  }}>
    Payment Status: {paymentStatus}
  </p>
)}



      <label style={label}>Special Requests</label>
      <textarea style={{ ...input, height: "80px" }} value={notes} onChange={(e) => setNotes(e.target.value)} />

      <button
        style={button}
        onClick={handleSubmit}
        onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
        onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
      >
        Submit Booking
      </button>
    </div>
  );
}

export default BookTour;
