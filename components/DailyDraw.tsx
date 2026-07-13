import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Eye, Sparkles } from 'lucide-react';
import { services } from '@/api/daily-draw';
import { Card } from '@/api/daily-draw/type';

export default function DailyDraw() {
    const [drawn, setDrawn] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);
    const [cardData, setCardData] = useState<Card | null>(null);

    const drawCard = async () => {
        setIsFlipped(false)

        try {
            const res = await services.dailydraw()
            setCardData(res.data.data)
            setDrawn(true)
            setIsFlipped(true)

        } catch (error) {
            console.log("[[ERROR MESSAGE INCOMING.....]]\n" + error)
        }
    }

    return (
        <>
            <div id="dailydraw-container" className="space-y-6 mx-auto my-auto">
                <div>
                    <h2 className="font-serif text-2xl font-bold italic text-blue-200 flex items-center gap-2">
                        <Compass className="w-6 h-6 text-blue-400" />
                        The Daily Draw
                    </h2>
                    <p className="text-xs text-blue-400/70 mt-1">Acquire your singular guidance, aligning your morning intent with the cosmic flow.</p>
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-12 space-y-6 mx-auto gap-8 items-center py-4">
                {/* Card Stage (Col 1-5) */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center py-6">
                    <div className="relative w-64 h-96 perspective-1000">
                        <AnimatePresence mode="wait">
                            {!drawn ? (
                                // Initial State: Mystical floating face-down card
                                <motion.div
                                    key="un-drawn"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={drawCard}
                                    className="w-full h-full border border-blue-400/20 rounded-2xl bg-gradient-to-b from-[#1a1025] to-[#0a0512] shadow-2xl relative group cursor-pointer overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-blue-950/20 pointer-events-none" />

                                    {/* Ornate patterns inside card back */}
                                    <div className="absolute inset-2 border border-blue-900/30 rounded-xl flex flex-col items-center justify-center p-4">
                                        <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-blue-900/40"></div>
                                        <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-blue-900/40"></div>
                                        <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-blue-900/40"></div>
                                        <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-blue-900/40"></div>

                                        <motion.div
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                            className="text-blue-400 group-hover:text-blue-300 flex flex-col items-center gap-2 text-center"
                                        >
                                            {/* Rotating Ornate Symbol */}
                                            <div className="w-12 h-12 mb-4 border border-blue-500/40 rotate-45 flex items-center justify-center">
                                                <div className="w-8 h-8 border border-blue-500/20"></div>
                                            </div>
                                            <span className="font-serif text-sm tracking-widest text-blue-400/80 group-hover:text-blue-300 mt-2">DESTINY TAROT</span>
                                            <span className="text-[10px] text-blue-600 tracking-wider">TAP TO CONVERT INTENT</span>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ) : (                // Card Drawn: Flip Card component
                                <motion.div
                                    key="drawn-card"
                                    initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                                    className="w-full h-full transform-style-3d relative transition-all duration-700"
                                    style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                                >
                                    {/* Card Back (Active during flip) */}
                                    <div className="absolute inset-0 w-full h-full border border-blue-400/20 rounded-2xl bg-gradient-to-b from-[#1a1025] to-[#0a0512] shadow-2xl p-4 backface-hidden flex flex-col items-center justify-center">
                                        <div className="w-full h-full border border-blue-600/30 rounded-xl flex flex-col items-center justify-center relative bg-[#090412]">
                                            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-500/20"></div>
                                            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-500/20"></div>
                                            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-500/20"></div>
                                            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-500/20"></div>
                                            <Sparkles className="w-10 h-10 text-blue-500/30 animate-pulse" />
                                        </div>
                                    </div>

                                    {/* Card Front */}
                                    <div className="absolute inset-0 w-full h-full border border-blue-400/50 rounded-2xl bg-gradient-to-b from-[#2a1a3d] to-[#120a1f] shadow-[0_0_40px_rgba(168,85,247,0.15)] p-4 backface-hidden rotate-y-180 flex flex-col justify-between overflow-hidden">
                                        {/* Glowing background highlights inside card front */}
                                        <div className="absolute -top-16 -left-16 w-36 h-36 bg-blue-600/10 blur-3xl pointer-events-none rounded-full" />
                                        <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-indigo-600/10 blur-3xl pointer-events-none rounded-full" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {cardData && (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key="tarot-reading"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="space-y-4"
                                >
                                    <div className="bg-[#0e071a] mx-auto my-auto border border-purple-950 rounded-xl p-5 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-3">
                                            <Sparkles className="w-4 h-4 text-purple-500/40" />
                                        </div>

                                        <span className="text-[10px] tracking-widest text-purple-500 font-bold block mb-1">THE DIVINE REVELATION</span>
                                        <h3 className="font-serif text-lg font-bold text-purple-200">
                                            {cardData?.name} — <span className="text-purple-400">{cardData.reversed ? 'Reversed' : 'Upright'}</span>
                                        </h3>

                                        <p className="text-xs text-purple-400/80 mt-2 italic leading-relaxed">
                                            "{cardData.description}"
                                        </p>
                                        <p className="text-xs text-purple-400/80 mt-2 italic leading-relaxed">
                                            "{cardData.meaning}"
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}