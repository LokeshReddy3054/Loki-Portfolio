import React from 'react';
import { FaHome, FaShapes, FaBolt, FaEnvelope, FaFileDownload } from 'react-icons/fa';
import { motion } from 'framer-motion';

const dockItems = [
    { id: 'home', icon: FaHome, label: 'Home' },
    { id: 'projects', icon: FaShapes, label: 'Work' },
    { id: 'skills', icon: FaBolt, label: 'Skills' },
    { id: 'contact', icon: FaEnvelope, label: 'Connect' },
];

const DynamicDock = () => {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <motion.div
                className="flex items-end gap-2 px-4 py-3 bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ delay: 1, type: "spring" }}
            >
                {dockItems.map((item) => (
                    <DockItem key={item.id} item={item} />
                ))}

                <div className="w-[1px] h-8 bg-white/20 mx-2" />

                <motion.a
                    href="/resume.pdf" // Placeholder
                    whileHover={{ scale: 1.2, translateY: -5 }}
                    className="p-3 bg-[#ff4d00] rounded-xl text-white shadow-[0_0_15px_#ff4d00]"
                    title="Download Resume"
                >
                    <FaFileDownload />
                </motion.a>
            </motion.div>
        </div>
    );
};

const DockItem = ({ item }) => {
    return (
        <motion.a
            href={`#${item.id}`}
            whileHover={{ scale: 1.2, translateY: -10 }}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative group"
        >
            <item.icon size={20} />

            {/* Tooltip */}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] uppercase font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {item.label}
            </span>
        </motion.a>
    );
};

export default DynamicDock;
