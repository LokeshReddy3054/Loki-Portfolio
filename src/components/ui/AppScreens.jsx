import React from 'react';
import { FaMapMarkerAlt, FaMotorcycle, FaWallet, FaUser, FaShoppingBag, FaChartLine, FaBox } from 'react-icons/fa';

export const DeliveryScreen = () => {
    return (
        <div className="w-full h-full bg-[#121212] relative flex flex-col font-sans overflow-hidden">
            {/* Dark Map Background */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:20px_20px]" />
                {/* Simulated Roads */}
                <div className="absolute top-0 left-1/3 w-8 h-full bg-[#222] transform -skew-x-12 border-x border-[#333]" />
                <div className="absolute top-1/2 left-0 w-full h-8 bg-[#222] transform -skew-y-6 border-y border-[#333]" />
            </div>

            {/* Route Line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M120 -50 L150 250 L300 300" stroke="#0aff0a" strokeWidth="4" fill="none" strokeDasharray="10 5" className="animate-pulse" />
            </svg>

            {/* Driver Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] z-10 animate-bounce">
                <FaMotorcycle className="text-black text-xl" />
            </div>

            {/* UI Overlay */}
            <div className="mt-auto m-4 bg-[#1e1e1e] p-4 rounded-2xl border border-white/10 shadow-2xl relative z-20">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-white font-bold text-lg">Arriving in 5 min</h3>
                        <p className="text-gray-400 text-xs">Your order is on the way</p>
                    </div>
                    <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">
                        ON TIME
                    </div>
                </div>

                {/* Driver Profile */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400">
                        <FaUser size={14} />
                    </div>
                    <div className="flex-1">
                        <div className="h-2 w-24 bg-gray-700 rounded mb-1" />
                        <div className="h-2 w-16 bg-gray-800 rounded" />
                    </div>
                    <div className="h-8 w-8 bg-[#ff4d00] rounded-full flex items-center justify-center text-white">
                        <FaMotorcycle size={12} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BusinessScreen = () => {
    return (
        <div className="w-full h-full bg-[#050505] flex flex-col p-6 font-sans text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-8 pt-8">
                <div>
                    <h2 className="font-bold text-xl">Dashboard</h2>
                    <p className="text-gray-500 text-xs">Welcome back, Merchant</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-800" />
            </div>

            {/* Total Revenue Card */}
            <div className="bg-gradient-to-br from-[#1e1e1e] to-black border border-white/10 p-5 rounded-2xl mb-6 shadow-2xl">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                    <FaChartLine /> TOTAL REVENUE
                </div>
                <div className="text-3xl font-bold mb-1">$24,500.80</div>
                <div className="text-green-500 text-xs font-bold">+12.5% vs last week</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#111] p-4 rounded-xl border border-white/5">
                    <div className="text-gray-500 text-xs mb-1">ORDERS</div>
                    <div className="text-xl font-bold">1,284</div>
                </div>
                <div className="bg-[#111] p-4 rounded-xl border border-white/5">
                    <div className="text-gray-500 text-xs mb-1">VISITS</div>
                    <div className="text-xl font-bold">8.5k</div>
                </div>
            </div>

            {/* Recent Activity (Bar Chart Simulation) */}
            <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-400 mb-4">ANALYTICS</h3>
                <div className="flex items-end justify-between h-24 gap-2">
                    {[40, 70, 30, 85, 50, 60, 90].map((h, i) => (
                        <div key={i} className="bg-[#ff4d00]" style={{ width: '100%', height: `${h}%`, borderRadius: '4px', opacity: 0.8 }} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export const EcommerceScreen = () => {
    return (
        <div className="w-full h-full bg-white text-black flex flex-col font-sans relative overflow-hidden">
            {/* Header with Wallet */}
            <div className="bg-[#050505] text-white p-6 pb-12 rounded-b-[2rem] shadow-xl z-10">
                <div className="flex justify-between items-center mb-6 pt-4">
                    <FaShoppingBag className="text-white text-xl" />
                    <FaUser className="text-gray-400" />
                </div>

                <div className="bg-gradient-to-r from-[#ff4d00] to-[#ff8800] p-4 rounded-xl shadow-lg transform scale-105">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
                                <FaWallet className="text-white text-sm" />
                            </div>
                            <span className="text-xs font-bold text-white/90">MY WALLET</span>
                        </div>
                        <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded text-white font-bold">ACTIVE</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">$4,250.00</div>
                    <div className="text-[10px] text-white/80">Available Balance</div>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-4 p-6 overflow-x-hidden">
                {['All', 'Shoes', 'Hoodies', 'Watch'].map((cat, i) => (
                    <div key={i} className={`px-4 py-1.5 rounded-full text-xs font-bold ${i === 0 ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {cat}
                    </div>
                ))}
            </div>

            {/* Product Grid */}
            <div className="px-6 grid grid-cols-2 gap-4 pb-20">
                {[1, 2].map((i) => (
                    <div key={i} className="bg-gray-50 rounded-2xl p-3 relative group">
                        <div className="bg-gray-200 aspect-square rounded-xl mb-3 relative overflow-hidden">
                            {/* Placeholder Shoe */}
                            <div className="absolute inset-0 bg-gray-300" />
                        </div>
                        <div className="h-3 w-3/4 bg-gray-200 rounded mb-2" />
                        <div className="h-3 w-1/2 bg-black/80 rounded" />

                        <div className="absolute bottom-3 right-3 h-6 w-6 bg-black rounded-full flex items-center justify-center text-white text-xs shadow-lg">
                            +
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Nav */}
            <div className="mt-auto bg-white border-t p-4 flex justify-around text-gray-300">
                <FaMapMarkerAlt /> <FaBox className="text-black" /> <FaUser />
            </div>
        </div>
    );
};
