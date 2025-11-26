import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip } from 'chart.js';
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip);

function TrendChart({ data }) {
  const chartData = {
    labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
    datasets: [
      { label: 'PM10', data: data.pm10, borderColor: 'blue', fill: false },
      { label: 'CO2', data: data.co2, borderColor: 'red', fill: false },
      { label: 'NO2', data: data.no2, borderColor: 'orange', fill: false },
    ],
  };

  return <Line data={chartData} />;
}

export default TrendChart;

