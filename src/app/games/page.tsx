"use client";

import ChessGame from "@/components/games/ChessGame";

export default function GamesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Game Hub</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#111418] p-6 rounded-xl border border-white/10">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Chess</h2>
                    <div className="flex justify-center">
                        <ChessGame />
                    </div>
                </div>
                {/* Placeholder for future games */}
                <div className="bg-white dark:bg-[#111418] p-6 rounded-xl border border-white/10 flex items-center justify-center opacity-50">
                    <div className="text-center">
                        <span className="material-symbols-outlined text-4xl mb-2">construction</span>
                        <p>More Games Coming Soon</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
