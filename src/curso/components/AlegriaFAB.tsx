import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import avatarAlegria from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import { useAlegriaChat } from "@/curso/hooks/useAlegriaChat";

const AlegriaFAB = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage: sendChatMessage, isLoading } = useAlegriaChat("general");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    setInput("");
    await sendChatMessage(text.trim());
  };

  const quickActions = [
    { label: "🧭 Como funciona?", msg: "Como funciona a plataforma? Explique os 7 eixos e como progredir." },
    { label: "🎯 Por onde começar?", msg: "Por onde devo começar minha jornada na Ciência da Felicidade?" },
    { label: "📊 O que é PERMA+V?", msg: "Explique o método PERMA+V e as 6 dimensões do bem-estar de forma didática." },
  ];

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full shadow-elevated gradient-warm cursor-pointer border-0"
        style={{ color: "hsl(0,0%,100%)" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: isOpen ? 0 : 1 }}
      >
        <div
          className="w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0"
          style={{ borderColor: "hsl(48,100%,50%)" }}
        >
          <img src={avatarAlegria} alt="AlegrIA" className="w-full h-full object-cover" />
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-heading font-bold">AlegrIA</p>
          <p className="text-[10px] opacity-80">Sua mentora IA ✨</p>
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-4 right-4 z-50 w-[400px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-2rem)] rounded-2xl shadow-elevated overflow-hidden flex flex-col border border-border bg-card"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="gradient-hero p-4 flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0"
                style={{ borderColor: "hsl(48,100%,50%)" }}
              >
                <img src={avatarAlegria} alt="AlegrIA" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-sm" style={{ color: "hsl(0,0%,100%)" }}>
                  AlegrIA <Sparkles className="inline h-3.5 w-3.5 text-gold" />
                </p>
                <p className="text-xs flex items-center gap-1" style={{ color: "hsl(145,54%,50%)" }}>
                  <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                  Online · Guia da Plataforma
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                style={{ color: "hsl(0,0%,80%)" }}
                aria-label="Fechar chat AlegrIA"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {msg.role === "assistant" && (
                    <img src={avatarAlegria} alt="" className="w-7 h-7 rounded-full mr-2 flex-shrink-0 mt-1" />
                  )}
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-sm font-body leading-relaxed ${
                      msg.role === "user" ? "gradient-warm rounded-br-md" : "bg-muted rounded-bl-md"
                    }`}
                    style={msg.role === "user" ? { color: "hsl(0,0%,100%)" } : {}}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm max-w-none [&_strong]:text-foreground [&_p]:mb-2 [&_ul]:mb-2 [&_li]:mb-1">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p>{msg.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <img src={avatarAlegria} alt="" className="w-7 h-7 rounded-full" />
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="font-body">AlegrIA está pensando...</span>
                </div>
              )}

              {messages.length <= 1 && !isLoading && (
                <div className="space-y-2 mt-2">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => void sendMessage(action.msg)}
                      className="w-full text-left px-4 py-2.5 rounded-xl bg-muted/50 hover:bg-muted text-sm font-body transition-colors border border-border hover:border-primary/20"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3 border-t border-border flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && void sendMessage(input)}
                placeholder="Pergunte à AlegrIA..."
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50"
              />
              <button
                onClick={() => void sendMessage(input)}
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-full gradient-warm flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
                style={{ color: "hsl(0,0%,100%)" }}
                aria-label="Enviar mensagem"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AlegriaFAB;
