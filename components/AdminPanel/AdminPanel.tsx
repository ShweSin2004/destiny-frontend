"use client";
import React, { useState, useEffect, useTransition } from "react";
import {
  Users,
  BookOpen,
  Layers,
  Plus,
  Edit3,
  Sparkle,
  CircleQuestionMark,
  Compass,
  MailOpen,
} from "lucide-react";
import { ReadingRequests, Decks, Card, AccountType } from "@/api/type";
import { createDeck, createnewCard, getAllCards, updateUser } from "./action";
import { toast } from "sonner";
import UsersBox from "../AllUsersBox/UsersBox";
import AllRequests from "../AllRequests/AllRequests";
import DailyDraw from "../DailyDraw/DailyDraw";
import QuestionDraw from "../QuestionDraw/QuestionDraw";

interface AdminProp {
  allUsers: AccountType[];
  deckList: Decks[];
}
export default function AdminPanel({ allUsers, deckList }: AdminProp) {
  const [activeTab, setActiveTab] = useState<
    "daily_draw" | "question_draw" | "users" | "requests" | "decks"
  >("users");
  const [chosenDeck, setChosenDeck] = useState<number>(1);
  const [pending, startTransition] = useTransition();
  const [cards, setCards] = useState<Card[] | null>();

  const [newDeckName, setNewDeckName] = useState("");
  const [numOfCards, setNumOfCards] = useState<number>(1);

  const [newCardName, setNewCardName] = useState("");
  const [newCardDesc, setNewCardDesc] = useState("");
  const [newMeaning, setNewMeaning] = useState("");
  const [reversed, setReversed] = useState<boolean>(false);

  const handleAddDeck = () => {
    startTransition(async () => {
      const res = await createDeck({
        name: newDeckName,
        numOfCards: numOfCards,
      });
      if (res.success) {
        toast.success(res.message ?? "New Deck Created Successfully");
      } else {
        toast.error(res.message ?? "New Deck Creation Failed");
      }
    });
  };

  const handleAddCard = () => {
    startTransition(async () => {
      const res = await createnewCard({
        deckId: chosenDeck,
        name: newCardName,
        description: newCardDesc,
        meaning: newMeaning,
        reversed: reversed,
        imagePath: null,
      });
      if (res.success) {
        toast.success(res.message ?? "Add card success");
      } else {
        toast.error(res.message ?? "Add card failed");
      }
    });
  };

  useEffect(() => {
    if (!chosenDeck) return;

    startTransition(async () => {
      const res = await getAllCards(chosenDeck);
      if (res.success) {
        setCards(res.data);
      } else {
        toast.error(res.message ?? "Failed to fetch cards");
      }
    });
  }, [chosenDeck]);

  console.log(activeTab, "BBBB");

  return (
    <>
      <div className="flex gap-2 bg-[#0a0512] border border-blue-950 p-1 rounded-lg">
        <button
          id="tab-admin-daily-draw"
          onClick={() => setActiveTab("daily_draw")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
            activeTab === "daily_draw"
              ? "bg-blue-900/60 text-white"
              : "text-blue-400 hover:text-blue-300"
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          Daily Draw
        </button>

        <button
          id="tab-admin-question-draw"
          onClick={() => setActiveTab("question_draw")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
            activeTab === "question_draw"
              ? "bg-blue-900/60 text-white"
              : "text-blue-400 hover:text-blue-300"
          }`}
        >
          <Sparkle className="w-3.5 h-3.5" />
          Question Draw
        </button>

        <button
          id="tab-admin-users"
          onClick={() => setActiveTab("users")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
            activeTab === "users"
              ? "bg-blue-900/60 text-white"
              : "text-blue-400 hover:text-blue-300"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          Users
        </button>
        <button
          id="tab-admin-requests"
          onClick={() => setActiveTab("requests")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
            activeTab === "requests"
              ? "bg-blue-900/60 text-white"
              : "text-blue-400 hover:text-blue-300"
          }`}
        >
          <MailOpen className="w-3.5 h-3.5" />
          Consultations
        </button>
        <button
          id="tab-admin-decks"
          onClick={() => setActiveTab("decks")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
            activeTab === "decks"
              ? "bg-blue-900/60 text-white"
              : "text-blue-400 hover:text-blue-300"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Decks & Cards
        </button>
      </div>

      {activeTab === "daily_draw" && <DailyDraw />}

      {activeTab === "question_draw" && <QuestionDraw />}

      {activeTab === "users" && <UsersBox allUsers={allUsers} />}

      {/* TAB CONTENT: REQUESTS */}
      {activeTab === "requests" && <AllRequests />}

      {/* TAB CONTENT: DECKS & CARDS */}
      {activeTab === "decks" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start p-4">
          {/* Deck management, details (Col 1-8) */}
          <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-blue-950/60 gap-4">
              <div>
                <span className="text-xs font-bold text-blue-400 block mb-1">
                  DECK INVENTORY
                </span>
                <div className="flex items-center gap-2">
                  <select
                    id="deck-select"
                    value={chosenDeck}
                    onChange={(e) => setChosenDeck(parseInt(e.target.value))}
                    className="bg-[#030008] border border-blue-950 rounded py-1 px-3 text-xs text-blue-200 focus:outline-none focus:border-blue-600"
                  >
                    {deckList.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.deckName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* List of current cards */}
            {cards ? (
              <div>
                <span className="text-[10px] font-bold text-blue-400 tracking-widest block mb-3">
                  CURRENT CARDS IN DECK ({cards.length})
                </span>
                {pending ? (
                  <div className="py-12 text-center text-xs text-blue-500/50">
                    Gathering cards from chest...
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-1">
                    {cards.map((card) => (
                      <div
                        key={card.id}
                        className="bg-[#030008] border border-blue-950/60 rounded p-2.5 text-left flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="font-serif text-xs font-bold text-blue-200 mt-0.5">
                            {card.name}
                          </h4>
                          <p className="text-[10px] text-blue-400/80 mt-1 line-clamp-2 italic">
                            "{card.description}"
                          </p>
                        </div>
                        <div className="border-t border-blue-950/40 mt-2 pt-1.5 flex flex-col gap-0.5 text-[8px] text-blue-500">
                          <span className="truncate">
                            {card.reversed ? "Reversed" : "Upright"}
                          </span>
                          <span className="truncate">
                            Meaning: {card.meaning || "None"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-blue-500/50">
                This deck is currently empty. Add cards using the form.
              </div>
            )}
          </div>

          {/* Builder Add forms (Col 9-12) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Form 1: Add Deck */}
            <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-4">
              <h4 className="font-serif text-xs font-bold text-blue-300 pb-2 border-b border-blue-950 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-blue-400" /> Construct New
                Deck
              </h4>

              <form onSubmit={handleAddDeck} className="space-y-3">
                <div>
                  <input
                    id="new-deck-name"
                    type="text"
                    required
                    value={newDeckName}
                    onChange={(e) => setNewDeckName(e.target.value)}
                    placeholder="Deck name (e.g. Crowley Thoth)"
                    className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3.5 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/50"
                  />
                </div>
                <div>
                  <input
                    id="new-deck-name"
                    type="number"
                    required
                    value={numOfCards}
                    onChange={(e) => setNumOfCards(parseInt(e.target.value))}
                    placeholder="Deck name (e.g. Crowley Thoth)"
                    className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3.5 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/50"
                  />
                </div>
                <button
                  id="btn-create-deck-submit"
                  type="submit"
                  className="w-full bg-blue-900/40 hover:bg-blue-900 text-blue-200 hover:text-white font-semibold text-xs py-1.5 rounded transition-all border border-blue-800/50"
                >
                  Create New Deck
                </button>
              </form>
            </div>

            {/* Form 2: Add Card */}
            <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-4">
              <h4 className="font-serif text-xs font-bold text-blue-300 pb-2 border-b border-blue-950 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-blue-400" /> Forge card in
                Deck
              </h4>

              <form onSubmit={handleAddCard} className="space-y-3">
                <div>
                  <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">
                    CARD NAME
                  </label>
                  <input
                    id="new-card-name"
                    type="text"
                    required
                    value={newCardName}
                    onChange={(e) => setNewCardName(e.target.value)}
                    placeholder="e.g. Ace of Swords"
                    className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40"
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">
                    ESOTERIC DESCRIPTION
                  </label>
                  <textarea
                    id="new-card-description"
                    rows={2}
                    value={newCardDesc}
                    onChange={(e) => setNewCardDesc(e.target.value)}
                    placeholder="Core description..."
                    className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40 resize-none"
                  />
                </div>
                <button
                  id="reversed"
                  type="button"
                  onClick={() => setReversed((prev) => !prev)}
                  className={`w-full text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer ${
                    reversed
                      ? "bg-red-500 hover:bg-red-700"
                      : "bg-blue-900/60 hover:bg-blue-800"
                  }`}
                >
                  Reversed
                </button>

                <div>
                  <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">
                    MEANING
                  </label>
                  <input
                    id="new-card-meaning-upright"
                    type="text"
                    value={newMeaning}
                    onChange={(e) => setNewMeaning(e.target.value)}
                    placeholder="Quick upright meaning..."
                    className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40"
                  />
                </div>
                <button
                  id="btn-forge-card"
                  type="submit"
                  className="w-full bg-blue-900/60 hover:bg-blue-800 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer"
                >
                  Create New Card
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
