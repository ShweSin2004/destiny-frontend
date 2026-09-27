"use client";
import React, { useState, useTransition } from "react";
import { Sparkles, RefreshCw, Send, HelpCircle } from "lucide-react";
import { Card } from "@/api/daily-draw/type";
import { getQuestionDraw } from "./action";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

export default function QuestionDraw() {
  const [question, setQuestion] = useState("");
  const [numOfCards, setNumOfCards] = useState(3);
  const [pending, startTransition] = useTransition();
  const [drawn, setDrawn] = useState(false);
  const [drawnCards, setDrawnCards] = useState<Card[] | null>(null);
  const [reversed, setReversed] = useState(false);
  const [revealedCards, setRevealedCards] = useState<Record<number, boolean>>(
    {},
  );

  const deckId = 1;

  const handleDraw = () => {
    setRevealedCards([]);
    if (!question || !numOfCards) {
      toast.error("Fields cannot be empty");
      return;
    }

    startTransition(async () => {
      const res = await getQuestionDraw({
        deckId,
        question,
        numOfCards,
        reversed,
      });

      if (res.success) {
        toast.success(res.message ?? "Cards drawn successfully");
        setDrawn(true);
        setDrawnCards(res.data);
      } else {
        toast.error(res.message ?? "Cards drawn failed");
        setDrawn(false);
      }
    });
  };

  const toggleRevealCard = (index: number) => {
    setRevealedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const revealAll = () => {
    const allRevealed: Record<number, boolean> = {};
    drawnCards &&
      drawnCards.forEach((_, i) => {
        allRevealed[i] = true;
      });
    setRevealedCards(allRevealed);
  };

  return (
    <div id="questiondraw-container" className="space-y-6 p-4">
      <div>
        <h2 className="font-serif text-3xl font-bold text-white-200 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-white-400" />
          The Question Spread
        </h2>
        <p className="text-blue-400/70 mt-1">
          Focus your mind, state your query, and draw 1 to 5 cards to decode the
          hidden pathways of time.
        </p>
      </div>

      {/* Inputs Form */}
      <form className="bg-[#0a0512]/50 border border-blue-900/30 rounded-xl p-6 space-y-4">
        <div>
          <label className="block font-semibold text-lg tracking-wider text-white-400 mb-2">
            WHAT IS YOUR QUESTION?
          </label>
          <input
            id="question-input"
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., Will I survive?"
            className="w-full bg-black/40 border border-blue-900/50 rounded-lg py-3 px-4 text-sm text-white-200 placeholder-blue-900 focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <label className="block text-sm font-semibold tracking-wider text-white-400 mb-1">
              CHOOSE NUMBER OF CARDS (1 - 5)
            </label>
            <div className="flex items-center gap-2 mt-1.5">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  id={`btn-card-count-${num}`}
                  key={num}
                  type="button"
                  onClick={() => setNumOfCards(num)}
                  className={`w-10 h-10 rounded-lg border text-sm font-bold transition-all cursor-pointer ${
                    numOfCards === num
                      ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                      : "border-blue-900/50 bg-black/20 text-white-400 hover:border-blue-800"
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                id="reversed"
                type="button"
                onClick={() => setReversed((prev) => !prev)}
                className={`p-2 text-white-100 font-serif italic text-base rounded-lg shadow-xl transition-all cursor-pointer border flex items-center justify-center gap-2 ${
                  reversed
                    ? "bg-gradient-to-r from-red-800 to-rose-900 border-red-400/30 hover:shadow-red-500/10"
                    : "bg-gradient-to-r from-blue-800 to-indigo-900 border-blue-400/20 hover:shadow-blue-500/10"
                }`}
              >
                Reversed ?
              </button>
            </div>
          </div>

          <button
            id="btn-questiondraw-submit"
            type="button"
            disabled={pending}
            onClick={handleDraw}
            className="sm:self-end bg-gradient-to-r from-blue-800 to-indigo-900 border border-blue-400/20 text-white-100 font-serif italic text-base py-3 px-8 rounded-lg shadow-xl hover:shadow-blue-500/10 transition-all cursor-pointer disabled:opacity-40 flex items-center justify-center gap-2"
          >
            {pending ? "Aligning Cards..." : "Draw Spread"}
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>

      {pending && (
        <div className="py-12 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-white-500 animate-spin mx-auto" />
          <p className="text-sm text-white-400/80">
            Calling forth your card spread, weaving cosmic interpretations...
          </p>
        </div>
      )}

      {/* Cards Layout & Revelations */}
      {drawn && drawnCards && (
        <div className="space-y-8">
          {/* Card Spread Stage */}
          <div className="bg-black/30 border border-blue-900/30 rounded-xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-blue-900/30 pb-3 mb-6">
              <span className="text-sm tracking-widest text-white-400 font-bold">
                YOUR DRAWN SPREAD ({drawnCards.length} CARDS)
              </span>
              <button
                id="btn-reveal-all"
                type="button"
                onClick={revealAll}
                className="text-sm text-white-400 hover:text-white-300 transition-colors cursor-pointer"
              >
                Reveal All
              </button>
            </div>

            <div className="flex flex-wrap gap-6 justify-center">
              {drawnCards.map((card, idx) => {
                const isRevealed = !!revealedCards[idx];
                return (
                  <div
                    key={idx}
                    className="w-44 h-68 relative"
                    style={{
                      perspective: "1000px",
                    }}
                  >
                    <div
                      onClick={() => toggleRevealCard(idx)}
                      className="w-full h-full relative cursor-pointer transition-transform duration-700"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: isRevealed
                          ? "rotateY(180deg)"
                          : "rotateY(0deg)",
                      }}
                    >
                      {/* Face Down */}
                      <div
                        className="absolute inset-0 border border-blue-400/20 rounded-xl bg-gradient-to-b from-[#1a1025] to-[#0a0512] shadow-2xl p-3 flex flex-col items-center justify-center hover:border-blue-500/50 transition-colors"
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                        }}
                      >
                        <div className="absolute inset-2 border border-blue-900/30 rounded-lg flex flex-col items-center justify-center p-2">
                          <div className="w-10 h-10 mb-3 border border-blue-500/40 rotate-45 flex items-center justify-center">
                            <div className="w-6 h-6 border border-blue-500/20" />
                          </div>

                          <span className="text-[10px] tracking-widest text-white-500/50 text-center font-serif">
                            CARD {idx + 1}
                          </span>

                          <span className="text-[8px] text-white-600/60 mt-1 uppercase">
                            TAP TO REVEAL
                          </span>
                        </div>
                      </div>

                      {/* Face Up */}
                      <div
                        className="absolute inset-0 border border-blue-400/50 rounded-xl bg-gradient-to-b from-[#2a1a3d] to-[#120a1f] shadow-[0_0_40px_rgba(168,85,247,0.15)] p-3 flex flex-col justify-between overflow-hidden"
                        style={{
                          transform: "rotateY(180deg)",
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                        }}
                      >
                        <div className="absolute inset-1.5 border border-blue-500/30 rounded-lg p-2 flex flex-col justify-between items-center bg-[#030008]/90">
                          <div
                            className={`text-center my-auto flex flex-col items-center ${
                              card.reversed ? "rotate-180" : ""
                            }`}
                          >
                            <div className="w-10 h-10 rounded-full bg-blue-950/30 border border-blue-500/20 flex items-center justify-center mb-1.5">
                              <HelpCircle className="w-5 h-5 text-white-400" />
                            </div>

                            <h4 className="font-serif text-sm font-bold text-white-100 line-clamp-2">
                              {card.name}
                            </h4>

                            <span className="text-[7px] bg-blue-950/80 px-1.5 py-0.5 rounded text-white-300 font-bold mt-1 tracking-wider uppercase">
                              {card.reversed ? "REVERSED" : "UPRIGHT"}
                            </span>
                          </div>

                          <div className="w-full text-center border-t border-blue-950/60 pt-1">
                            <p className="text-[8px] text-white-400/80 italic line-clamp-2">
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
          <div className="flex flex-col gap-3">
            {drawnCards &&
              drawnCards.map((card, idx) => (
                <AnimatePresence mode="wait" key={idx}>
                  <motion.div
                    key="tarot-reading"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4"
                  >
                    <div className="bg-[#0e071a] mx-auto my-auto border border-blue-950 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3">
                        <Sparkles className="w-4 h-4 text-white-500/40" />
                      </div>

                      <span className="text-[10px] tracking-widest text-white-500 font-bold block mb-1">
                        THE DIVINE REVELATION
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-yellow-500">
                        {card?.name} —{" "}
                        <span
                          className={`border rounded-4xl px-4 py-1 ${
                            card.reversed ? "text-red-500" : "text-green-500"
                          }`}
                        >
                          {card.reversed ? "Reversed" : "Upright"}
                        </span>
                      </h3>

                      <p className="text-lg text-white-400/80 mt-2 leading-relaxed">
                        {card.description}
                      </p>
                      <p
                        className={`text-xl font-semibold mt-2 leading-relaxed 
                          ${card.reversed ? "text-red-500" : "text-green-500"}`}
                      >
                        {card.meaning}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
