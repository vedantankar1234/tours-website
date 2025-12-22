import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Packages from "./pages/Packages";
import BookTour from "./pages/BookTour";
import Enquiry from "./pages/Enquiry";
import EnquiryStatus from "./pages/EnquiryStatus";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import ChatBot from "./components/ChatBot";
import BookingStatus from "./pages/BookingStatus";
import MyBookings from "./pages/MyBookings";
import MyEnquiries from "./pages/MyEnquiries";
import Pricing from "./pages/Pricing";
import SocialBar from "./components/SocialBar";
import Footer from "./components/Footer";




function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/book" element={<BookTour />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/status" element={<EnquiryStatus />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        <Route path="/booking-status" element={<BookingStatus />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-enquiries" element={<MyEnquiries />} />
        <Route path="/pricing" element={<Pricing />} />



        
      </Routes>
      <ChatBot />
       <SocialBar />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
