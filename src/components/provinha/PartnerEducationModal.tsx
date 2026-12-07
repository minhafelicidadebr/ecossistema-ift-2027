import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Gift,
  HeartHandshake,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  PARTNER_SUPPORT_TYPE_LABELS,
  type PartnerSupportType,
} from "@/lib/leads/ecosystemLeadsEngine";
import { auth, db } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

interface PartnerEducationModalProps {
  open: boolean;
  onClose: () => void;
  sourcePage?: string;
}

export function PartnerEducationModal({
  open,
  onClose,
  sourcePage = "/",
}: PartnerEducationModalProps) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [cityState, setCityState] = useState("");
  const [supportType, setSupportType] =
    useState<PartnerSupportType>("beneficios_roleta");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = {
      category: "parceiro_educacao" as const,
      name: name.trim(),
      organization: organization.trim(),
      role: role.trim(),
      email: email.trim().toLowerCase(),
      whatsapp: whatsapp.trim(),
      cityState: cityState.trim(),
      supportType,
      message: message.trim(),
      sourcePage,
    };

    try {
      const res = await fetch("/api/leads/ecosystem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        lead?: { id: string };
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Verifique os campos obrigatórios e tente novamente.");
        setSubmitting(false);
        return;
      }

      // Espelho opcional no Firestore se o usuário estiver autenticado (isolado via ownerUid)
      try {
        const currentUser = auth?.currentUser;
        if (db && currentUser) {
          await addDoc(collection(db, "ecosystemLeads"), {
            ownerUid: currentUser.uid,
            category: payload.category,
            stage: "novo",
            name: payload.name,
            organization: payload.organization,
            role: payload.role,
            email: payload.email,
            whatsapp: payload.whatsapp,
            cityState: payload.cityState,
            supportType: payload.supportType,
            message: payload.message,
            sourcePage: payload.sourcePage,
            createdAt: serverTimestamp(),
          });
        }
      } catch {
        // Silencioso: o backend já persistiu com segurança
      }

      setSubmittedId(data.lead?.id ?? "registrado");
    } catch {
      setError("Não foi possível enviar agora. Tente novamente em instantes.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          data-testid="partner-education-modal"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-education-modal-title"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-[#FFFDF8] dark:bg-[#0F172A] border border-[#E5DBC4] dark:border-slate-700 shadow-2xl overflow-hidden my-auto"
          >
            {/* Faixa cromática das 5 pétalas IFT */}
            <div
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #00B4D8 0%, #48BB78 28%, #F59E0B 56%, #FEA917 78%, #E83E8C 100%)",
              }}
            />

            <div className="p-5 sm:p-7 max-h-[88vh] overflow-y-auto space-y-5">
              {/* Cabeçalho */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                    <HeartHandshake className="w-4 h-4 text-[#E83E8C]" aria-hidden="true" />
                    <span>Reconhecimentos · Parceiros da Educação</span>
                  </p>
                  <h2
                    id="partner-education-modal-title"
                    className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white leading-tight"
                  >
                    Ajude a democratizar a Ciência da Felicidade até torná-la 100% gratuita
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Fechar janela de parceria"
                  className="shrink-0 w-9 h-9 rounded-xl border border-[#E2D9C5] dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-[#334155] dark:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Explicação Clara da Missão e Como Funciona */}
              <div className="rounded-xl bg-white dark:bg-slate-900/80 border border-[#EAE2D0] dark:border-slate-800 p-4 space-y-3">
                <p className="text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
                  O propósito do{" "}
                  <strong className="text-[#162033] dark:text-white">
                    Instituto Felicidade para Todos
                  </strong>{" "}
                  é ampliar cada vez mais o acesso aos cursos de Ciência do Bem-Estar para jovens e
                  à Formação em Ciência da Felicidade para educadores — até que todo esse
                  ecossistema possa ser{" "}
                  <strong className="text-[#0B6E75] dark:text-[#2DD4BF]">
                    100% gratuito para escolas públicas, famílias e estudantes
                  </strong>
                  .
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-lg bg-[#F2FCFC] dark:bg-teal-950/30 border border-[#00B4D8]/25 p-3">
                    <p className="text-xs font-extrabold text-[#0B6E75] dark:text-[#2DD4BF] flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                      Roleta &amp; Benefícios
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300 mt-1 leading-snug">
                      Ofereça livros, ingressos de cinema/teatro, cafés, cursos ou vouchers culturais.
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#FDF0F5] dark:bg-pink-950/30 border border-[#E83E8C]/25 p-3">
                    <p className="text-xs font-extrabold text-[#9F1249] dark:text-pink-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Chancela no Diplominha
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300 mt-1 leading-snug">
                      Sua marca aparece com elegância como “Oferecimento · Parceiro da Educação” nos PDFs.
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#EEF9E9] dark:bg-emerald-950/30 border border-[#48BB78]/25 p-3">
                    <p className="text-xs font-extrabold text-[#2B6A15] dark:text-emerald-300 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Bolsas &amp; Escolas
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300 mt-1 leading-snug">
                      Apoie turmas inteiras e multiplique impacto social real com transparência.
                    </p>
                  </div>
                </div>
              </div>

              {submittedId ? (
                <div
                  data-testid="partner-education-success"
                  className="rounded-2xl border-2 border-[#48BB78] bg-[#EEF9E9] dark:bg-emerald-950/30 p-6 text-center space-y-3"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#2B6A15] dark:text-emerald-400 mx-auto" />
                  <h3 className="font-editorial text-xl font-bold text-[#162033] dark:text-white">
                    Recebemos seu interesse em ser Parceiro da Educação!
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-slate-200 max-w-md mx-auto">
                    Seu contato foi registrado na nossa Central de Parcerias do Ecossistema. Em
                    breve nossa equipe entrará em contato para desenharmos juntos esse apoio.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="min-h-[42px] px-5 rounded-xl bg-[#0B6E75] hover:bg-[#09595F] text-white text-sm font-bold cursor-pointer"
                  >
                    Voltar para a experiência
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="partner-name"
                        className="text-xs font-bold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                        <span>Seu nome completo *</span>
                      </label>
                      <input
                        id="partner-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Ana Paula Nogueira"
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="partner-org"
                        className="text-xs font-bold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                      >
                        <Building2 className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                        <span>Empresa, escola ou projeto *</span>
                      </label>
                      <input
                        id="partner-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Ex.: Livraria Aurora / Colégio Horizonte"
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="partner-email"
                        className="text-xs font-bold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                        <span>E-mail de contato *</span>
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contato@organizacao.com.br"
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="partner-whatsapp"
                        className="text-xs font-bold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </label>
                      <input
                        id="partner-whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="partner-support"
                        className="text-xs font-bold text-[#162033] dark:text-slate-200"
                      >
                        Como gostaria de apoiar?
                      </label>
                      <select
                        id="partner-support"
                        value={supportType}
                        onChange={(e) =>
                          setSupportType(e.target.value as PartnerSupportType)
                        }
                        className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                      >
                        {(
                          [
                            "beneficios_roleta",
                            "oferecimento_diplominha",
                            "patrocinio_escolas",
                            "apoio_cultural_teds",
                            "outro",
                          ] as PartnerSupportType[]
                        ).map((key) => (
                          <option key={key} value={key}>
                            {PARTNER_SUPPORT_TYPE_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label
                          htmlFor="partner-role"
                          className="text-xs font-bold text-[#162033] dark:text-slate-200"
                        >
                          Cargo / Função
                        </label>
                        <input
                          id="partner-role"
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="Diretor(a)"
                          className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="partner-city"
                          className="text-xs font-bold text-[#162033] dark:text-slate-200"
                        >
                          Cidade / UF
                        </label>
                        <input
                          id="partner-city"
                          type="text"
                          value={cityState}
                          onChange={(e) => setCityState(e.target.value)}
                          placeholder="São Paulo / SP"
                          className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="partner-message"
                      className="text-xs font-bold text-[#162033] dark:text-slate-200"
                    >
                      Conte brevemente sua ideia de apoio (opcional)
                    </label>
                    <textarea
                      id="partner-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ex.: Queremos patrocinar bolsas ou oferecer vouchers de livros e cinema para estudantes..."
                      className="w-full p-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                      Seus dados são protegidos pela LGPD e usados apenas para contato de parceria.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      data-testid="partner-education-submit"
                      className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#00B4D8] via-[#48BB78] to-[#E83E8C] hover:opacity-95 disabled:opacity-60 text-white text-sm font-extrabold shadow-md inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {submitting ? "Enviando..." : "Quero apoiar a Educação Positiva"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
