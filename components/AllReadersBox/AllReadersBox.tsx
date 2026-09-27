"use client";
import { AccountType } from "@/api/type";
import {
  CrossIcon,
  FileText,
  Send,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react";
import { useState, useTransition } from "react";
import { createReadingRequest } from "./action";
import { toast } from "sonner";
import ReadingRequestMod from "../ReadingRequestModal/ReadingRequestModal";

interface ReadersBoxProp {
  allUsers: AccountType[];
}

export default function AllReadersBox({ allUsers }: ReadersBoxProp) {
  const [reader, setReader] = useState<AccountType | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* List Table (Col 1-8) */}
      <div className="p-4">
        <div className="pb-4">
          <h2 className="font-serif text-3xl font-bold text-white-200 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-white-400" />
            All Readers
          </h2>
          <p className="text-blue-400/70 mt-1">
            Choose a reader you feel align with to seek guidance.
          </p>
        </div>
        <div className="flex gap-4 w-full justify-between pt-2">
          <div className="overflow-x-auto lg:col-span-8 bg-[#0a0512] border h-100 w-2/3 border-blue-950 rounded-xl p-2 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-blue-950 text-white-400 font-bold tracking-wider">
                  <th className="py-2.5 px-3">ID</th>
                  <th className="py-2.5 px-3">NAME</th>
                  <th className="py-2.5 px-3">EMAIL</th>
                  <th className="py-2.5 px-3 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-950/40 text-white-200">
                {allUsers.map((usr, index) => (
                  <tr
                    key={usr.id}
                    className="hover:bg-blue-950/15 transition-colors"
                  >
                    <td className="py-3 px-3 font-mono">{index + 1}</td>
                    <td className="py-3 px-3 font-semibold">{usr.name}</td>
                    <td className="py-3 px-3 text-white-300">{usr.email}</td>
                    <td className="py-3 px-3 text-right">
                      <button
                        id={`btn-edit-usr-${usr.id}`}
                        onClick={() => {
                          setReader(usr);
                          setOpen(true);
                        }}
                        className="bg-yellow-950/40 border border-yellow-900/60 text-yellow-200 hover:text-white hover:border-yellow-600 px-2.5 py-1 rounded transition-all flex items-center gap-1 ml-auto cursor-pointer"
                      >
                        <WandSparkles className="w-4 h-4" /> Consult
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {reader ? (
            <ReadingRequestMod open={open} setOpen={setOpen} reader={reader}/>
          ) : (
            <div className="lg:col-span-5 bg-[#0a0512]/50 border w-1/3 h-75 text-center border-blue-900/30 rounded-xl p-6 space-y-4">
              <h1 className="text-white-500/60 pt-15">
                Select a reader you feel a connection with to seek guidance.
              </h1>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
