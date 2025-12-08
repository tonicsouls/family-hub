"use client";

import React from 'react';
import DadsHQ from "@/components/slides/DadsHQ";
import NewsFeed from "@/components/NewsFeed";
import HabitTracker from "@/components/HabitTracker";

export default function DadPage() {
    return (
        <div className="space-y-6">
            <DadsHQ />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#111418] p-6 rounded-xl border border-white/10">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Daily Habits</h3>
                    <HabitTracker />
                </div>
                <div className="bg-white dark:bg-[#111418] p-6 rounded-xl border border-white/10">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">News Feed</h3>
                    <NewsFeed source="tech" title="Tech News" icon="📰" color="bg-blue-500" />
                </div>
            </div>
        </div>
    );
}
