import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export function PastYearTrend() {
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/aqi/trend?city=Hyderabad&days=30")
      .then(res => res.json())
      .then(setTrend)
      .catch(console.error);
  }, []);

  const data = {
    labels: trend.map(p => p.day),
    datasets: [
      {
        label: "Daily AQI Avg",
        data: trend.map(p => p.aqi_avg),
        borderColor: "#007acc",
        fill: false,
      },
    ],
  };

  return (
    <div className="card">
      <h3>Past 30 Days AQI Trend</h3>
      <Line data={data} />
    </div>
  );
}

export default PastYearTrend;