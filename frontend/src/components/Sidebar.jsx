import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserProfileHeader } from '../auth/ClerkAuthProvider';
import { 
  LayoutDashboard, 
  Activity, 
  TrendingUp, 
  Cpu, 
  SlidersHorizontal, 
  Landmark, 
  History, 
  ShieldAlert 
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/control', label: 'Liquidity Control Center', icon: LayoutDashboard },
  { path: '/monitor', label: 'Liquidity Monitor', icon: Activity },
  { path: '/forecast', label: 'Cash Flow Forecast', icon: TrendingUp },
  { path: '/optimization', label: 'Optimization Center', icon: Cpu },
  { path: '/scenario', label: 'Scenario Lab', icon: SlidersHorizontal },
  { path: '/funding', label: 'Funding & Investments', icon: Landmark },
  { path: '/history', label: 'Decision History', icon: History },
  { path: '/risk', label: 'Risk & Policy', icon: ShieldAlert },
];

export default function Sidebar() {
  return (
    <aside>
      <div className="logo">LIQUIDEX</div>
      <div className="subtitle">Treasury Decision Platform</div>
      
      <div className="nav-group">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="user-profile-section">
        <UserProfileHeader />
      </div>
    </aside>
  );
}
