"use client";

import { useEffect, useRef } from "react";
import { SpotlightCard } from "../spotlight-card";
import { MessageBubble } from "./message-bubble";
import type { Message } from "./types";

/** The thread: each message, the thinking and error lines, and the follow-up questions offered after a reply */
export function MessageList({
  messages,
  isSending,
  error,
  suggestions,
  onSend,
}: {
  messages: Message[];
  isSending: boolean;
  error: string | null;
  suggestions: string[];
  onSend: (text: string) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const seen = useRef({ count: 0, sending: false });

  // Glide to the bottom when something is added (a message, the thinking line, the follow-ups). While a reply grows
  // line by line, jump instead: a new smooth scroll on every redraw never catches up and looks like stuttering
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const changed = messages.length !== seen.current.count || isSending !== seen.current.sending;
    seen.current = { count: messages.length, sending: isSending };
    list.scrollTo({ top: list.scrollHeight, behavior: changed ? "smooth" : "auto" });
  }, [messages, isSending]);

  return (
    <div
      ref={listRef}
      role="log"
      aria-live="polite"
      // Screen readers wait for the reply to finish instead of reading every chunk as it arrives
      aria-busy={isSending}
      className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-3.5 thin-scrollbar"
    >
      {messages.map((message, i) => (
        <MessageBubble
          key={message.id}
          message={message}
          // Not offered on a reply that is still streaming in, since it would copy half a message
          showCopy={!(isSending && message.role === "assistant" && i === messages.length - 1)}
        />
      ))}
      {isSending && messages[messages.length - 1]?.role === "user" && (
        <p className="font-mono text-xs text-[#66D9FF]/80 motion-safe:animate-pulse">Thinking…</p>
      )}
      {error && <p className="text-sm text-red-300">{error}</p>}
      {suggestions.length > 0 && (
        <div className="mt-1 flex flex-col gap-1.5">
          <p className="px-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#66D9FF]/90">Ask next</p>
          {suggestions.map((prompt) => (
            <SpotlightCard key={prompt} as="div" spotlightRadius={160} className="relative rounded-xl">
              <button
                type="button"
                onClick={() => onSend(prompt)}
                className="w-full rounded-xl border border-[#66D9FF]/25 bg-[#66D9FF]/[0.06] px-3.5 py-2 text-left text-[13.5px] leading-snug text-[#E6F1FF] transition-colors hover:border-[#66D9FF]/55 hover:bg-[#66D9FF]/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#66D9FF]"
              >
                {prompt}
              </button>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
