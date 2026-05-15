import React from 'react';
import { Award, Target, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="page-wrapper container animate-fade-in">
      <h1 className="mb-4">Voter Dashboard</h1>
      
      <div className="grid-3 mb-4">
        <div className="glass-panel flex items-center gap-4">
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Award size={32} color="#3b82f6" />
          </div>
          <div>
            <p className="mb-0 text-secondary">TRUTH Balance</p>
            <h2 className="mb-0">1,250.00</h2>
          </div>
        </div>
        
        <div className="glass-panel flex items-center gap-4">
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Target size={32} color="#10b981" />
          </div>
          <div>
            <p className="mb-0 text-secondary">Reputation Score</p>
            <h2 className="mb-0">94 / 100</h2>
          </div>
        </div>
        
        <div className="glass-panel flex items-center gap-4">
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <AlertTriangle size={32} color="#ef4444" />
          </div>
          <div>
            <p className="mb-0 text-secondary">Total Slashed</p>
            <h2 className="mb-0">50.00</h2>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h2 className="mb-3">Recent Voting History</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '1rem 0' }}>News Item</th>
              <th style={{ padding: '1rem 0' }}>Your Vote</th>
              <th style={{ padding: '1rem 0' }}>Result</th>
              <th style={{ padding: '1rem 0' }}>Reward/Slash</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '1rem 0' }}>#3 Ocean Cleanup Project...</td>
              <td style={{ padding: '1rem 0' }} className="text-success">True</td>
              <td style={{ padding: '1rem 0' }}><span className="badge badge-true">TRUE</span></td>
              <td style={{ padding: '1rem 0' }} className="text-success">+15 TRUTH</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '1rem 0' }}>#2 New Quantum Computer...</td>
              <td style={{ padding: '1rem 0' }} className="text-success">True</td>
              <td style={{ padding: '1rem 0' }}><span className="badge badge-fake">FAKE</span></td>
              <td style={{ padding: '1rem 0' }} className="text-danger">-50 TRUTH</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
