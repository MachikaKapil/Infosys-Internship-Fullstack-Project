import './HealthAdvisory.css';

function HealthAdvisory({ aqi }) {
  let advice = 'Air quality is good.';
  if (aqi > 150) advice = 'Avoid outdoor activities. Use masks and air purifiers.';
  else if (aqi > 100) advice = 'Sensitive groups should reduce outdoor exposure.';

  return (
    <div className="health-advisory">
      <h3>Health Advisory</h3>
      <p>{advice}</p>
    </div>
  );
}

export default HealthAdvisory;

