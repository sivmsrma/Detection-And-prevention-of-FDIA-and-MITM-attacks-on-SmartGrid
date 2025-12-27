/**
 * Main Dashboard Component
 * Orchestrates all monitoring components
 */

import React, { useState, useEffect } from 'react';
import { Shield, Activity, AlertTriangle } from 'lucide-react';
import RealTimeMonitor from './RealTimeMonitor';
import AttackVisualizer from './AttackVisualizer';
import AlertPanel from './AlertPanel';
import SimulationControls from './SimulationControls';
import ModelComparisonModal from './ModelComparisonModal';
import type { Alert, ChartDataPoint, RealtimeData, SystemStats } from '../types';
import { apiService } from '../services/api';

const Dashboard: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [fdiaChartData, setFdiaChartData] = useState<ChartDataPoint[]>([]);
  const [mitmChartData, setMitmChartData] = useState<ChartDataPoint[]>([]);
  const [comparisonType, setComparisonType] = useState<'fdia' | 'mitm' | null>(null);
  const [stats, setStats] = useState<SystemStats>({
    total_requests: 0,
    fdia_detections: 0,
    mitm_detections: 0,
    total_attacks_blocked: 0,
    uptime_start: new Date().toISOString(),
  });

  const maxDataPoints = 20;

  useEffect(() => {
    // Fetch initial stats
    apiService.getStats().then(setStats).catch(console.error);
  }, []);

  const handleNewData = (data: RealtimeData) => {
    // Update chart data
    const timestamp = data.timestamp;

    setFdiaChartData(prev => {
      const newData = [...prev, { timestamp, value: data.fdia_detection.confidence }];
      return newData.slice(-maxDataPoints);
    });

    setMitmChartData(prev => {
      const newData = [...prev, { timestamp, value: data.mitm_detection.confidence }];
      return newData.slice(-maxDataPoints);
    });

    // Update stats
    setStats(data.stats);
  };

  const handleNewAlert = (alert: Alert) => {
    setAlerts(prev => [alert, ...prev].slice(0, 10)); // Keep last 10 alerts
  };

  const handleClearAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const getSystemHealth = () => {
    const recentAlerts = alerts.filter(a =>
      new Date(a.timestamp).getTime() > Date.now() - 60000
    );

    if (recentAlerts.some(a => a.threat_level === 'CRITICAL')) return 'critical';
    if (recentAlerts.some(a => a.threat_level === 'HIGH')) return 'high';
    if (recentAlerts.some(a => a.threat_level === 'MEDIUM')) return 'medium';
    return 'healthy';
  };

  const systemHealth = getSystemHealth();

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-title">
            <Shield size={32} className="header-icon" />
            <div>
              <h1>Smart Grid Security</h1>
              <p className="header-subtitle">FDIA & MITM Attack Detection System</p>
            </div>
          </div>
          <div className="system-status">
            <span className="status-label">System Health:</span>
            <span className={`badge badge-${systemHealth === 'healthy' ? 'success' : 'danger'} ${systemHealth !== 'healthy' ? 'pulse' : ''}`}>
              {systemHealth === 'healthy' ? 'OPERATIONAL' : 'UNDER ATTACK'}
            </span>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Requests</span>
            <span className="stat-value">{stats.total_requests.toLocaleString()}</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}>
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">FDIA Detected</span>
            <span className="stat-value">{stats.fdia_detections.toLocaleString()}</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">MITM Detected</span>
            <span className="stat-value">{stats.mitm_detections.toLocaleString()}</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
            <Shield size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Attacks Blocked</span>
            <span className="stat-value">{stats.total_attacks_blocked.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="main-column">
          <RealTimeMonitor onNewData={handleNewData} onAlert={handleNewAlert} />
          <SimulationControls />
          <AttackVisualizer
            fdiaData={fdiaChartData}
            mitmData={mitmChartData}
            onCompare={(type) => setComparisonType(type)}
          />
        </div>
        <div className="side-column">
          <AlertPanel alerts={alerts} onClearAlert={handleClearAlert} />
        </div>
      </div>

      <ModelComparisonModal
        type={comparisonType}
        onClose={() => setComparisonType(null)}
      />

      <style>{`
        .dashboard {
          min-height: 100vh;
          padding: var(--spacing-xl);
          background: var(--color-bg-primary);
        }
        
        /* Container for centering */
        .dashboard-header,
        .stats-grid,
        .dashboard-content,
        .system-status {
          max-width: 1600px;
          margin-left: auto;
          margin-right: auto;
        }

        .dashboard-header {
          margin-bottom: var(--spacing-xl);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: nowrap; /* Prevent wrapping */
          gap: var(--spacing-lg);
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .header-icon {
          color: var(--color-accent-primary);
        }

        .header-subtitle {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
          margin-top: var(--spacing-xs);
        }

        .system-status {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .status-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-xl);
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-lg);
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .stat-content {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-value {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--color-text-primary);
          font-variant-numeric: tabular-nums;
        }

        .dashboard-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: var(--spacing-xl);
        }

        .main-column {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }

        .side-column {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }

        @media (max-width: 1200px) {
          .dashboard-content {
            grid-template-columns: 1fr;
          }
          .side-column {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          }
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .system-status {
            width: 100%;
            justify-content: space-between;
            margin-top: var(--spacing-md);
            padding-top: var(--spacing-md);
            border-top: 1px solid var(--glass-border);
          }
        }

        @media (max-width: 640px) {
          .dashboard {
            padding: var(--spacing-md);
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
