import React, { useState } from 'react';
import { ShieldAlert, Zap, Radio, Play, Square } from 'lucide-react';
import { apiService } from '../services/api';

interface SimulationControlsProps {
    className?: string;
}

const SimulationControls: React.FC<SimulationControlsProps> = ({ className = '' }) => {
    const [fdiaActive, setFdiaActive] = useState(false);
    const [mitmActive, setMitmActive] = useState(false);
    const [loading, setLoading] = useState<string | null>(null);

    const toggleSimulation = async (type: 'fdia' | 'mitm') => {
        try {
            setLoading(type);
            const newStatus = type === 'fdia' ? !fdiaActive : !mitmActive;

            await apiService.toggleSimulation(type, newStatus);

            if (type === 'fdia') {
                setFdiaActive(newStatus);
            } else {
                setMitmActive(newStatus);
            }
        } catch (error) {
            console.error('Failed to toggle simulation:', error);
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className={`glass-card p-6 ${className}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Header Section: Left Aligned */}
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className={`p-3 rounded-xl border transition-all duration-300 ${fdiaActive || mitmActive
                            ? 'bg-red-500/10 border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                            : 'bg-white/5 border-white/10'
                        }`}>
                        <ShieldAlert className={`${fdiaActive || mitmActive ? 'text-red-400 animate-pulse' : 'text-gray-400'}`} size={28} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white whitespace-nowrap flex items-center gap-3">
                            Threat Simulation
                            {(fdiaActive || mitmActive) && (
                                <span className="flex h-3 w-3 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                </span>
                            )}
                        </h2>
                        <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                            Manual attack injection control
                        </p>
                    </div>
                </div>

                {/* Controls Section: Right Aligned */}
                <div className="flex items-center gap-4 w-full md:w-auto">

                    {/* FDIA Button */}
                    <button
                        onClick={() => toggleSimulation('fdia')}
                        disabled={loading !== null}
                        className={`flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-3 rounded-lg border font-semibold transition-all duration-300 ${fdiaActive
                                ? 'bg-red-500 text-white border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-red-500/50 hover:text-red-400'
                            }`}
                    >
                        {loading === 'fdia' ? (
                            <span className="animate-spin">⌛</span>
                        ) : fdiaActive ? (
                            <>
                                <Square size={18} fill="currentColor" />
                                <span>STOP FDIA</span>
                            </>
                        ) : (
                            <>
                                <Zap size={18} />
                                <span>SIMULATE FDIA</span>
                            </>
                        )}
                    </button>

                    {/* MITM Button */}
                    <button
                        onClick={() => toggleSimulation('mitm')}
                        disabled={loading !== null}
                        className={`flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-3 rounded-lg border font-semibold transition-all duration-300 ${mitmActive
                                ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.4)]'
                                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-orange-500/50 hover:text-orange-400'
                            }`}
                    >
                        {loading === 'mitm' ? (
                            <span className="animate-spin">⌛</span>
                        ) : mitmActive ? (
                            <>
                                <Square size={18} fill="currentColor" />
                                <span>STOP MITM</span>
                            </>
                        ) : (
                            <>
                                <Radio size={18} />
                                <span>SIMULATE MITM</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SimulationControls;
