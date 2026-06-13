import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { burndownData } from '../data/mockData';

export default function BurndownPage() {
  return (
    <div className="page">
      <h1 className="page-title">Burndown Chart</h1>
      <p className="page-subtitle">Ideal vs Actual remaining work (mock data)</p>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={burndownData} margin={{ top: 8, right: 24, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#dfe1e6" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} label={{ value: 'Remaining', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="ideal"
              name="Ideal"
              stroke="#0052cc"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="actual"
              name="Actual"
              stroke="#ff5630"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
