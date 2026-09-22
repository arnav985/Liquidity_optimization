import React, { useEffect, useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import { getBranches } from '../services/liquidityService';
import { formatMoney } from '../utils/formatters';

export default function MonitorPage() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBranches = async () => {
    try {
      setLoading(true);
      const res = await getBranches();
      setBranches(res.branches || []);
    } catch (err) {
      console.error('Failed to load branches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  return (
    <div>
      <TopHeader title="Branch Liquidity Monitor" onRefresh={fetchBranches} />

      <DataPanel title="Branch Cash Allocations & Buffers">
        <table>
          <thead>
            <tr>
              <th>Branch</th>
              <th>Cash</th>
              <th>Minimum</th>
              <th>Surplus / Deficit</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((b) => {
              const diff = b.cash - b.minimum;
              const isSafe = diff >= 0;
              return (
                <tr key={b.name}>
                  <td><b>{b.name}</b></td>
                  <td>{formatMoney(b.cash)}</td>
                  <td>{formatMoney(b.minimum)}</td>
                  <td>{formatMoney(diff)}</td>
                  <td>
                    <span className={`pill ${isSafe ? 'safe' : 'deficit'}`}>
                      {isSafe ? 'SAFE' : 'DEFICIT'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </DataPanel>
    </div>
  );
}
