function PackageCard({ name, price, onBook }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px" }}>
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <button onClick={onBook}>Book Now</button>
    </div>
  );
}

export default PackageCard;
