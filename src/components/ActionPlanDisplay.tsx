"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Sparkles, Brain, Shield, Info, ArrowLeft, Share2 } from 'lucide-react';
import { useLifeFlowStore, ActionStep } from '@/lib/store';
import { cn } from '@/lib/utils';

export function ActionPlanDisplay() {
    const { currentSession, updateStepStatus, setActiveView } = useLifeFlowStore();

    if (!currentSession) return (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <Sparkles className="w-12 h-12 text-gray-200 animate-pulse" />
            <p className="text-gray-400 font-medium">No active plan to display.</p>
            <button onClick={() => setActiveView('home')} className="btn-primary px-8">Start Now</button>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-3xl mx-auto space-y-10 py-12"
        >
            <div className="flex items-center justify-between px-2">
                <button
                    onClick={() => setActiveView('home')}
                    className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Start
                </button>
                <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100">
                    <Share2 className="w-5 h-5" />
                </button>
            </div>

            <div className="bg-white rounded-[40px] border border-gray-100/50 shadow-2xl p-10 lg:p-14 space-y-12 relative overflow-hidden">
                {/* Subtle decorative glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

                <header className="space-y-8">
                    <div className="flex flex-wrap gap-2.5">
                        <Badge icon={<Sparkles className="w-3.5 h-3.5" />} color="indigo">
                            {currentSession.emotionDetected}
                        </Badge>
                        <Badge icon={<Brain className="w-3.5 h-3.5" />} color="teal">
                            {currentSession.problemType}
                        </Badge>
                        {/* AI Model Badge Hidden as requested */}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                            Your Action Plan
                        </h2>
                        <div className="relative">
                            <span className="absolute -left-6 top-0 text-6xl text-indigo-100 font-serif leading-none">“</span>
                            <p className="text-xl text-gray-600 leading-relaxed font-medium italic pl-2">
                                {currentSession.summary}
                            </p>
                            <span className="absolute -right-6 bottom-0 text-6xl text-indigo-100 font-serif leading-none">”</span>
                        </div>
                    </div>
                </header>

                <section className="space-y-6">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] px-1 flex items-center gap-3">
                        Action Steps
                        <div className="h-px bg-gray-100 flex-1" />
                    </h3>

                    <div className="space-y-4">
                        {currentSession.steps.map((step: ActionStep, index: number) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => updateStepStatus(currentSession.id, step.id, !step.isCompleted)}
                                className={cn(
                                    "group flex items-start gap-6 p-6 lg:p-8 rounded-[32px] border transition-all cursor-pointer relative",
                                    step.isCompleted
                                        ? "bg-teal-50/30 border-teal-100/50"
                                        : "bg-white border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 active:scale-[0.98]"
                                )}
                            >
                                <div className="mt-1 relative shrink-0">
                                    {step.isCompleted ? (
                                        <div className="bg-teal-500 rounded-full p-1 shadow-lg shadow-teal-200">
                                            <CheckCircle2 className="w-5 h-5 text-white" />
                                        </div>
                                    ) : (
                                        <div className="w-7 h-7 rounded-full border-2 border-gray-100 group-hover:border-indigo-200 transition-colors bg-white flex items-center justify-center">
                                            <div className="w-3 h-3 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 space-y-2">
                                    <p className={cn(
                                        "text-lg lg:text-xl font-bold text-gray-800 transition-all",
                                        step.isCompleted && "text-gray-400 line-through decoration-teal-500/30"
                                    )}>
                                        {step.text}
                                    </p>
                                    {step.timeEstimate && (
                                        <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                            <Clock className="w-4 h-4 text-indigo-400" />
                                            {step.timeEstimate}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {currentSession.reflection && (
                    <footer className="p-8 bg-indigo-50/30 rounded-[32px] border border-indigo-100/50 flex gap-6 items-start">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-indigo-100 shrink-0 mt-1">
                            <Info className="w-6 h-6 text-indigo-500" />
                        </div>
                        <p className="text-sm lg:text-base text-indigo-900 leading-relaxed font-bold italic">
                            {currentSession.reflection}
                        </p>
                    </footer>
                )}
            </div>
        </motion.div>
    );
}

function Badge({ children, icon, color }: { children: React.ReactNode, icon: React.ReactNode, color: 'indigo' | 'teal' | 'purple' }) {
    const styles = {
        indigo: 'bg-indigo-50 text-indigo-700 border-indigo-100',
        teal: 'bg-teal-50 text-teal-700 border-teal-100',
        purple: 'bg-purple-50 text-purple-700 border-purple-100',
    };

    return (
        <span className={cn("px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2.5 border shadow-sm", styles[color])}>
            {icon} {children}
        </span>
    );
}
