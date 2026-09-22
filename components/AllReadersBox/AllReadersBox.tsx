"use client";
import { AccountType } from "@/api/type";
import { CrossIcon, FileText, Send, WandSparkles, X } from "lucide-react";
import { useState, useTransition } from "react";
import { createReadingRequest } from "./action";
import { toast } from "sonner";

interface ReadersBoxProp {
  allUsers: AccountType[];
}

export default function AllReadersBox({ allUsers }: ReadersBoxProp) {
  const [reader, setReader] = useState<AccountType | null>(null);
  const [pending, startTransition] = useTransition();
  const [question, setQuestion] = useState("");

  const handleSubmitRequest = () => {
    if (!reader || !question) return;

    startTransition(async () => {
      const res = await createReadingRequest({
        question,
        readerId: reader?.id,
      });
      if (res.success) {
        toast.success(res.message ?? "Reading requested successfully");
      } else {
        toast.error(res.message ?? "Reading request failed");
      }
    });
  };

  return (
    <>
      {/* List Table (Col 1-8) */}
      <div className="flex gap-4 w-full justify-between p-4">
        <div className="overflow-x-auto lg:col-span-8 bg-[#0a0512] border h-100 w-2/3 border-blue-950 rounded-xl p-2 overflow-y-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-blue-950 text-blue-400 font-bold tracking-wider text-[10px]">
                <th className="py-2.5 px-3">ID</th>
                <th className="py-2.5 px-3">NAME</th>
                <th className="py-2.5 px-3">EMAIL</th>
                <th className="py-2.5 px-3 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-950/40 text-blue-200">
              {allUsers.map((usr, index) => (
                <tr
                  key={usr.id}
                  className="hover:bg-blue-950/15 transition-colors"
                >
                  <td className="py-3 px-3 font-mono">{index + 1}</td>
                  <td className="py-3 px-3 font-semibold">{usr.name}</td>
                  <td className="py-3 px-3 text-blue-300">{usr.email}</td>
                  <td className="py-3 px-3 text-right">
                    <button
                      id={`btn-edit-usr-${usr.id}`}
                      onClick={() => {
                        setReader(usr);
                      }}
                      className="bg-blue-950/40 border border-blue-900/60 text-blue-300 hover:text-white hover:border-blue-600 px-2.5 py-1 rounded text-[10px] transition-all flex items-center gap-1 ml-auto cursor-pointer"
                    >
                      <WandSparkles className="w-3 h-3" /> Consult
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {reader && (
          <div className="lg:col-span-5 bg-[#0a0512]/50 border w-1/3 h-75 border-blue-900/30 rounded-xl p-6 space-y-4">
            <div className="flex justify-between border-b border-blue-900/30 ">
              <h3 className="font-serif text-md font-bold text-blue-300 pb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" />
                Dispatch New Query
              </h3>
              <button onClick={() => setReader(null)}>
                <X className="text-blue-300" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-blue-400 mb-2">
                  Consult with {reader.name}
                </label>
                <textarea
                  id="consultation-question-input"
                  required
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Share your full question, context, or areas of spiritual blockages..."
                  className="w-full bg-black/40 border border-blue-900/50 rounded-lg py-3 px-4 text-sm text-blue-200 placeholder-blue-900 focus:outline-none focus:border-blue-500 transition-all resize-none"
                />
              </div>

              <button
                id="btn-submit-consultation"
                type="submit"
                disabled={pending}
                className="w-full bg-gradient-to-r from-blue-800 to-indigo-900 border border-blue-400/20 text-blue-100 font-serif italic text-base py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-40 shadow-xl hover:shadow-blue-500/10"
              >
                {pending
                  ? "Dispatching Astral Query..."
                  : "Submit to Sanctuary"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
