import { useNavigate } from "react-router-dom";

function Packages() {
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      name: "Goa Beach Escape",
      price: 15000,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      duration: "4 Days / 3 Nights",
      highlights: ["Beaches", "Cruise", "Water Sports"]
    },
    {
      id: 2,
      name: "Manali Mountain Retreat",
      price: 18000,
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      duration: "5 Days / 4 Nights",
      highlights: ["Snow View", "Adventure", "Hill Stay"]
    },
    {
      id: 3,
      name: "Kerala Backwaters",
      price: 20000,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      duration: "6 Days / 5 Nights",
      highlights: ["Houseboat", "Nature", "Ayurveda"]
    },
    {
      id: 4,
      name: "Kashmir Paradise Tour",
      price: 25000,
      image: "https://images.unsplash.com/photo-1548013146-72479768bada",
      duration: "6 Days / 5 Nights",
      highlights: ["Dal Lake", "Snow Peaks", "Shikara Ride"]
    },
    {
      id: 5,
      name: "Rajasthan Heritage Tour",
      price: 22000,
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
      duration: "7 Days / 6 Nights",
      highlights: ["Forts", "Desert Safari", "Culture"]
    },
    {
      id: 6,
      name: "Ladakh Bike Expedition",
      price: 35000,
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2",
      duration: "8 Days / 7 Nights",
      highlights: ["Bike Ride", "High Passes", "Adventure"]
    },
    {
      id: 7,
      name: "Andaman Island Holiday",
      price: 28000,
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      duration: "5 Days / 4 Nights",
      highlights: ["Island", "Snorkeling", "Beach Resort"]
    },
    {
      id: 8,
      name: "Dubai City & Desert Safari",
      price: 45000,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      duration: "5 Days / 4 Nights",
      highlights: ["Burj Khalifa", "Desert Safari", "Luxury"]
    },
    {
      id: 9,
      name: "Bali Honeymoon Package",
      price: 55000,
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      duration: "6 Days / 5 Nights",
      highlights: ["Romantic", "Resorts", "Private Villa"]
    },
    {
      id: 10,
      name: "Char Dham Yatra",
      price: 30000,
      image: "https://images.unsplash.com/photo-1600353065533-1aa93a6b1f91",
      duration: "10 Days / 9 Nights",
      highlights: ["Spiritual", "Pilgrimage", "Holy Temples"]
    },
    {
      id: 11,
      name: "Corporate Offsite – Goa",
      price: 20000,
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      duration: "3 Days / 2 Nights",
      highlights: ["Team Building", "Luxury Stay", "Conference"]
    },
    {
      id: 12,
      name: "Singapore–Malaysia Combo",
      price: 60000,
      image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade",
      duration: "7 Days / 6 Nights",
      highlights: ["City Tour", "Universal Studios", "Shopping"]
    }
  ];

  /* ================= STYLES ================= */
  const containerStyle = {
    padding: "60px 40px",
    fontFamily: "Poppins, sans-serif",
    background: "#f8fafc",
    minHeight: "100vh"
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "40px",
    color: "#0f172a"
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px"
  };

  const cardStyle = {
    background: "white",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
    transition: "transform 0.3s, box-shadow 0.3s"
  };

  const imageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  };

  const contentStyle = {
    padding: "22px"
  };

  const nameStyle = {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "6px",
    color: "#1e293b"
  };

  const durationStyle = {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "12px"
  };

  const highlightsStyle = {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "14px"
  };

  const tagStyle = {
    background: "#e0f2fe",
    color: "#0369a1",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px"
  };

  const priceStyle = {
    fontSize: "22px",
    fontWeight: "700",
    color: "#16a34a",
    marginBottom: "14px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #2563eb, #38bdf8)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 8px 20px rgba(37,99,235,0.45)"
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Explore Our Tour Packages</h2>

      <div style={gridStyle}>
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 25px 50px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(0,0,0,0.12)";
            }}
          >
            <img src={pkg.image} alt={pkg.name} style={imageStyle} />

            <div style={contentStyle}>
              <h4 style={nameStyle}>{pkg.name}</h4>
              <p style={durationStyle}>{pkg.duration}</p>

              <div style={highlightsStyle}>
                {pkg.highlights.map((h, i) => (
                  <span key={i} style={tagStyle}>{h}</span>
                ))}
              </div>

              <p style={priceStyle}>₹{pkg.price}</p>

              <button
                style={buttonStyle}
                onClick={() => navigate("/book")}
                onMouseEnter={(e) =>
                  (e.target.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.transform = "scale(1)")
                }
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;
