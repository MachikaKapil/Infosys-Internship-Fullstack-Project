import './AQICard.css';

function AQICard({ aqi }) {
  const status = aqi > 150 ? 'Unhealthy' : 'Moderate';
  return (
    <div className="aqi-card">
      <h2>Current AQI: {aqi}</h2>
      <p>Status: <span className={`status ${status.toLowerCase()}`}>{status}</span></p>
    </div>
  );
}

export default AQICard;

