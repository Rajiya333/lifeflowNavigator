"use client";

import React, { useState } from 'react';
import { Send, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { VoiceInput } from './VoiceInput';
import { generateActionPlan } from '@/lib/gemini';
import { useLifeFlowStore, Session } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';

export function MainInput() {
    const [problem, setProblem] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { addSession } = useLifeFlowStore();

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!problem.trim() || loading) return;

        setLoading(true);
        setError(null);

        try {
            const data = await generateActionPlan(problem);

            const newSession: Session = {
                id: Date.now().toString(),
                timestamp: Date.now(),
                problemText: problem,
                summary: data.summary,
                emotionDetected: data.emotion,
                problemType: data.type,
                modelUsed: data.modelUsed,
                steps: data.steps.map((st: any) => ({
                    id: Math.random().toString(36).substr(2, 9),
                    text: st.text,
                    timeEstimate: st.timeEstimate,
                    isCompleted: false
                })),
                reflection: data.reflection
            };

            addSession(newSession);
            setProblem('');
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-3 px-4">
                <div className="p-2 bg-indigo-50 rounded-lg">
                    <Sparkles className="w-5 h-5 text-indigo-500" />
                </div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">
                    What's on your mind?
                </h3>
            </div>

            <div className="relative group transition-all duration-700">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[40px] blur opacity-10 group-hover:opacity-20 transition-opacity" />

                <div className="relative bg-white rounded-[40px] border border-gray-100/80 shadow-2xl overflow-hidden">
                    <textarea
                        value={problem}
                        onChange={(e) => setProblem(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && e.ctrlKey) handleSubmit();
                        }}
                        placeholder="Describe what's bothering you... (e.g., 'I feeling overwhelmed with my final year project deadline')"
                        className="w-full min-h-[240px] p-10 lg:p-14 text-xl lg:text-2xl bg-transparent border-none outline-none resize-none placeholder:text-gray-200 text-gray-800 leading-relaxed font-bold tracking-tight"
                        disabled={loading}
                    />

                    <div className="flex items-center justify-between p-6 px-10 border-t border-gray-50 bg-gray-50/20 backdrop-blur-sm">
                        <VoiceInput
                            onTranscript={(text) => setProblem(prev => prev ? `${prev} ${text}` : text)}
                            isProcessing={loading}
                        />

                        <button
                            onClick={() => handleSubmit()}
                            disabled={loading || !problem.trim()}
                            className="group/btn relative h-16 px-10 rounded-[20px] bg-indigo-600 active:scale-95 transition-all overflow-hidden"
                        >
                            <div className="relative z-10 flex items-center gap-3 text-white font-black text-sm uppercase tracking-widest">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Crafting...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Generate Plan</span>
                                        <Send className="w-5 h-5 opacity-70 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="p-6 bg-red-50 text-red-600 rounded-[32px] flex items-center gap-4 border border-red-100 shadow-xl shadow-red-100/50"
                    >
                        <div className="p-3 bg-white rounded-2xl shrink-0">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-black uppercase tracking-widest">Something went wrong</p>
                            <p className="text-xs font-bold leading-relaxed opacity-80">{error}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
