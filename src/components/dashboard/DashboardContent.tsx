"use client";

import React from 'react';
import Link from 'next/link';

export default function DashboardContent() {
    return (
        <div className="w-full max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-between gap-3 mb-8">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                        Good Evening, Alex
                    </p>
                    <p className="text-gray-500 dark:text-[#9dabb9] text-base font-normal leading-normal">
                        {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 flex flex-col gap-6">

                    {/* Recent Conversations */}
                    <div className="bg-white dark:bg-[#111418] rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Conversations</h3>
                            <Link href="/chat" className="text-sm font-medium text-primary hover:underline">Open Chat</Link>
                        </div>

                        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-4">
                            {/* Placeholders for chat avatars */}
                            <Link href="/chat" className="flex flex-col gap-3 text-center pb-3 items-center hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl p-2 transition">
                                <div className="relative">
                                    <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold text-gray-600">FC</div>
                                    <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 border-2 border-white dark:border-[#111418]"></span>
                                </div>
                                <div>
                                    <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Family Chat</p>
                                    <p className="text-gray-500 dark:text-[#9dabb9] text-sm font-normal leading-normal">You: See you soon!</p>
                                </div>
                            </Link>

                            <Link href="/chat" className="flex flex-col gap-3 text-center pb-3 items-center hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl p-2 transition">
                                <div className="relative">
                                    <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold text-gray-600">M</div>
                                </div>
                                <div>
                                    <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Mom</p>
                                    <p className="text-gray-500 dark:text-[#9dabb9] text-sm font-normal leading-normal">Hey...</p>
                                </div>
                            </Link>

                        </div>
                    </div>

                    {/* Game Night Card */}
                    <Link href="/games" className="block transform transition hover:scale-[1.01]">
                        <div className="bg-white dark:bg-[#111418] rounded-xl p-4 cursor-pointer border border-transparent hover:border-primary/50 transition-colors">
                            <div className="flex flex-col items-stretch justify-start rounded-lg @xl:flex-row @xl:items-start">
                                <div className="w-full @xl:w-1/2 bg-gray-700 aspect-video rounded-lg flex items-center justify-center text-white">
                                    <span className="material-symbols-outlined text-6xl opacity-50">videogame_asset</span>
                                </div>
                                <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 py-4 @xl:px-4">
                                    <p className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Game Night</p>
                                    <div className="flex flex-col gap-1">
                                        <p className="text-gray-500 dark:text-[#9dabb9] text-base font-normal leading-normal">Jessie and Dad are online</p>
                                        <p className="text-gray-500 dark:text-[#9dabb9] text-base font-normal leading-normal">Last played: Chess</p>
                                    </div>
                                    <button className="mt-4 bg-primary text-white rounded-lg px-5 py-2 hover:bg-primary/90 transition">
                                        Invite to Play
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Link>

                </div>

                {/* Notifications */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    {/* Ask Gemini Widget */}
                    <Link href="/chat" onClick={() => localStorage.setItem('chatTab', 'gemini')} className="block group">
                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-blue-500/20 transition transform group-hover:scale-[1.02]">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="material-symbols-outlined text-3xl">sparkle</span>
                                <h3 className="text-xl font-bold">Ask Gemini</h3>
                            </div>
                            <p className="text-blue-100 text-sm mb-4">Need help with homework or a fun idea? Ask your AI assistant.</p>
                            <div className="flex items-center gap-2 text-sm font-bold bg-white/20 rounded-lg px-3 py-2 w-fit">
                                <span>Start Chatting</span>
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>
                    </Link>

                    <div className="bg-white dark:bg-[#111418] rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Notifications</h3>
                            <button className="text-sm font-medium text-primary hover:underline">View All</button>
                        </div>
                        <div className="flex flex-col gap-4">
                            {/* Notification Items */}
                            <div className="flex items-start gap-4">
                                <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary">
                                    <span className="material-symbols-outlined">stadia_controller</span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-900 dark:text-white text-sm font-medium">It's your turn in <span className="font-bold">Chess</span></p>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">Dad is waiting.</p>
                                    <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">45m ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
