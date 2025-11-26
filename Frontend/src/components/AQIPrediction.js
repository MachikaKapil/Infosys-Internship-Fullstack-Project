import './AQIPrediction.css';

function AQIPrediction() {
  const predictions = {
    now: 180,
    oneYear: 160,
    fiveYears: 140,
  };

  return (
    <div className="aqi-prediction">
      <h3>AQI Prediction Summary</h3>
      <ul>
        <li>Now: <strong>{predictions.now}</strong></li>
        <li>1 Year: <strong>{predictions.oneYear}</strong></li>
        <li>5 Years: <strong>{predictions.fiveYears}</strong></li>
      </ul>
    </div>
  );
}

export default AQIPrediction;

