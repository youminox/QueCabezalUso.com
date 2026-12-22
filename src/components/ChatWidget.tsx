"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Dime qué marca o modelo de cepillo eléctrico o irrigador tienes (o su código Type/HX) y te digo al instante qué cabezal, boquilla o cargador encaja sin fallar.";

const INITIAL_SUGGESTIONS = [
  "¿Qué cabezal sirve para Oral-B Pro 3 vs Oral-B iO 5?",
  "¿Qué cargador usa Oral-B iO 4 frente a iO 8?",
  "¿Cabezal Philips Sonicare C2, C3 o A3?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qcu-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qcu_visitor_id");
      if (!vid) {
        vid = `qcu-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qcu_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage limits
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder ahora mismo. Prueba en unos segundos o utiliza nuestro Buscador de Compatibilidad.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error de conexión temporal. Puedes usar el Buscador Interactivo arriba para comprobar tu cabezal exacto.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[510px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#00b4d8]/40 bg-[#081828] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0f2740] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">
                Asistente de Compatibilidad Dental
              </p>
              <p className="font-mono text-[10px] text-[#7dd3fc]">
                QueCabezalUso.com · Cabezales, Cargadores e Irrigadores
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 ${
                  m.role === "user"
                    ? "ml-8 bg-[#0077b6] text-white"
                    : "mr-6 border border-white/10 bg-[#0f2740] text-slate-100"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-xl border border-white/10 bg-[#0f2740] px-3.5 py-2 text-slate-400">
                Verificando compatibilidad de ejes y códigos...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-white/10 bg-[#0c2136] px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#00b4d8]/40 bg-[#00b4d8]/10 px-2.5 py-1 text-[10px] text-[#caf0f8] hover:bg-[#00b4d8]/20"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 bg-[#081828] p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Oral-B Type 3758 o Sonicare HX6807..."
              className="flex-1 rounded-xl border border-white/15 bg-[#0f2740] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#00b4d8] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#00b4d8] px-3.5 py-2 font-display text-xs font-extrabold text-[#081828] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#00b4d8]/50 bg-[#081828] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl transition-transform hover:-translate-y-0.5"
          aria-label="Abrir chat de compatibilidad de cabezales"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0077b6] text-xs">
            🦷
          </span>
          <span>¿Qué cabezal uso? Pregunta</span>
        </button>
      )}
    </div>
  );
}
