import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';

const ContactTerminal = () => {
    const [formState, setFormState] = useState({ name: '', message: '' });

    return (
        <section id="contact" className="py-20 relative mb-20">
            <div className="max-w-2xl mx-auto">
                <div className="bg-[#050505] border border-cyan-500/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)]">
                    {/* Terminal Header */}
                    <div className="bg-[#1a1a1a] px-4 py-2 border-b border-cyan-500/30 flex items-center justify-between">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                        <div className="font-code text-xs text-gray-500">root@lokesh-reddy:~/contact</div>
                        <div className="w-3" />
                    </div>

                    {/* Terminal Body */}
                    <div className="p-6 font-code text-sm">
                        <div className="text-gray-500 mb-4">
                            <span className="text-green-500">➜</span> <span className="text-cyan-500">~</span> initializing secure connection...<br />
                            <span className="text-green-500">➜</span> <span className="text-cyan-500">~</span> connection established.<br />
                            <span className="text-green-500">➜</span> <span className="text-cyan-500">~</span> awaiting user input...
                        </div>

                        <form
                            className="space-y-4"
                            onSubmit={(e) => {
                                e.preventDefault();
                                window.location.href = `mailto:${portfolioData.personalInfo.email}?subject=Contact from Portfolio&body=${formState.message}`;
                            }}
                        >
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <label className="block text-gray-500 text-xs mb-1">ENTER_NAME:</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 text-cyan-500 px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-gray-500 text-xs mb-1">ENTER_EMAIL (OPTIONAL):</label>
                                    <input
                                        type="email"
                                        className="w-full bg-white/5 border border-white/10 text-cyan-500 px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-500 text-xs mb-1">INPUT_MESSAGE:</label>
                                <textarea
                                    rows="4"
                                    className="w-full bg-white/5 border border-white/10 text-cyan-500 px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="bg-cyan-500/10 border border-cyan-500 text-cyan-500 px-6 py-2 hover:bg-cyan-500 hover:text-black transition-all font-bold tracking-wider"
                            >
                                EXECUTE_TRANSMISSION
                            </button>
                        </form>
                    </div>
                </div>

                <div className="text-center mt-8 font-code text-xs text-gray-600">
                    © {new Date().getFullYear()} LOKESH REDDY POLU. SYSTEMS OPTIMIZED.
                </div>
            </div>
        </section>
    );
};

export default ContactTerminal;
