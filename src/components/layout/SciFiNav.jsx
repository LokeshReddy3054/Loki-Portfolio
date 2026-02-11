import React from 'react';
import { motion } from 'framer-motion';

const SciFiNav = () => {
    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between pointer-events-none" // pointer-events-none to let click through background, children have pointer-events-auto
        >
            {/* Logo / Callsign */}
            <div className="flex items-center gap-2 pointer-events-auto">
                <div className="w-2 h-8 bg-cyan-500 animate-pulse" />
                <div className="font-display font-bold text-xl tracking-wider">
                    LOKESH<span className="text-cyan-500">_REDDY</span>
                </div>
            </div>

            {/* Decorative center line */}
            <div className="hidden md:block flex-1 mx-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

            {/* Navigation Links */}
            <ul className="flex items-center gap-8 font-code text-sm pointer-events-auto">
                {['HOME', 'PROJECTS', 'SKILLS', 'CONTACT'].map((item, index) => (
                    <li key={item}>
                        <a
                            href={`#${item.toLowerCase()}`}
                            className="relative group text-gray-400 hover:text-cyan-500 transition-colors"
                        >
                            <span className="absolute -left-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-500">
                                &gt;
                            </span>
                            {item}
                        </a>
                    </li>
                ))}
            </ul>

            {/* System Status / Decor */}
            <div className="hidden lg:flex flex-col items-end text-[10px] text-gray-500 font-code pointer-events-auto ml-8">
                <span>SYS.ONLINE</span>
                <span className="text-green-500">v2.0.45</span>
            </div>
        </motion.nav>
    );
};

export default SciFiNav;
