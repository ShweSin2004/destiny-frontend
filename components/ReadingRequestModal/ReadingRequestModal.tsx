import { AccountType, ReadingRequests } from "@/api/type";
import { useState, useTransition } from "react";
import { createReadingRequest } from "../AllReadersBox/action";
import { toast } from "sonner";
import { FileText, Send, X } from "lucide-react";
import { updateReadingRequest } from "./action";

interface ReadingRequestMod {
  reader: AccountType | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  reading?: ReadingRequests | null;
  onSuccess?: () => Promise<void>;
}

export default function ReadingRequestMod({
  reader,
  open,
  setOpen,
  reading,
  onSuccess,
}: ReadingRequestMod) {
  const [pending, startTransition] = useTransition();
  const [question, setQuestion] = useState<string>(
    reading ? reading.requestQuestion : "",
  );

  const handleSubmitRequest = () => {
    if (!reader || !question) return;

    startTransition(async () => {
      if (reading) {
        const res = await updateReadingRequest(reading.id, {
          question,
          readerId: reader.id,
        });
        if (res.success) {
          toast.success("Updated successfully");
        } else {
          toast.error("Update failed");
        }
      } else {
        const res = await createReadingRequest({
          question,
          readerId: reader?.id,
        });
        if (res.success) {
          toast.success("Created successfully");
        } else {
          toast.error("Creation failed");
        }
      }
      setOpen(false);
      onSuccess && (await onSuccess());
    });
  };

  return (
    <>
      {open && (
        <div className="lg:col-span-5 bg-[#0a0512]/50 border w-1/3 h-75 border-blue-900/30 rounded-xl p-6 space-y-4">
          <div className="flex justify-between border-b border-blue-900/30 ">
            <h3 className="font-serif text-md font-bold text-white-300 pb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-white-400" />
              Dispatch New Query
            </h3>
            <button onClick={() => setOpen(false)}>
              <X className="text-white-300" />
            </button>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold tracking-wider text-white-400 mb-2">
                Consult with {reader && reader.name}
              </label>
              <textarea
                id="consultation-question-input"
                required
                rows={4}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Share your full question, context, or areas of spiritual blockages..."
                className="w-full bg-black/40 border border-blue-900/50 rounded-lg py-3 px-4 text-sm text-white-200 placeholder-blue-900 focus:outline-none focus:border-blue-500 transition-all resize-none"
              />
            </div>

            <button
              id="btn-submit-consultation"
              type="button"
              onClick={handleSubmitRequest}
              disabled={pending}
              className="w-full bg-gradient-to-r from-blue-800 to-indigo-900 border border-blue-400/20 text-white-100 font-serif italic text-base py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-40 shadow-xl hover:shadow-blue-500/10"
            >
              {pending ? "Dispatching Astral Query..." : "Submit to Sanctuary"}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
