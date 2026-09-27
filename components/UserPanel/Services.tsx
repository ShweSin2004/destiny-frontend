"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, MailOpen, Star } from "lucide-react";
import DailyDraw from "../DailyDraw/DailyDraw";
import QuestionDraw from "../QuestionDraw/QuestionDraw";
import AllReadersBox from "../AllReadersBox/AllReadersBox";
import { AccountType } from "@/api/type";
import AllRequests from "../AllRequests/AllRequests";

interface ServiceProp {
  allReaders: AccountType[];
}

export default function Services({ allReaders }: ServiceProp) {
  const [activePanel, setActivePanel] = useState<
    "dailydraw" | "questiondraw" | "allreaders" | "readingrequests"
  >("dailydraw");

  return (
    <>
      <button
        type="button"
        className="bg-[#0a0512] font-serif cursor-pointer font-semibold mx-auto shadow-md hover:text-white shadow-yellow-500/50 text-yellow-200 text-center border border-yellow-500 w-full h-8"
        onClick={() => setActivePanel("allreaders")}
      >
        Click here to consult with a psychic
      </button>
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
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border  font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "dailydraw"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-white-400 hover:border-blue-800"
            }`}
          >
            <Compass className="w-5 h-5" />
            DAILY DRAW
          </button>

          <button
            id="nav-questiondraw"
            onClick={() => {
              setActivePanel("questiondraw");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border  font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "questiondraw"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-white-400 hover:border-blue-800"
            }`}
          >
            <Sparkles className="w-5 h-5" />
            QUESTION SPREAD
          </button>

          <button
            id="nav-allreaders"
            onClick={() => {
              setActivePanel("allreaders");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border  font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "allreaders"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-white-400 hover:border-blue-800"
            }`}
          >
            <MailOpen className="w-5 h-5" />
            ALL READERS
          </button>

          <button
            id="nav-readingrequests"
            onClick={() => {
              setActivePanel("readingrequests");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border  font-bold tracking-wider transition-all cursor-pointer ${
              activePanel === "readingrequests"
                ? "bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                : "border-blue-900/50 bg-[#0a0512]/50 text-white-400 hover:border-blue-800"
            }`}
          >
            <MailOpen className="w-5 h-5" />
            PAST REQUESTS
          </button>
        </motion.div>
      </AnimatePresence>

      {activePanel == "dailydraw" && <DailyDraw />}

      {activePanel == "questiondraw" && (
        <div>
          <QuestionDraw />
        </div>
      )}

      {activePanel == "allreaders" && <AllReadersBox allUsers={allReaders} />}

      {activePanel == "readingrequests" && <AllRequests />}
    </>
  );
}
