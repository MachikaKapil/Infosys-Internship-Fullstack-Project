import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Legend, Tooltip } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Legend, Tooltip);

function PredictionBreakdown() {
  const chartData = {
    labels: ['Now', '1 Year', '5 Years'],
    datasets: [
      {
        label: 'Predicted AQI',
        data: [180, 160, 140],
        backgroundColor: ['#ff6666', '#ff9966', '#ffcc66'],
      },
    ],
  };

  return (
    <div style={{ width: '400px' }}>
      <h3>Prediction Breakdown (AQI)</h3>
      <Bar data={chartData} />
    </div>
  );
}

export default PredictionBreakdown;

