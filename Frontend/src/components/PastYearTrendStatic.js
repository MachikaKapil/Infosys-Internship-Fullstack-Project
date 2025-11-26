import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip } from 'chart.js';
import { PastYearTrend } from './PastYearTrend';
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip);

function PastYearTrendStatic() {
  const chartData = {
    labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
    datasets: [
      { label: 'PM2.5', data: [90, 100, 85, 110, 120, 95], borderColor: 'blue', fill: false },
      { label: 'CO', data: [400, 405, 410, 415, 420, 425], borderColor: 'red', fill: false },
      { label: 'NO2', data: [20, 22, 18, 21, 19, 20], borderColor: 'orange', fill: false },
    ],
  };

  return (
    <div style={{ width: '500px' }}>
      <h3>Past Years Trend</h3>
      <Line data={chartData} />
    </div>
  );
}

export default PastYearTrendStatic;


