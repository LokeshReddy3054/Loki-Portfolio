import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

const GlitchText = ({ text }) => {
    return (
        <div className="relative inline-block group">
            <span className="relative z-10">{text}</span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyan-500 opacity-0 group-hover:opacity-70 animate-pulse translate-x-[2px]">
                {text}
            </span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-purple-500 opacity-0 group-hover:opacity-70 animate-pulse translate-x-[-2px]">
                {text}
            </span>
        </div>
    );
};

const FuturisticHero = () => {
    const { personalInfo } = portfolioData;

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
            <div className="max-w-4xl w-full">
                {/* Small overhead text */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-code text-cyan-500 text-sm mb-4 tracking-widest pl-1"
                >
          // INITIALIZING INTERFACE...
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    HELLO, I AM <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 glitch-hover cursor-default">
                        {personalInfo.name.toUpperCase()}
                    </span>
                </motion.h1>

                {/* Role & Description */}
                <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <h2 className="font-code text-xl md:text-2xl text-gray-300 mb-6 border-l-2 border-purple-500 pl-4">
                            <GlitchText text="Full Stack Mobile Developer" /> <br />
                            <span className="text-sm text-gray-500 mt-2 block">Specialized in Flutter, Go & High-Performance Systems</span>
                        </h2>

                        <p className="text-gray-400 leading-relaxed max-w-xl mb-8 font-body text-lg">
                            {personalInfo.summary}
                        </p>

                        <div className="flex gap-4">
                            <button className="px-8 py-3 bg-cyan-500/10 border border-cyan-500 text-cyan-500 font-code text-sm hover:bg-cyan-500 hover:text-black transition-all duration-300 tracking-wider group">
                                <span className="mr-2 group-hover:mr-4 transition-all">&gt;</span>
                                INITIATE_CONTACT
                            </button>
                            <button className="px-8 py-3 border border-gray-700 text-gray-400 font-code text-sm hover:border-white hover:text-white transition-all duration-300 tracking-wider">
                                VIEW_LOGS
                            </button>
                        </div>
                    </motion.div>

                    {/* Decorative Radar/Circle */}
                    <motion.div
                        initial={{ opacity: 0, rotate: -90 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="hidden md:flex items-center justify-center relative w-64 h-64"
                    >
                        <div className="absolute inset-0 border border-cyan-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
                        <div className="absolute inset-4 border border-dashed border-purple-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_20px_#00f3ff]" />

                        {/* Floating Icons data */}
                        <div className="absolute top-0 left-1/2 -ml-3 bg-black px-1 text-[10px] text-cyan-500 font-code">FLUTTER</div>
                        <div className="absolute bottom-10 right-0 bg-black px-1 text-[10px] text-purple-500 font-code">GOLANG</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FuturisticHero;
