import { getData } from "../utils/storage";
import { generateTicketPDF } from "../utils/generateTicketPDF";

function MyBookings() {
  const userPhone = localStorage.getItem("userPhone");
  const bookings = getData("bookings");

  const myBookings = bookings.filter(
    (b) => b.customerPhone === userPhone
  );

  /* ================= STYLES ================= */
  const containerStyle = {
    maxWidth: "1000px",
    margin: "60px auto",
    padding: "30px",
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    fontFamily: "Poppins, sans-serif"
  };

  const titleStyle = {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "25px",
    color: "#0f172a",
    textAlign: "center"
  };

  const emptyStyle = {
    textAlign: "center",
    color: "#64748b",
    fontSize: "15px"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  };

  const thStyle = {
    background: "#f1f5f9",
    padding: "14px",
    textAlign: "left",
    fontSize: "14px",
    color: "#334155"
  };

  const tdStyle = {
    padding: "14px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px"
  };

  const statusBadge = (status) => ({
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    background:
      status === "Confirmed"
        ? "#dcfce7"
        : status === "Cancelled"
        ? "#fee2e2"
        : "#dbeafe",
    color:
      status === "Confirmed"
        ? "#166534"
        : status === "Cancelled"
        ? "#991b1b"
        : "#1d4ed8"
  });

  const paymentBadge = (status) => ({
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    background:
      status === "Paid" ? "#dcfce7" : "#fef3c7",
    color:
      status === "Paid" ? "#166534" : "#92400e"
  });

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>My Bookings</h2>

      {myBookings.length === 0 ? (
        <p style={emptyStyle}>You have no bookings yet.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Booking ID</th>
              <th style={thStyle}>Booking Status</th>
              <th style={thStyle}>Payment Status</th>
              <th style={thStyle}>Ticket</th>
            </tr>
          </thead>

          <tbody>
            {myBookings.map((b) => (
              <tr key={b.id}>
                <td style={tdStyle}>{b.id}</td>
                <td style={tdStyle}>
                  <span style={statusBadge(b.status)}>
                    {b.status}
                  </span>
                </td>
                <td style={tdStyle}>
                  <span style={paymentBadge(b.paymentStatus)}>
                    {b.paymentStatus}
                  </span>
                </td>
                <td>
    {b.status === "Confirmed" && b.paymentStatus === "Paid" ? (
      <button
        onClick={() => generateTicketPDF(b)}
        style={{
          padding: "6px 12px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Download Ticket
      </button>
    ) : (
      <span style={{ color: "#94a3b8", fontSize: "13px" }}>
        Not Available
      </span>
    )}
  </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyBookings;
