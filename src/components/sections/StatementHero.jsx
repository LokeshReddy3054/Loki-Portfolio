import React from 'react';
import { motion } from 'framer-motion';

const StatementHero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-end pb-20 px-4 md:px-12 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ff4d00] opacity-5 blur-[150px] rounded-full pointer-events-none" />

            {/* Main Statement */}
            <div className="flex flex-col z-10">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="font-tech text-[#ff4d00] font-bold tracking-widest text-sm md:text-base mb-4 block uppercase">
            // Lokesh Reddy Polu
                    </span>
                </motion.div>

                <h1 className="font-statement text-[15vw] leading-[0.8] tracking-tighter mix-blend-difference text-white select-none">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="overflow-hidden"
                    >
                        MOBILE
                    </motion.div>
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="overflow-hidden text-[#ff4d00]" // Highlight
                    >
                        ENGINEER
                    </motion.div>
                </h1>
            </div>

            {/* Sub-info / Stats */}
            <div className="flex flex-col md:flex-row justify-between items-end mt-12 border-t border-white/10 pt-8 gap-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="max-w-md"
                >
                    <p className="font-tech text-gray-400 text-lg leading-relaxed">
                        Building high-performance <span className="text-white font-bold">Flutter</span> & <span className="text-white font-bold">Go</span> applications.
                        Obsessed with 60FPS animations, clean architecture, and scalable backends.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="flex gap-12 font-statement text-4xl"
                >
                    <div>
                        <span className="block text-[#ff4d00]">2+</span>
                        <span className="text-sm font-tech text-gray-500 tracking-wider">YEARS EXP</span>
                    </div>
                    <div>
                        <span className="block text-white">FULL</span>
                        <span className="text-sm font-tech text-gray-500 tracking-wider">STACK DEV</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default StatementHero;
