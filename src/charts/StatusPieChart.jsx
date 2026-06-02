import '@/charts/registerChart';
import { Pie } from 'react-chartjs-2';

export const StatusPieChart = ({ data }) => {
  return <Pie data={data} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />;
};