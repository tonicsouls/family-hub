"use client";

import React, { useState, useRef, useEffect } from 'react';

export default function ChatPage() {
    const [activeTab, setActiveTab] = useState<'family' | 'gemini'>('family');

    // Family Chat State
    const [familyMessages, setFamilyMessages] = useState([
        { id: 1, sender: 'Mom', text: 'Hey, did you remember to take out the trash?', time: '15m ago', isMe: false },
        { id: 2, sender: 'You', text: 'Yes, doing it now!', time: '2m ago', isMe: true },
    ]);
    const [familyInput, setFamilyInput] = useState('');

    // Gemini Chat State
    const [geminiMessages, setGeminiMessages] = useState<{ id: number, sender: string, text: string, isMe: boolean, time?: string, isError?: boolean }[]>([
        { id: 1, sender: 'Gemini', text: 'Hello! I am your family AI assistant. How can I help you today?', isMe: false, time: 'Now' }
    ]);
    const [geminiInput, setGeminiInput] = useState('');
    const [isLoadingGemini, setIsLoadingGemini] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [familyMessages, geminiMessages, activeTab]);

    const handleFamilySend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!familyInput.trim()) return;
        setFamilyMessages([...familyMessages, {
            id: Date.now(),
            sender: 'You',
            text: familyInput,
            time: 'Just now',
            isMe: true
        }]);
        setFamilyInput('');
    };

    const handleGeminiSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!geminiInput.trim() || isLoadingGemini) return;

        const userMsg = {
            id: Date.now(),
            sender: 'You',
            text: geminiInput,
            time: 'Just now',
            isMe: true
        };

        setGeminiMessages(prev => [...prev, userMsg]);
        setGeminiInput('');
        setIsLoadingGemini(true);

        try {
            const res = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg.text })
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to fetch');

            setGeminiMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: 'Gemini',
                text: data.reply,
                time: 'Just now',
                isMe: false
            }]);
        } catch (error) {
            setGeminiMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: 'Gemini',
                text: "Sorry, I'm having trouble connecting right now. Please check if the API Key is configured.",
                time: 'Just now',
                isMe: false,
                isError: true
            }]);
        } finally {
            setIsLoadingGemini(false);
        }
    };

    return (
        <div className="h-[calc(100vh-4rem)] flex flex-col bg-white dark:bg-[#111418] rounded-xl border border-white/10 overflow-hidden">
            {/* Chat Header & Tabs */}
            <div className="p-4 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#161b22]">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        {activeTab === 'family' ? 'Family Chat' : 'Ask Gemini AI'}
                    </h2>
                    {activeTab === 'family' && <span className="text-green-500 text-sm font-medium">● 3 Online</span>}
                </div>

                <div className="flex p-1 bg-gray-200 dark:bg-gray-800 rounded-lg w-fit">
                    <button
                        onClick={() => setActiveTab('family')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${activeTab === 'family' ? 'bg-white dark:bg-[#111418] text-primary shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    >
                        Family
                    </button>
                    <button
                        onClick={() => setActiveTab('gemini')}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition ${activeTab === 'gemini' ? 'bg-white dark:bg-[#111418] text-primary shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    >
                        <span className="material-symbols-outlined text-base">sparkle</span>
                        Gemini
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {(activeTab === 'family' ? familyMessages : geminiMessages).map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-2xl p-4 ${msg.isMe
                            ? 'bg-primary text-white rounded-br-none'
                            : activeTab === 'gemini'
                                ? 'bg-blue-50 dark:bg-blue-900/20 text-gray-900 dark:text-white rounded-bl-none border border-blue-100 dark:border-blue-800'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none'
                            }`}>
                            {!msg.isMe && <p className={`text-xs font-bold mb-1 opacity-70 ${activeTab === 'gemini' && 'flex items-center gap-1 text-blue-500'}`}>
                                {activeTab === 'gemini' && <span className="material-symbols-outlined text-sm">sparkle</span>}
                                {msg.sender}
                            </p>}

                            {/* Render simple text or markdown-ish for Gemini could go here, keeping simple for now */}
                            <p className="whitespace-pre-wrap">{msg.text}</p>

                            <p className={`text-[10px] mt-1 ${msg.isMe ? 'text-blue-100' : 'text-gray-500'}`}>{msg.time}</p>
                        </div>
                    </div>
                ))}
                {isLoadingGemini && activeTab === 'gemini' && (
                    <div className="flex justify-start">
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 rounded-bl-none">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={activeTab === 'family' ? handleFamilySend : handleGeminiSend} className="p-4 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#161b22] flex gap-2">
                <input
                    type="text"
                    value={activeTab === 'family' ? familyInput : geminiInput}
                    onChange={(e) => activeTab === 'family' ? setFamilyInput(e.target.value) : setGeminiInput(e.target.value)}
                    placeholder={activeTab === 'family' ? "Type a message to family..." : "Ask Gemini anything..."}
                    className="flex-1 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                />
                <button type="submit" disabled={activeTab === 'gemini' && isLoadingGemini} className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    <span className="material-symbols-outlined">send</span>
                </button>
            </form>
        </div>
    );
}
