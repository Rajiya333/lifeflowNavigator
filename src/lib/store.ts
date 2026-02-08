import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ActionStep {
    id: string;
    text: string;
    isCompleted: boolean;
    timeEstimate?: string;
}

export interface Session {
    id: string;
    timestamp: number;
    problemText: string;
    summary: string;
    emotionDetected: string;
    problemType: string;
    modelUsed: string;
    steps: ActionStep[];
    reflection?: string;
}

type View = 'home' | 'result' | 'history';

interface LifeFlowStore {
    sessions: Session[];
    currentSession: Session | null;
    activeView: View;
    addSession: (session: Session) => void;
    setCurrentSession: (session: Session | null) => void;
    setActiveView: (view: View) => void;
    updateStepStatus: (sessionId: string, stepId: string, isCompleted: boolean) => void;
    clearAllSessions: () => void;
}

export const useLifeFlowStore = create<LifeFlowStore>()(
    persist(
        (set) => ({
            sessions: [],
            currentSession: null,
            activeView: 'home',
            addSession: (session) =>
                set((state) => ({
                    sessions: [session, ...state.sessions].slice(0, 20),
                    currentSession: session,
                    activeView: 'result' // Automatically go to result page after generation
                })),
            setCurrentSession: (session) => set({ currentSession: session, activeView: 'result' }),
            setActiveView: (view) => set({ activeView: view }),
            updateStepStatus: (sessionId, stepId, isCompleted) =>
                set((state) => {
                    const updatedSessions = state.sessions.map((s) => {
                        if (s.id === sessionId) {
                            return {
                                ...s,
                                steps: s.steps.map((step) =>
                                    step.id === stepId ? { ...step, isCompleted } : step
                                ),
                            };
                        }
                        return s;
                    });

                    const updatedCurrentSession =
                        state.currentSession?.id === sessionId
                            ? {
                                ...state.currentSession,
                                steps: state.currentSession.steps.map((step) =>
                                    step.id === stepId ? { ...step, isCompleted } : step
                                ),
                            }
                            : state.currentSession;

                    return { sessions: updatedSessions, currentSession: updatedCurrentSession };
                }),
            clearAllSessions: () => set({ sessions: [], currentSession: null, activeView: 'home' }),
        }),
        {
            name: 'lifeflow-storage-v2',
        }
    )
);
