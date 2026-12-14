import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquareText, X, Send, Sparkles, Loader2, ArrowUpRight,
  ChevronDown, Bot, User, CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  intent?: string;
  suggestions?: string[];
  quickReplies?: string[];
  actions?: { type: string; payload?: string }[];
  leadState?: LeadState;
}

interface LeadState {
  collecting: boolean;
  name?: string;
  phone?: string;
  email?: string;
  org?: string;
  need?: string;
}

interface AssistantResponse {
  reply: string;
  intent: string;
  suggestions?: string[];
  quickReplies?: string[];
  actions?: { type: string; payload?: string }[];
  leadState?: LeadState;
}

const WHATSAPP_PHONE = '243991736654';
const SESSION_KEY = 'gstat_chat_session';
const HISTORY_KEY = 'gstat_chat_history';
const LEAD_KEY = 'gstat_chat_lead';

const generateSessionId = (): string => {
  const existing = localStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const id = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(SESSION_KEY, id);
  return id;
};

const initialGreeting: ChatMessage = {
  id: 'greeting',
  role: 'assistant',
  content:
    "Bonjour ! Je suis l'assistant intelligent de G-Stat Lab. Je peux vous renseigner sur nos services, offres, formations, ou capter vos coordonnees pour un rappel. Comment puis-je vous aider ?",
  intent: 'greeting',
  quickReplies: ['Services', 'Offres', 'Formations', 'Tarifs', 'Nous contacter'],
};

