"use client";

import { Button } from "@/components/ui/shadcn/button";
import { ArrowRight } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useEffect, useRef } from "react";
import { ChatMessage } from "@/types/chatbot";

const suggestedMessages = ["dates", "music", "area"] as const;

type ChatbotListProps = {
  messages: ChatMessage[];
  onSubmit: (message: string) => void;
  onBookDate: (isoDate: string) => void;
  isLoading: boolean;
};

export function ChatbotList({ messages, onSubmit, onBookDate, isLoading }: ChatbotListProps) {
  const t = useTranslations("LandingPage.Chatbot");
  const { name } = useSiteConfig();
  const format = useFormatter();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Keep the newest message (or the "thinking" bubble) in view
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="scroll-bar-edited mb-5 flex w-full flex-1 flex-col gap-3 overflow-y-auto pr-3">
      <div className="mt-auto flex flex-col gap-4">
        {messages.map((message) => {
          if (message.role === "user") {
            return (
              <div key={message.id} className="flex flex-col items-end gap-1.5">
                <span className="text-subtle-foreground text-xs font-semibold tracking-wide uppercase">
                  {t("userLabel")}
                </span>
                <p className="bg-primary/12 border-primary/30 text-foreground max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-relaxed whitespace-pre-line">
                  {message.content}
                </p>
              </div>
            );
          }

          return (
            <div key={message.id} className="flex flex-col items-start gap-1.5">
              <span className="text-primary text-xs font-semibold tracking-wide uppercase">
                {t("assistantLabel", { name })}
              </span>
              <p className="bg-card text-muted-foreground max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-relaxed whitespace-pre-line">
                {message.content}
              </p>
              {message.freeDate && (
                <Button size="sm" onClick={() => onBookDate(message.freeDate!)}>
                  {t("bookDate", {
                    date: format.dateTime(new Date(`${message.freeDate}T12:00`), {
                      dateStyle: "long",
                    }),
                  })}
                  <ArrowRight />
                </Button>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex flex-col items-start gap-1.5">
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">
              {t("assistantLabel", { name })}
            </span>
            <p className="bg-card text-subtle-foreground animate-pulse rounded-2xl border px-4 py-3 text-sm">
              {t("thinking")}
            </p>
          </div>
        )}
      </div>
      <div>
        {messages.length === 1 && (
          <div className="flex flex-col gap-2">
            <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
              {t("suggestedTitle")}
            </p>
            <ul className="flex flex-col gap-2">
              {suggestedMessages.map((key) => (
                <li key={key}>
                  <button
                    className="hover:bg-accent hover:border-border-strong w-full cursor-pointer rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => onSubmit(t(`suggested.${key}`))}
                    disabled={isLoading}
                  >
                    {t(`suggested.${key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
