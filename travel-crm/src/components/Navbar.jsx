import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">🌍 TravelCRM</div>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/packages">Packages</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/Enquiry">Enquiry</Link></li>
        <li><Link to="/book">Book Tour</Link></li>
        <li><Link to="/my-enquiries">My Enquiries</Link></li>
        <li><Link to="/booking-status">Booking Status</Link></li>
        <li><Link to="/my-bookings">My Bookings</Link></li>
        {role === "admin" && <li><Link to="/admin">Admin</Link></li>}
      </ul>

      <button className="logout-btn" onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;
