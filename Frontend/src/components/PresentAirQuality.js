// import './PresentAirQuality.css';

// import { useEffect, useState } from "react";

// function PresentAirQuality() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     fetch("http://localhost:8000/aqi/current?city=Hyderabad")
//       .then(res => res.json())
//       .then(setData)
//       .catch(console.error);
//   }, []);

//   if (!data) return <div className="card">Loading AQI...</div>;

//   return (
//     <div className="card">
//       <h3>{data.city}</h3>
//       <p><strong>AQI:</strong> {data.aqi} ({data.status})</p>
//       <p><strong>PM10:</strong> {data.pm10}</p>
//       <p><strong>PM2.5:</strong> {data.pm2_5}</p>
//       <p><strong>NO2:</strong> {data.no2}</p>
//     </div>
//   );
// }


// // function PresentAirQuality() {
// //   const currentAQI = 181;
// //   const status = currentAQI > 150 ? 'Unhealthy' : 'Moderate';

// //   return (
// //     <div className="present-air-quality">
// //       <h3>Current AQI</h3>
// //       <p>AQI: <strong>{currentAQI}</strong></p>
// //       <p>Status: <span className={`status ${status.toLowerCase()}`}>{status}</span></p>
// //     </div>
// //   );
// // }

// export default PresentAirQuality;

// src/components/PresentAirQuality.js

// src/components/PresentAirQuality.js
import './PresentAirQuality.css';
import { useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000";

export default function PresentAirQuality({ city = "Hyderabad" }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setData(null);

    fetch(`${API_BASE}/aqi/current?city=${encodeURIComponent(city)}`)
      .then((res) => {
        if (!res.ok) throw new Error("No data");
        return res.json();
      })
      .then((json) => {
        setData(json);
      })
      .catch((err) => {
        console.error("PresentAirQuality fetch error:", err);
        setData({ error: true });
      })
      .finally(() => setLoading(false));
  }, [city]);

  if (loading) return <div className="card">Loading AQI...</div>;
  if (!data || data.error) return <div className="card">No AQI data available for {city}</div>;

  return (
    <div className="card">
      <h3>{data.city || city}</h3>
      <p><strong>AQI:</strong> {data.aqi}</p>
      <p><strong>PM10:</strong> {data.pm10}</p>
      <p><strong>PM2.5:</strong> {data.pm2_5}</p>
      <p><strong>NO2:</strong> {data.no2}</p>
    </div>
  );
}