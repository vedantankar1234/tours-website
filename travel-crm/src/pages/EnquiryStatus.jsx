import { useState } from "react";
import { getData } from "../utils/storage";

function EnquiryStatus() {
  const [id, setId] = useState("");
  const [status, setStatus] = useState("");

  const checkStatus = () => {
    const enquiries = getData("enquiries");
    const found = enquiries.find((e) => e.id === id);

    if (found) {
      setStatus(found.status);
    } else {
      setStatus("Enquiry not found");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Check Enquiry Status</h2>

      <input
        placeholder="Enter Enquiry ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      /><br /><br />

      <button onClick={checkStatus}>Check Status</button>

      {status && <p>Status: {status}</p>}
    </div>
  );
}

export default EnquiryStatus;
