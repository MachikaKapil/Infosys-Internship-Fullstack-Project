import './LastYearAverage.css';

function LastYearAverage() {
  const averageAQI = 165; // Example value for 2023
  const year = 2023;
  const status = averageAQI > 150 ? 'Unhealthy' : 'Moderate';

  return (
    <div className="last-year-average"> 
      <h3>Last Year ({year}) Average AQI</h3>
      <p>Average AQI: <strong>{averageAQI}</strong></p>
      <p>Status: <span className={`status ${status.toLowerCase()}`}>{status}</span></p>
    </div>
  );
}

export default LastYearAverage;

