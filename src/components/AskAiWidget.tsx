import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Maximize2,
  MessageSquare,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import type { AskAiSourceCitation } from '../types/alta';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: AskAiSourceCitation[];
  confidence?: 'high' | 'medium' | 'none';
  leadIntentDetected?: boolean;
  latencyMs?: number;
  error?: string;
}

const WELCOME_MESSAGE =
  "Hello, I am ALTA Computec's AI Assistant. Ask me about our enterprise technology solutions, infrastructure, banking systems, AI transformation initiatives, partnerships, or how to contact our team.";

const QUICK_QUESTIONS = [
  'What solutions does ALTA Computec offer?',
  'What industries does ALTA serve?',
  'How does ALTA support banks and financial institutions?',
  "What is ALTA's AI and digital transformation strategy?",
  'Which technology partners does ALTA work with?',
  'How can I contact ALTA Computec?',
];

/**
 * Renders formatted markdown-lite prose safely using pure React elements (no raw HTML injection).
 */
function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#243746]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const SafeFormattedResponse: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listBuffer: { ordered: boolean; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listBuffer) return;
    if (listBuffer.ordered) {
      blocks.push(
        <ol key={`${keyPrefix}-ol`} className="list-decimal pl-5 space-y-1 text-sm text-[#243746]">
          {listBuffer.items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderInlineBold(item)}
            </li>
          ))}
        </ol>,
      );
    } else {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-5 space-y-1 text-sm text-[#243746]">
          {listBuffer.items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderInlineBold(item)}
            </li>
          ))}
        </ul>,
      );
    }
    listBuffer = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`b-${idx}`);
      return;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    const numMatch = line.match(/^\d+\.\s+(.*)$/);
    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);

    if (headingMatch) {
      flushList(`h-${idx}`);
      blocks.push(
        <div key={`hd-${idx}`} className="text-xs font-bold uppercase tracking-wide text-[#0773B4] pt-1">
          {renderInlineBold(headingMatch[1])}
        </div>,
      );
    } else if (bulletMatch) {
      if (listBuffer && listBuffer.ordered) flushList(`sw-${idx}`);
      if (!listBuffer) listBuffer = { ordered: false, items: [] };
      listBuffer.items.push(bulletMatch[1]);
    } else if (numMatch) {
      if (listBuffer && !listBuffer.ordered) flushList(`sw2-${idx}`);
      if (!listBuffer) listBuffer = { ordered: true, items: [] };
      listBuffer.items.push(numMatch[1]);
    } else {
      flushList(`p-${idx}`);
      blocks.push(
        <p key={`p-${idx}`} className="text-sm text-[#243746] leading-relaxed">
          {renderInlineBold(line)}
        </p>,
      );
    }
  });

  flushList('end');
  return <div className="space-y-2">{blocks}</div>;
};

