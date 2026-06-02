import '@/charts/registerChart';
import { Bar } from 'react-chartjs-2';

export const TypeBarChart = ({ data }) => {
  return <Bar data={data} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
};