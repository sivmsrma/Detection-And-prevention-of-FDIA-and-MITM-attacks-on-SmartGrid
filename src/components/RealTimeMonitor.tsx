/**
 * Real-time Monitor Component
 * Displays live grid and network data with detection status
 */

import React, { useEffect, useState } from 'react';
import { Activity, Wifi, Zap, TrendingUp } from 'lucide-react';
import type { RealtimeData } from '../types';
import { WebSocketService } from '../services/api';

interface RealTimeMonitorProps {
    onNewData?: (data: RealtimeData) => void;
    onAlert?: (alert: any) => void;
}

const RealTimeMonitor: React.FC<RealTimeMonitorProps> = ({ onNewData, onAlert }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [latestData, setLatestData] = useState<RealtimeData | null>(null);
    const [wsService] = useState(() => new WebSocketService());

    useEffect(() => {
        wsService.connect(
            (data: RealtimeData) => {
                setIsConnected(true);
                setLatestData(data);

                if (onNewData) {
                    onNewData(data);
                }

                // Check for attacks and trigger alerts
                if (data.fdia_detection.is_attack && onAlert) {
                    onAlert({
                        id: `fdia-${Date.now()}`,
                        type: 'FDIA',
                        threat_level: data.fdia_detection.threat_level,
                        message: `Anomalous grid measurements detected. Voltage: ${data.grid_data.voltage.toFixed(2)}V`,
                        timestamp: data.timestamp,
                        confidence: data.fdia_detection.confidence,
                    });
                }

                if (data.mitm_detection.is_attack && onAlert) {
                    onAlert({
                        id: `mitm-${Date.now()}`,
                        type: 'MITM',
                        threat_level: data.mitm_detection.threat_level,
                        message: `Suspicious network traffic detected. RTT: ${data.traffic_data.rtt.toFixed(2)}ms`,
                        timestamp: data.timestamp,
                        confidence: data.mitm_detection.confidence,
                    });
                }
            },
            () => {
                setIsConnected(false);
            }
        );

        return () => {
            wsService.disconnect();
        };
    }, [wsService, onNewData, onAlert]);

    if (!latestData) {
        return (
            <div className="glass-card">
                <div className="flex items-center justify-center p-xl">
                    <div className="spinner"></div>
                    <p className="ml-md text-muted">Connecting to monitoring service...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card">
            <div className="flex items-center justify-between mb-lg">
                <h3>Real-time Monitoring</h3>
                <div className="flex items-center gap-sm">
                    <span className={`status-indicator ${isConnected ? 'status-success pulse' : 'status-danger'}`}></span>
                    <span className="text-sm text-muted">{isConnected ? 'Live' : 'Disconnected'}</span>
                </div>
            </div>

            <div className="grid grid-2 gap-lg">
                {/* Grid Measurements */}
                <div className="monitor-section">
                    <div className="section-header">
                        <Zap size={20} />
                        <h4>Grid Measurements</h4>
                    </div>
                    <div className="metrics-grid">
                        <div className="metric-item">
                            <span className="metric-label">Voltage</span>
                            <span className="metric-value">{latestData.grid_data.voltage.toFixed(2)} V</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Current</span>
                            <span className="metric-value">{latestData.grid_data.current.toFixed(2)} A</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Power</span>
                            <span className="metric-value">{latestData.grid_data.power.toFixed(2)} W</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Frequency</span>
                            <span className="metric-value">{latestData.grid_data.frequency.toFixed(2)} Hz</span>
                        </div>
                    </div>
                    <div className="detection-status">
                        <span className="status-label">FDIA Status:</span>
                        {latestData.fdia_detection.is_attack ? (
                            <span className="badge badge-danger glow">
                                {latestData.fdia_detection.threat_level} THREAT
                            </span>
                        ) : (
                            <span className="badge badge-success">SECURE</span>
                        )}
                    </div>
                </div>

                {/* Network Traffic */}
                <div className="monitor-section">
                    <div className="section-header">
                        <Wifi size={20} />
                        <h4>Network Traffic</h4>
                    </div>
                    <div className="metrics-grid">
                        <div className="metric-item">
                            <span className="metric-label">Packet Size</span>
                            <span className="metric-value">{latestData.traffic_data.packet_size.toFixed(0)} B</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Packets/sec</span>
                            <span className="metric-value">{latestData.traffic_data.packets_per_sec.toFixed(0)}</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">RTT</span>
                            <span className="metric-value">{latestData.traffic_data.rtt.toFixed(2)} ms</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Throughput</span>
                            <span className="metric-value">
                                {(latestData.traffic_data.bytes_transferred / 1024).toFixed(1)} KB/s
                            </span>
                        </div>
                    </div>
                    <div className="detection-status">
                        <span className="status-label">MITM Status:</span>
                        {latestData.mitm_detection.is_attack ? (
                            <span className="badge badge-danger glow">
                                {latestData.mitm_detection.threat_level} THREAT
                            </span>
                        ) : (
                            <span className="badge badge-success">SECURE</span>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        .monitor-section {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--spacing-lg);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
          color: var(--color-accent-primary);
        }

        .section-header h4 {
          font-size: var(--font-size-lg);
          margin: 0;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
        }

        .metric-item {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .metric-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .metric-value {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--color-text-primary);
          font-variant-numeric: tabular-nums;
        }

        .detection-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }

        .status-label {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-secondary);
        }

        @media (max-width: 768px) {
          .metrics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
};

export default RealTimeMonitor;
