import React from 'react';
import HolographicCard from '../ui/HolographicCard';
import { portfolioData } from '../../data/portfolioData';
import { motion } from 'framer-motion';

const ProjectMatrix = () => {
    return (
        <section id="projects" className="py-20 relative">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-[1px] bg-cyan-500 w-12" />
                <h2 className="font-display text-3xl text-white tracking-widest">
                    PROJECTS<span className="text-cyan-500">_MANIFEST</span>
                </h2>
                <div className="h-[1px] bg-cyan-500 flex-1 opacity-30" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {portfolioData.projects.map((project, index) => (
                    <HolographicCard key={index} className="h-full flex flex-col group/card">
                        {/* Header / ID */}
                        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                            <span className="font-code text-xs text-cyan-500">ID: PRJ_0{index + 1}</span>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                                <div className="w-2 h-2 rounded-full bg-purple-500" />
                            </div>
                        </div>

                        {/* Image (Holographic Overlay) */}
                        <div className="relative h-48 mb-6 rounded-lg overflow-hidden border border-white/10 group-hover/card:border-cyan-500/50 transition-colors">
                            <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay z-10 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover filter grayscale group-hover/card:grayscale-0 transition-all duration-500"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-900 flex items-center justify-center font-code text-xs text-gray-500">
                                    [NO_IMAGE_DATA]
                                </div>
                            )}

                            {/* Scanline */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/50 shadow-[0_0_10px_#00f3ff] animate-[scan_2s_linear_infinite] opacity-0 group-hover/card:opacity-100" />
                        </div>

                        {/* Content */}
                        <h3 className="font-display text-xl text-white mb-2 group-hover/card:text-cyan-400 transition-colors">
                            {project.title}
                        </h3>
                        <p className="font-body text-gray-400 text-sm mb-6 flex-1">
                            {project.description}
                        </p>

                        {/* Footer / Tech */}
                        <div>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="font-code text-[10px] px-2 py-1 border border-white/20 rounded text-cyan-500/80">
                                        {tech.toUpperCase()}
                                    </span>
                                ))}
                            </div>

                            <button className="w-full py-2 bg-white/5 hover:bg-cyan-500 hover:text-black border border-white/10 hover:border-cyan-500 transition-all font-code text-xs tracking-wider">
                                ACCESS_MODULE &gt;&gt;
                            </button>
                        </div>
                    </HolographicCard>
                ))}
            </div>
        </section>
    );
};

export default ProjectMatrix;