export function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialGreeting]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [leadState, setLeadState] = useState<LeadState | null>(null);
  const [unread, setUnread] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Restore history & lead state from localStorage
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      const savedLead = localStorage.getItem(LEAD_KEY);
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setHasInteracted(true);
        }
      }
      if (savedLead) {
        setLeadState(JSON.parse(savedLead));
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  // Persist history
  useEffect(() => {
    if (hasInteracted) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(messages));
    }
  }, [messages, hasInteracted]);

  // Persist lead state
  useEffect(() => {
    if (leadState) {
      localStorage.setItem(LEAD_KEY, JSON.stringify(leadState));
    }
  }, [leadState]);

  // Auto-scroll to bottom on new message
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }, []);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, scrollToBottom]);

  // Track unread messages when closed
  useEffect(() => {
    if (!isOpen && hasInteracted) {
      setUnread((u) => u + 1);
    }
  }, [messages.length, isOpen, hasInteracted]);

  useEffect(() => {
    if (isOpen) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setHasInteracted(true);
    setIsTyping(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat-assistant`;
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({
          sessionId: generateSessionId(),
          text: trimmed,
          leadState: leadState || undefined,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = (await res.json()) as AssistantResponse;

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        intent: data.intent,
        suggestions: data.suggestions,
        quickReplies: data.quickReplies,
        actions: data.actions,
        leadState: data.leadState,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (data.leadState) {
        setLeadState(data.leadState);
        if (!data.leadState.collecting) {
          setTimeout(() => setLeadState(null), 500);
        }
      }

      // Auto-open WhatsApp if escalated
      if (data.actions?.some((a) => a.type === 'escalate_whatsapp')) {
        const action = data.actions.find((a) => a.type === 'escalate_whatsapp');
        if (action?.payload) {
          setTimeout(() => window.open(action.payload, '_blank', 'noopener,noreferrer'), 800);
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content:
            "Desole, j'ai un probleme de connexion momentane. Vous pouvez nous joindre directement sur WhatsApp au +243 991 736 654 ou par email a contact@gstatlab.com.",
          quickReplies: ['Reessayer', 'Parler sur WhatsApp'],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    if (reply === 'Parler sur WhatsApp' || reply === 'Parler sur WhatsApp maintenant' || reply === 'Parler a un conseiller') {
      const link = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
        "Bonjour, j'aimerais discuter avec un conseiller de G-Stat Lab."
      )}`;
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }
    if (reply === 'Reessayer') {
      setMessages((prev) => prev.slice(0, -1));
      return;
    }
    sendMessage(reply);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([initialGreeting]);
    setLeadState(null);
    setHasInteracted(false);
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(LEAD_KEY);
  };

  return (
    <>
      {/* Floating launcher button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="launcher"
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 group"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Ouvrir le chat"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] rounded-full blur-md opacity-60 group-hover:opacity-90 transition-opacity" />
            <div className="relative w-16 h-16 bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] rounded-full shadow-2xl flex items-center justify-center border-2 border-white/20">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] animate-pulse-glow opacity-40" />
              <MessageSquareText size={26} className="text-white relative z-10" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-[#C08B52] rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                  {unread}
                </span>
              )}
            </div>
            {/* Tooltip badge */}
            {!hasInteracted && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
                className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0F4C5C] text-white text-sm font-medium px-4 py-2 rounded-xl shadow-xl pointer-events-none"
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#5E8FA3]" />
                  Discutez avec notre assistant IA
                </div>
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-[#0F4C5C] rotate-45" />
              </motion.div>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] max-w-[400px] h-[600px] max-h-[calc(100vh-3rem)] flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#030f12]"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#0F4C5C] via-[#0F4C5C] to-[#082030] px-5 py-4 flex items-center justify-between border-b border-white/10">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.3) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] flex items-center justify-center shadow-lg border border-white/20">
                    <Bot size={22} className="text-white" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0F4C5C]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-bold text-base font-display leading-tight">Assistant G-Stat Lab</h3>
                    <Sparkles size={13} className="text-[#5E8FA3]" />
                  </div>
                  <p className="text-white/55 text-xs">En ligne • Repond instantanement</p>
                </div>
              </div>
              <div className="flex items-center gap-1 relative z-10">
                <button
                  onClick={resetChat}
                  className="text-white/40 hover:text-white/80 p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Reinitialiser la conversation"
                  title="Nouvelle conversation"
                >
                  <ChevronDown size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Fermer le chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-[#030f12] relative"
              style={{ scrollbarWidth: 'thin' }}
            >
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} onQuickReply={handleQuickReply} />
              ))}

              {isTyping && <TypingIndicator />}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 bg-[#0a1a1f] border-t border-white/8">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={leadState?.collecting ? 'Repondez ici...' : 'Posez votre question...'}
                  disabled={isTyping}
                  className="flex-1 bg-white/8 text-white placeholder-white/35 text-sm rounded-xl px-4 py-3 border border-white/10 focus:border-[#5E8FA3]/50 focus:bg-white/12 outline-none transition-all disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] flex items-center justify-center text-white shadow-lg hover:shadow-[#5E8FA3]/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                  aria-label="Envoyer"
                >
                  {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
              </form>
              <p className="text-white/30 text-[10px] text-center mt-2">
                Assistant IA G-Stat Lab • Donnees stockees securisees
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ----------------------------- Sub-components ----------------------------- */

function MessageBubble({ msg, onQuickReply }: { msg: ChatMessage; onQuickReply: (reply: string) => void }) {
  const isUser = msg.role === 'user';

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-2.5 justify-end"
      >
        <div className="bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] text-white rounded-2xl rounded-tr-md px-4 py-2.5 max-w-[80%] shadow-lg">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
        </div>
        <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/15">
          <User size={14} className="text-white/70" />
        </div>
      </motion.div>
    );
  }

  const isLeadCaptured = msg.actions?.some((a) => a.type === 'lead_captured');

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] flex items-center justify-center flex-shrink-0 border border-white/15 shadow-md">
        <Bot size={14} className="text-white" />
      </div>
      <div className="max-w-[85%] space-y-2">
        <div className="bg-white/8 border border-white/10 text-white/95 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
          {isLeadCaptured && (
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <CheckCircle2 size={15} />
              <span className="text-xs font-bold uppercase tracking-wide">Coordonnees transmises</span>
            </div>
          )}
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
        </div>

        {/* Suggestion links */}
        {msg.suggestions && msg.suggestions.length > 0 && (
          <div className="flex flex-col gap-1.5">
            {msg.suggestions.map((slug) => (
              <Link
                key={slug}
                to={slug}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E8FA3] hover:text-[#5E8FA3]/80 bg-[#5E8FA3]/10 hover:bg-[#5E8FA3]/15 border border-[#5E8FA3]/20 rounded-lg px-3 py-1.5 w-fit transition-colors"
              >
                {slug.startsWith('/offres') ? 'Voir les offres' : slug.includes('starlink') ? 'Details Starlink' : slug.includes('maintenance') ? 'Details maintenance' : slug.includes('informatique') ? 'Details informatique' : slug.includes('etudes') ? 'Details etudes' : slug.includes('innovation') ? 'Details innovation' : 'En savoir plus'}
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </div>
        )}

        {/* Quick replies */}
        {msg.quickReplies && msg.quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {msg.quickReplies.map((qr) => {
              const isWhatsApp = qr.toLowerCase().includes('whatsapp');
              return (
                <button
                  key={qr}
                  onClick={() => onQuickReply(qr)}
                  className={`text-xs font-semibold rounded-full px-3.5 py-1.5 border transition-all hover:scale-105 ${
                    isWhatsApp
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                      : 'bg-white/8 border-white/15 text-white/80 hover:bg-[#5E8FA3]/15 hover:border-[#5E8FA3]/40 hover:text-white'
                  }`}
                >
                  {qr}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#5E8FA3] to-[#0F4C5C] flex items-center justify-center flex-shrink-0 border border-white/15 shadow-md">
        <Bot size={14} className="text-white" />
      </div>
      <div className="bg-white/8 border border-white/10 rounded-2xl rounded-tl-md px-4 py-3.5 shadow-sm">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5E8FA3] animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-[#5E8FA3] animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-[#5E8FA3] animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </motion.div>
  );
}
