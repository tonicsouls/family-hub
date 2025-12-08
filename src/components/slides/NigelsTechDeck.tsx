"use client";

import { motion } from "framer-motion";
import HistoryDeepDive from "@/components/HistoryDeepDive";
import LearningResources from "@/components/LearningResources";
import ErrorBoundary from "@/components/ErrorBoundary";
import NewsFeed from "@/components/NewsFeed";

const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
};

export default function NigelsTechDeck() {
    return (
        <motion.div
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-8"
        >
            <div className="text-center mb-8 p-6 bg-slate-900 rounded-2xl border border-cyan-500/30 shadow-xl">
                <h2 className="text-3xl font-bold text-cyan-400">💻 Nigel's Tech Deck</h2>
                <p className="text-gray-400">Cybersecurity, History, and Advanced Science</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ErrorBoundary componentName="ScienceRSS">
                    <NewsFeed
                        source="science"
                        title="Science Daily"
                        icon="🧬"
                        color="bg-emerald-600"
                    />
                </ErrorBoundary>

                <ErrorBoundary componentName="TechRSS">
                    <NewsFeed
                        source="tech"
                        title="Hacker News (Top)"
                        icon="💻"
                        color="bg-orange-600"
                    />
                </ErrorBoundary>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ErrorBoundary componentName="HistoryDeepDive">
                    <HistoryDeepDive />
                </ErrorBoundary>

                {/* Placeholder for future History RSS or content */}
            </div>

            <ErrorBoundary componentName="Nigel's Hub">
                <LearningResources user="nigel" title="Essential Knowledge Base" />
            </ErrorBoundary>

        </motion.div>
    );
}
