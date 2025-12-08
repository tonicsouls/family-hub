"use client";

import React from 'react';

export default function AlwaysOnPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Always-On Hub</h1>

            {/* Calendar Card */}
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-zinc-100">Upcoming Events</h2>
                </div>
                <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 flex flex-col items-center">
                            <p className="text-sm font-semibold text-zinc-400">TODAY</p>
                            <p className="text-2xl font-bold text-zinc-100">7</p>
                        </div>
                        <div className="flex-grow border-l-2 border-green-400 pl-4 py-1">
                            <p className="font-semibold text-zinc-100">Family Dinner</p>
                            <p className="text-sm text-zinc-400">6:00 PM</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quote Card */}
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-xl border border-white/10">
                <blockquote className="text-center">
                    <p className="font-serif-display text-2xl italic text-zinc-100 leading-relaxed">"The only way to do great work is to love what you do."</p>
                    <cite className="block font-sans text-sm font-medium text-zinc-400 mt-4 not-italic">— Steve Jobs</cite>
                </blockquote>
            </div>

            {/* Stocks Ticker Placeholder */}
            <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-6">
                <h2 className="text-xl font-bold text-zinc-100 mb-4">Market Watch</h2>
                <div className="flex space-x-8 overflow-x-auto">
                    <div className="flex flex-col">
                        <span className="text-zinc-400">AAPL</span>
                        <span className="text-zinc-100 font-bold">172.45</span>
                        <span className="text-green-400">+1.25%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-zinc-400">GOOGL</span>
                        <span className="text-zinc-100 font-bold">139.80</span>
                        <span className="text-red-400">-0.55%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
