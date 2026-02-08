"use client";

import React from 'react';
import { useLifeFlowStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { History, ChevronRight, Calendar, Brain, Trash2, ArrowLeft, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SessionHistory() {
    const { sessions, currentSession, setCurrentSession, clearAllSessions, setActiveView } = useLifeFlowStore();

    if (sessions.length === 0) return (
        <div className="flex flex-col items-center justify-center py-32 space-y-6 text-center">
            <div className="p-6 bg-gray-50 rounded-full border border-dashed border-gray-200">
                <History className="w-12 h-12 text-gray-300" />
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-black text-gray-800 tracking-tight">Your history is clear</h3>
                <p className="text-gray-400 text-sm font-medium">Start solving problems to see your journey here.</p>
            </div>
            <button onClick={() => setActiveView('home')} className="btn-primary">Start First Session</button>
        </div>
    );

    return (
        <div className="w-full max-w-5xl mx-auto py-12 space-y-12">
            <div className="flex items-center justify-between px-2">
                <button
                    onClick={() => setActiveView('home')}
                    className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Start
                </button>

                <button
                    onClick={() => {
                        if (confirm('Delete all history? This cannot be undone.')) clearAllSessions();
                    }}
                    className="text-xs font-black text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2 uppercase tracking-[0.2em]"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear All
                </button>
            </div>

            <header className="space-y-3 px-2">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-600 rounded-[20px] shadow-xl shadow-indigo-200">
                        <History className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tight">Your Journey</h3>
                        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.3em]">Timeline of your mental clarity</p>
                    </div>
                </div>
            </header>

            <div className="grid gap-6">
                <AnimatePresence mode="popLayout">
                    {sessions.map((session, index) => (
                        <motion.button
                            key={session.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ x: 8 }}
                            onClick={() => setCurrentSession(session)}
                            className={cn(
                                "flex items-center justify-between p-8 rounded-[32px] transition-all text-left border relative group w-full",
                                currentSession?.id === session.id
                                    ? "bg-white border-indigo-200 shadow-2xl ring-1 ring-indigo-50"
                                    : "bg-white border-gray-100 hover:border-indigo-100 hover:shadow-xl shadow-gray-200/40"
                            )}
                        >
                            {currentSession?.id === session.id && (
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-indigo-600 rounded-full" />
                            )}

                            <div className={cn("flex-1 min-w-0 pr-4", currentSession?.id === session.id ? "pl-6" : "")}>
                                <p className={cn(
                                    "font-black text-xl lg:text-3xl mb-4 transition-colors leading-tight",
                                    currentSession?.id === session.id ? "text-indigo-900" : "text-gray-800 group-hover:text-indigo-600"
                                )}>
                                    {session.problemText}
                                </p>
                                <div className="flex flex-wrap items-center gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-full border border-indigo-100/50">
                                        <Brain className="w-3.5 h-3.5" /> {session.problemType}
                                    </span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-500 flex items-center gap-2 px-3 py-1 bg-teal-50 rounded-full border border-teal-100/50">
                                        <Sparkles className="w-3.5 h-3.5" /> {session.emotionDetected}
                                    </span>
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-gray-300" />
                                        {new Date(session.timestamp).toLocaleDateString(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                                    <ChevronRight className={cn(
                                        "w-6 h-6 transition-all",
                                        currentSession?.id === session.id ? "text-indigo-600" : "text-gray-300 group-hover:text-indigo-400"
                                    )} />
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
