import React, { useEffect, useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import { getForecast } from '../services/forecastService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ForecastPage() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      const res = await getForecast();
      setForecast(res.forecast || []);
    } catch (err) {
      console.error('Failed to fetch forecast:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  const chartData = {
    labels: forecast.map((x) => x.day),
    datasets: [
      {
        label: 'Projected Liquidity',
        data: forecast.map((x) => x.projected),
        borderColor: '#1e5aa8',
        backgroundColor: 'rgba(30, 90, 168, 0.1)',
        tension: 0.25,
        fill: true,
      },
      {
        label: 'Minimum Buffer',
        data: forecast.map((x) => x.minimum),
        borderColor: '#c0392b',
        borderDash: [5, 5],
        tension: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    },
  };

  return (
    <div>
      <TopHeader title="Cash Flow Forecast" onRefresh={fetchForecast} />

      <DataPanel title="14-Day Liquidity Forecast">
        <div className="chart-container">
          {forecast.length > 0 ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <div className="muted">Loading forecast chart...</div>
          )}
        </div>
      </DataPanel>
    </div>
  );
}
