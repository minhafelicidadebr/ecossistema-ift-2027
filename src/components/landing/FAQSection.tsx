import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ALEGRIA_AVATAR_URL } from "@/components/AlegriaAvatar";

const faqs = [
  {
    q: "Existe versão gratuita e versão paga?",
    a: "Sim. Temos 3 planos: (1) Gratuito — 5 módulos completos, 32 vídeos com legendas em PT-BR, quiz nível 1, flashcards básicos, AlegrIA (5 perguntas/dia) e dashboard de progresso, para sempre, sem cartão. (2) Premium Individual (R$ 29/mês ou R$ 279/ano) — desbloqueia 19 dinâmicas interativas, AlegrIA ilimitada, certificado e relatório PDF. (3) Escolar — preço por aluno com descontos progressivos por volume e rede. Use a calculadora na seção Planos para simular.",
    icon: "💎"
  },
  {
    q: "Como funciona o plano Escolar e quem paga?",
    a: "A escola, secretaria de educação ou ONG contrata por aluno. Quanto maior a turma (e a rede), menor o preço por aluno — começa em R$ 19 e cai até R$ 7. Gestores e coordenadores são GRATUITOS (1 a cada 50 alunos). Escolas públicas e ONGs comprovadas têm 30% adicional de desconto. Use a calculadora ou agende uma apresentação para receber proposta formal.",
    icon: "🏫"
  },
  {
    q: "Preciso saber inglês para acompanhar?",
    a: "Não. Todos os vídeos possuem legendas em português. A interface, quizzes, flashcards e a AlegrIA funcionam 100% em português brasileiro.",
    icon: "🌎"
  },
  {
    q: "Qual a idade recomendada?",
    a: "Adaptado para adolescentes de 14 a 19 anos, mas acessível para qualquer pessoa interessada em ciência do bem-estar.",
    icon: "🎂"
  },
  {
    q: "O que é a AlegrIA?",
    a: "É a sua tutora com inteligência artificial, que conhece os conteúdos dos 5 módulos. Em vez de só dar a resposta, ela faz perguntas que te ajudam a pensar — e sempre mostra as fontes científicas de onde vieram as informações.",
    icon: "🤖"
  },
  {
    q: "Como funciona a gamificação?",
    a: "Você ganha XP completando atividades (vídeos +10, quizzes +15, simulador +25). Níveis, streaks e conquistas mantêm a motivação, baseados em Self-Determination Theory (Deci & Ryan).",
    icon: "🎮"
  },
  {
    q: "As fontes científicas são verificáveis?",
    a: "Absolutamente. Cada afirmação traz citação (Autor, Ano) e link para o artigo original. A seção 'Auditoria Científica' em cada módulo classifica claims como verificado, parcial ou simplificação.",
    icon: "🔬"
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. Sem fidelidade. Cancele a qualquer momento e mantenha acesso até o fim do ciclo já pago. Garantia de devolução de 7 dias na primeira compra.",
    icon: "🔓"
  },
  {
    q: "Quanto tempo leva para completar o curso?",
    a: "5 semanas (1 módulo/semana), ~2-3 horas por semana. Vá no seu ritmo — o progresso fica salvo na sua conta.",
    icon: "⏱️"
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 relative overflow-hidden bg-joy-emerald-pool border-t border-slate-200/80 dark:border-[#273043]" id="faq">
      <div className="container max-w-3xl relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-2 mb-3">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden /> Dúvidas Frequentes
          </p>
          <h2 className="text-3xl md:text-5xl font-editorial font-bold text-[#162033] dark:text-white mb-4 tracking-tight">
            Perguntas{" "}
            <span className="bg-gradient-to-r from-[#D96B16] via-[#F59E0B] to-[#059669] bg-clip-text text-transparent">
              Frequentes
            </span>
          </h2>
          <p className="text-[#475569] dark:text-slate-300">Tudo sobre planos, preços e funcionamento.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className={`rounded-2xl border overflow-hidden transition-all duration-300 bg-white dark:bg-[#151D30] ${open === i ? "border-[#D96B16]/60 dark:border-[#FBBF24]/50 shadow-md" : "border-slate-200/90 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center gap-3 p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                aria-expanded={open === i}
              >
                {faq.icon === "🤖" ? (
                  <img src={ALEGRIA_AVATAR_URL} alt="AlegrIA" className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-amber-500/40" />
                ) : (
                  <span className="text-lg shrink-0">{faq.icon}</span>
                )}
                <span className="font-editorial font-bold text-sm sm:text-base text-[#162033] dark:text-white flex-1 pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#64748B] dark:text-slate-400 shrink-0 transition-transform duration-300 ${open === i ? "rotate-180 text-[#D96B16] dark:text-[#FBBF24]" : ""}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <p className="px-5 pb-5 pl-14 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
