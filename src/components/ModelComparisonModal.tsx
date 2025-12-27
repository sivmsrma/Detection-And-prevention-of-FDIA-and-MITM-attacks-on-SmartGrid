import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { X, Award, BarChart2 } from 'lucide-react';
import { apiService } from '../services/api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

interface ModelComparisonModalProps {
    type: 'fdia' | 'mitm' | null;
    onClose: () => void;
}

const ModelComparisonModal: React.FC<ModelComparisonModalProps> = ({ type, onClose }) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (type) {
            loadComparisonData();
        }
    }, [type]);

    const loadComparisonData = async () => {
        setLoading(true);
        try {
            const result = await apiService.getModelComparison();
            setData(result);
        } catch (error) {
            console.error('Failed to load comparison data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!type) return null;

    const getChartData = () => {
        if (!data || !data[type]) return null;

        const models = data[type];
        const labels = Object.keys(models);
        const accuracy = labels.map(l => models[l].accuracy * 100);
        const f1 = labels.map(l => models[l].f1 * 100);

        return {
            labels,
            datasets: [
                {
                    label: 'Accuracy (%)',
                    data: accuracy,
                    backgroundColor: 'rgba(59, 130, 246, 0.6)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 1,
                },
                {
                    label: 'F1 Score (%)',
                    data: f1,
                    backgroundColor: 'rgba(16, 185, 129, 0.6)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 1,
                },
            ],
        };
    };

    const chartData = getChartData();
    const bestModel = data ? (type === 'fdia' ? data.best_fdia : data.best_mitm) : '';

    // Calculate winner stats for display
    const winnerStats = data && data[type] && bestModel ? data[type][bestModel] : null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#0f172a] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in relative">

                {/* Header */}
                <div className="sticky top-0 z-10 bg-[#0f172a]/95 backdrop-blur-md p-6 border-b border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <BarChart2 className="text-blue-400" size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Algorithm Performance Analysis</h2>
                            <p className="text-sm text-gray-400 uppercase tracking-wider">
                                {type === 'fdia' ? 'FDIA Detection Models' : 'MITM Detection Models'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8">
                    {loading ? (
                        <div className="h-[400px] flex items-center justify-center text-gray-400">
                            <span className="animate-spin text-3xl mr-3">◌</span> Loading Models...
                        </div>
                    ) : !chartData ? (
                        <div className="h-[200px] flex flex-col items-center justify-center text-gray-400 text-center">
                            <p>No model data available.</p>
                            <p className="text-sm">Please run model training first.</p>
                        </div>
                    ) : (
                        <>
                            {/* Winner Banner */}
                            {winnerStats && (
                                <div className="glass-card p-6 bg-gradient-to-r from-emerald-900/20 to-blue-900/20 border-emerald-500/30">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20">
                                            <Award className="text-white" size={32} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">Top Performer: {bestModel}</h3>
                                            <div className="flex gap-4 mt-1 text-sm">
                                                <span className="text-emerald-300">Accuracy: {(winnerStats.accuracy * 100).toFixed(1)}%</span>
                                                <span className="text-blue-300">F1 Score: {(winnerStats.f1 * 100).toFixed(3)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Chart */}
                            <div className="glass-card p-4 h-[400px]">
                                <Bar
                                    data={chartData}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            legend: {
                                                position: 'top' as const,
                                                labels: { color: '#94a3b8' }
                                            },
                                            tooltip: {
                                                mode: 'index',
                                                intersect: false,
                                                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                                borderColor: 'rgba(255,255,255,0.1)',
                                                borderWidth: 1,
                                                titleColor: '#fff',
                                                bodyColor: '#cbd5e1'
                                            }
                                        },
                                        scales: {
                                            y: {
                                                beginAtZero: true,
                                                max: 100,
                                                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                                                ticks: { color: '#94a3b8' }
                                            },
                                            x: {
                                                grid: { display: false },
                                                ticks: { color: '#94a3b8' }
                                            }
                                        }
                                    }}
                                />
                            </div>

                            {/* Detailed Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-400">
                                    <thead className="text-xs text-gray-300 uppercase bg-white/5">
                                        <tr>
                                            <th className="px-6 py-3 rounded-l-lg">Algorithm</th>
                                            <th className="px-6 py-3">Accuracy</th>
                                            <th className="px-6 py-3">F1 Score</th>
                                            <th className="px-6 py-3">Precision</th>
                                            <th className="px-6 py-3 rounded-r-lg">Recall</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {Object.entries(data[type])
                                            .sort(([, a]: any, [, b]: any) => b.accuracy - a.accuracy)
                                            .map(([name, metrics]: [string, any]) => (
                                                <tr key={name} className="hover:bg-white/5 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-white">{name}</td>
                                                    <td className="px-6 py-4">{(metrics.accuracy * 100).toFixed(1)}%</td>
                                                    <td className="px-6 py-4">{(metrics.f1 * 100).toFixed(3)}</td>
                                                    <td className="px-6 py-4">{(metrics.precision * 100).toFixed(1)}%</td>
                                                    <td className="px-6 py-4">{(metrics.recall * 100).toFixed(1)}%</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <style>{`
        .animate-fade-in { animation: fadeIn 0.2s ease-out; }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
        </div>
    );
};

export default ModelComparisonModal;
