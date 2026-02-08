"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { MainInput } from "@/components/MainInput";
import { ActionPlanDisplay } from "@/components/ActionPlanDisplay";
import { SessionHistory } from "@/components/SessionHistory";
import { useLifeFlowStore } from "@/lib/store";
import { Sparkles, Shield, Zap, Wind } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const { activeView, setActiveView } = useLifeFlowStore();

  return (
    <main className="min-h-screen bg-[#FDFDFF] selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <Navigation />

      <div className="max-w-5xl mx-auto px-6 relative">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 lg:py-24 space-y-24"
            >
              <HeroSection />
              <MainInput />
            </motion.div>
          )}

          {activeView === 'result' && (
            <motion.div
              key="result-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="py-12"
            >
              <ActionPlanDisplay />
            </motion.div>
          )}

          {activeView === 'history' && (
            <motion.div
              key="history-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="py-12"
            >
              <SessionHistory />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Navigation for Mobile */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-2xl rounded-full p-2 flex items-center gap-2">
          <NavTab active={activeView === 'home'} onClick={() => setActiveView('home')} label="Start" />
          <NavTab active={activeView === 'history'} onClick={() => setActiveView('history')} label="Journey" />
        </div>
      </div>
    </main>
  );
}

function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-12"
    >
      <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-indigo-100/50 shadow-sm text-indigo-600 rounded-full text-[12px] font-black tracking-[0.2em] uppercase">
        <Sparkles className="w-5 h-5" />
        Next-Gen Problem Solving
      </div>

      <h1 className="text-7xl lg:text-9xl font-black text-gray-900 tracking-tighter leading-[0.9] max-w-5xl mx-auto">
        Turn your stress into <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400">Actionable Steps.</span>
      </h1>

      <p className="text-xl lg:text-2xl text-gray-400 max-w-2xl mx-auto font-bold leading-relaxed">
        Break through mental fog. Our AI uses science-backed psychological models to convert your worries into doable tasks.
      </p>

      <div className="flex flex-wrap justify-center gap-8 lg:gap-14 pt-4">
        <Feature icon={<Shield className="w-6 h-6 text-teal-500" />} label="100% Private" />
        <Feature icon={<Zap className="w-6 h-6 text-indigo-500" />} label="Instant Results" />
        <Feature icon={<Sparkles className="w-6 h-6 text-purple-500" />} label="Science-Based" />
      </div>
    </motion.div>
  );
}

function NavTab({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all",
        active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-gray-400 hover:bg-gray-50"
      )}
    >
      {label}
    </button>
  )
}

function Feature({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-3.5 group">
      <div className="p-3 bg-white rounded-2xl shadow-sm border border-gray-100/50 group-hover:scale-110 group-hover:rotate-6 transition-transform">
        {icon}
      </div>
      <span className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}
