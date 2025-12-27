/**
 * Attack Visualizer Component
 * Charts and graphs for attack detection visualization
 */

import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BarChart3 } from 'lucide-react';
import type { ChartDataPoint } from '../types';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface AttackVisualizerProps {
    fdiaData: ChartDataPoint[];
    mitmData: ChartDataPoint[];
    onCompare?: (type: 'fdia' | 'mitm') => void;
}

const AttackVisualizer: React.FC<AttackVisualizerProps> = ({ fdiaData, mitmData, onCompare }) => {
    // ... chartOptions existing code ...
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                mode: 'index' as const,
                intersect: false,
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleColor: '#f9fafb',
                bodyColor: '#d1d5db',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
                padding: 12,
                displayColors: false,
            },
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                },
                ticks: {
                    color: '#9ca3af',
                    font: {
                        size: 11,
                    },
                },
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                },
                ticks: {
                    color: '#9ca3af',
                    font: {
                        size: 11,
                    },
                },
                beginAtZero: true,
                max: 100,
            },
        },
        interaction: {
            mode: 'nearest' as const,
            axis: 'x' as const,
            intersect: false,
        },
    };

    const fdiaChartData = {
        labels: fdiaData.map(d => new Date(d.timestamp).toLocaleTimeString()),
        datasets: [
            {
                label: 'FDIA Confidence',
                data: fdiaData.map(d => d.value),
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 6,
            },
        ],
    };

    const mitmChartData = {
        labels: mitmData.map(d => new Date(d.timestamp).toLocaleTimeString()),
        datasets: [
            {
                label: 'MITM Confidence',
                data: mitmData.map(d => d.value),
                borderColor: 'rgb(245, 158, 11)',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 6,
            },
        ],
    };

    return (
        <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="text-blue-400" size={24} />
                <h3 className="text-xl font-bold text-white">Detection Analytics</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* FDIA Chart Card */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative group hover:border-red-500/30 transition-colors">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold text-gray-200">FDIA Confidence Trends</h4>
                        <button
                            onClick={() => onCompare?.('fdia')}
                            className="text-xs bg-white/10 hover:bg-red-500 hover:text-white px-3 py-1 rounded-full transition-all flex items-center gap-1 opacity-0 group-hover:opacity-100"
                        >
                            Compare Algorithms ›
                        </button>
                    </div>
                    <div className="h-[250px] w-full">
                        <Line data={fdiaChartData} options={chartOptions} />
                    </div>
                </div>

                {/* MITM Chart Card */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative group hover:border-orange-500/30 transition-colors">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold text-gray-200">MITM Confidence Trends</h4>
                        <button
                            onClick={() => onCompare?.('mitm')}
                            className="text-xs bg-white/10 hover:bg-orange-500 hover:text-white px-3 py-1 rounded-full transition-all flex items-center gap-1 opacity-0 group-hover:opacity-100"
                        >
                            Compare Algorithms ›
                        </button>
                    </div>
                    <div className="h-[250px] w-full">
                        <Line data={mitmChartData} options={chartOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AttackVisualizer;
