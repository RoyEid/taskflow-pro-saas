import { SendHorizontal } from "lucide-react";
import Avatar from "./Avatar";

const messages = [
  { name: "Sami Kabbani", text: "Homepage motion pass is ready. Who can check it?" },
  { name: "Lina Chatti", text: "I will. Moving it to Review now." },
];

/* Floating chat excerpt: the conversation sits next to the board. */
function ChatCard() {
  return (
    <div className="lp-panel-shadow w-full rounded-2xl border border-white/60 bg-white/90 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/90">
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
          Team chat
        </span>
        <span className="lp-tabular ml-auto text-[10.5px] font-medium tf-text-subtle">
          just now
        </span>
      </div>

      <ul className="mt-3 flex flex-col gap-2.5">
        {messages.map((message) => (
          <li key={message.name} className="flex items-start gap-2">
            <Avatar name={message.name} size={22} />
            <p className="text-[12px] font-medium leading-snug tf-text">
              {message.text}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 py-1.5 pl-3 pr-1.5 text-[11.5px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Write a message
        <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-md bg-amber-600 text-white">
          <SendHorizontal size={12} />
        </span>
      </div>
    </div>
  );
}

export default ChatCard;
