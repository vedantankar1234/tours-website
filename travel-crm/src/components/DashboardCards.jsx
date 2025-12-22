function DashboardCards({ title, count }) {
  return (
    <div className="dashboard-card" >
      <h4>{title}</h4>
      <h2>{count}</h2>
    </div>
  );
}

export default DashboardCards;
