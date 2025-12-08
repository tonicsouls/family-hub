"use client";

import { motion } from "framer-motion";
import TodoList from "@/components/TodoList";
import HabitTracker from "@/components/HabitTracker";
import FamilyFeed from "@/components/FamilyFeed";
import ErrorBoundary from "@/components/ErrorBoundary";
import QuotesEngine from "@/components/QuotesEngine";

const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
};

export default function FamilyHome() {
    return (
        <motion.div
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-8"
        >
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">🏠 Family Command Center</h2>
                <p className="text-gray-500">Shared tasks, daily habits, and family chatter</p>
            </div>

            {/* Daily Wisdom Widget (Walled Garden Phase 2) */}
            <ErrorBoundary componentName="QuotesEngine">
                <QuotesEngine />
            </ErrorBoundary>

            <ErrorBoundary componentName="FamilyFeed">
                <FamilyFeed />
            </ErrorBoundary>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ErrorBoundary componentName="TodoList">
                    <TodoList />
                </ErrorBoundary>
                <ErrorBoundary componentName="HabitTracker">
                    <HabitTracker />
                </ErrorBoundary>
            </div>
        </motion.div>
    );
}
