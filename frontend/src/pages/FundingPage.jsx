import React from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import MetricLine from '../components/MetricLine';

export default function FundingPage() {
  return (
    <div>
      <TopHeader title="Funding & Investments" />

      <div className="grid2">
        <DataPanel title="Funding Sources">
          <MetricLine label="Market Repo" value="₹150.00 Cr" />
          <MetricLine label="Emergency Borrowing" value="₹0.00 Cr" />
          <MetricLine label="Internal Transfer Capacity" value="₹500.00 Cr" />
        </DataPanel>

        <DataPanel title="Investments">
          <MetricLine label="T-Bills" value="₹320.00 Cr" />
          <MetricLine label="Money Market Fund" value="₹180.00 Cr" />
          <MetricLine label="Illustrative Repo Cost" value="6.8%" />
        </DataPanel>
      </div>
    </div>
  );
}
