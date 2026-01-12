import "../styles/topBar.css";


export default function TopBar({
  period,
  setPeriod,
  district,
  setDistrict,
}) {
  return (
    <div className="topbar">
      
      <h2 className="topbar-title">Dashboard</h2>

      
      <div className="topbar-controls">
        <button className="arrow-btn">‹</button>

        <div className="period-toggle">
          <button
            className={period === "Monthly" ? "active" : ""}
            onClick={() => setPeriod("Monthly")}
          >
            Monthly
          </button>
          <button
            className={period === "Quarterly" ? "active" : ""}
            onClick={() => setPeriod("Quarterly")}
          >
            Quarterly
          </button>
        </div>

        <button className="arrow-btn">›</button>

        <div className="date-display">
          📅 01 Jan, 2024 - 31 Dec 2024
        </div>

        <select
          className="district-select"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          <option>All District</option>
          <option>Ariyulur</option>
          <option>Chennai</option>
          <option>Coimbatore</option>
          <option>Cuddalore</option>
          <option>Dharmapuri</option>
          <option>Dindigul</option>
          <option>Erode</option>
          <option>Kallakurichi</option>
          <option>Karur</option>
          <option>Madurai</option>
        </select>
      </div>
    </div>
  );
}
