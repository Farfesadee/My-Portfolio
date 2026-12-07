import { useEffect, useRef, useState } from "react";
import { SYSTEM_PROMPT } from "../data/knowledgeBase";
import { useProjects } from "../hooks/useProjects";
import { profile } from "../data/profile";
import { ArrowRight, ChatIcon, CloseIcon, MailIcon } from "./icons";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const GREETING =
  "Hi, I'm Odushile's portfolio assistant. Ask me about his AI work, stack, or availability.";

const SUGGESTIONS = [
  "What AI systems has he shipped?",
  "Which tools does he use daily?",
  "Is he open to a junior role?",
];

export default function ChatbotWidget() {
  const { projects } = useProjects();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: "greeting", role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const projectContext = projects
    .map(
      (project) =>
        `- ${project.title} (${project.category || "project"}, ${
          project.year || "n/a"
        }): ${project.description || ""} Stack: ${(project.tech || []).join(", ")}.`
    )
    .join("\n");

  const systemPrompt = `${SYSTEM_PROMPT}\n\nCURRENT PROJECT CATALOGUE\n${projectContext}`;

  const send = async (rawText) => {
    const content = rawText.trim();
    if (!content || busy) return;

    const userMessage = { id: `u-${Date.now()}`, role: "user", content };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const history = nextMessages
        .filter((message) => message.id !== "greeting")
        .slice(-10)
        .map(({ role, content: text }) => ({ role, content: text }));

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, system_prompt: systemPrompt }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail || "The assistant is unavailable right now."
        );
      }

      const reply = String(data.reply || "").trim();
      if (!reply) throw new Error("The assistant sent an empty reply.");

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: reply },
      ]);
    } catch (err) {
      const message =
        err instanceof TypeError
          ? "The assistant service could not be reached."
          : err.message || "Something went wrong.";

      setError(message);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: `I could not answer that right now. You can reach Odushile directly at ${profile.email}.`,
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="fixed bottom-[88px] right-4 z-[60] flex max-h-[min(560px,calc(100vh-8rem))] w-[min(392px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_90px_-30px_rgba(0,0,0,1)] sm:right-5"
        >
          <div className="flex items-start justify-between gap-4 border-b border-line bg-surface-2/60 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-mint/25 bg-mint/[0.08] text-mint">
                <ChatIcon size={16} />
              </span>
              <div>
                <p className="font-display text-[13.5px] font-semibold leading-none text-chalk">
                  Portfolio assistant
                </p>
                <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-fog">
                  Answers from the CV
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="grid h-8 w-8 place-items-center rounded-lg text-fog transition-colors hover:text-chalk"
            >
              <CloseIcon size={17} />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    message.role === "user"
                      ? "bg-mint/12 text-chalk"
                      : "border border-line bg-surface-2/70 text-fog"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {busy && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-2/70 px-3.5 py-3">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint/70" />
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint/60"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint/50"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}

            {messages.length === 1 && !busy && (
              <div className="space-y-2 pt-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-left text-[12.5px] text-fog transition-colors hover:border-line-strong hover:text-chalk"
                  >
                    {suggestion}
                    <ArrowRight size={13} className="shrink-0 text-mint/70" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-line bg-surface-2/40 px-3 py-3">
            {error && (
              <p className="mb-2 flex items-start gap-1.5 text-[11px] leading-snug text-red-300">
                <MailIcon size={12} className="mt-0.5 shrink-0" />
                {error}
              </p>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Ask a question
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about his work…"
                maxLength={600}
                className="min-w-0 flex-1 rounded-lg border border-line bg-ink/60 px-3 py-2 text-[12.5px] text-chalk placeholder:text-fog/50 focus:border-mint/50 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send question"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mint text-ink transition-colors hover:bg-[#7ff0c6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight size={16} />
              </button>
            </form>
            <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-fog/60">
              AI · may be imperfect
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-[60] inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint px-4 py-3 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(95,233,182,0.8)] transition-transform hover:-translate-y-0.5 sm:right-5"
      >
        {open ? <CloseIcon size={18} /> : <ChatIcon size={18} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask AI"}</span>
      </button>
    </>
  );
}
