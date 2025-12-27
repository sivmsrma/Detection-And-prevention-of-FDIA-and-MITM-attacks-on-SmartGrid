/**
 * TypeScript Type Definitions
 */

export interface GridMeasurement {
    voltage: number;
    current: number;
    power: number;
    frequency: number;
    phase_angle: number;
    timestamp?: number;
}

export interface NetworkTraffic {
    packet_size: number;
    inter_arrival_time: number;
    packets_per_sec: number;
    protocol: number;
    connection_duration: number;
    bytes_transferred: number;
    rtt: number;
}

export interface DetectionResult {
    is_attack: boolean;
    confidence: number;
    threat_level: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface FDIADetection extends DetectionResult {
    attack_type: 'FDIA';
}

export interface MITMDetection extends DetectionResult {
    attack_type: 'MITM';
}

export interface SystemStats {
    total_requests: number;
    fdia_detections: number;
    mitm_detections: number;
    total_attacks_blocked: number;
    uptime_start: string;
    current_time?: string;
}

export interface RealtimeData {
    timestamp: string;
    grid_data: GridMeasurement;
    traffic_data: NetworkTraffic;
    fdia_detection: DetectionResult;
    mitm_detection: DetectionResult;
    stats: SystemStats;
}

export interface Alert {
    id: string;
    type: 'FDIA' | 'MITM';
    threat_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    message: string;
    timestamp: string;
    confidence: number;
}

export interface ChartDataPoint {
    timestamp: string;
    value: number;
}
