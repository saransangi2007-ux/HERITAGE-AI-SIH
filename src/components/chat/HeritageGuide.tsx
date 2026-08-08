import { useEffect, useRef, useState } from "react";
import { BookMarked, Send, Sparkles, Bot, UserRound } from "lucide-react";
import { askHeritageGuide, SUGGESTED_QUESTIONS } from "../../lib/ai/chatbot";
import type { ChatMessage } from "../../lib/types";
import { cls, wait } from "../../lib/utils";

let idCounter = 0;
const nextId = () => `msg-${++idCounter}`;

export function HeritageGuide() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      role: "ai",
      content:
        "Namaste! I am the Heritage AI Guide for the Sun Temple at Konark and the Nalanda Mahavihara. I answer only from curated heritage data — I will not guess. Ask me who built these monuments, when, why they are damaged, how the AI reconstruction works, or what the confidence scores mean.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [hasReplied, setHasReplied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    setHasReplied(true);
    setMessages((m) => [...m, { id: nextId(), role: "user", content: q }]);
    await wait(700 + Math.random() * 500);
    const answer = askHeritageGuide(q);
    setMessages((m) => [...m, { id: nextId(), role: "ai", content: answer.text, sources: answer.sources }]);
    setBusy(false);
  };

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-sand-100/10 bg-ink-850 px-5 py-4">
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
          <Bot size={20} />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-verified ring-2 ring-ink-900" />
        </span>
        <div>
          <div className="font-serif text-lg text-sand-50">Heritage AI Guide</div>
          <div className="text-xs text-sand-400">Knowledge-based · answers from curated heritage data only</div>
        </div>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {messages.map((m) => (
          <div key={m.id} className={cls("flex gap-3", m.role === "user" ? "flex-row-reverse" : "")}>
            <span
              className={cls(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                m.role === "user" ? "bg-terra-500/20 text-terra-300" : "bg-gold-400/15 text-gold-300",
              )}
            >
              {m.role === "user" ? <UserRound size={15} /> : <Sparkles size={15} />}
            </span>
            <div
              className={cls(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                m.role === "user"
                  ? "rounded-tr-sm bg-terra-500/15 text-sand-100"
                  : "rounded-tl-sm bg-sand-100/8 text-sand-200",
              )}
            >
              {m.content}
              {m.sources && m.sources.length > 0 && (
                <div className="mt-3 border-t border-sand-100/10 pt-2">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-gold-400">
                    <BookMarked size={11} /> Sources
                  </div>
                  <ul className="space-y-1">
                    {m.sources.map((s) => (
                      <li key={s.title}>
                        {s.url ? (
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-sand-300 underline decoration-gold-300/40 underline-offset-2 hover:text-gold-200"
                          >
                            {s.title}
                          </a>
                        ) : (
                          <span className="text-xs text-sand-300">{s.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}

        {busy && (
          <div className="flex items-center gap-2 pl-11 text-xs text-sand-400">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-400 [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-400 [animation-delay:-0.1s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-400" />
            </span>
            Consulting the heritage dataset…
          </div>
        )}
      </div>

      {/* suggestions */}
      {!hasReplied && (
        <div className="flex flex-wrap gap-2 border-t border-sand-100/10 px-5 py-3">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => void send(q)}
              className="cursor-pointer rounded-full border border-gold-300/25 bg-gold-400/5 px-3 py-1.5 text-xs text-gold-200 transition hover:bg-gold-400/15"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        className="flex items-center gap-2 border-t border-sand-100/10 bg-ink-850 px-4 py-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Konark, Nalanda, reconstruction or evidence…"
          className="flex-1 rounded-full border border-sand-100/15 bg-ink-950 px-4 py-2.5 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gold-400 text-ink-950 transition hover:bg-gold-300 disabled:opacity-40"
          aria-label="Send"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
