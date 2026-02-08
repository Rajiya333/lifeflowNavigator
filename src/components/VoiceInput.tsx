"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, AlertCircle, VolumeX, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface VoiceInputProps {
    onTranscript: (text: string) => void;
    isProcessing?: boolean;
}

export function VoiceInput({ onTranscript, isProcessing }: VoiceInputProps) {
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');
    const [hasMic, setHasMic] = useState<boolean>(true);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        // Hidden device check at start to keep UI simple
        const checkDevices = async () => {
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                const mics = devices.filter(d => d.kind === 'audioinput' && d.deviceId);
                setHasMic(mics.length > 0);
            } catch (e) {
                // Fallback to true initially to show the Mic icon
                setHasMic(true);
            }
        };
        checkDevices();

        const initVoice = async () => {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) {
                setError("Voice input not supported.");
                return;
            }

            try {
                const status = await navigator.permissions.query({ name: 'microphone' as any });
                setPermissionState(status.state as any);
                status.onchange = () => setPermissionState(status.state as any);
            } catch (e) {
                console.warn("Permissions API not supported for mic");
            }

            const recog = new SpeechRecognition();
            recog.continuous = false;
            recog.interimResults = false;
            recog.lang = 'en-US';

            recog.onstart = () => {
                setIsListening(true);
                setError(null);
            };

            recog.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                onTranscript(transcript);
                setIsListening(false);
            };

            recog.onerror = (event: any) => {
                console.error("Speech recognition error:", event.error);
                setIsListening(false);
                if (event.error === 'not-allowed') {
                    setError("Access denied.");
                    setPermissionState('denied');
                } else if (event.error === 'no-speech') {
                    // ignore
                } else {
                    setError(`Error: ${event.error}`);
                }
            };

            recog.onend = () => setIsListening(false);
            recognitionRef.current = recog;
        };

        initVoice();
        return () => recognitionRef.current?.stop();
    }, [onTranscript]);

    const handleStart = async () => {
        // If we already know there's no mic, don't try
        if (!hasMic) {
            setError("No microphone found.");
            return;
        }

        if (isListening) {
            recognitionRef.current?.stop();
            return;
        }

        try {
            if (permissionState !== 'granted') {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                stream.getTracks().forEach(track => track.stop());
                setPermissionState('granted');
                setHasMic(true);
            }
            setError(null);
            recognitionRef.current?.start();
        } catch (err: any) {
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                setError("Access denied.");
                setPermissionState('denied');
            } else if (err.name === 'NotFoundError') {
                setError("Device not found.");
                setHasMic(false);
            } else {
                setError("Hardware error.");
            }
        }
    };

    // Initially show Mic icon. Only show VolumeX if an error occurred or device check failed.
    const showNoDevice = !hasMic || (error && error.includes("found"));

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative">
                <button
                    onClick={handleStart}
                    disabled={isProcessing}
                    className={cn(
                        "relative p-5 rounded-full transition-all duration-500 z-10",
                        isListening
                            ? "bg-indigo-600 shadow-2xl shadow-indigo-200 scale-110"
                            : showNoDevice
                                ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                                : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 shadow-sm",
                        isProcessing && "opacity-50"
                    )}
                >
                    {isListening ? (
                        <MicOff className="w-6 h-6 text-white" />
                    ) : showNoDevice ? (
                        <VolumeX className="w-6 h-6" />
                    ) : permissionState === 'denied' ? (
                        <Lock className="w-6 h-6" />
                    ) : (
                        <Mic className="w-6 h-6" />
                    )}
                </button>

                <AnimatePresence>
                    {isListening && (
                        <div className="absolute inset-0 flex items-center justify-center -z-0">
                            <div className="flex items-center gap-[4px] h-8">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <motion.div
                                        key={i}
                                        animate={{
                                            height: ["20%", "100%", "20%"],
                                            backgroundColor: ["#6366f1", "#a855f7", "#6366f1"]
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            repeat: Infinity,
                                            delay: i * 0.1,
                                            ease: "easeInOut"
                                        }}
                                        className="w-1.5 rounded-full bg-indigo-500"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {(error || showNoDevice) && !isListening && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -bottom-6 flex flex-col items-center"
                    >
                        <span className="text-[10px] text-red-500/60 font-black uppercase tracking-widest whitespace-nowrap">
                            {showNoDevice ? "No Device" : error}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
