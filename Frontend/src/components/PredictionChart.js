import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Legend, Tooltip } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Legend, Tooltip);

function PredictionChart({ predictions }) {
  const chartData = {
    labels: ['Now', '1 Year', '5 Years'],
    datasets: [
      {
        label: 'Predicted AQI',
        data: predictions,
        backgroundColor: ['#ff6666', '#ff9966', '#ffcc66'],
      },
    ],
  };

  return <Bar data={chartData} />;
}

export default PredictionChart;

