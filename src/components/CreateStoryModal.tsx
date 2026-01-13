'use client';

import { useState } from 'react';

interface CreateStoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (prompt: string) => void;
}

export default function CreateStoryModal({ isOpen, onClose, onSubmit }: CreateStoryModalProps) {
    const [prompt, setPrompt] = useState('');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-lg bg-[#1a1625] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">

                {/* Decorative Background */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500 blur-[80px] rounded-full"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500 blur-[80px] rounded-full"></div>
                </div>

                <div className="relative z-10 p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-black text-white flex items-center gap-3">
                            <span className="text-3xl">🪄</span> Magic Storyboard
                        </h2>
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <p className="text-gray-400 mb-6 text-sm">
                        What kind of story should we learn today? You can say things like:
                        <span className="block mt-1 text-purple-400 italic">"A dragon who loves soccer" or "A robot in a bakery"</span>
                    </p>

                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Tell me your magic idea..."
                        className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none mb-6"
                    />

                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 px-6 py-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => {
                                if (prompt.trim()) {
                                    onSubmit(prompt);
                                    setPrompt('');
                                }
                            }}
                            disabled={!prompt.trim()}
                            className="flex-1 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all shadow-lg shadow-purple-500/20"
                        >
                            Create Magic!
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
