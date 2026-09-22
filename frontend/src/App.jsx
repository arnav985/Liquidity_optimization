import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ControlCenterPage from './pages/ControlCenterPage';
import MonitorPage from './pages/MonitorPage';
import ForecastPage from './pages/ForecastPage';
import OptimizationPage from './pages/OptimizationPage';
import ScenarioLabPage from './pages/ScenarioLabPage';
import FundingPage from './pages/FundingPage';
import DecisionHistoryPage from './pages/DecisionHistoryPage';
import RiskPolicyPage from './pages/RiskPolicyPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/control" replace />} />
        <Route path="control" element={<ControlCenterPage />} />
        <Route path="monitor" element={<MonitorPage />} />
        <Route path="forecast" element={<ForecastPage />} />
        <Route path="optimization" element={<OptimizationPage />} />
        <Route path="scenario" element={<ScenarioLabPage />} />
        <Route path="funding" element={<FundingPage />} />
        <Route path="history" element={<DecisionHistoryPage />} />
        <Route path="risk" element={<RiskPolicyPage />} />
        <Route path="*" element={<Navigate to="/control" replace />} />
      </Route>
    </Routes>
  );
}
