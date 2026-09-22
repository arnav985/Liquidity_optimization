import React, { useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import { runOptimization } from '../services/optimizationService';
import { formatMoney } from '../utils/formatters';

export default function ScenarioLabPage() {
  const [withdrawalShock, setWithdrawalShock] = useState(0);
  const [fundingCostChange, setFundingCostChange] = useState(0);
  const [fxShock, setFxShock] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleRunScenario = async () => {
    try {
      setLoading(true);
      const res = await runOptimization({
        withdrawalShock: Number(withdrawalShock),
        fundingCostChange: Number(fundingCostChange),
        fxShock: Number(fxShock),
      });
      setResult(res);
    } catch (err) {
      console.error('Scenario execution failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <TopHeader title="Scenario Lab" />

      <DataPanel title="Stress Testing & What-If Analysis">
        <div className="form-grid">
          <div>
            <label>Withdrawal shock (Cr)</label>
            <input
              type="number"
              value={withdrawalShock}
              onChange={(e) => setWithdrawalShock(e.target.value)}
            />
          </div>
          <div>
            <label>Funding cost change (%)</label>
            <input
              type="number"
              step="0.1"
              value={fundingCostChange}
              onChange={(e) => setFundingCostChange(e.target.value)}
            />
          </div>
          <div>
            <label>FX shock (Cr)</label>
            <input
              type="number"
              value={fxShock}
              onChange={(e) => setFxShock(e.target.value)}
            />
          </div>
        </div>
        <br />
        <button onClick={handleRunScenario} disabled={loading}>
          {loading ? 'Simulating...' : 'Run Scenario'}
        </button>

        {result && (
          <div style={{ marginTop: '20px' }}>
            <div className="pill safe" style={{ display: 'inline-block', marginBottom: '12px' }}>
              Scenario Executed Successfully
            </div>
            <h3>Simulation Results</h3>
            <p><b>Total Transfer Cost:</b> {formatMoney(result.totalTransferCost)}</p>
            <p><b>Recommended Transfers:</b> {result.recommendations?.length || 0}</p>
            <p><b>Breached Policies:</b> {result.evaluatedConstraints?.filter(c => c.status === 'BREACH').length || 0}</p>
          </div>
        )}
      </DataPanel>
    </div>
  );
}
