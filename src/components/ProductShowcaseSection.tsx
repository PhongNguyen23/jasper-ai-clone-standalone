"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/icons";

// ---------------------------------------------------------------------------
// Conversation script
// ---------------------------------------------------------------------------
type ScriptItem =
  | { role: "user"; text: string }
  | { role: "ai"; text: string; chips?: string[] };

const SCRIPT: ScriptItem[] = [
  {
    role: "user",
    text: "Write a product launch email for our new AI feature",
  },
  {
    role: "ai",
    text: "Here's a launch email crafted in your brand voice:\n\nSubject: Introducing Jasper AI — Your marketing superpower\n\nHi [First Name], today we're launching something built for the world's best marketing teams.\n\n• Create on-brand content in seconds\n• Maintain brand voice across every channel\n• Scale campaigns without scaling headcount",
    chips: ["Brand Voice Applied", "SEO Optimized", "Ready to Publish"],
  },
  {
    role: "user",
    text: "What makes Jasper different?",
  },
  {
    role: "ai",
    text: "Jasper is the only AI platform purpose-built for marketing. Your brand voice, guidelines, and knowledge are embedded into every output — so every piece of content sounds exactly like you, at scale.",
  },
];

// ---------------------------------------------------------------------------
// Timings
// ---------------------------------------------------------------------------
const CHAR_MS = 16;
const PRE_THINK_MS = 700;
const THINK_MS = 1500;
const POST_AI_MS = 2000;
const LOOP_GAP_MS = 3000;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type Message = {
  id: number;
  role: "user" | "ai";
  text: string;
  chips?: string[];
};

let _uid = 0;
const uid = () => ++_uid;

