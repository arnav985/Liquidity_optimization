import React, { useEffect, useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import { getDecisionHistory } from '../services/decisionHistoryService';
import { formatMoney } from '../utils/formatters';

export default function DecisionHistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await getDecisionHistory();
      setHistory(res.history || []);
    } catch (err) {
      console.error('Failed to fetch decision history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div>
      <TopHeader title="Decision History" onRefresh={fetchHistory} />

      <DataPanel title="Optimization Run History" subtitle="Persisted in MongoDB / Backend memory">
        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Mode</th>
              <th>Transfers</th>
              <th>Total Cost</th>
              <th>Scenario</th>
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? (
              history.map((h, idx) => (
                <tr key={h.id || idx}>
                  <td>{h.timestamp}</td>
                  <td><b>{h.mode}</b></td>
                  <td>{h.transfersCount}</td>
                  <td>{formatMoney(h.totalTransferCost)}</td>
                  <td><span className="muted">{h.scenarioDescription || 'Normal'}</span></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="muted" style={{ textAlign: 'center' }}>
                  No optimization runs recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </DataPanel>
    </div>
  );
}
