"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, MailOpen } from "lucide-react";
import DailyDraw from "../DailyDraw/DailyDraw";
import QuestionDraw from "../QuestionDraw/QuestionDraw";
import AllReadersBox from "../AllReadersBox/AllReadersBox";
import { AccountRole, AccountType } from "@/api/type";

interface ServiceProp {
  allReaders: AccountType[];
}

export default function Services({ allReaders }: ServiceProp) {
  const [activePanel, setActivePanel] = useState<
    "dailydraw" | "questiondraw" | "readingrequests"
  >("dailydraw");

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 border-b border-blue-900/30 p-4"
        >
          <button
            id="nav-dailydraw"
            onClick={() => {
              setActivePanel("dailydraw");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "dailydraw"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-blue-400 hover:border-blue-800"
            }`}
          >
            <Compass className="w-4 h-4" />
            DAILY DRAW
          </button>

          <button
            id="nav-questiondraw"
            onClick={() => {
              setActivePanel("questiondraw");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "questiondraw"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-blue-400 hover:border-blue-800"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            QUESTION SPREAD
          </button>

          <button
            id="nav-readingrequests"
            onClick={() => {
              setActivePanel("readingrequests");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "readingrequests"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-blue-400 hover:border-blue-800"
            }`}
          >
            <MailOpen className="w-4 h-4" />
            PRIESTESS INQUIRIES
          </button>
        </motion.div>
      </AnimatePresence>

      {activePanel == "dailydraw" && <DailyDraw />}

      {activePanel == "questiondraw" && (
        <div>
          <QuestionDraw />
        </div>
      )}

      {activePanel == "readingrequests" && (
        <AllReadersBox allUsers={allReaders} />
      )}
    </>
  );
}
