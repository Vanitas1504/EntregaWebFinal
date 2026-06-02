import '@/charts/registerChart';
import { Line } from 'react-chartjs-2';

export const MonthlyLineChart = ({ data }) => {
  return <Line data={data} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />;
};