import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../components/TopHeader';
import KpiCard from '../components/KpiCard';
import DataPanel from '../components/DataPanel';
import MetricLine from '../components/MetricLine';
import { getSummary, getBranches } from '../services/liquidityService';
import { formatMoney } from '../utils/formatters';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ControlCenterPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [sumRes, branchRes] = await Promise.all([getSummary(), getBranches()]);
      setSummary(sumRes);
      setBranches(branchRes.branches || []);
    } catch (err) {
      console.error('Failed to load control center data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const chartData = {
    labels: branches.map((b) => b.name),
    datasets: [
      {
        label: 'Cash',
        data: branches.map((b) => b.cash),
        backgroundColor: '#1e5aa8',
      },
      {
        label: 'Minimum',
        data: branches.map((b) => b.minimum),
        backgroundColor: '#d8e0ea',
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
      <TopHeader
        title="Liquidity Control Center"
        onRefresh={fetchData}
        onRunOptimization={() => navigate('/optimization')}
      />

      <div className="cards">
        <KpiCard label="Total Cash" value={formatMoney(summary?.totalCash)} />
        <KpiCard label="Required Liquidity" value={formatMoney(summary?.totalMinimumLiquidity)} />
        <KpiCard label="Projected Surplus" value={formatMoney(summary?.projectedSurplus)} />
        <KpiCard label="Policy Breaches" value={summary?.breaches ?? '—'} />
      </div>

      <div className="grid2">
        <DataPanel title="Liquidity Snapshot">
          <div className="chart-container">
            {branches.length > 0 ? (
              <Bar data={chartData} options={chartOptions} />
            ) : (
              <div className="muted">Loading chart data...</div>
            )}
          </div>
        </DataPanel>

        <DataPanel title="System Summary">
          <MetricLine label="Active constraints" value={summary?.activeConstraints ?? '—'} />
          <MetricLine label="Open alerts" value={summary?.alerts ?? '—'} />
          <MetricLine label="Backend Stack" value="Spring Boot 3 + MongoDB" />
          <MetricLine label="Optimization Engine" value="Isolated Interface (Local Demo)" />
        </DataPanel>
      </div>
    </div>
  );
}
