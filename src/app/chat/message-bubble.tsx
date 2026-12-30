import { memo } from "react";
import { Markdown } from "../markdown";
import { CopyButton } from "./copy-button";
import type { Message } from "./types";

/**
 * One message and its copy button. Memoized so a reply streaming in only re-renders its own bubble: the messages
 * above it keep the same object, so React skips them and their Markdown isn't parsed again.
 */
export const MessageBubble = memo(function MessageBubble({ message, showCopy }: { message: Message; showCopy: boolean }) {
  return (
    <div
      className={`flex max-w-[88%] flex-col gap-0.5 ${message.role === "user" ? "items-end self-end" : "items-start self-start"}`}
    >
      <div
        className={
          message.role === "user"
            ? "whitespace-pre-wrap rounded-2xl rounded-br-md border border-[#66D9FF]/25 bg-[#66D9FF]/15 px-3.5 py-2 text-[14.5px] leading-relaxed text-[#E6F1FF]"
            : "rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.05] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-[#DCE6F5]"
        }
      >
        {message.role === "user" ? message.content : <Markdown text={message.content} />}
      </div>
      {showCopy && <CopyButton text={message.content} />}
    </div>
  );
});
