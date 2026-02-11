import React from 'react';
import { motion } from 'framer-motion';

const HolographicCard = ({ children, className = "" }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className={`relative p-[1px] rounded-xl overflow-hidden group ${className}`}
        >
            {/* Animated Gradient Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 opacity-20 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Card Content */}
            <div className="relative bg-[#0a0a0a] bg-opacity-90 backdrop-blur-xl rounded-xl p-6 h-full border border-white/5">
                {children}

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/50" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/50" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/50" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/50" />
            </div>
        </motion.div>
    );
};

export default HolographicCard;
