"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { isMenuOpen } from "../use-dismiss";
import { listenForQuestions } from "./ask-event";
import { ChatHeader } from "./chat-header";
import { Composer } from "./composer";
import { followUps } from "./follow-ups";
import { MessageList } from "./message-list";
import { StarterPrompts } from "./starter-prompts";
import { useChat } from "./use-chat";

/**
 * Floating hybrid BEAM-E drawer. Mounted once in the site layout so conversations survive route navigation.
 * Closed by default: renders a minimal Concept D pill on desktop and a compact 46x46 glowing orb on mobile.
 */
export function ChatPanel({ className = "" }: { className?: string }) {
  const chat = useChat();
  const [open, setOpen] = useState(false);

  // Project cards dispatch `beame:ask`; open the sheet and send immediately while preserving thread history.
  const onQuestion = useEffectEvent((question: string) => {
    setOpen(true);
    void chat.send(question);
  });
  useEffect(() => listenForQuestions(onQuestion), []);

  // Escape closes the drawer unless a nested menu (e.g. ModelPicker) is currently open and claims Escape first.
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isMenuOpen()) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const showFollowUps = !chat.isSending && !chat.error && chat.messages[chat.messages.length - 1]?.role === "assistant";
  const suggestions = showFollowUps ? followUps(chat.messages) : [];

  return (
    <>
      {/* Closed trigger: minimal frosted pill on desktop, compact 46x46 glowing cyan orb on <640px. No avatar when closed. */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          aria-controls="chat"
          aria-label="Ask BEAM-E"
          className={`fixed bottom-5 right-5 z-50 inline-flex h-11 items-center gap-2.5 rounded-full border border-[#66D9FF]/35 bg-[#080B14]/88 px-4 text-[13.5px] font-medium tracking-[-0.01em] text-[#E6F1FF] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#66D9FF]/65 hover:bg-[#0D1322]/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66D9FF] max-sm:bottom-4 max-sm:right-4 max-sm:size-[46px] max-sm:justify-center max-sm:px-0 ${className}`}
          style={{
            boxShadow:
              "0 14px 36px -6px rgba(0, 0, 0, 0.65), 0 0 26px -6px rgba(102, 217, 255, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          }}
        >
          <span className="relative flex size-2.5 shrink-0 items-center justify-center max-sm:size-3">
            <span
              aria-hidden="true"
              className="absolute inline-flex size-full rounded-full bg-[#66D9FF]/60 motion-safe:animate-ping"
            />
            <span
              aria-hidden="true"
              className="relative inline-flex size-2 rounded-full bg-[#66D9FF] shadow-[0_0_10px_rgba(102,217,255,0.95)] max-sm:size-2.5"
            />
          </span>
          <span className="max-sm:sr-only">Ask BEAM-E</span>
        </button>
      )}

      {/* Open frosted-glass drawer */}
      {open && (
        <aside
          id="chat"
          role="complementary"
          aria-label="Ask me about Caleb"
          className={`fixed bottom-5 right-5 z-50 flex h-[min(580px,calc(100dvh-6rem))] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#080B14]/92 backdrop-blur-2xl max-sm:bottom-3 max-sm:right-3 max-sm:h-[min(560px,calc(100dvh-4.5rem))] ${className}`}
          style={{
            boxShadow:
              "0 30px 75px -12px rgba(0, 0, 0, 0.72), 0 0 46px -12px rgba(102, 217, 255, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          }}
        >
          <ChatHeader phase={chat.phase} onClose={() => setOpen(false)} />

          {chat.messages.length > 0 ? (
            <MessageList
              messages={chat.messages}
              isSending={chat.isSending}
              error={chat.error}
              suggestions={suggestions}
              onSend={chat.send}
            />
          ) : (
            <StarterPrompts onSend={chat.send} disabled={chat.isSending} />
          )}

          <Composer
            draft={chat.draft}
            notice={chat.notice}
            isSending={chat.isSending}
            modelId={chat.modelId}
            onDraftChange={chat.changeDraft}
            onModelChange={chat.setModelId}
            onSend={chat.send}
            onStop={chat.stop}
          />
        </aside>
      )}
    </>
  );
}
