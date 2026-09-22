import React, { useEffect, useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import { runOptimization } from '../services/optimizationService';
import { formatMoney } from '../utils/formatters';

export default function OptimizationPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleExecute = async () => {
    try {
      setLoading(true);
      const res = await runOptimization();
      setResult(res);
    } catch (err) {
      console.error('Optimization execution failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleExecute();
  }, []);

  return (
    <div>
      <TopHeader title="Optimization Center" onRefresh={handleExecute} />

      <DataPanel
        title="Optimization Model Execution"
        subtitle={result ? `Execution Mode: ${result.mode}` : 'Not executed'}
        action={
          <button onClick={handleExecute} disabled={loading}>
            {loading ? 'Running...' : 'Execute Model'}
          </button>
        }
      >
        <p className="muted">
          The Spring Boot backend delegates optimization to the isolated <code>OptimizationService</code> abstraction.
          Currently operating in <code>LOCAL_DEMO</code> mode.
        </p>

        {result && (
          <>
            <h3>Transfer Recommendations</h3>
            {result.recommendations && result.recommendations.length > 0 ? (
              result.recommendations.map((r, idx) => (
                <div key={idx} className="recommendation">
                  <b>{r.from} → {r.to}</b>
                  <br />
                  Amount: <b>{formatMoney(r.amount)}</b> | Cost: {formatMoney(r.cost)}
                  <br />
                  <span className="muted">{r.reason}</span>
                </div>
              ))
            ) : (
              <p>No transfers required.</p>
            )}

            <p style={{ marginTop: '12px' }}>
              <b>Total Transfer Cost:</b> {formatMoney(result.totalTransferCost || 0)}
            </p>

            <h3>Constraint Evaluation</h3>
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Constraint Name</th>
                  <th>Value</th>
                  <th>Limit</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(result.evaluatedConstraints || []).map((c) => (
                  <tr key={c.code}>
                    <td>{c.code}</td>
                    <td>{c.name}</td>
                    <td>{c.sampleValue}</td>
                    <td>{c.operator} {c.limit} {c.unit || ''}</td>
                    <td>
                      <span className={`pill ${c.status === 'PASS' ? 'pass' : 'breach'}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </DataPanel>
    </div>
  );
}
