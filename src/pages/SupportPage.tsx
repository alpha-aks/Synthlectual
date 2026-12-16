import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "@iconify/react";
import { SupportOrb } from "../components/SupportOrb";
import { SupportSection } from "../components/SupportSection";
import { generateSupportReply, type BotReply } from "../data/supportChatbotEngine";
import { COMPANY_INFO } from "../data/synthlectualData";

interface SupportPageProps {
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  reply?: BotReply;
}

const STARTER_PROMPTS = [
  "Chemical Engineering & Plant Design",
  "Complete Services & All Information",
  "API Process R&D & Tech Transfer",
  "USFDA, EDQM & EUGMP Audits",
  "MPCB & CPCB permissions (CTE, CTO, EPR)",
  "DISH & PESO Approvals & HAZOP/HIRA",
  "Environmental Clearance & ETP/STP",
  "Pune & Thane Offices, GST & UDYAM",
];

export function SupportPage({ onNavigate, onOpenContact }: SupportPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [orbState, setOrbState] = useState<"idle" | "thinking" | "responding">("idle");
  const [streamedChars, setStreamedChars] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const streamTimerRef = useRef<number | null>(null);
  const thinkTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    if (thinkTimerRef.current !== null) {
      window.clearTimeout(thinkTimerRef.current);
      thinkTimerRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (messages.length > 0) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, orbState]);

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    clearTimers();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setOrbState("thinking");

    thinkTimerRef.current = window.setTimeout(() => {
      const reply = generateSupportReply(trimmed);
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: reply.body,
        reply,
      };
      setMessages((prev) => [...prev, botMsg]);
      setOrbState("responding");
      setStreamedChars(0);

      const fullLength = reply.body.length;
      let cursor = 0;
      streamTimerRef.current = window.setInterval(() => {
        cursor = Math.min(fullLength, cursor + Math.max(4, Math.ceil(fullLength / 28)));
        setStreamedChars(cursor);
        if (cursor >= fullLength) {
          clearTimers();
          setOrbState("idle");
        }
      }, 24);
    }, 360);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion(input);
    }
  };

  const handleReset = () => {
    clearTimers();
    setMessages([]);
    setOrbState("idle");
    setStreamedChars(0);
    inputRef.current?.focus();
  };

  const handleReplyAction = (action?: BotReply["action"]) => {
    if (action === "open-contact") onOpenContact();
    else if (action === "goto-clients") onNavigate("/clients");
    else if (action === "goto-associates") onNavigate("/#associates");
  };

  const hasChat = messages.length > 0;
  const isTypingDraft = input.trim().length > 0;
  const isCompactOrb = hasChat || isTypingDraft;
  const lastIndex = messages.length - 1;

  return (
    <div className="flex flex-col">
      {/* AI Orb & Gemini/ChatGPT-Style Instant Support Workspace */}
      <section
        aria-labelledby="support-ai-heading"
        className="relative min-h-svh flex flex-col justify-between bg-background px-4 sm:px-6 md:px-10 pt-24 pb-10 overflow-hidden"
      >
        <h1 id="support-ai-heading" className="sr-only">
          Synthlectual AI Instant Support
        </h1>

        {/* Subtle radial ambient glow behind the orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_50%_28%,rgba(11,92,255,0.28),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-4xl flex-1 flex flex-col justify-between">
          {/* Top Orb Hero / Chat Stream */}
          {!hasChat ? (
            <div className="my-auto flex flex-col items-center justify-center text-center py-6 transition-all duration-500">
              <div
                className={`flex items-center gap-3.5 transition-all duration-500 ease-out ${
                  isTypingDraft
                    ? "rounded-full border border-border/30 bg-card/75 px-3.5 py-2 backdrop-blur-md"
                    : "flex-col"
                }`}
              >
                <SupportOrb
                  state={isTypingDraft ? "thinking" : orbState}
                  size={isTypingDraft ? "md" : "xl"}
                  asProfilePic={isTypingDraft}
                  onClick={() => inputRef.current?.focus()}
                />
                {isTypingDraft && (
                  <div className="pr-2 text-left transition-opacity duration-300">
                    <p className="text-xs font-medium text-foreground">
                      Synthlectual AI
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Listening — press Enter to ask
                    </p>
                  </div>
                )}
              </div>

              {!isTypingDraft && (
                <div className="mt-10 flex flex-wrap justify-center gap-2.5 max-w-3xl transition-all duration-300">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => askQuestion(prompt)}
                      className="rounded-full border border-border/30 bg-card/80 px-4 py-2 text-xs text-foreground hover:border-primary hover:bg-primary/25 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-6 pt-2 pb-6">
              {/* Compact Active AI Profile Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-border/20 pb-4">
                <div className="flex items-center gap-3.5">
                  <SupportOrb state={orbState} size="md" asProfilePic />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Synthlectual AI
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {orbState === "thinking"
                        ? "Analyzing your question..."
                        : orbState === "responding"
                          ? "Responding..."
                          : "Ready for on-the-spot support"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 border border-border/30 bg-card/70 px-3 py-1.5 text-xs hover:bg-secondary transition-colors cursor-pointer"
                >
                  <Icon icon="lucide:rotate-ccw" className="size-3.5" />
                  <span>New Chat</span>
                </button>
              </div>

              {/* Message Feed */}
              <div className="flex flex-col gap-5" aria-live="polite">
                {messages.map((msg, idx) => {
                  if (msg.role === "user") {
                    return (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-xs bg-primary px-4 py-3 text-sm text-primary-foreground shadow-sm">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  const isLatestStreaming =
                    idx === lastIndex && orbState === "responding";
                  const visibleBody = isLatestStreaming
                    ? msg.text.slice(0, streamedChars)
                    : msg.text;
                  const doneStreaming = !isLatestStreaming;

                  return (
                    <div key={msg.id} className="flex items-start gap-3.5">
                      <div className="shrink-0 pt-1">
                        <SupportOrb
                          size="sm"
                          asProfilePic
                          state={isLatestStreaming ? "responding" : "idle"}
                        />
                      </div>

                      <div className="flex-1 min-w-0 rounded-2xl rounded-tl-xs border border-border/25 bg-card/90 p-5 shadow-sm">
                        {msg.reply && (
                          <h2 className="text-base font-medium text-foreground mb-2">
                            {msg.reply.title}
                          </h2>
                        )}

                        <p className="text-sm leading-relaxed text-foreground/90">
                          {visibleBody}
                          {isLatestStreaming && (
                            <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-sky-300 align-middle" />
                          )}
                        </p>

                        {doneStreaming && msg.reply?.sections && msg.reply.sections.length > 0 && (
                          <div className="mt-4 space-y-4 border-t border-border/20 pt-4">
                            {msg.reply.sections.map((sec) => (
                              <div key={sec.heading}>
                                <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300 mb-2">
                                  {sec.heading}
                                </h3>
                                <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                                  {sec.bullets.map((bullet) => (
                                    <li key={bullet} className="flex items-start gap-2">
                                      <Icon
                                        icon="lucide:check-circle-2"
                                        className="size-3.5 shrink-0 mt-0.5 text-sky-300"
                                      />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {doneStreaming && msg.reply?.highlights && msg.reply.highlights.length > 0 && (
                          <ul className="mt-4 space-y-1.5 border-t border-border/20 pt-3.5 text-xs text-foreground/85">
                            {msg.reply.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <Icon
                                  icon="lucide:check-circle-2"
                                  className="size-3.5 shrink-0 mt-0.5 text-sky-300"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {doneStreaming && (
                          <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-2">
                            {msg.reply?.action && msg.reply.actionLabel && (
                              <button
                                type="button"
                                onClick={() => handleReplyAction(msg.reply?.action)}
                                className="inline-flex items-center gap-2 bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer"
                              >
                                <span>{msg.reply.actionLabel}</span>
                                <Icon icon="lucide:arrow-up-right" className="size-3.5" />
                              </button>
                            )}
                            <a
                              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                              className="inline-flex items-center gap-1.5 border border-border/35 px-3 py-2 text-xs hover:bg-secondary transition-colors"
                            >
                              <Icon icon="lucide:phone" className="size-3.5" />
                              <span>{COMPANY_INFO.phone}</span>
                            </a>
                            <a
                              href={`mailto:${COMPANY_INFO.email}`}
                              className="inline-flex items-center gap-1.5 border border-border/35 px-3 py-2 text-xs hover:bg-secondary transition-colors"
                            >
                              <Icon icon="lucide:mail" className="size-3.5" />
                              <span>Email Team</span>
                            </a>
                          </div>
                        )}

                        {doneStreaming && msg.reply?.followUps && msg.reply.followUps.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2 border-t border-border/15 pt-3">
                            {msg.reply.followUps.map((fup) => (
                              <button
                                key={fup}
                                type="button"
                                onClick={() => askQuestion(fup)}
                                className="rounded-full border border-border/25 bg-background/60 px-3 py-1 text-[11px] text-foreground/85 hover:border-primary hover:bg-primary/20 transition-colors cursor-pointer"
                              >
                                {fup}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {orbState === "thinking" && (
                  <div className="flex items-center gap-3.5">
                    <SupportOrb size="sm" asProfilePic state="thinking" />
                    <div className="rounded-2xl border border-border/20 bg-card/70 px-4 py-3 text-xs text-muted-foreground">
                      Preparing response...
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>
          )}

          {/* Bottom Gemini / ChatGPT Prompt Composer */}
          <div className={`sticky bottom-4 z-20 ${isCompactOrb ? "mt-4" : "mt-2"}`}>
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-2xl border border-border/35 bg-card/95 p-2 pl-4 shadow-theme backdrop-blur-md focus-within:border-primary transition-colors"
            >
              <Icon
                icon="lucide:sparkles"
                className="size-4 shrink-0 text-sky-300"
              />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Synthlectual AI about audits, MPCB/DISH, R&D, or Pune & Thane offices..."
                aria-label="Ask Synthlectual AI support"
                className="flex-1 min-w-0 bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {hasChat && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="Start a new chat"
                  aria-label="Reset chat"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/25 text-foreground/75 hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
                >
                  <Icon icon="lucide:rotate-ccw" className="size-4" />
                </button>
              )}
              <button
                type="submit"
                disabled={!input.trim() && orbState === "idle"}
                aria-label="Send question"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-45 transition-all cursor-pointer"
              >
                <Icon icon="lucide:arrow-up" className="size-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Offices & MSME Legal Details */}
      <SupportSection hideAskCta />
    </div>
  );
}
