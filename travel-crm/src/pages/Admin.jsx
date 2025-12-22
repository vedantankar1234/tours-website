import { useEffect, useState } from "react";
import { getData, saveData } from "../utils/storage";
import { generateTicketPDF } from "../utils/generateTicketPDF";

import DashboardCards from "../components/DashboardCards";
import "./Admin.css";

function Admin() {
    const [bookings, setBookings] = useState([]);
    const [enquiries, setEnquiries] = useState([]);
    const [openId, setOpenId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        setBookings(getData("bookings"));
        setEnquiries(getData("enquiries"));
    }, []);

    /* ================= DASHBOARD STATS ================= */
    const totalLeads = bookings.length;
    const paidBookings = bookings.filter(
        (b) => b.paymentStatus === "Paid"
    ).length;

    const pendingEnquiries = enquiries.filter(
        (e) => e.status !== "Resolved"
    ).length;

    /* ================= SEARCH FILTER ================= */
    const filteredBookings = bookings.filter(
        (b) =>
            b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    /* ================= BOOKINGS ================= */
    const updateBookingStatus = (id, status) => {
        const updated = bookings.map((b) =>
            b.id === id ? { ...b, status } : b
        );
        saveData("bookings", updated);
        setBookings(updated);
    };

    const updatePaymentStatus = (id, paymentStatus) => {
        const updated = bookings.map((b) =>
            b.id === id ? { ...b, paymentStatus } : b
        );
        saveData("bookings", updated);
        setBookings(updated);
    };

    const deleteBooking = (id) => {
        const updated = bookings.filter((b) => b.id !== id);
        saveData("bookings", updated);
        setBookings(updated);
    };

    /* ================= ENQUIRIES ================= */
    const updateEnquiryStatus = (id, status) => {
        const updated = enquiries.map((e) =>
            e.id === id ? { ...e, status } : e
        );
        saveData("enquiries", updated);
        setEnquiries(updated);
    };

    const updateEnquiryReply = (id, reply) => {
        const updated = enquiries.map((e) =>
            e.id === id ? { ...e, adminReply: reply } : e
        );
        saveData("enquiries", updated);
        setEnquiries(updated);
    };

    const markResolved = (id) => {
        const updated = enquiries.map((e) =>
            e.id === id ? { ...e, status: "Resolved" } : e
        );
        saveData("enquiries", updated);
        setEnquiries(updated);
    };

    const deleteEnquiry = (id) => {
        const updated = enquiries.filter((e) => e.id !== id);
        saveData("enquiries", updated);
        setEnquiries(updated);
    };

    return (
        <div className="container">
            <h2 className="admin-title">Admin CRM Dashboard</h2>

            {/* ================= DASHBOARD CARDS ================= */}
            <div className="admin-dashboard">
                <DashboardCards title="Total Leads" count={totalLeads} />
                <DashboardCards title="Paid Bookings" count={paidBookings} />
                <DashboardCards title="Pending Enquiries" count={pendingEnquiries} />
            </div>

            {/* ================= SEARCH BAR ================= */}
            <div
                style={{
                    position: "relative",
                    margin: "20px 0"
                }}
            >
                <span
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "14px",
                        transform: "translateY(-50%)",
                        fontSize: "16px",
                        color: "#64748b"
                    }}
                >
                    🔍
                </span>

                <input
                    type="text"
                    placeholder="Search by Booking ID or Customer Name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px 16px 12px 42px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5f5",
                        fontSize: "14px",
                        outline: "none"
                    }}
                />
            </div>


            {/* ================= BOOKINGS ================= */}
            <h3 className="section-title">Leads / Bookings</h3>

            {filteredBookings.length === 0 ? (
                <p>No matching leads found</p>
            ) : (
                <table className="crm-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Destination</th>
                            <th>Lead Status</th>
                            <th>Payment</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredBookings.map((b) => (
                            <>
                                <tr key={b.id}>
                                    <td>{b.id}</td>
                                    <td>{b.name}</td>
                                    <td>{b.destination}</td>

                                    <td>
                                        <select
                                            value={b.status}
                                            onChange={(e) =>
                                                updateBookingStatus(b.id, e.target.value)
                                            }
                                        >
                                            <option>New</option>
                                            <option>Contacted</option>
                                            <option>Confirmed</option>
                                            <option>Cancelled</option>
                                        </select>
                                        <br />
                                        <span className={`status-badge status-${b.status}`}>
                                            {b.status}
                                        </span>
                                    </td>

                                    <td>
                                        <select
                                            value={b.paymentStatus}
                                            onChange={(e) =>
                                                updatePaymentStatus(b.id, e.target.value)
                                            }
                                            className={
                                                b.paymentStatus === "Paid"
                                                    ? "select-paid"
                                                    : "select-pending"
                                            }
                                        >
                                            <option>Pending</option>
                                            <option>Paid</option>
                                        </select>
                                        <br />
                                        <span className={`status-badge status-${b.paymentStatus}`}>
                                            {b.paymentStatus}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="send-btn"
                                            onClick={() =>
                                                setOpenId(openId === b.id ? null : b.id)
                                            }
                                        >
                                            {openId === b.id ? "Hide Details" : "View Details"}
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteBooking(b.id)}
                                        >
                                            Delete
                                        </button>

                                        {b.status === "Confirmed" && b.paymentStatus === "Paid" && (
                                            <button
                                                className="send-btn"
                                                onClick={() => generateTicketPDF(b)}
                                            >
                                                Download Ticket
                                            </button>
                                        )}

                                    </td>
                                </tr>

                                {openId === b.id && (
                                    <tr>
                                        <td colSpan="6" className="details-row">
                                            <div style={{
                                                display: "grid",
                                                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                                                gap: "20px",
                                                background: "#f8fafc",
                                                padding: "25px",
                                                borderRadius: "14px",
                                                boxShadow: "inset 0 0 12px rgba(0,0,0,0.05)"
                                            }}>

                                                {/* CUSTOMER INFO */}
                                                <div>
                                                    <h4 style={{ marginBottom: "10px", color: "#1e293b" }}>👤 Customer Info</h4>
                                                    <p><strong>Name:</strong> {b.name}</p>
                                                    <p><strong>Email:</strong> {b.email}</p>
                                                    <p><strong>Phone:</strong> {b.customerPhone}</p>
                                                </div>

                                                {/* TRAVEL ROUTE */}
                                                <div>
                                                    <h4 style={{ marginBottom: "10px", color: "#1e293b" }}>🧭 Travel Route</h4>
                                                    <p><strong>Boarding From:</strong> {b.boardingFrom}</p>
                                                    <p><strong>Destination:</strong> {b.destination}</p>
                                                    <p><strong>Pickup Time:</strong> {b.pickupTime}</p>
                                                    <p><strong>Start Date:</strong> {b.startDate}</p>
                                                    <p><strong>Duration:</strong> {b.days} days</p>
                                                </div>

                                                {/* TRANSPORT */}
                                                <div>
                                                    <h4 style={{ marginBottom: "10px", color: "#1e293b" }}>🚆 Transport Details</h4>
                                                    <p><strong>Mode:</strong> {b.transport}</p>
                                                    <p><strong>Class:</strong> {b.transportClass}</p>
                                                    <p><strong>Provider:</strong> {b.transportProvider}</p>
                                                    <p><strong>Seat:</strong> {b.seatNumber || "Assigned later"}</p>
                                                    <p><strong>PNR:</strong> {b.pnrNumber || "Generated on confirm"}</p>
                                                </div>

                                                {/* PRICING */}
                                                <div>
                                                    <h4 style={{ marginBottom: "10px", color: "#1e293b" }}>💰 Pricing</h4>
                                                    <p><strong>Transport Price:</strong> ₹{b.transportPrice}</p>
                                                    <p><strong>Total Amount:</strong> ₹{b.totalAmount}</p>
                                                    <p>
                                                        <strong>Payment:</strong>{" "}
                                                        <span style={{
                                                            color: b.paymentStatus === "Paid" ? "#16a34a" : "#dc2626",
                                                            fontWeight: "600"
                                                        }}>
                                                            {b.paymentStatus}
                                                        </span>
                                                    </p>
                                                    <p><strong>Payment Method:</strong> {b.paymentMethod}</p>
                                                </div>

                                                {/* STATUS + NOTES */}
                                                <div style={{ gridColumn: "1 / -1" }}>
                                                    <h4 style={{ marginBottom: "10px", color: "#1e293b" }}>📌 Status & Notes</h4>
                                                    <p>
                                                        <strong>Booking Status:</strong>{" "}
                                                        <span style={{
                                                            background: "#e0f2fe",
                                                            padding: "4px 10px",
                                                            borderRadius: "999px",
                                                            fontSize: "13px"
                                                        }}>
                                                            {b.status}
                                                        </span>
                                                    </p>
                                                    <p><strong>Admin / Customer Notes:</strong> {b.notes || "None"}</p>
                                                </div>

                                            </div>

                                        </td>
                                    </tr>
                                )}
                            </>
                        ))}
                    </tbody>
                </table>
            )}

            {/* ================= ENQUIRIES ================= */}
            <h3 className="section-title">Customer Enquiries</h3>

            {enquiries.length === 0 ? (
                <p>No enquiries available</p>
            ) : (
                <table className="crm-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Phone</th>
                            <th>Message</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {enquiries.map((e) => (
                            <tr key={e.id}>
                                <td>{e.id}</td>

                                <td>{e.userPhone || "N/A"}</td>

                                <td>{e.message}</td>

                                <td>
                                    <select
                                        value={e.status}
                                        onChange={(ev) =>
                                            updateEnquiryStatus(e.id, ev.target.value)
                                        }
                                    >
                                        <option>New</option>
                                        <option>In Progress</option>
                                        <option>Resolved</option>
                                    </select>

                                    <span className={`status-badge status-${e.status}`}>
                                        {e.status}
                                    </span>

                                    <div className="enquiry-box">
                                        <textarea
                                            placeholder="Write reply to customer..."
                                            value={e.adminReply || ""}
                                            onChange={(ev) =>
                                                updateEnquiryReply(e.id, ev.target.value)
                                            }
                                        />

                                        <div className="enquiry-actions">
                                            <button
                                                className="send-btn"
                                                onClick={() => markResolved(e.id)}
                                            >
                                                Send Reply
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => deleteEnquiry(e.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </td>

                                <td />
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Admin;
