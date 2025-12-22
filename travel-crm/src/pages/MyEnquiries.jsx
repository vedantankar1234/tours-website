import "./MyEnquiries.css";
import { getData } from "../utils/storage";

function MyEnquiries() {
  const userPhone = localStorage.getItem("userPhone");
  const userName = localStorage.getItem("userName");

  // Safe fallback if localStorage key is missing
  const enquiries = (getData("enquiries") || []).filter(
    (e) => e.userPhone === userPhone
  );

  return (
    <div className="my-enquiries">
      <h2>My Enquiries</h2>

      {/* User Info */}
      <div style={{ marginBottom: "15px", color: "#475569" }}>
        
        <strong>Phone:</strong> {userPhone || "N/A"}
      </div>

      {enquiries.length === 0 ? (
        <div className="no-enquiry">
          You have not submitted any enquiries yet.
        </div>
      ) : (
        <table className="enquiry-table">
          <thead>
            <tr>
              <th>Enquiry ID</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Admin Reply</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.map((e) => (
              <tr key={e.id}>
                <td data-label="Enquiry ID">{e.id}</td>

                <td data-label="Message">
                  {e.message}
                </td>

                <td data-label="Status">
                  <span className={`status ${e.status}`}>
                    {e.status}
                  </span>
                </td>

                <td data-label="Date">
                  {e.createdAt || "—"}
                </td>

                <td data-label="Admin Reply">
                  {e.adminReply && e.adminReply.trim() ? (
                    e.adminReply
                  ) : (
                    <span style={{ color: "#94a3b8" }}>
                      Waiting for reply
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

export default MyEnquiries;
