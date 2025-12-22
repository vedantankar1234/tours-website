import { useState, useEffect } from "react";
import "./Login.css";

function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [mode, setMode] = useState("login"); 
  // login | signup
  const [showOtp, setShowOtp] = useState(false);
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const ADMIN_PHONE = "9999999999";

  // OTP TIMER
  useEffect(() => {
    if (timer > 0) {
      const t = setInterval(() => setTimer(v => v - 1), 1000);
      return () => clearInterval(t);
    }
  }, [timer]);

  // SEND OTP
  const sendOtp = () => {
    if (phone.length !== 10) {
      setError("Enter valid 10-digit mobile number");
      return;
    }

    // Admin rules
    if (phone === ADMIN_PHONE && mode === "signup") {
      setError("Admin cannot signup");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowOtp(true);
      setTimer(30);
      alert("Demo OTP is 123");
    }, 1000);
  };

  // VERIFY OTP
  const verifyOtp = () => {
    if (otp !== "123") {
      setError("Invalid OTP");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // ADMIN LOGIN
      if (phone === ADMIN_PHONE) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userPhone", phone);
        localStorage.setItem("role", "admin");
        window.location.href = "/admin";
        return;
      }

      const existingUser = users.find(u => u.phone === phone);

      // USER SIGNUP
      if (mode === "signup") {
        if (existingUser) {
          setError("User already exists. Please login.");
          return;
        }

        const updatedUsers = [...users, { phone }];
        localStorage.setItem("users", JSON.stringify(updatedUsers));

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userPhone", phone);
        localStorage.setItem("role", "user");
        window.location.href = "/home";
        return;
      }

      // USER LOGIN
      if (mode === "login") {
        if (!existingUser) {
          setError("User not found. Please signup.");
          return;
        }

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userPhone", phone);
        localStorage.setItem("role", "user");
        window.location.href = "/home";
      }

    }, 1000);
  };

  return (
    <div className="login-page">
      <div className={`login-card ${error ? "shake" : ""}`}>

        {/* LEFT */}
        <div className="login-left">
          <h1>Travel CRM</h1>
          <p>
            Customer bookings, CRM tracking & admin management system.
          </p>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <h2>
            {phone === ADMIN_PHONE
              ? "Admin Login"
              : mode === "login"
              ? "User Login"
              : "User Signup"}
          </h2>

          <input
            className={error ? "error-input" : ""}
            placeholder="Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {showOtp && (
            <input
              className={error ? "error-input" : ""}
              placeholder="Enter OTP (123)"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          )}

          {!showOtp ? (
            <button onClick={sendOtp} disabled={loading}>
              {loading ? <span className="spinner"></span> : "Send OTP"}
            </button>
          ) : (
            <button onClick={verifyOtp} disabled={loading}>
              {loading ? <span className="spinner"></span> : "Verify & Continue"}
            </button>
          )}

          {showOtp && (
            <p className="login-note">
              {timer > 0
                ? `Resend OTP in ${timer}s`
                : <span onClick={sendOtp}>Resend OTP</span>}
            </p>
          )}

          {/* SWITCH USER LOGIN / SIGNUP */}
          {phone !== ADMIN_PHONE && (
            <p className="login-note">
              {mode === "login" ? (
                <>New user? <span onClick={() => { setMode("signup"); setShowOtp(false); setError(""); }}>Sign up</span></>
              ) : (
                <>Already registered? <span onClick={() => { setMode("login"); setShowOtp(false); setError(""); }}>Login</span></>
              )}
            </p>
          )}

          {error && <p className="error-text">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
