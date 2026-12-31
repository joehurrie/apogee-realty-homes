'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type { ChatSavedContext } from '@/types/property';

interface UiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  isError?: boolean;
}

const VISITOR_TOKEN_KEY = 'apogee_chat_visitor_token_v1';
const FALLBACK_HISTORY_KEY = 'apogee_chat_local_history_v1';

const WELCOME_MESSAGE: UiChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hello, I'm the Apogee Realty Homes assistant. Ask me about available properties in Nairobi, pricing, viewing bookings, or property management.",
  createdAt: '2026-01-01T00:00:00.000Z',
};

const QUICK_PROMPTS = [
  '3-bedroom apartment in Kilimani or Westlands',
  'Homes for sale in Runda or Karen',
  'Tell me about Property Management',
  'Book a site viewing',
] as const;

let localMessageCounter = 0;

function createLocalMessage(
  role: 'user' | 'assistant',
  content: string,
  isError = false
): UiChatMessage {
  localMessageCounter += 1;
  return {
    id: `${role}-${localMessageCounter}`,
    role,
    content,
    createdAt: '',
    isError,
  };
}

function subscribeHydration() {
  return () => {};
}

function createFreshVisitorToken(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `visitor-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreateVisitorToken(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_TOKEN_KEY);
    if (existing) return existing;
    const created = createFreshVisitorToken();
    window.localStorage.setItem(VISITOR_TOKEN_KEY, created);
    return created;
  } catch {
    return `visitor-${Date.now()}`;
  }
}

function renderMessageContent(content: string): ReactNode {
  const lines = content.split('\n');
  const linkRegex = /\[([^\]]+)\]\((\/[^\s)]+)\)/g;

  return lines.map((line, lineIdx) => {
    const parts: ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    linkRegex.lastIndex = 0;
    while ((match = linkRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index));
      }
      parts.push(
        <Link
          key={`${lineIdx}-${match.index}`}
          href={match[2]}
          className="font-semibold text-[#2b304e] underline decoration-[#F5C400] decoration-2 underline-offset-2 hover:text-[#2b304e]/80"
        >
          {match[1]}
        </Link>
      );
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex));
    }

    return (
      <span key={lineIdx} className={lineIdx > 0 ? 'mt-1.5 block' : 'block'}>
        {parts.length > 0 ? parts : '\u00A0'}
      </span>
    );
  });
}

export function ChatWidget() {
  const pathname = usePathname();
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [scrollVisible, setScrollVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<UiChatMessage[]>([WELCOME_MESSAGE]);
  const [savedContext, setSavedContext] = useState<ChatSavedContext>({});
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const computeVisibility = () => {
      const threshold =
        pathname === '/'
          ? window.innerHeight * 0.78
          : window.innerHeight * 0.55;
      setScrollVisible(window.scrollY > threshold);
    };

    computeVisibility();
    window.addEventListener('scroll', computeVisibility, { passive: true });
    window.addEventListener('resize', computeVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeVisibility);
      window.removeEventListener('resize', computeVisibility);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHydrated || sessionLoaded) return;
    let active = true;
    const token = getOrCreateVisitorToken();

    const loadSession = async () => {
      try {
        const res = await fetch(
          `/api/chat?visitorToken=${encodeURIComponent(token)}`
        );
        if (!res.ok) throw new Error('Chat load failed');
        const data = (await res.json()) as {
          persistenceAvailable?: boolean;
          session?: {
            savedContext?: ChatSavedContext;
            leadCaptured?: boolean;
          } | null;
          messages?: Array<{
            id: string;
            role: 'user' | 'assistant' | 'system';
            content: string;
            createdAt: string;
          }>;
        };

        if (!active) return;

        if (data.persistenceAvailable && data.messages && data.messages.length > 0) {
          const restored: UiChatMessage[] = data.messages
            .filter((m) => m.role === 'user' || m.role === 'assistant')
            .map((m) => ({
              id: m.id,
              role: m.role as 'user' | 'assistant',
              content: m.content,
              createdAt: m.createdAt,
            }));
          if (restored.length > 0) {
            setMessages([WELCOME_MESSAGE, ...restored]);
          }
        } else if (!data.persistenceAvailable) {
          try {
            const localRaw = window.localStorage.getItem(FALLBACK_HISTORY_KEY);
            if (localRaw) {
              const parsed = JSON.parse(localRaw) as {
                messages?: UiChatMessage[];
                savedContext?: ChatSavedContext;
              };
              if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
                setMessages(parsed.messages);
              }
              if (parsed.savedContext) {
                setSavedContext(parsed.savedContext);
              }
            }
          } catch {
            // Ignore malformed local fallback history
          }
        }

        if (data.session?.savedContext) {
          setSavedContext(data.session.savedContext);
        }
        if (data.session?.leadCaptured) {
          setLeadCaptured(true);
        }
      } catch {
        // Keep welcome state if network error occurs
      } finally {
        if (active) setSessionLoaded(true);
      }
    };

    void loadSession();
    return () => {
      active = false;
    };
  }, [isHydrated, sessionLoaded]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, sending, hasError, isOpen]);

  const handleStartNewConversation = () => {
    try {
      const nextToken = createFreshVisitorToken();
      window.localStorage.setItem(VISITOR_TOKEN_KEY, nextToken);
      window.localStorage.removeItem(FALLBACK_HISTORY_KEY);
    } catch {
      // Ignore storage errors
    }
    setMessages([WELCOME_MESSAGE]);
    setSavedContext({});
    setLeadCaptured(false);
    setHasError(false);
    setInput('');
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    const token = getOrCreateVisitorToken();
    const userMsg = createLocalMessage('user', trimmed);

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setHasError(false);
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorToken: token,
          message: trimmed,
          clientContext: savedContext,
          clientHistory: nextMessages.slice(-10),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        savedContext?: ChatSavedContext;
        leadCaptured?: boolean;
        persistenceAvailable?: boolean;
        error?: string;
      };

      if (!response.ok || (!data.reply && data.error)) {
        throw new Error(data.error || 'Assistant unavailable');
      }

      const replyContent =
        data.reply || 'Our assistant is currently unavailable.';

      const assistantMsg = createLocalMessage('assistant', replyContent);

      const updatedMessages = [...nextMessages, assistantMsg];
      setMessages(updatedMessages);

      if (data.savedContext) {
        setSavedContext(data.savedContext);
      }
      if (data.leadCaptured) {
        setLeadCaptured(true);
      }

      if (data.persistenceAvailable === false) {
        try {
          window.localStorage.setItem(
            FALLBACK_HISTORY_KEY,
            JSON.stringify({
              messages: updatedMessages.slice(-20),
              savedContext: data.savedContext ?? savedContext,
            })
          );
        } catch {
          // Ignore storage errors
        }
      }
    } catch {
      setHasError(true);
      setMessages((prev) => [
        ...prev,
        createLocalMessage(
          'assistant',
          'Our assistant is currently unavailable.',
          true
        ),
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  if (!isHydrated) {
    return null;
  }

  const contextTags = [
    savedContext.location ?? savedContext.region,
    savedContext.propertyType,
    savedContext.bedrooms ? `${savedContext.bedrooms} Bed` : null,
    savedContext.budget,
  ].filter(Boolean);

  const isButtonVisible = scrollVisible || isOpen;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="apogee-chat-panel"
        aria-label={isOpen ? 'Close 24/7 AI property assistant' : 'Open 24/7 AI property assistant'}
        aria-hidden={!isButtonVisible}
        tabIndex={isButtonVisible ? 0 : -1}
        className={`btn-blue fixed bottom-[4.75rem] right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F5C400] shadow-[0_14px_34px_rgba(43,48,78,0.28)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] focus-visible:ring-offset-2 sm:bottom-[4.5rem] sm:h-11 sm:w-auto sm:gap-2.5 sm:px-5 ${
          isButtonVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        {isOpen ? (
          <X className="h-5 w-5 shrink-0 text-[#F5C400]" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <MessageSquare className="h-5 w-5 shrink-0 text-[#F5C400]" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
          {isOpen ? 'Close' : 'Ask Apogee AI'}
        </span>
      </button>

      {isOpen && (
        <section
          id="apogee-chat-panel"
          aria-label="Apogee Realty Homes 24/7 Assistant"
          className="fixed bottom-36 right-5 z-50 flex h-[min(540px,calc(100vh-11rem))] w-[min(calc(100vw-2.5rem),400px)] flex-col overflow-hidden rounded-3xl border border-[#2b304e]/15 bg-white shadow-[0_28px_70px_rgba(43,48,78,0.25)]"
        >
          {/* Branded Complementary Blue Header */}
          <header className="flex items-center justify-between border-b border-white/10 bg-[#2b304e] px-5 py-4 text-white">
            <div>
              <p className="flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C400]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Apogee AI Assistant</span>
              </p>
              <h2 className="mt-1 font-heading text-base font-semibold text-white">
                Apogee Realty Homes
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleStartNewConversation}
                aria-label="Start new conversation"
                title="Start new conversation"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                <span>New</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat panel"
                className="rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-[#F5C400]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </header>

          {(contextTags.length > 0 || leadCaptured) && (
            <div className="flex flex-wrap items-center gap-1.5 border-b border-[#2b304e]/10 bg-[#F5F6F8] px-4 py-2 text-[11px]">
              {leadCaptured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5C400] px-2.5 py-0.5 text-[10px] font-bold text-[#2b304e]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Details Logged
                </span>
              )}
              {contextTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#2b304e]/15 bg-white px-2.5 py-0.5 font-medium text-[#2b304e]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Message Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F5F6F8] px-4 py-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex transition-all duration-300 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-[#F5C400] font-medium text-[#2b304e]'
                      : msg.isError
                        ? 'rounded-bl-sm border border-[#2b304e]/20 bg-white text-[#2b304e]'
                        : 'rounded-bl-sm border border-[#2b304e]/10 bg-white text-[#2b304e]'
                  }`}
                >
                  {msg.isError ? (
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2b304e]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{msg.content}</span>
                    </div>
                  ) : msg.role === 'assistant' ? (
                    renderMessageContent(msg.content)
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {messages.length <= 1 && !sending && (
              <div className="space-y-2.5 pt-2">
                <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#2b304e]/65">
                  Suggested Questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-full border border-[#2b304e]/20 bg-white px-3.5 py-1.5 text-left text-xs font-medium text-[#2b304e] transition-colors hover:border-[#F5C400] hover:bg-[#F5C400]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Branded Animated Response Bubble */}
            {sending && (
              <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
                <div className="inline-flex items-center gap-3 rounded-2xl rounded-bl-sm border border-[#2b304e]/12 bg-white px-4 py-3 shadow-sm">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-[#2b304e]"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-[#F5C400]"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-[#2b304e]"
                      style={{ animationDelay: '300ms' }}
                    />
                  </span>
                  <span className="text-xs font-medium text-[#2b304e]/75">
                    Preparing response...
                  </span>
                </div>
              </div>
            )}

            {/* Start New Conversation action when an error occurs */}
            {hasError && !sending && (
              <div className="flex justify-start pt-1">
                <button
                  type="button"
                  onClick={handleStartNewConversation}
                  className="btn-yellow inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.12em]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Start New Conversation</span>
                </button>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#2b304e]/10 bg-white p-3"
          >
            <label htmlFor="apogee-chat-input" className="sr-only">
              Ask about Nairobi properties
            </label>
            <input
              id="apogee-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Nairobi homes, prices, or viewings..."
              className="flex-1 rounded-full border border-[#2b304e]/15 bg-[#F5F6F8] px-4 py-2.5 text-sm text-[#2b304e] placeholder:text-[#2b304e]/45 focus:border-[#2b304e] focus:bg-white focus:ring-2 focus:ring-[#F5C400]/45 focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="btn-yellow inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full disabled:opacity-50"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
