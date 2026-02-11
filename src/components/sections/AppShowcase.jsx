import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import DeviceMockup from '../ui/DeviceMockup';
import { DeliveryScreen, BusinessScreen, EcommerceScreen } from '../ui/AppScreens';
import { FaArrowRight, FaGithub } from 'react-icons/fa';

const AppShowcase = () => {
    // Map project titles to their screen components
    const getScreenComponent = (title) => {
        if (title.includes("Delivery")) return <DeliveryScreen />;
        if (title.includes("Business")) return <BusinessScreen />;
        if (title.includes("E-commerce")) return <EcommerceScreen />;
        return null;
    };

    return (
        <section id="projects" className="py-24 bg-[#050505] text-white rounded-t-[3rem] -mt-10 relative z-10">
            <div className="container mx-auto px-4 md:px-12">
                <h2 className="font-statement text-[10vw] leading-none mb-32 text-center md:text-left">
                    SELECTED <span className="text-stroke-orange text-transparent">WORKS</span>
                </h2>

                <div className="flex flex-col gap-48">
                    {portfolioData.projects.map((project, index) => (
                        <div key={index} className="grid md:grid-cols-2 gap-12 items-center group">
                            {/* Left: Content */}
                            <div className={`order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:pl-12'}`}>
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="font-tech font-bold text-sm bg-white text-black px-3 py-1 rounded-full">
                                        0{index + 1}
                                    </span>
                                    <div className="h-[1px] bg-white/20 flex-1" />
                                </div>

                                <h3 className="font-statement text-6xl md:text-7xl mb-6 uppercase leading-[0.9]">
                                    {project.title}
                                </h3>

                                <p className="font-tech text-xl text-gray-400 mb-8 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap gap-2 mb-10">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="font-tech text-xs font-bold uppercase border border-white/20 px-3 py-1 hover:bg-[#ff4d00] hover:border-[#ff4d00] hover:text-white transition-colors cursor-default">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-6">
                                    <button className="flex items-center gap-2 font-statement text-xl hover:text-[#ff4d00] transition-colors group/btn">
                                        CASE STUDY <FaArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
                                    </button>
                                    <button className="flex items-center gap-2 font-statement text-xl text-gray-500 hover:text-white transition-colors">
                                        <FaGithub /> CODE
                                    </button>
                                </div>
                            </div>

                            {/* Right: Mockup with Generative UI */}
                            <div className={`order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} flex justify-center`}>
                                <motion.div
                                    initial={{ rotateY: 0, rotateX: 0 }}
                                    whileInView={{ rotateY: index % 2 === 0 ? -15 : 15, scale: 1.05 }}
                                    transition={{ duration: 0.8 }}
                                    className="perspective-1000"
                                >
                                    {/* Passing the Live UI Component as children */}
                                    <DeviceMockup>
                                        {getScreenComponent(project.title)}
                                    </DeviceMockup>
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
