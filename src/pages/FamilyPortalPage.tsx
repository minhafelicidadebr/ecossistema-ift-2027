import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gift,
  Heart,
  HeartHandshake,
  Loader2,
  MessageCircleHeart,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import EcosystemMegaNavbar from "@/components/navigation/EcosystemMegaNavbar";
import Footer from "@/components/Footer";
import { PartnerEducationModal } from "@/components/provinha/PartnerEducationModal";
import {
  FAMILY_LGPD_CONSENT_VERSION,
  FAMILY_POEM_LESSON_LINKS,
  FAMILY_RELATIONSHIP_OPTIONS,
  FAMILY_TED_CATALOG,
  getFamilyPoemById,
  getFamilyTedById,
  parseFamilyInviteSearch,
  validateFamilyQuickRegistration,
  type FamilyProfileRecord,
  type FamilyRelationshipRole,
} from "@/lib/family/familyPortalEngine";
import {
  clearLocalFamilyProfile,
  loadLocalFamilyProfile,
  persistFamilyProfileAndConsent,
  recordFamilyEngagementEvent,
  signInFamilyWithGoogle,
} from "@/lib/family/familyPortalStorage";

export default function FamilyPortalPage() {
  const [searchParams] = useSearchParams();
  const invite = useMemo(
    () => parseFamilyInviteSearch(searchParams.toString()),
    [searchParams],
  );
  const hasPersonalInvite = Boolean(
    searchParams.get("de") || searchParams.get("para") || searchParams.get("tipo"),
  );

  const [profile, setProfile] = useState<FamilyProfileRecord | null>(() =>
    loadLocalFamilyProfile(),
  );
  const [selectedTedId, setSelectedTedId] = useState<string>(invite.tedId);
  const [activeRoomTab, setActiveRoomTab] = useState<"ted" | "poema">(
    invite.tipo === "poema" ? "poema" : "ted",
  );
  const [tedWatchedIds, setTedWatchedIds] = useState<Record<string, boolean>>({});
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  // Onboarding form state
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [relationshipRole, setRelationshipRole] = useState<FamilyRelationshipRole>("mae");
  const [schoolOrCity, setSchoolOrCity] = useState("");
  const [lgpdConsentAccepted, setLgpdConsentAccepted] = useState(false);
  const [lgpdArt14Aware, setLgpdArt14Aware] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const activeTed = useMemo(() => getFamilyTedById(selectedTedId), [selectedTedId]);
  const activePoem = useMemo(
    () => getFamilyPoemById(invite.poemId),
    [invite.poemId],
  );

  useEffect(() => {
    setSelectedTedId(invite.tedId);
  }, [invite.tedId]);

  const handleGoogleSignIn = async () => {
    setFormError(null);
    if (!lgpdConsentAccepted || !lgpdArt14Aware) {
      setFormError(
        "Antes de entrar com o Google, marque as duas caixas LGPD abaixo (privacidade familiar e proteção de menores Art. 14).",
      );
      return;
    }
    setGoogleLoading(true);
    try {
      const authResult = await signInFamilyWithGoogle();
      if (!authResult.ok || !authResult.uid || !authResult.email) {
        setFormError(
          authResult.error ||
            "Não foi possível concluir o acesso com Google. Use o cadastro rápido abaixo.",
        );
        return;
      }
      const saved = await persistFamilyProfileAndConsent({
        uid: authResult.uid,
        displayName: authResult.displayName || "Familiar",
        email: authResult.email,
        relationshipRole,
        schoolOrCity,
        authProvider: "google",
        giftKind: invite.tipo,
        tedId: activeTed.id,
        fromStudentName: invite.fromName,
      });
      setProfile(saved);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleQuickRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const check = validateFamilyQuickRegistration({
      displayName,
      email,
      lgpdConsentAccepted,
      lgpdArt14Aware,
    });
    if (!check.ok) {
      setFormError(check.error || "Verifique os dados informados.");
      return;
    }

    setSubmitting(true);
    try {
      const saved = await persistFamilyProfileAndConsent({
        displayName,
        email,
        relationshipRole,
        schoolOrCity,
        authProvider: "quick_email",
        giftKind: invite.tipo,
        tedId: activeTed.id,
        fromStudentName: invite.fromName,
      });
      setProfile(saved);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkTedWatched = async () => {
    if (!profile) return;
    setTedWatchedIds((prev) => ({ ...prev, [activeTed.id]: true }));
    await recordFamilyEngagementEvent({
      profile,
      eventType: "ted_watched",
      giftKind: invite.tipo,
      tedId: activeTed.id,
      fromStudentName: invite.fromName,
    });
  };

  const handleOpenPoemTab = () => {
    setActiveRoomTab("poema");
    if (profile) {
      void recordFamilyEngagementEvent({
        profile,
        eventType: "poem_guide_opened",
        giftKind: "poema",
        tedId: activePoem.tedId,
        fromStudentName: invite.fromName,
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] dark:bg-[#0D131F] text-[#162033] dark:text-slate-100 font-ui">
      <EcosystemMegaNavbar />

      {/* ─── HERO SOLAR DE BOAS-VINDAS À FAMÍLIA ─── */}
      <header className="relative overflow-hidden border-b border-[#EADEC6] dark:border-slate-800 bg-gradient-to-br from-[#FFFDF8] via-[#FAF4E8] to-[#ECFBF9] dark:from-[#0F172A] dark:via-[#111B2E] dark:to-[#0D2128]">
        <div
          className="h-1.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 55%, #FEA917 78%, #D71765 100%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-[#E5D5B5] dark:border-slate-700 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                <span>Ponte Família–Escola · Instituto Felicidade para Todos</span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.12]">
                {hasPersonalInvite ? (
                  <>
                    Você recebeu um presente de{" "}
                    <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                      {invite.fromName}
                    </span>
                  </>
                ) : (
                  <>
                    Portal da Família:{" "}
                    <span className="text-[#0B6E75] dark:text-[#2DD4BF]">
                      a ciência da felicidade à mesa de casa
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl">
                {hasPersonalInvite ? (
                  <>
                    Carinho destinado a{" "}
                    <strong className="text-[#162033] dark:text-white">{invite.toName}</strong>
                    {invite.giftTitle ? (
                      <>
                        {" "}
                        · <em>“{invite.giftTitle}”</em>
                      </>
                    ) : null}
                    . Este convite conecta o que o estudante aprende nas aulas de Educação Positiva
                    a um Vídeo TED científico e perguntas práticas para conversar em família.
                  </>
                ) : (
                  <>
                    Quando escola e família caminham juntas na Educação Positiva, o aprendizado
                    socioemocional se fixa na memória e protege a saúde emocional dos jovens.
                    Explore nossos Vídeos TED comentados e Guias de Poema das aulas.
                  </>
                )}
              </p>

              {(invite.lessonTitle || invite.offerorName) && (
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5B6475] dark:text-slate-300">
                  {invite.lessonTitle && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-slate-900 border border-[#EADEC6] dark:border-slate-700">
                      <BookOpen className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                      <span>{invite.lessonTitle}</span>
                    </span>
                  )}
                  {invite.offerorName && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-slate-900 border border-[#EADEC6] dark:border-slate-700">
                      <Gift className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                      <span>Oferecimento: {invite.offerorName}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* 3-Step Visual Explainer Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white dark:bg-[#151D2C] border border-[#E5D5B5] dark:border-slate-700 p-5 sm:p-6 shadow-sm space-y-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B20] dark:text-amber-300">
                  Como funciona em 3 passos leves
                </p>
                <ol className="space-y-3.5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#00C2CB] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <p className="font-semibold text-[#162033] dark:text-white">
                        O estudante celebra o aprendizado
                      </p>
                      <p className="text-xs text-[#5B6475] dark:text-slate-400">
                        Ao concluir uma aula ou girar a Roleta do Bem-Estar, ele compartilha um
                        poema ou Vídeo TED científico com quem ama.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#4EAD2B] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <p className="font-semibold text-[#162033] dark:text-white">
                        Acesso rápido e protegido pela LGPD
                      </p>
                      <p className="text-xs text-[#5B6475] dark:text-slate-400">
                        Entre em 1 clique com Google ou e-mail confirmando nossa proteção de dados
                        e respeito absoluto ao Art. 14 (menores).
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#D71765] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <div>
                      <p className="font-semibold text-[#162033] dark:text-white">
                        Conversa que fortalece vínculos
                      </p>
                      <p className="text-xs text-[#5B6475] dark:text-slate-400">
                        Assistam ao Vídeo TED de 10–14 min e usem as 3 perguntas científicas para
                        uma conversa memorável à mesa.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {!profile ? (
          /* ─── PORTÃO ACOLHEDOR: GOOGLE 1-CLIQUE OU CADASTRO RÁPIDO COM CONSENTIMENTO LGPD ─── */
          <section
            aria-labelledby="family-gate-heading"
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#151D2C] border border-[#E5D5B5] dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                  Desbloqueie gratuitamente em 20 segundos
                </p>
                <h2
                  id="family-gate-heading"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white"
                >
                  Confirme sua chegada para assistir ao TED &amp; abrir o Guia da Aula
                </h2>
                <p className="text-sm text-[#5B6475] dark:text-slate-300">
                  Seu registro ajuda o Instituto Felicidade para Todos a medir quantas famílias
                  participam da jornada escolar — 100% gratuito e sem spam.
                </p>
              </div>

              {/* Vínculo Familiar */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="family-role"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-300"
                  >
                    Seu vínculo com o estudante
                  </label>
                  <select
                    id="family-role"
                    value={relationshipRole}
                    onChange={(e) =>
                      setRelationshipRole(e.target.value as FamilyRelationshipRole)
                    }
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FFFDF8] dark:bg-[#0F172A] border border-[#DFD2B8] dark:border-slate-700 text-sm text-[#162033] dark:text-white"
                  >
                    {FAMILY_RELATIONSHIP_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="family-school"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-300"
                  >
                    Escola ou Cidade (opcional)
                  </label>
                  <input
                    id="family-school"
                    type="text"
                    value={schoolOrCity}
                    onChange={(e) => setSchoolOrCity(e.target.value)}
                    placeholder="Ex.: Escola Horizonte · Brasília-DF"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FFFDF8] dark:bg-[#0F172A] border border-[#DFD2B8] dark:border-slate-700 text-sm text-[#162033] dark:text-white"
                  />
                </div>
              </div>

              {/* Consentimento LGPD Auditável (Art. 7 + Art. 14) */}
              <div className="rounded-xl bg-[#F4FBF9] dark:bg-teal-950/25 border border-[#BFE6E2] dark:border-teal-800/60 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Consentimento LGPD Transparente ({FAMILY_LGPD_CONSENT_VERSION})</span>
                </div>

                <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    data-testid="family-lgpd-consent"
                    checked={lgpdConsentAccepted}
                    onChange={(e) => setLgpdConsentAccepted(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0B6E75]"
                  />
                  <span>
                    Autorizo o uso exclusivo do meu nome e e-mail para liberar o Portal da Família
                    e gerar relatórios estatísticos agregados de participação familiar (LGPD Art.
                    7º). Posso solicitar exclusão a qualquer momento.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    data-testid="family-lgpd-art14"
                    checked={lgpdArt14Aware}
                    onChange={(e) => setLgpdArt14Aware(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0B6E75]"
                  />
                  <span>
                    Compreendo que este espaço é destinado a adultos/responsáveis e segue o melhor
                    interesse de crianças e adolescentes sem exposição pública indevida (LGPD Art.
                    14).
                  </span>
                </label>
              </div>

              {/* Opção 1: 1-Clique com Google */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  data-testid="family-google-signin-btn"
                  onClick={() => void handleGoogleSignIn()}
                  disabled={googleLoading}
                  className="w-full min-h-[48px] px-5 rounded-xl bg-white dark:bg-[#0F172A] hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-[#162033]/15 dark:border-slate-600 text-sm font-bold text-[#162033] dark:text-white inline-flex items-center justify-center gap-3 shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  {googleLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                      />
                      <path
                        fill="#34A853"
                        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                      />
                    </svg>
                  )}
                  <span>Entrar em 1 clique com o Google</span>
                </button>

                <div className="relative py-1 flex items-center justify-center">
                  <span className="h-px w-full bg-[#EADEC6] dark:bg-slate-700" />
                  <span className="px-3 text-[11px] font-mono uppercase tracking-wider text-[#64748B] bg-white dark:bg-[#151D2C] whitespace-nowrap">
                    ou cadastro rápido com e-mail
                  </span>
                  <span className="h-px w-full bg-[#EADEC6] dark:bg-slate-700" />
                </div>
              </div>

              {/* Opção 2: Cadastro Rápido por E-mail */}
              <form onSubmit={handleQuickRegistrationSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="family-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-300"
                    >
                      Seu nome *
                    </label>
                    <input
                      id="family-name"
                      data-testid="family-name-input"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ex.: Carla Oliveira"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FFFDF8] dark:bg-[#0F172A] border border-[#DFD2B8] dark:border-slate-700 text-sm text-[#162033] dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="family-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-300"
                    >
                      Seu melhor e-mail *
                    </label>
                    <input
                      id="family-email"
                      data-testid="family-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@exemplo.com"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FFFDF8] dark:bg-[#0F172A] border border-[#DFD2B8] dark:border-slate-700 text-sm text-[#162033] dark:text-white"
                    />
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl px-3.5 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  data-testid="family-unlock-submit-btn"
                  disabled={submitting}
                  className="w-full min-h-[48px] px-5 rounded-xl bg-[#D71765] hover:bg-[#B81255] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Liberar Vídeo TED &amp; Guia da Família Agora</span>
                </button>
              </form>
            </div>

            {/* Prévia do que aguarda a família */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-gradient-to-br from-[#FFF9EC] to-[#EFFCFB] dark:from-[#161F30] dark:to-[#10242A] border border-[#E5D5B5] dark:border-slate-700 p-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#E11D48] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Vídeo TED Destaque · {activeTed.durationLabel}</span>
                </div>

                <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white leading-snug">
                  {activeTed.title}
                </h3>
                <p className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                  {activeTed.speaker} · {activeTed.institution}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {activeTed.familyBenefitPtBr}
                </p>

                <div className="pt-3 border-t border-[#E5D5B5] dark:border-slate-700 space-y-2">
                  <p className="text-xs font-bold text-[#162033] dark:text-white">
                    O que você desbloqueia ao entrar:
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4EAD2B] shrink-0" aria-hidden="true" />
                      <span>Player completo do Vídeo TED científico + resumo em português</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4EAD2B] shrink-0" aria-hidden="true" />
                      <span>3 perguntas prontas para conversar à mesa com leveza</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4EAD2B] shrink-0" aria-hidden="true" />
                      <span>Guia do Poema ligado à aula de Ciência do Bem-Estar</span>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </section>
        ) : (
          /* ─── SALA DA FAMÍLIA DESBLOQUEADA ─── */
          <section data-testid="family-unlocked-room" className="space-y-8">
            {/* Barra de boas-vindas autenticada */}
            <div className="rounded-2xl bg-gradient-to-r from-[#EFFCFB] via-[#FFFDF8] to-[#FFF6E5] dark:from-[#10262C] dark:via-[#151D2C] dark:to-[#241E12] border border-[#BFE6E2] dark:border-teal-800/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#0B6E75] text-white flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#0B6E75] dark:text-[#2DD4BF] font-bold">
                    Sala da Família Liberada · Consentimento LGPD Registrado
                  </p>
                  <p className="text-base font-semibold text-[#162033] dark:text-white">
                    Que alegria receber você, {profile.displayName}!
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Conteúdos da Sala da Família"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-[#DFD2B8] dark:border-slate-700"
                >
                  <button
                    type="button"
                    role="tab"
                    data-testid="family-tab-ted"
                    aria-selected={activeRoomTab === "ted"}
                    onClick={() => setActiveRoomTab("ted")}
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      activeRoomTab === "ted"
                        ? "bg-[#0B6E75] text-white"
                        : "text-[#475569] dark:text-slate-300"
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Vídeo TED &amp; Conversa à Mesa</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-testid="family-tab-poema"
                    aria-selected={activeRoomTab === "poema"}
                    onClick={handleOpenPoemTab}
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      activeRoomTab === "poema"
                        ? "bg-[#D71765] text-white"
                        : "text-[#475569] dark:text-slate-300"
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Poema &amp; Guia da Aula</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    clearLocalFamilyProfile();
                    setProfile(null);
                  }}
                  className="min-h-[36px] px-3 rounded-lg text-xs font-semibold text-[#5B6475] hover:text-[#162033] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  Trocar familiar
                </button>
              </div>
            </div>

            {activeRoomTab === "ted" ? (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Player TED + Resumo Científico */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="rounded-2xl overflow-hidden bg-[#162033] border border-[#E5D5B5] dark:border-slate-700 shadow-md aspect-video">
                    <iframe
                      title={activeTed.title}
                      src={`https://www.youtube.com/embed/${activeTed.youtubeId}?rel=0`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <div className="rounded-2xl bg-white dark:bg-[#151D2C] border border-[#EADEC6] dark:border-slate-700 p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E11D48] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                        TED · PERMA {activeTed.permaPillar} · {activeTed.durationLabel}
                      </span>
                      <span className="text-xs font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                        {activeTed.linkedLessonTitle}
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white">
                      {activeTed.title}
                    </h2>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9A6B20] dark:text-amber-300">
                      {activeTed.speaker} · {activeTed.institution}
                    </p>
                    <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                      {activeTed.summaryPtBr}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        data-testid="family-mark-ted-watched-btn"
                        onClick={() => void handleMarkTedWatched()}
                        className={`min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                          tedWatchedIds[activeTed.id]
                            ? "bg-[#4EAD2B] text-white"
                            : "bg-[#0B6E75] hover:bg-[#095A60] text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {tedWatchedIds[activeTed.id]
                            ? "Assistido em família · Registrado com sucesso!"
                            : "Marcar TED como assistido em família"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenPoemTab}
                        className="text-xs font-bold text-[#D71765] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Ver Poema &amp; Guia da Aula ligada</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3 Perguntas para Conversar à Mesa + Seletor de Outros TEDs */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl bg-[#FFF9EC] dark:bg-[#192233] border border-[#E5D5B5] dark:border-slate-700 p-6 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#D71765]/10 text-[#D71765] flex items-center justify-center">
                        <MessageCircleHeart className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A6B20] dark:text-amber-300">
                          Prática de 10 minutos
                        </p>
                        <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                          3 Perguntas para Conversar à Mesa
                        </h3>
                      </div>
                    </div>

                    <ol className="space-y-3">
                      {activeTed.dinnerQuestions.map((question, idx) => (
                        <li
                          key={question}
                          className="rounded-xl bg-white dark:bg-[#111827] border border-[#EADEC6] dark:border-slate-700 p-3.5 flex items-start gap-3"
                        >
                          <span className="w-6 h-6 rounded-lg bg-[#00C2CB]/15 text-[#0B6E75] dark:text-[#2DD4BF] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-sm text-[#162033] dark:text-slate-200 leading-snug">
                            “{question}”
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Galeria de Vídeos TED Curados */}
                  <div className="rounded-2xl bg-white dark:bg-[#151D2C] border border-[#EADEC6] dark:border-slate-700 p-5 space-y-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                      Mais Vídeos TED para a Família
                    </p>
                    <div className="space-y-2.5">
                      {FAMILY_TED_CATALOG.map((item) => {
                        const selected = item.id === activeTed.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedTedId(item.id)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#EFFCFB] dark:bg-teal-950/35 border-[#00C2CB] text-[#162033] dark:text-white"
                                : "bg-[#FFFDF8] dark:bg-[#0F172A] border-[#EADEC6] dark:border-slate-700 hover:border-[#00C2CB]/60"
                            }`}
                          >
                            <p className="text-xs font-bold text-[#162033] dark:text-white">
                              {item.title}
                            </p>
                            <p className="mt-1 text-[11px] text-[#5B6475] dark:text-slate-400">
                              {item.speaker} · {item.durationLabel} · PERMA {item.permaPillar}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* ─── ABA 2: POEMA DA AULA & GUIA DE NEUROAPRENDIZAGEM ─── */
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 rounded-2xl bg-[#FFFBF1] dark:bg-[#161E2E] border-2 border-[#DEC58C] dark:border-amber-700/50 p-6 sm:p-8 space-y-6">
                  <div className="space-y-2 text-center">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B20] dark:text-amber-300">
                      {activePoem.lessonRef}
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white">
                      {activePoem.title}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-white/90 dark:bg-[#101827] border border-[#E8D8B2] dark:border-slate-700 p-6 text-center space-y-2">
                    {activePoem.excerptLines.map((line) => (
                      <p
                        key={line}
                        className="font-editorial italic text-lg sm:text-xl text-[#1E293B] dark:text-slate-100 leading-relaxed"
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#EFFCFB] dark:bg-teal-950/30 border border-[#BFE6E2] dark:border-teal-800/60 p-4 space-y-1.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                      Por que ler este poema em família fixa o aprendizado da aula
                    </p>
                    <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                      {activePoem.neuroInsightPtBr}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTedId(activePoem.tedId);
                        setActiveRoomTab("ted");
                      }}
                      className="min-h-[44px] px-5 rounded-xl bg-[#D71765] hover:bg-[#B81255] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Assistir ao Vídeo TED Ligado a este Poema</span>
                    </button>

                    <Link
                      to="/ciencia-do-bem-estar"
                      className="text-xs font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Conhecer a aula completa dos estudantes</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl bg-white dark:bg-[#151D2C] border border-[#EADEC6] dark:border-slate-700 p-6 space-y-4">
                    <h3 className="font-editorial text-xl font-semibold text-[#162033] dark:text-white">
                      3 Passos para Praticar Hoje em Casa
                    </h3>
                    <ol className="space-y-3">
                      {activePoem.familyPracticeSteps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm text-[#334155] dark:text-slate-300"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#4EAD2B]/15 text-[#2E7D1B] dark:text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl bg-[#FFFDF8] dark:bg-[#151D2C] border border-[#EADEC6] dark:border-slate-700 p-5 space-y-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B20] dark:text-amber-300">
                      Outros Poemas do Ecossistema
                    </p>
                    {FAMILY_POEM_LESSON_LINKS.map((poem) => (
                      <Link
                        key={poem.id}
                        to={`/familia/convite?tipo=poema&poema=${encodeURIComponent(poem.id)}&ted=${encodeURIComponent(poem.tedId)}`}
                        className="block p-3.5 rounded-xl border border-[#EADEC6] dark:border-slate-700 hover:border-[#D71765]/50 transition-colors"
                      >
                        <p className="text-xs font-bold text-[#162033] dark:text-white">
                          {poem.title}
                        </p>
                        <p className="text-[11px] text-[#5B6475] dark:text-slate-400 mt-0.5">
                          {poem.lessonRef}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ─── CTA FINAL: LEVE PARA A ESCOLA DO SEU FILHO OU SEJA PARCEIRO ─── */}
        <section className="rounded-2xl bg-gradient-to-r from-[#EFFCFB] via-[#FFF9EC] to-[#FFF0F6] dark:from-[#10262C] dark:via-[#172033] dark:to-[#281322] border border-[#E5D5B5] dark:border-slate-700 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
              Multiplique o florescimento na sua comunidade
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white">
              Quer ver essa jornada na escola da sua família?
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-300">
              Conheça o programa gratuito das Escolas Piloto 2027 ou torne-se um Parceiro da
              Educação apoiando Diplominhas, Poemas e bolsas para estudantes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/escolas"
              className="min-h-[46px] px-5 rounded-xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Indicar Escola Piloto 2027</span>
            </Link>
            <button
              type="button"
              onClick={() => setPartnerModalOpen(true)}
              className="min-h-[46px] px-5 rounded-xl bg-white dark:bg-slate-900 border border-[#D71765]/35 text-[#D71765] dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-950/30 text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              <span>Quero ser Parceiro da Educação</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />

      <PartnerEducationModal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        sourcePage="/familia"
      />
    </div>
  );
}
