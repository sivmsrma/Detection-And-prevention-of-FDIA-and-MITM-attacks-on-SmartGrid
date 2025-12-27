/**
 * API Service Layer
 * Handles all backend communication
 */

import axios from 'axios';
import type { GridMeasurement, NetworkTraffic, DetectionResult, SystemStats } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const apiService = {
    /**
     * Detect FDIA attack in grid measurement
     */
    async detectFDIA(measurement: GridMeasurement): Promise<DetectionResult> {
        const response = await api.post('/api/detect/fdia', measurement);
        return response.data;
    },

    /**
     * Detect MITM attack in network traffic
     */
    async detectMITM(traffic: NetworkTraffic): Promise<DetectionResult> {
        const response = await api.post('/api/detect/mitm', traffic);
        return response.data;
    },

    /**
     * Get system statistics
     */
    async getStats(): Promise<SystemStats> {
        const response = await api.get('/api/stats');
        return response.data;
    },

    /**
     * Generate sample grid measurement
     */
    async generateGridSample(): Promise<GridMeasurement> {
        const response = await api.get('/api/generate/grid');
        return response.data;
    },

    async generateTrafficSample(): Promise<NetworkTraffic> {
        const response = await api.get('/api/generate/traffic');
        return response.data;
    },

    /**
     * Toggle attack simulation
     */
    async toggleSimulation(type: 'fdia' | 'mitm', active: boolean): Promise<any> {
        const response = await api.post('/api/simulate/attack', { type, active });
        return response.data;
    },

    /**
     * Get model comparison results
     */
    async getModelComparison(): Promise<any> {
        const response = await api.get('/api/models/comparison');
        return response.data;
    },
};

/**
 * WebSocket Service for real-time monitoring
 */
export class WebSocketService {
    private ws: WebSocket | null = null;
    private reconnectAttempts = 0;
    private maxReconnectAttempts = 5;
    private reconnectDelay = 3000;

    connect(onMessage: (data: any) => void, onError?: (error: Event) => void) {
        const wsUrl = 'ws://localhost:8000/ws/monitor';

        this.ws = new WebSocket(wsUrl);

        this.ws.onopen = () => {
            console.log('WebSocket connected');
            this.reconnectAttempts = 0;
        };

        this.ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                onMessage(data);
            } catch (error) {
                console.error('Failed to parse WebSocket message:', error);
            }
        };

        this.ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            if (onError) {
                onError(error);
            }
        };

        this.ws.onclose = () => {
            console.log('WebSocket disconnected');
            this.attemptReconnect(onMessage, onError);
        };
    }

    private attemptReconnect(onMessage: (data: any) => void, onError?: (error: Event) => void) {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);

            setTimeout(() => {
                this.connect(onMessage, onError);
            }, this.reconnectDelay);
        } else {
            console.error('Max reconnection attempts reached');
        }
    }

    disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }

    isConnected(): boolean {
        return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
    }
}

export default apiService;