// ---------------------------------------------------------------------------
// Message text renderer
// ---------------------------------------------------------------------------
function MessageBody({ text }: { text: string }) {
  return (
    <div className="space-y-1 text-[13px] leading-[1.6] tracking-[-0.01em] text-[#00063d]">
      {text.split("\n").map((line, i) => {
        if (line.startsWith("•")) {
          return (
            <div key={i} className="flex gap-2">
              <span className="mt-[5px] h-1.5 w-1.5 flex-none rounded-full bg-[#fa4028]" />
              <span>{line.slice(1).trim()}</span>
            </div>
          );
        }
        if (line === "") return <div key={i} className="h-1.5" />;
        if (line.startsWith("Subject:") || line.startsWith("Hi ")) {
          return (
            <p key={i} className="text-[#5e5d5f]">
              {line}
            </p>
          );
        }
        return <p key={i}>{line}</p>;
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// AI thinking dots
// ---------------------------------------------------------------------------
function ThinkingDots() {
  return (
    <div className="flex items-end gap-[5px] py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="chat-thinking-dot h-2 w-2 rounded-full bg-[#cfcfd0]"
          style={{ animationDelay: `${i * 200}ms` }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// macOS menu-bar icons (SVG inline)
// ---------------------------------------------------------------------------
function MenuBarWifi() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
      <path d="M8 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="currentColor" />
      <path d="M5.17 7.08a4 4 0 0 1 5.66 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M2.34 4.25a8 8 0 0 1 11.32 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export function ProductShowcaseSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [streamText, setStreamText] = useState<string | null>(null);
  const [streamChips, setStreamChips] = useState<string[] | undefined>();
  const [inputValue, setInputValue] = useState("");

  const chatRef = useRef<HTMLDivElement>(null);
  const cancelledRef = useRef(false);

  // Auto-scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, streamText, isThinking]);

  // ---------------------------------------------------------------------------
  // Auto-play loop
  // ---------------------------------------------------------------------------
  useEffect(() => {
    cancelledRef.current = false;
    const sleep = (ms: number) =>
      new Promise<void>((res) => setTimeout(res, ms));
    const addMsg = (msg: Omit<Message, "id">) =>
      setMessages((prev) => [...prev, { ...msg, id: uid() }]);

    const typeOut = async (text: string, chips?: string[]) => {
      setStreamChips(chips);
      setStreamText("");
      for (let i = 1; i <= text.length; i++) {
        if (cancelledRef.current) return;
        setStreamText(text.slice(0, i));
        await sleep(CHAR_MS);
      }
      if (cancelledRef.current) return;
      setStreamText(null);
      setStreamChips(undefined);
      addMsg({ role: "ai", text, chips });
    };

    const run = async () => {
      await sleep(600);
      while (!cancelledRef.current) {
        setMessages([]);
        setIsThinking(false);
        setStreamText(null);
        setStreamChips(undefined);

        for (const item of SCRIPT) {
          if (cancelledRef.current) return;
          if (item.role === "user") {
            addMsg({ role: "user", text: item.text });
            await sleep(PRE_THINK_MS);
          } else {
            setIsThinking(true);
            await sleep(THINK_MS);
            if (cancelledRef.current) return;
            setIsThinking(false);
            await typeOut(item.text, "chips" in item ? item.chips : undefined);
            await sleep(POST_AI_MS);
          }
        }
        await sleep(LOOP_GAP_MS);
      }
    };

    run();
    return () => { cancelledRef.current = true; };
  }, []);

  // ---------------------------------------------------------------------------
  // User send
  // ---------------------------------------------------------------------------
  const sendUserMessage = () => {
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");
    cancelledRef.current = true;
    setIsThinking(false);
    setStreamText(null);
    setStreamChips(undefined);
    setMessages((prev) => [...prev, { id: uid(), role: "user", text }]);

    const sleep = (ms: number) =>
      new Promise<void>((res) => setTimeout(res, ms));
    const reply =
      "Great! Jasper's AI is trained on the best-performing marketing content, so every output is optimized for engagement and conversion.";

    setTimeout(() => {
      setIsThinking(true);
      setTimeout(async () => {
        cancelledRef.current = false;
        setIsThinking(false);
        setStreamText("");
        for (let i = 1; i <= reply.length; i++) {
          if (cancelledRef.current) return;
          setStreamText(reply.slice(0, i));
          await sleep(CHAR_MS);
        }
        if (cancelledRef.current) return;
        setStreamText(null);
        setMessages((prev) => [...prev, { id: uid(), role: "ai", text: reply }]);
      }, 1300);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendUserMessage();
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <section className="bg-[#f2f2f3] py-[clamp(4rem,3.14rem+4.29vw,7rem)]">
      <div className="jasper-container">
        {/* Headline block */}
        <div className="mx-auto mb-12 max-w-[720px] text-center md:mb-16">
          <h2
            className="text-[clamp(2.375rem,1.99rem+1.54vw,3.375rem)] leading-[1.05] tracking-[-0.03em] text-[#00063d]"
            style={{ fontFamily: "Feature, Georgia, serif" }}
          >
            Your content.
            <br />
            <span className="text-[#00063d]/40">
              Every channel, every format.
            </span>
          </h2>
          <p className="mt-6 text-[clamp(1rem,0.94rem+0.26vw,1.125rem)] leading-[1.4] tracking-[-0.01em] text-[#00063d]/60">
            The AI platform built for marketing teams — create, review, and
            publish on-brand content at scale.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/demo"
              className="inline-flex h-[47px] items-center justify-center border border-[#fa4028] bg-[#fa4028] px-5 text-[15px] font-[450] leading-4 tracking-[-0.01em] text-white transition-[border-color,background-color] duration-150 hover:border-[#801a10] hover:bg-[#801a10]"
            >
              Get a demo
            </Link>
            <Link
              href="/platform"
              className="inline-flex h-[47px] items-center justify-center gap-1.5 border border-[#cfcfd0] bg-white px-5 text-[15px] font-[450] leading-4 tracking-[-0.01em] text-[#00063d] transition-[border-color,background-color] duration-150 hover:border-[#00063d]"
            >
              Explore platform
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* macOS desktop screenshot frame                                      */}
        {/* ------------------------------------------------------------------ */}
        <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[10px] shadow-[0_2px_4px_rgba(0,6,61,0.06),0_32px_100px_-8px_rgba(0,6,61,0.18),0_0_0_1px_rgba(0,6,61,0.08)]">

          {/* === macOS menu bar === */}
          <div className="relative flex h-[28px] flex-none items-center justify-between bg-white/70 px-3 backdrop-blur-md">
            {/* Left: Apple + app menus */}
            <div className="flex items-center gap-3 text-[12px] font-[500] text-[#00063d]">
              {/* Apple logo */}
              <svg role="img" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
              </svg>
              {["Jasper", "File", "Edit", "View", "Window"].map((m) => (
                <span key={m} className="opacity-80 hover:opacity-100">{m}</span>
              ))}
            </div>

            {/* Center: clock */}
            <div className="absolute left-1/2 -translate-x-1/2 text-[12px] font-[500] text-[#00063d]">
              Mon Apr 1 &nbsp; 9:41 AM
            </div>

            {/* Right: status icons */}
            <div className="flex items-center gap-2.5 text-[#00063d]">
              <MenuBarWifi />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" opacity="0.8">
                <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
                <rect x="2.5" y="4.5" width="6" height="5" rx="0.5" fill="currentColor" opacity="0.5" />
                <rect x="12.5" y="5.5" width="1.5" height="3" rx="0.75" fill="currentColor" opacity="0.6" />
              </svg>
            </div>
          </div>

          {/* === Desktop area (background image) === */}
          <div className="relative" style={{ height: 560 }}>
            {/* Background photo */}
            <Image
              src="/images/desktop-bg.jpg"
              alt="macOS desktop background"
              fill
              className="object-cover object-center"
              priority
            />

            {/* Subtle overlay so the app window pops */}
            <div className="absolute inset-0 bg-black/10" />

            {/* === Floating app window === */}
            <div
              className="absolute overflow-hidden rounded-[10px] shadow-[0_10px_40px_rgba(0,0,0,0.35),0_0_0_0.5px_rgba(0,0,0,0.2)]"
              style={{
                top: "5%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "min(780px, 95%)",
                height: 490,
              }}
            >
              {/* Window title bar */}
              <div className="flex h-[38px] flex-none items-center gap-0 bg-[#ececec] px-4">
                {/* Traffic lights */}
                <div className="flex items-center gap-[7px]">
                  <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]">
                    <svg width="6" height="6" viewBox="0 0 6 6" className="opacity-0 hover:opacity-100" fill="#82140d">
                      <path d="M1 1l4 4M5 1L1 5" stroke="#82140d" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="h-3 w-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                </div>

                {/* Window title */}
                <div className="mx-auto text-[13px] font-[500] text-[#3c3c3c]">
                  Local chat
                </div>

                {/* Right label */}
                <div className="flex items-center gap-1.5 text-[12px] text-[#888]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                  Offline · Powered by Jasper
                </div>
              </div>

              {/* App layout */}
              <div className="flex bg-white" style={{ height: "calc(100% - 38px)" }}>
                {/* Sidebar */}
                <div className="flex w-[160px] flex-none flex-col border-r border-[#e5e5e5] bg-[#f9f9f9]">
                  <div className="p-3">
                    <button className="mb-3 flex w-full items-center gap-1.5 px-2 py-1.5 text-[12px] text-[#5e5d5f] hover:bg-[#efefef]">
                      {/* Plus icon */}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#fa4028]">
                        <path d="M5 12h14M12 5v14"/>
                      </svg>
                      New Chat
                    </button>
                    {[
                      {
                        label: "Chats",
                        svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
                      },
                      {
                        label: "My Projects",
                        svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9A1 1 0 0 0 21.4 6z"/><path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/><path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/></svg>,
                      },
                      {
                        label: "Brand Voice",
                        svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>,
                      },
                      {
                        label: "Agents",
                        svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/><line x1="9" x2="9" y1="13" y2="15"/><line x1="15" x2="15" y1="13" y2="15"/></svg>,
                      },
                      {
                        label: "Pipelines",
                        svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 14 22 18 18 22"/><path d="M18 2 22 6 18 10"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6A4 4 0 0 1 16.027 6H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.267"/><path d="m12 12 3.35 5.267A4 4 0 0 0 18.607 19H22"/></svg>,
                      },
                    ].map(({ svg, label }, i) => (
                      <div
                        key={label}
                        className={`flex items-center gap-2 px-2 py-1.5 text-[12px] leading-[1.3] ${
                          i === 0
                            ? "bg-white font-[500] text-[#00063d] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                            : "text-[#5e5d5f]"
                        }`}
                      >
                        <span className="flex-none">{svg}</span>
                        {label}
                      </div>
                    ))}
                  </div>

                  {/* Deploy section */}
                  <div className="mt-auto border-t border-[#e5e5e5] p-3">
                    <div className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] text-[#888]">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v7M3 5l3-4 3 4M2 10h8" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                      Deploy to Jasper...
                    </div>
                  </div>
                </div>

                {/* Chat pane */}
                <div className="flex flex-1 flex-col overflow-hidden">
                  {/* Messages */}
                  <div
                    ref={chatRef}
                    className="u-hide-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4"
                  >
                    {messages.map((msg) =>
                      msg.role === "user" ? (
                        <div key={msg.id} className="chat-msg-in flex justify-end">
                          <div className="max-w-[65%] bg-[#f0f0f0] px-3.5 py-2 text-[13px] leading-[1.5] text-[#00063d]">
                            {msg.text}
                          </div>
                        </div>
                      ) : (
                        <div key={msg.id} className="chat-msg-in flex flex-col gap-1.5">
                          <div className="text-[11px] font-[500] uppercase tracking-[0.07em] text-[#fa4028]">
                            Jasper
                          </div>
                          <MessageBody text={msg.text} />
                          {msg.chips && (
                            <div className="mt-1 flex flex-wrap gap-1.5">
                              {msg.chips.map((chip) => (
                                <span
                                  key={chip}
                                  className="inline-flex items-center gap-1 border border-[#e5e5e5] bg-[#fafafa] px-2 py-0.5 text-[11px] text-[#5e5d5f]"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ),
                    )}

                    {/* Thinking */}
                    {isThinking && (
                      <div className="chat-msg-in flex flex-col gap-1.5">
                        <div className="text-[11px] font-[500] uppercase tracking-[0.07em] text-[#fa4028]">
                          Jasper
                        </div>
                        <ThinkingDots />
                      </div>
                    )}

                    {/* Streaming */}
                    {streamText !== null && (
                      <div className="flex flex-col gap-1.5">
                        <div className="text-[11px] font-[500] uppercase tracking-[0.07em] text-[#fa4028]">
                          Jasper
                        </div>
                        <div className="space-y-1 text-[13px] leading-[1.6] text-[#00063d]">
                          <MessageBody text={streamText} />
                          <span className="chat-cursor" />
                        </div>
                        {streamChips && streamText.length > 80 && (
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {streamChips.map((chip) => (
                              <span
                                key={chip}
                                className="inline-flex items-center gap-1 border border-[#e5e5e5] bg-[#fafafa] px-2 py-0.5 text-[11px] text-[#5e5d5f]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Input bar */}
                  <div className="flex-none border-t border-[#e5e5e5] bg-white px-4 py-3">
                    <div className="flex items-center gap-2 border border-[#e0e0e1] bg-[#f9f9f9] px-3 py-2">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add message..."
                        className="flex-1 bg-transparent text-[13px] leading-none text-[#00063d] outline-none placeholder:text-[#9b9b9b]"
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#bbbabc]">
                          GPT-4o ∨
                        </span>
                        <button
                          onClick={sendUserMessage}
                          className="flex h-6 w-6 flex-none items-center justify-center bg-[#fa4028] transition-colors hover:bg-[#801a10]"
                        >
                          <ArrowRightIcon className="h-3 w-3 text-white" />
                        </button>
                      </div>
                    </div>
                    {/* Eject model label */}
                    <div className="mt-1.5 flex items-center justify-between px-0.5 text-[10px] text-[#bbb]">
                      <span>⏏ Eject model &nbsp; GPT-4o</span>
                      <span>0:18</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
