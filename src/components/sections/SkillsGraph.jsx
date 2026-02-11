import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { motion } from 'framer-motion';

const SkillsGraph = () => {
    return (
        <section id="skills" className="py-20 relative">
            <div className="flex items-center gap-4 mb-12 flex-row-reverse">
                <div className="h-[1px] bg-purple-500 w-12" />
                <h2 className="font-display text-3xl text-white tracking-widest text-right">
                    SYSTEM<span className="text-purple-500">_CAPABILITIES</span>
                </h2>
                <div className="h-[1px] bg-purple-500 flex-1 opacity-30" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {portfolioData.skills.map((skillGroup, index) => {
                    const Icon = skillGroup.icon;
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#0a0a0a]/80 border border-purple-500/20 p-6 rounded-lg relative overflow-hidden"
                        >
                            {/* Background Decor */}
                            <div className="absolute -right-10 -top-10 text-purple-900/10 text-9xl font-display font-bold select-none">
                                0{index + 1}
                            </div>

                            <div className="flex items-center gap-4 mb-6 relative z-10">
                                <div className="w-12 h-12 rounded bg-purple-500/10 border border-purple-500 flex items-center justify-center text-purple-400">
                                    <Icon size={24} />
                                </div>
                                <h3 className="font-code text-lg text-white">{skillGroup.category.toUpperCase()}</h3>
                            </div>

                            <div className="space-y-4 relative z-10">
                                {skillGroup.items.map((item, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between text-xs font-code text-gray-400 mb-1 group-hover:text-purple-400 transition-colors">
                                            <span>{item}</span>
                                            <span>100%</span>
                                        </div>
                                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '100%' }}
                                                transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                                className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

export default SkillsGraph;
