"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function QuotesEngine() {
    const [quotes, setQuotes] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchQuotes() {
            try {
                const res = await fetch('/api/quotes');
                const data = await res.json();
                if (data.quotes && data.quotes.length > 0) {
                    setQuotes(data.quotes);
                    // Pick a random start index
                    setCurrentIndex(Math.floor(Math.random() * data.quotes.length));
                }
            } catch (e) {
                console.error("Failed to load quotes");
            } finally {
                setLoading(false);
            }
        }
        fetchQuotes();
    }, []);

    const nextQuote = () => {
        setCurrentIndex((prev) => (prev + 1) % quotes.length);
    };

    if (loading) return <div className="animate-pulse h-24 bg-gray-100 rounded-xl"></div>;
    if (quotes.length === 0) return null;

    return (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-sm border border-orange-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-orange-900 text-6xl font-serif">"</div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="relative z-10"
                >
                    <p className="text-xl md:text-2xl font-serif text-gray-800 italic text-center leading-relaxed">
                        "{quotes[currentIndex]}"
                    </p>
                </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex justify-center">
                <button
                    onClick={nextQuote}
                    className="text-xs font-bold uppercase tracking-wider text-orange-600 hover:text-orange-800 transition-colors"
                >
                    New Insight ↻
                </button>
            </div>
        </div>
    );
}
