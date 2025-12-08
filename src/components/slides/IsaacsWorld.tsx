"use client";

import { motion } from "framer-motion";
import DailyJokeAndRiddle from "@/components/DailyJokeAndRiddle";
import LearningResources from "@/components/LearningResources";
import ErrorBoundary from "@/components/ErrorBoundary";
import ChessGame from "@/components/games/ChessGame";
import NewsFeed from "@/components/NewsFeed";

const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
};

export default function IsaacsWorld() {
    return (
        <motion.div
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-8"
        >
            <div className="text-center mb-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                <h2 className="text-3xl font-bold text-indigo-900">🎮 Isaac's World</h2>
                <p className="text-indigo-600">Games, jokes, and learning adventures</p>
            </div>

            {/* Internal Games Section - No External Links! */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ErrorBoundary componentName="ChessGame">
                    <ChessGame />
                </ErrorBoundary>

                <ErrorBoundary componentName="DailyJokeAndRiddle">
                    <DailyJokeAndRiddle />
                </ErrorBoundary>
            </div>

            {/* RSS News Feed - Walled Garden Safe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ErrorBoundary componentName="PokemonRSS">
                    <NewsFeed
                        source="pokemon"
                        title="Pokémon TCG News"
                        icon="🎴"
                        color="bg-red-500"
                    />
                </ErrorBoundary>

                <ErrorBoundary componentName="NasaRSS">
                    <NewsFeed
                        source="nasa"
                        title="NASA Kids Club"
                        icon="🚀"
                        color="bg-blue-600"
                    />
                </ErrorBoundary>
            </div>

            <ErrorBoundary componentName="Isaac's Hub">
                <LearningResources user="isaac" title="Isaac's Learning Resources" />
            </ErrorBoundary>
        </motion.div>
    );
}