export const AskAiWidget: React.FC = () => {
  const { askAiOpen, openAskAi, closeAskAi, askAiSeedPrompt, clearAskAiSeedPrompt, navigate, openLeadModal } =
    useSite();
  const [fullScreen, setFullScreen] = useState(false);
  const [conversationId, setConversationId] = useState(() => `conv-${Date.now()}`);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: WELCOME_MESSAGE,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming, askAiOpen]);

  useEffect(() => {
    if (askAiOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [askAiOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && askAiOpen) {
        closeAskAi();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [askAiOpen, closeAskAi]);

  const sendQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed || isStreaming) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      const assistantId = `a-${Date.now() + 1}`;
      const historySnapshot = messages
        .filter((m, idx, arr) => {
          if (m.id === 'welcome' || m.error || m.text.trim().length === 0) return false;
          const isTrailingFailedDuplicate =
            idx >= arr.length - 2 && m.role === 'user' && m.text.trim() === trimmed;
          return !isTrailingFailedDuplicate;
        })
        .map((m) => ({ role: m.role, text: m.text }));

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: 'assistant', text: '' },
      ]);
      setInput('');
      setIsStreaming(true);

      try {
        const res = await fetch('/api/ask-ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: trimmed,
            conversationId,
            history: historySnapshot,
          }),
        });

        if (!res.ok) {
          let errMsg = `Request failed (${res.status})`;
          try {
            const errJson = await res.json();
            if (errJson?.error) errMsg = errJson.error;
          } catch {
            // fallback
          }
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, error: errMsg } : m)),
          );
          setIsStreaming(false);
          return;
        }

        const contentType = (res.headers.get('content-type') || '').toLowerCase();

        // Direct JSON response (e.g. non-streaming server or proxy)
        if (contentType.includes('application/json')) {
          const data = (await res.json()) as {
            answer?: string;
            sources?: AskAiSourceCitation[];
            confidence?: 'high' | 'medium' | 'none';
            leadIntentDetected?: boolean;
            latencyMs?: number;
            error?: string;
          };
          if (data.error || !data.answer) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, error: data.error || 'Ask AI returned an empty response.' }
                  : m,
              ),
            );
          } else {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      text: data.answer || '',
                      sources: data.sources,
                      confidence: data.confidence,
                      leadIntentDetected: data.leadIntentDetected,
                      latencyMs: data.latencyMs,
                    }
                  : m,
              ),
            );
          }
          setIsStreaming(false);
          return;
        }

        // Guard against static hosting returning SPA index.html for /api/*
        if (contentType.includes('text/html') || !res.body) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    error:
                      'Ask AI backend service is unreachable on this host. Ensure the Node.js server (npm start) is running and GEMINI_API_KEY is configured.',
                  }
                : m,
            ),
          );
          setIsStreaming(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let receivedText = '';
        let receivedError = '';

        const processRawEvent = (rawEvent: string) => {
          const dataLines = rawEvent
            .split('\n')
            .filter((l) => l.startsWith('data:'))
            .map((l) => l.slice(5).trimStart());
          if (dataLines.length === 0) return;

          const payloadStr = dataLines.join('\n');
          try {
            const evt = JSON.parse(payloadStr) as {
              type: string;
              text?: string;
              sources?: AskAiSourceCitation[];
              confidence?: 'high' | 'medium' | 'none';
              leadIntentDetected?: boolean;
              latencyMs?: number;
              error?: string;
            };

            if (evt.type === 'meta') {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        sources: evt.sources,
                        confidence: evt.confidence,
                        leadIntentDetected: evt.leadIntentDetected,
                      }
                    : m,
                ),
              );
            } else if (evt.type === 'delta' && evt.text) {
              receivedText += evt.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, text: m.text + evt.text } : m,
                ),
              );
            } else if (evt.type === 'done') {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        latencyMs: evt.latencyMs,
                        sources: evt.sources ?? m.sources,
                        confidence: evt.confidence ?? m.confidence,
                      }
                    : m,
                ),
              );
            } else if (evt.type === 'error') {
              receivedError = evt.error || 'Gemini AI request error.';
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, error: receivedError }
                    : m,
                ),
              );
            }
          } catch {
            // ignore malformed frame
          }
        };

        while (true) {
          const { done, value } = await reader.read();
          if (value) {
            buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, '\n');
          } else if (done) {
            buffer += decoder.decode(undefined, { stream: false }).replace(/\r\n/g, '\n');
          }

          const events = buffer.split('\n\n');
          buffer = done ? '' : (events.pop() || '');

          for (const rawEvent of events) {
            if (rawEvent.trim()) {
              processRawEvent(rawEvent);
            }
          }
          if (done) break;
        }

        // If SSE stream closed without text or explicit error (e.g., proxy buffered/dropped stream), retry once via non-streaming JSON
        if (!receivedText && !receivedError) {
          const fallbackRes = await fetch('/api/ask-ai/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              question: trimmed,
              conversationId,
              history: historySnapshot,
              stream: false,
            }),
          });
          const fallbackData = (await fallbackRes.json().catch(() => ({}))) as {
            answer?: string;
            sources?: AskAiSourceCitation[];
            confidence?: 'high' | 'medium' | 'none';
            leadIntentDetected?: boolean;
            latencyMs?: number;
            error?: string;
          };
          if (fallbackRes.ok && fallbackData.answer) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      text: fallbackData.answer || '',
                      sources: fallbackData.sources,
                      confidence: fallbackData.confidence,
                      leadIntentDetected: fallbackData.leadIntentDetected,
                      latencyMs: fallbackData.latencyMs,
                    }
                  : m,
              ),
            );
          } else {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      error:
                        fallbackData.error ||
                        'Unable to receive a response from Ask AI. Please verify GEMINI_API_KEY is configured on the live server.',
                    }
                  : m,
              ),
            );
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Network error connecting to Ask AI.';
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, error: message } : m)),
        );
      } finally {
        setIsStreaming(false);
      }
    },
    [conversationId, isStreaming, messages],
  );

  // Automatically execute seeded prompt triggered from article or CTA button
  useEffect(() => {
    if (askAiOpen && askAiSeedPrompt && !isStreaming) {
      const promptToRun = askAiSeedPrompt;
      clearAskAiSeedPrompt();
      void sendQuestion(promptToRun);
    }
  }, [askAiOpen, askAiSeedPrompt, clearAskAiSeedPrompt, isStreaming, sendQuestion]);

  const handleReset = () => {
    if (isStreaming) return;
    setConversationId(`conv-${Date.now()}`);
    setMessages([{ id: 'welcome', role: 'assistant', text: WELCOME_MESSAGE }]);
  };

  const handleCopy = (msg: ChatMessage) => {
    void navigator.clipboard?.writeText(msg.text);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSourceOpen = (src: AskAiSourceCitation) => {
    void fetch('/api/ask-ai/source-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documentId: src.document_id }),
    }).catch(() => {});

    if (src.source_type === 'pdf_profile' || src.page_url.endsWith('.pdf')) {
      window.open(src.page_url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (src.local_path && src.source_type === 'cms_page') {
      navigate(src.local_path);
      if (!fullScreen) closeAskAi();
      return;
    }

    window.open(src.page_url, '_blank', 'noopener,noreferrer');
  };

  // Compact Floating Launcher when closed (respects mobile viewport budget)
  if (!askAiOpen) {
    return (
      <button
        type="button"
        onClick={() => openAskAi()}
        aria-label="Open Ask AI — ALTA Computec Intelligent Assistant"
        className="fixed bottom-4 right-4 z-50 h-12 px-4 rounded-full bg-[#0773B4] hover:bg-[#05649D] text-white shadow-xl border border-white/25 flex items-center gap-2.5 transition-all duration-150 cursor-pointer"
      >
        <span className="w-7 h-7 rounded-full bg-[#064C78] flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-[#91C85A]" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold tracking-tight">Ask AI</span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Ask AI — ALTA Computec Intelligent Assistant"
      className={
        fullScreen
          ? 'fixed inset-2 sm:inset-6 lg:inset-10 z-50 bg-white border border-[#DCE7EF] rounded-2xl shadow-2xl flex flex-col overflow-hidden'
          : 'fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[620px] max-h-[84vh] bg-white border border-[#DCE7EF] rounded-2xl shadow-2xl flex flex-col overflow-hidden'
      }
    >
      {/* Branded Header */}
      <div className="bg-[#064C78] text-white px-4 py-3.5 border-b border-[#0773B4]/40 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="bg-white px-2.5 py-1.5 rounded-md border border-[#DCE7EF] shrink-0">
              <img
                src="/assets/aistudio/alta_logo_dd4f4603.png"
                alt="ALTA Computec"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-bold text-white truncate">Ask AI</h2>
                <span className="text-[11px] font-medium text-[#91C85A]">· Official Knowledge Assistant</span>
              </div>
              <p className="text-[11px] text-[#EAF5FB]/85 truncate">Your intelligent guide to ALTA Computec.</p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              title="New Conversation"
              aria-label="Start new conversation"
              className="p-2 text-[#EAF5FB]/80 hover:text-white hover:bg-[#0773B4] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFullScreen((v) => !v)}
              title={fullScreen ? 'Compact view' : 'Expand full screen'}
              aria-label={fullScreen ? 'Exit full screen' : 'Expand full screen'}
              className="p-2 text-[#EAF5FB]/80 hover:text-white hover:bg-[#0773B4] rounded-lg transition-colors cursor-pointer"
            >
              {fullScreen ? <Minimize2 className="w-4 h-4" aria-hidden="true" /> : <Maximize2 className="w-4 h-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={closeAskAi}
              title="Close Ask AI"
              aria-label="Close Ask AI"
              className="p-2 text-[#EAF5FB]/80 hover:text-white hover:bg-[#0773B4] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto bg-[#F4F9FC] p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={
                  isUser
                    ? 'max-w-[85%] bg-[#0773B4] text-white px-4 py-2.5 rounded-2xl rounded-br-sm text-sm leading-relaxed shadow-xs'
                    : 'max-w-[95%] bg-white border border-[#DCE7EF] text-[#243746] px-4 py-3.5 rounded-2xl rounded-bl-sm shadow-xs space-y-3'
                }
              >
                {isUser ? (
                  <span>{msg.text}</span>
                ) : msg.error ? (
                  <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 space-y-2">
                    <div className="font-semibold">Unable to complete request</div>
                    <p className="leading-relaxed">{msg.error}</p>
                    <button
                      type="button"
                      disabled={isStreaming}
                      onClick={() => {
                        const msgIdx = messages.findIndex((item) => item.id === msg.id);
                        const precedingUser = msgIdx > 0 ? messages[msgIdx - 1] : null;
                        if (precedingUser && precedingUser.role === 'user') {
                          setMessages((prev) =>
                            prev.filter((item) => item.id !== msg.id && item.id !== precedingUser.id),
                          );
                          void sendQuestion(precedingUser.text);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] disabled:opacity-40 rounded-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Try Again</span>
                    </button>
                  </div>
                ) : msg.text ? (
                  <SafeFormattedResponse text={msg.text} />
                ) : (
                  <div className="flex items-center gap-2 text-xs text-[#637586] py-1">
                    <MessageSquare className="w-3.5 h-3.5 text-[#0773B4] animate-pulse" aria-hidden="true" />
                    <span>Searching ALTA Computec knowledge base...</span>
                  </div>
                )}

                {/* Sources Block */}
                {!isUser && msg.sources && msg.sources.length > 0 && msg.text && (
                  <div className="pt-2.5 border-t border-[#DCE7EF] space-y-2">
                    <div className="text-[11px] font-semibold text-[#0773B4]">
                      Verified Sources ({msg.sources.length})
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {msg.sources.map((src) => (
                        <button
                          key={`${msg.id}-${src.document_id}`}
                          type="button"
                          onClick={() => handleSourceOpen(src)}
                          className="w-full text-left px-3 py-2 bg-[#F4F9FC] hover:bg-[#EAF5FB] border border-[#DCE7EF] rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#0773B4] truncate">{src.page_title}</div>
                            <div className="text-[11px] text-[#637586] truncate">
                              {src.page_category} · {src.section_heading}
                            </div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[#0773B4] shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Natural Lead Capture / Escalation Action when intent or uncertainty applies */}
                {!isUser && msg.text && (msg.leadIntentDetected || msg.confidence === 'none') && (
                  <div className="pt-2 border-t border-[#DCE7EF] flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openLeadModal('Enterprise Solution Request', 'Ask AI Inquiry')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('/contact');
                        if (!fullScreen) closeAskAi();
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0773B4] bg-[#F4F9FC] border border-[#0773B4]/30 hover:bg-[#EAF5FB] rounded-md transition-colors cursor-pointer"
                    >
                      Contact Team
                    </button>
                  </div>
                )}

                {/* Copy Action Footer for Assistant Replies */}
                {!isUser && msg.id !== 'welcome' && msg.text && !msg.error && (
                  <div className="pt-1 flex items-center justify-between text-[11px] text-[#637586]">
                    <span>
                      {msg.latencyMs ? `Response in ${(msg.latencyMs / 1000).toFixed(1)}s` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(msg)}
                      className="inline-flex items-center gap-1 text-[#637586] hover:text-[#0773B4] cursor-pointer"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Quick Questions on fresh conversation */}
        {messages.length === 1 && !isStreaming && (
          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-semibold text-[#0773B4] px-1">Suggested Questions</div>
            <div className="grid grid-cols-1 gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendQuestion(q)}
                  className="text-left px-3.5 py-2.5 bg-white hover:bg-[#0773B4] hover:text-white text-[#243746] border border-[#DCE7EF] rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <span>{q}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      {/* Input Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendQuestion(input);
        }}
        className="p-3 bg-white border-t border-[#DCE7EF] shrink-0 space-y-1.5"
      >
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about solutions, banking, AI, partners, or contact..."
            disabled={isStreaming}
            maxLength={1200}
            className="flex-1 px-3.5 py-2.5 text-sm bg-[#F4F9FC] border border-[#DCE7EF] focus:border-[#0773B4] focus:bg-white rounded-xl outline-none text-[#243746]"
          />
          <button
            type="submit"
            disabled={isStreaming || input.trim().length < 2}
            aria-label="Send message"
            className="p-2.5 rounded-xl bg-[#0773B4] hover:bg-[#05649D] disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="text-[10px] text-[#637586] px-1 flex items-center justify-between">
          <span>Grounded in published ALTA Computec pages &amp; profiles</span>
          <span>altacomputec.com</span>
        </div>
      </form>
    </div>
  );
};
