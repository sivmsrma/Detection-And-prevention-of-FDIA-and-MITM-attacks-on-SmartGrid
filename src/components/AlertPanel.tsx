/**
 * Alert Panel Component
 * Displays real-time security alerts
 */

import React from 'react';
import { AlertTriangle, Shield, XCircle } from 'lucide-react';
import type { Alert } from '../types';

interface AlertPanelProps {
    alerts: Alert[];
    onClearAlert?: (id: string) => void;
}

const AlertPanel: React.FC<AlertPanelProps> = ({ alerts, onClearAlert }) => {
    const getAlertIcon = (threatLevel: string) => {
        switch (threatLevel) {
            case 'CRITICAL':
            case 'HIGH':
                return <XCircle size={20} />;
            case 'MEDIUM':
                return <AlertTriangle size={20} />;
            default:
                return <Shield size={20} />;
        }
    };

    const getAlertClass = (threatLevel: string) => {
        switch (threatLevel) {
            case 'CRITICAL':
            case 'HIGH':
                return 'alert-danger';
            case 'MEDIUM':
                return 'alert-warning';
            default:
                return 'alert-info';
        }
    };

    return (
        <div className="glass-card">
            <div className="flex items-center justify-between mb-lg">
                <h3>Security Alerts</h3>
                <span className="badge badge-danger">{alerts.length} Active</span>
            </div>

            <div className="alerts-container">
                {alerts.length === 0 ? (
                    <div className="text-center p-xl text-muted">
                        <Shield size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                        <p>No active alerts. System is secure.</p>
                    </div>
                ) : (
                    <div className="alerts-list">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className={`alert-item ${getAlertClass(alert.threat_level)} slide-in`}
                            >
                                <div className="alert-icon">
                                    {getAlertIcon(alert.threat_level)}
                                </div>
                                <div className="alert-content">
                                    <div className="alert-header">
                                        <span className="alert-type">{alert.type} Attack</span>
                                        <span className={`badge badge-${alert.threat_level.toLowerCase()}`}>
                                            {alert.threat_level}
                                        </span>
                                    </div>
                                    <p className="alert-message">{alert.message}</p>
                                    <div className="alert-footer">
                                        <span className="alert-time">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                                        <span className="alert-confidence">Confidence: {alert.confidence.toFixed(1)}%</span>
                                    </div>
                                </div>
                                {onClearAlert && (
                                    <button
                                        className="alert-close"
                                        onClick={() => onClearAlert(alert.id)}
                                        aria-label="Clear alert"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
        .alerts-container {
          max-height: 500px;
          overflow-y: auto;
        }

        .alerts-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .alert-item {
          display: flex;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          border: 1px solid;
          position: relative;
          transition: all var(--transition-base);
        }

        .alert-item:hover {
          transform: translateX(4px);
        }

        .alert-danger {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.3);
        }

        .alert-warning {
          background: rgba(245, 158, 11, 0.1);
          border-color: rgba(245, 158, 11, 0.3);
        }

        .alert-info {
          background: rgba(59, 130, 246, 0.1);
          border-color: rgba(59, 130, 246, 0.3);
        }

        .alert-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.1);
        }

        .alert-content {
          flex: 1;
        }

        .alert-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--spacing-xs);
        }

        .alert-type {
          font-weight: 600;
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
        }

        .alert-message {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin-bottom: var(--spacing-sm);
        }

        .alert-footer {
          display: flex;
          justify-content: space-between;
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
        }

        .alert-close {
          position: absolute;
          top: var(--spacing-sm);
          right: var(--spacing-sm);
          background: none;
          border: none;
          color: var(--color-text-muted);
          font-size: 24px;
          cursor: pointer;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .alert-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--color-text-primary);
        }
      `}</style>
        </div>
    );
};

export default AlertPanel;
