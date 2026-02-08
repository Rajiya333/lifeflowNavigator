"use client";

import React from 'react';
import { Wind, Github, Heart, History, Home } from 'lucide-react';
import { useLifeFlowStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function Navigation() {
    const { activeView, setActiveView, sessions } = useLifeFlowStore();

    return (
        <nav className="w-full h-20 border-b border-gray-100/50 bg-white/70 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-5xl mx-auto h-full px-6 flex items-center justify-between">
                <button
                    onClick={() => setActiveView('home')}
                    className="flex items-center gap-3 group transition-transform active:scale-95"
                >
                    <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform">
                        <Wind className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="font-black text-xl tracking-tight text-gray-900 leading-none">LifeFlow</span>
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] mt-1">Navigator</span>
                    </div>
                </button>

                <div className="flex items-center gap-4 md:gap-8">
                    <div className="hidden sm:flex items-center gap-6">
                        <button
                            onClick={() => setActiveView('home')}
                            className={cn(
                                "text-sm font-bold transition-all uppercase tracking-widest",
                                activeView === 'home' ? "text-indigo-600" : "text-gray-400 hover:text-indigo-400"
                            )}
                        >
                            Start
                        </button>
                        <button
                            onClick={() => setActiveView('history')}
                            className={cn(
                                "text-sm font-bold transition-all uppercase tracking-widest flex items-center gap-2",
                                activeView === 'history' ? "text-indigo-600" : "text-gray-400 hover:text-indigo-400"
                            )}
                        >
                            Journey {sessions.length > 0 && <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded text-[10px]">{sessions.length}</span>}
                        </button>
                    </div>

                    <div className="h-6 w-px bg-gray-100 hidden sm:block" />

                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold text-gray-400">
                            <Heart className="w-3.5 h-3.5 text-pink-400" />
                            Empathetic AI
                        </div>
                        <a
                            href="https://github.com"
                            target="_blank"
                            className="p-2.5 bg-gray-50 text-gray-400 hover:text-indigo-600 hover:bg-white hover:shadow-sm rounded-xl transition-all"
                            title="Open Source"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
