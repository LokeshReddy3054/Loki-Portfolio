import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const TechWall = () => {
    return (
        <section id="skills" className="py-32 bg-[#111] text-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-12 relative z-10">
                <h2 className="font-statement text-[12vw] text-[#ff4d00] leading-none mb-16 text-center mix-blend-screen">
                    TECH STACK
                </h2>

                <div className="grid md:grid-cols-4 gap-8">
                    {portfolioData.skills.map((category, index) => (
                        <div key={index} className="border-t border-[#333] pt-6">
                            <h3 className="font-tech font-bold text-[#ff4d00] mb-6 uppercase tracking-wider text-sm">
                // {category.category}
                            </h3>
                            <ul className="space-y-4">
                                {category.items.map((item, i) => (
                                    <li key={i} className="font-statement text-3xl md:text-4xl hover:text-[#ff4d00] transition-colors cursor-crosshair">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative large text in background */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden opacity-5 pointer-events-none">
                <div className="whitespace-nowrap font-statement text-[20vw] text-white animate-slide-left">
                    PERFORMANCE SCALABILITY ARCHITECTURE
                </div>
            </div>
        </section>
    );
};

export default TechWall;
