"use client";

import React, { useState } from 'react';

export default function ChatPage() {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'Mom', text: 'Hey, did you remember to take out the trash?', time: '15m ago', isMe: false },
        { id: 2, sender: 'You', text: 'Yes, doing it now!', time: '2m ago', isMe: true },
    ]);
    const [inputText, setInputText] = useState('');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        setMessages([...messages, {
            id: Date.now(),
            sender: 'You',
            text: inputText,
            time: 'Just now',
            isMe: true
        }]);
        setInputText('');
    };

    return (
        <div className="h-[calc(100vh-4rem)] flex flex-col bg-white dark:bg-[#111418] rounded-xl border border-white/10 overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 dark:border-white/10 flex justify-between items-center bg-gray-50 dark:bg-[#161b22]">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Family Chat</h2>
                <span className="text-green-500 text-sm font-medium">● 3 Online</span>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl p-4 ${msg.isMe ? 'bg-primary text-white rounded-br-none' : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none'}`}>
                            {!msg.isMe && <p className="text-xs font-bold mb-1 opacity-70">{msg.sender}</p>}
                            <p>{msg.text}</p>
                            <p className={`text-[10px] mt-1 ${msg.isMe ? 'text-blue-100' : 'text-gray-500'}`}>{msg.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#161b22] flex gap-2">
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                />
                <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition">
                    <span className="material-symbols-outlined">send</span>
                </button>
            </form>
        </div>
    );
}
