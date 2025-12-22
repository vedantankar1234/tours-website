import { useState } from "react";
import { getData, saveData } from "../utils/storage";

function Enquiry() {
  const [message, setMessage] = useState("");

  /* ================= STEP 1: GET USER DETAILS ================= */
  const userPhone = localStorage.getItem("userPhone");
  const userName = localStorage.getItem("userName");

  /* ================= STYLES ================= */
  const containerStyle = {
    maxWidth: "700px",
    margin: "60px auto",
    padding: "30px",
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    fontFamily: "Poppins, sans-serif"
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "26px",
    fontWeight: "700",
    color: "#0f172a"
  };

  const subtitleStyle = {
    textAlign: "center",
    marginBottom: "25px",
    color: "#475569",
    fontSize: "14px"
  };

  const textareaStyle = {
    width: "100%",
    minHeight: "140px",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #cbd5f5",
    fontSize: "15px",
    outline: "none",
    resize: "none",
    boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)"
  };

  const buttonStyle = {
    marginTop: "20px",
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #2563eb, #38bdf8)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 10px 25px rgba(37,99,235,0.45)"
  };

  /* ================= LOGIC ================= */
  const submitEnquiry = () => {
    if (!message.trim()) {
      alert("Please enter your enquiry");
      return;
    }

    const enquiries = getData("enquiries");

    const newEnquiry = {
      id: "ENQ" + Date.now(),
      userName,                 // ✅ ADDED
      userPhone,                // ✅ ADDED
      message,
      status: "New",
      adminReply: "",
      createdAt: new Date().toLocaleString()
    };

    enquiries.push(newEnquiry);
    saveData("enquiries", enquiries);

    setMessage("");
    alert("Your enquiry has been submitted successfully!");
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Customer Enquiry</h2>
      <p style={subtitleStyle}>
        Ask us anything about tours, pricing, or travel details
      </p>

      <textarea
        style={textareaStyle}
        placeholder="Type your enquiry here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        style={buttonStyle}
        onClick={submitEnquiry}
        onMouseEnter={(e) =>
          (e.target.style.transform = "translateY(-2px)")
        }
        onMouseLeave={(e) =>
          (e.target.style.transform = "translateY(0)")
        }
      >
        Submit Enquiry
      </button>
    </div>
  );
}

export default Enquiry;
