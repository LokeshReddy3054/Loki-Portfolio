import React, { useState, useEffect } from 'react';
import { motion, useTime, useTransform } from 'framer-motion';
import { FaLocationArrow, FaSatellite, FaServer, FaMobileAlt } from 'react-icons/fa';

const LiveTrackingPro = () => {
    const time = useTime();
    // Loop the animation every 10 seconds (10000ms)
    const rotate = useTransform(time, [0, 10000], [0, 360], { clamp: false });
    const pulse = useTransform(time, [0, 1000, 2000], [0.5, 1, 0.5], { clamp: false });

    // Simulated Real-time Data
    const [stats, setStats] = useState({ speed: 0, lat: 14.44, lng: 79.98, packets: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                speed: Math.floor(Math.random() * 40) + 20, // 20-60 km/h
                lat: 14.44 + (Math.random() * 0.01 - 0.005),
                lng: 79.98 + (Math.random() * 0.01 - 0.005),
                packets: prev.packets + Math.floor(Math.random() * 5)
            }));
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 bg-[#050505] text-white overflow-hidden relative border-y border-white/5">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    {/* Left: Command HUD */}
                    <div className="w-full md:w-1/3 space-y-8">
                        <div>
                            <h2 className="font-statement text-5xl md:text-6xl text-white mb-2">
                                LIVE <span className="text-[#ff4d00]">TRACKING</span>
                            </h2>
                            <p className="font-tech text-gray-500 text-sm tracking-widest uppercase">
                // System Status: ONLINE<br />
                // Protocol: WebSocket Secure
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#111] border border-white/10 p-4 rounded-xl">
                                <div className="text-gray-500 text-xs font-tech mb-1">VELOCITY</div>
                                <div className="text-2xl font-statement text-[#ff4d00]">{stats.speed} <span className="text-sm text-gray-400">KM/H</span></div>
                            </div>
                            <div className="bg-[#111] border border-white/10 p-4 rounded-xl">
                                <div className="text-gray-500 text-xs font-tech mb-1">LATENCY</div>
                                <div className="text-2xl font-statement text-green-500">12 <span className="text-sm text-gray-400">MS</span></div>
                            </div>
                            <div className="bg-[#111] border border-white/10 p-4 rounded-xl col-span-2">
                                <div className="text-gray-500 text-xs font-tech mb-1">COORDINATES</div>
                                <div className="text-xl font-code text-white/80">
                                    {stats.lat.toFixed(4)} N, {stats.lng.toFixed(4)} E
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-tech text-gray-500">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                SERVER
                            </div>
                            <div className="w-16 h-[1px] bg-white/10" />
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-[#ff4d00] rounded-full animate-pulse" />
                                DRIVER
                            </div>
                            <div className="w-16 h-[1px] bg-white/10" />
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                                CLIENT
                            </div>
                        </div>
                    </div>

                    {/* Right: The Map Visualization */}
                    <div className="w-full md:w-2/3 aspect-video bg-[#0a0a0a] rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
                        {/* Radar Scan Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff4d00]/5 to-transparent w-[50%] h-full -skew-x-12 animate-[scan_4s_linear_infinite]" />

                        {/* Map Roads (SVG) */}
                        <svg className="w-full h-full absolute inset-0 opacity-20" viewBox="0 0 800 450">
                            {/* Grid Roads */}
                            <path d="M100 0 V450 M300 0 V450 M500 0 V450 M700 0 V450" stroke="white" strokeWidth="2" />
                            <path d="M0 100 H800 M0 300 H800" stroke="white" strokeWidth="2" />

                            {/* The Active Path */}
                            <motion.path
                                d="M100 100 L300 100 L300 300 L500 300 L500 100 L700 100 L700 350"
                                fill="none"
                                stroke="#ff4d00"
                                strokeWidth="4"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            />
                        </svg>

                        {/* Moving Agent */}
                        <motion.div
                            className="absolute w-8 h-8 z-20 text-[#ff4d00] drop-shadow-[0_0_10px_#ff4d00]"
                            animate={{
                                offsetDistance: ["0%", "100%"],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            style={{
                                offsetPath: 'path("M100 100 L300 100 L300 300 L500 300 L500 100 L700 100 L700 350")',
                                offsetRotate: "auto"
                            }}
                        >
                            <FaLocationArrow className="w-full h-full transform -rotate-45" />
                        </motion.div>

                        {/* Map Markers */}
                        <div className="absolute top-[90px] left-[90px] w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6] z-10" title="Start" />
                        <div className="absolute top-[340px] left-[690px] w-4 h-4 bg-green-500 rounded-full shadow-[0_0_15px_#22c55e] z-10" title="End" />

                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveTrackingPro;
