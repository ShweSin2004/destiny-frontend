import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Send, AlertCircle, HelpCircle } from 'lucide-react';
import { CommonResponse } from '@/api';
import { Card } from '@/api/daily-draw/type';

export default function QuestionDraw() {
    const [question, setQuestion] = useState('');
    const [cardCount, setCardCount] = useState(3);
    const [loading, setLoading] = useState(false);
    const [drawn, setDrawn] = useState(false);
    const [drawnCards, setDrawnCards] = useState<any[]>([]);
    const [reading, setReading] = useState('');
    const [error, setError] = useState('');
    const [revealedCards, setRevealedCards] = useState<Record<number, boolean>>({});

    const token = localStorage.getItem('access-token')

    const handleDraw = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim()) {
            setError('Please input your query or question first.');
            return;
        }

        setLoading(true);
        setError('');
        setDrawn(false);
        setDrawnCards([]);
        setRevealedCards({});

        try {
            const response = await fetch('/services/question_draw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ question, cardCount }),
            });

            const result: CommonResponse<Card> = await response.json();

            if (!response.ok || !result.success) {
                setError(result.message || 'Failed to draw spread.');
            } else {
                setDrawn(true);
            }
        } catch (err) {
            setError('Connection to Destiny server failed.');
        } finally {
            setLoading(false);
        }
    };

    const toggleRevealCard = (index: number) => {
        setRevealedCards(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const revealAll = () => {
        const allRevealed: Record<number, boolean> = {};
        drawnCards.forEach((_, i) => {
            allRevealed[i] = true;
        });
        setRevealedCards(allRevealed);
    };

    return (
        <div id="questiondraw-container" className="space-y-6 mx-auto my-10px">
            <div>
                <h2 className="font-serif text-2xl font-bold text-blue-200 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-blue-400" />
                    The Question Spread
                </h2>
                <p className="text-xs text-blue-400/70 mt-1">Focus your mind, state your query, and draw 1 to 5 cards to decode the hidden pathways of time.</p>
            </div>

            {error && (
                <div className="bg-blue-950/30 border border-blue-900/50 text-blue-300 text-xs rounded-lg p-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Inputs Form */}
            <form onSubmit={handleDraw} className="bg-[#0a0512]/50 border border-blue-900/30 rounded-xl p-6 space-y-4">
                <div>
                    <label className="block text-xs font-semibold tracking-wider text-blue-400 mb-2">WHAT IS YOUR QUESTION?</label>
                    <input
                        id="question-input"
                        type="text"
                        requiblue
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="e.g., Should I proceed with the proposed creative partnership?"
                        className="w-full bg-black/40 border border-blue-900/50 rounded-lg py-3 px-4 text-sm text-blue-200 placeholder-blue-900 focus:outline-none focus:border-blue-500 transition-all"
                    />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <label className="block text-xs font-semibold tracking-wider text-blue-400 mb-1">CHOOSE NUMBER OF CARDS (1 - 5)</label>
                        <div className="flex items-center gap-2 mt-1.5">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                    id={`btn-card-count-${num}`}
                                    key={num}
                                    type="button"
                                    onClick={() => setCardCount(num)}
                                    className={`w-10 h-10 rounded-lg border text-sm font-bold transition-all cursor-pointer ${cardCount === num
                                        ? 'bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                                        : 'border-blue-900/50 bg-black/20 text-blue-400 hover:border-blue-800'
                                        }`}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        id="btn-questiondraw-submit"
                        type="submit"
                        disabled={loading}
                        className="sm:self-end bg-gradient-to-r from-blue-800 to-indigo-900 border border-blue-400/20 text-blue-100 font-serif italic text-base py-3 px-8 rounded-lg shadow-xl hover:shadow-blue-500/10 transition-all cursor-pointer disabled:opacity-40 flex items-center justify-center gap-2"
                    >
                        {loading ? 'Aligning Cards...' : 'Draw Spread'}
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </form>

            {loading && (
                <div className="py-12 text-center space-y-3">
                    <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
                    <p className="text-sm text-blue-400/80">Calling forth your card spread, weaving cosmic interpretations...</p>
                </div>
            )}

            {/* Cards Layout & Revelations */}
            {drawn && (
                <div className="space-y-8">
                    {/* Card Spread Stage */}
                    <div className="bg-black/30 border border-blue-900/30 rounded-xl p-6 relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-blue-900/30 pb-3 mb-6">
                            <span className="text-xs tracking-widest text-blue-400 font-bold">YOUR DRAWN SPREAD ({drawnCards.length} CARDS)</span>
                            <button
                                id="btn-reveal-all"
                                type="button"
                                onClick={revealAll}
                                className="text-xs text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                            >
                                Reveal All
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-6 justify-center">
                            {drawnCards.map((card, idx) => {
                                const isRevealed = !!revealedCards[idx];
                                return (
                                    <div key={idx} className="w-44 h-68 perspective-1000 relative">
                                        <div
                                            onClick={() => toggleRevealCard(idx)}
                                            className="w-full h-full transform-style-3d transition-all duration-700 cursor-pointer relative"
                                            style={{ transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                                        >
                                            {/* Face Down */}
                                            <div className="absolute inset-0 border border-blue-400/20 rounded-xl bg-gradient-to-b from-[#1a1025] to-[#0a0512] shadow-2xl p-3 backface-hidden flex flex-col items-center justify-center hover:border-blue-500/50 transition-colors">
                                                <div className="absolute inset-2 border border-blue-900/30 rounded-lg flex flex-col items-center justify-center p-2">
                                                    {/* Rotating Ornate Symbol */}
                                                    <div className="w-10 h-10 mb-3 border border-blue-500/40 rotate-45 flex items-center justify-center">
                                                        <div className="w-6 h-6 border border-blue-500/20"></div>
                                                    </div>
                                                    <span className="text-[10px] tracking-widest text-blue-500/50 text-center font-serif">CARD {idx + 1}</span>
                                                    <span className="text-[8px] text-blue-600/60 mt-1 uppercase">TAP TO REVEAL</span>
                                                </div>
                                            </div>

                                            {/* Face Up */}
                                            <div className="absolute inset-0 border border-blue-400/50 rounded-xl bg-gradient-to-b from-[#2a1a3d] to-[#120a1f] shadow-[0_0_40px_rgba(168,85,247,0.15)] p-3 backface-hidden rotate-y-180 flex flex-col justify-between overflow-hidden">
                                                <div className="absolute inset-1.5 border border-blue-500/30 rounded-lg p-2 flex flex-col justify-between items-center bg-[#030008]/90">
                                                    <div className="w-full flex justify-between text-[8px] text-blue-400/70 font-serif">
                                                        <span>{card.type}</span>
                                                        <span>{idx + 1}</span>
                                                    </div>

                                                    <div className={`text-center my-auto flex flex-col items-center ${card.orientation === 'Reversed' ? 'rotate-180' : ''}`}>
                                                        <div className="w-10 h-10 rounded-full bg-blue-950/30 border border-blue-500/20 flex items-center justify-center mb-1.5">
                                                            <HelpCircle className="w-5 h-5 text-blue-400" />
                                                        </div>
                                                        <h4 className="font-serif text-xs font-bold text-blue-100 line-clamp-2">{card.name}</h4>
                                                        <span className="text-[7px] bg-blue-950/80 px-1.5 py-0.5 rounded text-blue-300 font-bold mt-1 tracking-wider uppercase">
                                                            {card.orientation}
                                                        </span>
                                                    </div>

                                                    <div className="w-full text-center border-t border-blue-950/60 pt-1">
                                                        <p className="text-[8px] text-blue-400/80 italic line-clamp-2">
                                                            "{card.meaning}"
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Spread Reading Interpretation */}
                    <div className="bg-[#0a0512]/50 border border-blue-900/30 rounded-xl p-6 space-y-4">
                        <div className="flex items-center gap-2 border-b border-blue-900/30 pb-2.5">
                            <Sparkles className="w-5 h-5 text-blue-400" />
                            <h3 className="font-serif text-lg font-bold text-blue-200">The Spiritual Synthesis</h3>
                        </div>

                        <div className="text-sm text-blue-300/90 leading-relaxed whitespace-pre-line space-y-4">
                            {reading}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}