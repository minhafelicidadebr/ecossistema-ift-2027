import React, { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Flag,
  Heart,
  Inbox,
  Lock,
  PlayCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  DEMO_CLASSMATES,
  DEMO_CURRENT_STUDENT,
  DEMO_SCHOOL_CLASSES,
  KUDO_VIA_TEMPLATES,
  applyRecipientDecision,
  computeClassKindnessSummary,
  createKudoRecord,
  getPublicMuralKudos,
  getReceivedPrivateKudos,
  type ClassKudoRecord,
  type KudoGiftKind,
} from "@/lib/kudos/classKudosEngine";
import {
  downloadKudoGiftPdf,
  loadClassKudos,
  saveClassKudos,
  syncKudoToFirestoreIfSignedIn,
} from "@/lib/kudos/kudosStorage";

type KudosSubTab = "mural" | "recebidos" | "enviar";

const GIFT_KIND_META: Record<
  KudoGiftKind,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  poema: { label: "Poema Ilustrado (PDF)", icon: BookOpen, color: "#D71765" },
  video_ted: { label: "Vídeo TED Científico", icon: PlayCircle, color: "#00B4D8" },
  cartao_via: { label: "Cartão Força VIA", icon: Award, color: "#48BB78" },
};

export function ClassKudosMuralPanel() {
  const [records, setRecords] = useState<ClassKudoRecord[]>(() => loadClassKudos());
  const [subTab, setSubTab] = useState<KudosSubTab>("mural");
  const [muralClassFilter, setMuralClassFilter] = useState<string>("todas");

  // Compose form state
  const [targetClassId, setTargetClassId] = useState<string>(DEMO_CURRENT_STUDENT.classId);
  const eligibleRecipients = useMemo(
    () =>
      DEMO_CLASSMATES.filter(
        (c) => c.classId === targetClassId && c.id !== DEMO_CURRENT_STUDENT.id,
      ),
    [targetClassId],
  );
  const [recipientId, setRecipientId] = useState<string>(
    () =>
      DEMO_CLASSMATES.find(
        (c) =>
          c.classId === DEMO_CURRENT_STUDENT.classId &&
          c.id !== DEMO_CURRENT_STUDENT.id,
      )?.id ?? "",
  );
  const [templateId, setTemplateId] = useState<string>(KUDO_VIA_TEMPLATES[0].id);
  const [giftKind, setGiftKind] = useState<KudoGiftKind>(
    KUDO_VIA_TEMPLATES[0].suggestedGiftKind,
  );
  const [message, setMessage] = useState<string>(KUDO_VIA_TEMPLATES[0].defaultMessage);
  const [senderPublicConsent, setSenderPublicConsent] = useState<boolean>(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [sendFeedback, setSendFeedback] = useState<string | null>(null);

  const publicMural = useMemo(
    () => getPublicMuralKudos(records, muralClassFilter),
    [records, muralClassFilter],
  );
  const receivedInbox = useMemo(
    () => getReceivedPrivateKudos(records, DEMO_CURRENT_STUDENT.id),
    [records],
  );
  const pendingCount = useMemo(
    () => receivedInbox.filter((k) => k.recipientStatus === "pending_private").length,
    [receivedInbox],
  );
  const classSummary = useMemo(
    () => computeClassKindnessSummary(records, DEMO_CURRENT_STUDENT.classId),
    [records],
  );

  const selectedTemplate = useMemo(
    () => KUDO_VIA_TEMPLATES.find((t) => t.id === templateId) ?? KUDO_VIA_TEMPLATES[0],
    [templateId],
  );

  const handleClassChange = (nextClassId: string) => {
    setTargetClassId(nextClassId);
    const firstMate = DEMO_CLASSMATES.find(
      (c) => c.classId === nextClassId && c.id !== DEMO_CURRENT_STUDENT.id,
    );
    setRecipientId(firstMate?.id ?? "");
  };

  const handleTemplateSelect = (nextTplId: string) => {
    setTemplateId(nextTplId);
    const tpl = KUDO_VIA_TEMPLATES.find((t) => t.id === nextTplId);
    if (tpl) {
      setGiftKind(tpl.suggestedGiftKind);
      setMessage(tpl.defaultMessage);
    }
    setFormError(null);
  };

  const handleSendKudo = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSendFeedback(null);

    const recipient = DEMO_CLASSMATES.find((c) => c.id === recipientId);
    if (!recipient) {
      setFormError("Selecione um colega ou professor da turma.");
      return;
    }

    const res = createKudoRecord({
      sender: DEMO_CURRENT_STUDENT,
      recipient,
      template: selectedTemplate,
      giftKind,
      message,
      senderPublicConsent,
    });

    if (!res.ok || !res.record) {
      setFormError(res.error || "Não foi possível validar sua mensagem.");
      return;
    }

    const nextRecords = [res.record, ...records];
    setRecords(nextRecords);
    saveClassKudos(nextRecords);
    void syncKudoToFirestoreIfSignedIn(res.record);

    setSendFeedback(
      senderPublicConsent
        ? `Gentileza enviada para ${recipient.displayName}! Por proteção LGPD Art. 14, ela chegou na caixa privada dele(a) e só aparece no Mural Coletivo se ${recipient.displayName} também aprovar.`
        : `Gentileza enviada em modo estritamente privado para ${recipient.displayName} (nunca será exibida no Mural Coletivo).`,
    );
  };

  const handleRecipientDecision = (
    kudoId: string,
    decision: "approve_public" | "keep_private" | "hide_report",
  ) => {
    const next = records.map((item) => {
      if (item.id !== kudoId) return item;
      const updated = applyRecipientDecision(
        item,
        DEMO_CURRENT_STUDENT.id,
        decision,
        decision === "hide_report"
          ? { reportReason: "Ocultado pelo estudante via 1-clique LGPD" }
          : undefined,
      );
      void syncKudoToFirestoreIfSignedIn(updated);
      return updated;
    });
    setRecords(next);
    saveClassKudos(next);
  };

  const getClassName = (classId: string) =>
    DEMO_SCHOOL_CLASSES.find((c) => c.id === classId)?.name ?? "Turma";

  return (
    <section
      data-testid="class-kudos-mural-panel"
      aria-label="Mural de Gentilezas e Reconhecimentos da Turma"
      className="space-y-6"
    >
      {/* Hero Compacto + Termômetro Coletivo da Turma (Zero Ranking Tóxico) */}
      <div className="rounded-2xl border border-[#E5DBC4] dark:border-slate-800 bg-white dark:bg-[#131C2E] overflow-hidden shadow-xs">
        <div
          className="h-1.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, #00B4D8 0%, #48BB78 28%, #F59E0B 56%, #FEA917 78%, #E83E8C 100%)",
          }}
        />
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
              <ShieldCheck className="w-4 h-4 text-[#48BB78]" aria-hidden="true" />
              <span>Kudos da Turma · Duplo Consentimento LGPD Art. 14</span>
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#162033] dark:text-white leading-tight">
              Mural de Gentilezas &amp; Reconhecimentos
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              Envie um <strong className="text-[#162033] dark:text-white">Poema em PDF</strong>,{" "}
              <strong className="text-[#162033] dark:text-white">Vídeo TED</strong> ou{" "}
              <strong className="text-[#162033] dark:text-white">Cartão de Força VIA</strong> para
              colegas da sua turma ou de outras turmas. Nada vai ao mural público sem aprovação
              explícita de quem envia e de quem recebe.
            </p>
          </div>

          {/* Termômetro Coletivo da Turma */}
          <div className="lg:col-span-5 rounded-xl bg-[#FAF8F2] dark:bg-slate-900/80 border border-[#EAE2D0] dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#162033] dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                Termômetro Coletivo · {classSummary.className}
              </span>
              <span className="font-mono text-xs font-extrabold text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums">
                {classSummary.totalPositiveCount}/{classSummary.collectiveGoal} gestos
              </span>
            </div>

            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(12, classSummary.thermometerPct)}%`,
                  background: "linear-gradient(90deg, #00B4D8 0%, #48BB78 55%, #E83E8C 100%)",
                }}
              />
            </div>

            <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-snug">
              {classSummary.milestoneLabel}
            </p>

            {/* Selos Sociais Saudáveis (sem ranking individual) */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {classSummary.badgesEarned.map((badge) => (
                <span
                  key={badge.id}
                  title={badge.description}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white"
                  style={{ backgroundColor: badge.accentHex }}
                >
                  <Award className="w-3 h-3" aria-hidden="true" />
                  <span>{badge.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navegação Interna: Mural Coletivo | Recebidos (Caixa Privada) | Enviar Gentileza */}
      <div
        role="tablist"
        aria-label="Seções do Mural de Gentilezas"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          data-testid="kudos-tab-mural"
          aria-selected={subTab === "mural"}
          onClick={() => setSubTab("mural")}
          className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            subTab === "mural"
              ? "bg-[#0B6E75] text-white shadow-sm"
              : "bg-white dark:bg-[#131C2E] border border-[#E5DBC4] dark:border-slate-800 text-[#334155] dark:text-slate-200 hover:bg-[#FAF8F2]"
          }`}
        >
          <Users className="w-4 h-4" aria-hidden="true" />
          <span>Mural Coletivo ({publicMural.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          data-testid="kudos-tab-recebidos"
          aria-selected={subTab === "recebidos"}
          onClick={() => setSubTab("recebidos")}
          className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            subTab === "recebidos"
              ? "bg-[#0B6E75] text-white shadow-sm"
              : "bg-white dark:bg-[#131C2E] border border-[#E5DBC4] dark:border-slate-800 text-[#334155] dark:text-slate-200 hover:bg-[#FAF8F2]"
          }`}
        >
          <Inbox className="w-4 h-4" aria-hidden="true" />
          <span>Recebidos por Mim</span>
          {pendingCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-md bg-[#E83E8C] text-white font-mono text-[10px] font-extrabold">
              {pendingCount} novo
            </span>
          )}
        </button>

        <button
          type="button"
          role="tab"
          data-testid="kudos-tab-enviar"
          aria-selected={subTab === "enviar"}
          onClick={() => setSubTab("enviar")}
          className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            subTab === "enviar"
              ? "bg-gradient-to-r from-[#00B4D8] via-[#48BB78] to-[#E83E8C] text-white shadow-sm"
              : "bg-[#FDF0F5] dark:bg-pink-950/30 border border-[#E83E8C]/35 text-[#9F1249] dark:text-pink-300 hover:bg-[#FCE2EC]"
          }`}
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Enviar Gentileza / Poema / TED</span>
        </button>
      </div>

      {/* ─── SUB-ABA 1: MURAL COLETIVO DA TURMA (APENAS DUPLO CONSENTIMENTO) ─── */}
      {subTab === "mural" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#475569] dark:text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#48BB78]" aria-hidden="true" />
              <span>
                Exibindo somente reconhecimentos autorizados por quem enviou e por quem recebeu.
              </span>
            </p>
            <select
              aria-label="Filtrar mural por turma"
              value={muralClassFilter}
              onChange={(e) => setMuralClassFilter(e.target.value)}
              className="min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#131C2E] border border-[#E5DBC4] dark:border-slate-700 text-xs font-bold text-[#162033] dark:text-white"
            >
              <option value="todas">Todas as turmas da escola</option>
              {DEMO_SCHOOL_CLASSES.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} ({cls.gradeLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publicMural.map((kudo) => {
              const giftMeta = GIFT_KIND_META[kudo.giftKind];
              const GiftIcon = giftMeta.icon;
              const tpl = KUDO_VIA_TEMPLATES.find((t) => t.id === kudo.templateId);
              return (
                <article
                  key={kudo.id}
                  data-testid="public-kudo-card"
                  className="rounded-2xl bg-white dark:bg-[#131C2E] border border-[#EAE2D0] dark:border-slate-800 p-5 space-y-3 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                          Força VIA · {kudo.viaStrength} (PERMA {kudo.permaPillar})
                        </p>
                        <h3 className="font-display font-bold text-base text-[#162033] dark:text-white mt-0.5">
                          Para {kudo.recipientName}{" "}
                          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                            ({getClassName(kudo.recipientClassId)})
                          </span>
                        </h3>
                      </div>
                      <span
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white"
                        style={{ backgroundColor: giftMeta.color }}
                      >
                        <GiftIcon className="w-3 h-3" />
                        <span>{giftMeta.label.split(" ")[0]}</span>
                      </span>
                    </div>

                    <p className="font-editorial italic text-sm sm:text-base text-[#243044] dark:text-slate-100 leading-relaxed bg-[#FAF8F2] dark:bg-slate-900/70 rounded-xl p-3.5 border border-[#EFE8DA] dark:border-slate-800">
                      “{kudo.message}”
                    </p>

                    {kudo.giftKind === "video_ted" && tpl?.tedReference && (
                      <div className="rounded-xl bg-[#F2FCFC] dark:bg-teal-950/30 border border-[#00B4D8]/25 p-3 space-y-1">
                        <p className="text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF]">
                          TED Compartilhado: {tpl.tedReference.title}
                        </p>
                        <p className="text-[11px] text-[#475569] dark:text-slate-300">
                          {tpl.tedReference.summaryPtBr}
                        </p>
                        <a
                          href={tpl.tedReference.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00B4D8] hover:underline"
                        >
                          <span>Assistir palestra TED</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#F1EAE0] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#475569] dark:text-slate-300">
                      De <strong className="text-[#162033] dark:text-white">{kudo.senderName}</strong>{" "}
                      ({getClassName(kudo.senderClassId)})
                    </span>
                    <button
                      type="button"
                      onClick={() => downloadKudoGiftPdf(kudo)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Baixar Cartão PDF</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── SUB-ABA 2: CAIXA PRIVADA (DECISÃO LGPD ART. 14 DO DESTINATÁRIO) ─── */}
      {subTab === "recebidos" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#F2FCFC] dark:bg-teal-950/25 border border-[#00B4D8]/30 p-4 flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#0B6E75] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold text-[#162033] dark:text-white">
                Você está no controle da sua privacidade (LGPD Art. 14)
              </p>
              <p className="text-xs text-[#475569] dark:text-slate-300">
                Todas as gentilezas recebidas chegam primeiro só para você. Você decide se deseja
                exibir no Mural Coletivo da Turma, guardar apenas para você ou ocultar e reportar em
                1 clique.
              </p>
            </div>
          </div>

          {receivedInbox.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8CEB8] dark:border-slate-700 p-8 text-center text-sm text-[#64748B]">
              Sua caixa privada está limpa no momento.
            </div>
          ) : (
            <div className="space-y-3">
              {receivedInbox.map((kudo) => (
                <div
                  key={kudo.id}
                  data-testid={`inbox-kudo-${kudo.id}`}
                  className="rounded-2xl bg-white dark:bg-[#131C2E] border border-[#EAE2D0] dark:border-slate-800 p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#E83E8C]">
                        {kudo.giftTitle} · {kudo.viaStrength}
                      </p>
                      <p className="text-sm font-bold text-[#162033] dark:text-white mt-0.5">
                        Enviado por {kudo.senderName} ({getClassName(kudo.senderClassId)})
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider ${
                        kudo.recipientStatus === "approved_public"
                          ? "bg-[#48BB78]/15 text-[#15803D]"
                          : kudo.recipientStatus === "kept_private"
                            ? "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            : "bg-[#F59E0B]/15 text-[#B45309]"
                      }`}
                    >
                      {kudo.recipientStatus === "approved_public"
                        ? "No Mural Coletivo"
                        : kudo.recipientStatus === "kept_private"
                          ? "Guardado Privado"
                          : "Aguardando sua decisão"}
                    </span>
                  </div>

                  <p className="font-editorial italic text-sm sm:text-base text-[#1E293B] dark:text-slate-100 bg-[#FAF8F2] dark:bg-slate-900/70 rounded-xl p-3.5 border border-[#EFE8DA] dark:border-slate-800">
                    “{kudo.message}”
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {kudo.senderPublicConsent && kudo.recipientStatus !== "approved_public" && (
                      <button
                        type="button"
                        data-testid={`approve-kudo-${kudo.id}`}
                        onClick={() => handleRecipientDecision(kudo.id, "approve_public")}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-[#48BB78] hover:bg-[#38A169] text-white text-xs font-bold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Aprovar no Mural da Turma</span>
                      </button>
                    )}

                    {kudo.recipientStatus !== "kept_private" && (
                      <button
                        type="button"
                        onClick={() => handleRecipientDecision(kudo.id, "keep_private")}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-[#334155] dark:text-slate-200 hover:bg-slate-50 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Manter só para mim</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => downloadKudoGiftPdf(kudo)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl border border-[#0B6E75]/35 bg-[#EFFCFC] dark:bg-teal-950/30 text-[#0B6E75] dark:text-[#2DD4BF] text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Baixar Cartão PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRecipientDecision(kudo.id, "hide_report")}
                      className="ml-auto inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                    >
                      <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ocultar e reportar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── SUB-ABA 3: ENVIAR GENTILEZA PARA COLEGA (MINHA TURMA OU OUTRA TURMA) ─── */}
      {subTab === "enviar" && (
        <form
          onSubmit={handleSendKudo}
          data-testid="kudos-compose-form"
          className="rounded-2xl bg-white dark:bg-[#131C2E] border border-[#EAE2D0] dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="kudo-target-class"
                className="text-xs font-bold text-[#162033] dark:text-white"
              >
                1. Escolha a turma (sua turma ou outra turma da escola)
              </label>
              <select
                id="kudo-target-class"
                value={targetClassId}
                onChange={(e) => handleClassChange(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-slate-900 text-sm text-[#162033] dark:text-white"
              >
                {DEMO_SCHOOL_CLASSES.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name} · {cls.gradeLabel}
                    {cls.id === DEMO_CURRENT_STUDENT.classId ? " (Minha Turma)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="kudo-recipient"
                className="text-xs font-bold text-[#162033] dark:text-white"
              >
                2. Quem vai receber sua gentileza?
              </label>
              <select
                id="kudo-recipient"
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-slate-900 text-sm text-[#162033] dark:text-white"
              >
                {eligibleRecipients.map((mate) => (
                  <option key={mate.id} value={mate.id}>
                    {mate.displayName} ({mate.role === "professor" ? "Professor(a)" : "Colega"})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Escolha do Modelo de Força VIA & Tipo de Presente */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#162033] dark:text-white">
              3. Escolha uma Força de Caráter VIA &amp; Presente Educativo
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {KUDO_VIA_TEMPLATES.map((tpl) => {
                const active = tpl.id === templateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleTemplateSelect(tpl.id)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      active
                        ? "border-[#00B4D8] bg-[#F2FCFC] dark:bg-teal-950/30 ring-2 ring-[#00B4D8]/25"
                        : "border-[#EAE2D0] dark:border-slate-800 bg-[#FAF8F2] dark:bg-slate-900/50 hover:border-[#00B4D8]/50"
                    }`}
                  >
                    <p className="font-mono text-[10px] font-extrabold uppercase text-[#0B6E75] dark:text-[#2DD4BF]">
                      {tpl.viaStrength} · PERMA {tpl.permaPillar}
                    </p>
                    <p className="text-xs font-bold text-[#162033] dark:text-white mt-0.5">
                      {tpl.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tipo do Presente */}
          <div className="flex flex-wrap gap-2">
            {(["poema", "video_ted", "cartao_via"] as KudoGiftKind[]).map((kind) => {
              const meta = GIFT_KIND_META[kind];
              const Icon = meta.icon;
              const active = giftKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setGiftKind(kind)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "text-white border-transparent shadow-xs"
                      : "bg-white dark:bg-slate-900 border-[#D8CEB8] dark:border-slate-700 text-[#334155] dark:text-slate-200"
                  }`}
                  style={active ? { backgroundColor: meta.color } : undefined}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mensagem Positiva */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="kudo-message-input"
                className="text-xs font-bold text-[#162033] dark:text-white"
              >
                4. Sua mensagem de reconhecimento (máx. 180 caracteres)
              </label>
              <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                {message.length}/180
              </span>
            </div>
            <textarea
              id="kudo-message-input"
              rows={3}
              maxLength={180}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setFormError(null);
              }}
              className="w-full p-3.5 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-slate-900 text-sm text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
            />
          </div>

          {/* Consentimento LGPD Art. 14 Explícito */}
          <div className="rounded-xl bg-[#FAF8F2] dark:bg-slate-900/70 border border-[#E5DBC4] dark:border-slate-800 p-4 space-y-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={senderPublicConsent}
                onChange={(e) => setSenderPublicConsent(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-[#0B6E75]"
              />
              <span className="text-xs text-[#334155] dark:text-slate-200 leading-relaxed">
                <strong className="text-[#162033] dark:text-white">
                  Autorização LGPD Art. 14 (Duplo Consentimento):
                </strong>{" "}
                Autorizo que esta gentileza apareça no{" "}
                <strong>Mural Coletivo da Turma</strong> <em>somente se</em> o colega destinatário
                também aprovar explicitamente. (Desmarque para envio 100% privado.)
              </span>
            </label>
          </div>

          {formError && (
            <p
              role="alert"
              className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl px-3.5 py-2.5"
            >
              {formError}
            </p>
          )}

          {sendFeedback && (
            <div
              data-testid="kudos-send-success"
              className="rounded-xl bg-[#EEF9E9] dark:bg-emerald-950/30 border border-[#48BB78]/40 p-3.5 flex items-start gap-2.5 text-xs text-[#1B4332] dark:text-emerald-200"
            >
              <CheckCircle2 className="w-4 h-4 text-[#48BB78] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{sendFeedback}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400">
              <Heart className="w-3.5 h-3.5 text-[#E83E8C]" aria-hidden="true" />
              Filtro anti-bullying ativo · Ambiente escolar seguro
            </span>
            <button
              type="submit"
              data-testid="kudos-submit-btn"
              className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#00B4D8] via-[#48BB78] to-[#E83E8C] hover:opacity-95 text-white text-sm font-extrabold shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Enviar Gentileza com Segurança</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
