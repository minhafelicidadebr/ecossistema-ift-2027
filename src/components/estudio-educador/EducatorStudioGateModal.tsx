import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, GraduationCap, Loader2, Lock, ShieldCheck, X } from "lucide-react";
import {
  isEducatorStudioUnlocked,
  unlockEducatorStudioOnServer,
} from "@/lib/estudio-educador/educatorStudioSession";

interface EducatorStudioGateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function EducatorStudioGateModal({
  open,
  onClose,
  onSuccess,
}: EducatorStudioGateModalProps) {
  const navigate = useNavigate();
  const [passphrase, setPassphrase] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    setError(null);
    setPassphrase("");
    setSubmitting(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    const result = await unlockEducatorStudioOnServer(passphrase);
    setSubmitting(false);
    if (!result.ok) {
      setError("error" in result ? result.error : "Não foi possível validar o acesso.");
      return;
    }
    onClose();
    if (onSuccess) {
      onSuccess();
    } else {
      navigate("/estudio-educador-ia");
    }
  };

  const modalNode = (
    <div
      className="fixed inset-0 z-[85] bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="educator-gate-title"
      data-testid="educator-gate-modal"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FDFBF7] dark:bg-[#0D1424] border border-[#DFD7C8] dark:border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#D96B16] to-[#F59E0B]"
          aria-hidden="true"
        />

        <div className="px-6 pt-5 pb-4 border-b border-[#E7E0D3] dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              Acesso Editorial · Professores e Gestores Escolares
            </p>
            <h3
              id="educator-gate-title"
              className="font-editorial text-xl font-bold text-[#0F172A] dark:text-white leading-tight"
            >
              Estúdio IA para Educadores
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de acesso"
            className="min-h-[34px] px-2.5 rounded-lg bg-[#0F172A] hover:bg-rose-600 text-white dark:bg-white dark:text-[#0F172A] dark:hover:bg-rose-500 dark:hover:text-white inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Digite a senha de acesso docente para entrar no{" "}
            <strong className="text-[#0F172A] dark:text-white">
              Estúdio Criativo IA · Minha Felicidade
            </strong>{" "}
            — com Radar Inteligente da Escola, gerador nativo de 15 slides, podcasts em 2 vozes,
            infográficos visuais e planos alinhados à BNCC.
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="educator-passphrase-input"
              className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Senha de acesso</span>
            </label>
            <div className="relative">
              <input
                id="educator-passphrase-input"
                data-testid="educator-passphrase-input"
                type={showPass ? "text" : "password"}
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  if (error) setError(null);
                }}
                autoFocus
                autoComplete="off"
                placeholder="Digite a senha institucional..."
                className="w-full min-h-[44px] pl-3.5 pr-11 rounded-xl bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && (
              <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 pt-1">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            data-testid="educator-gate-submit-btn"
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Validando acesso...</span>
              </>
            ) : (
              <>
                <span>Entrar no Estúdio IA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Ambiente editorial sem dados individuais de estudantes (LGPD Art. 14). Base científica verificada (PAA v4.0).
            </span>
          </p>
        </form>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(modalNode, document.body) : modalNode;
}

interface EducatorStudioFooterTriggerProps {
  variant?: "button" | "link";
}

export function EducatorStudioFooterTrigger({
  variant = "button",
}: EducatorStudioFooterTriggerProps) {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const handleClose = useCallback(() => setModalOpen(false), []);

  const handleClick = () => {
    if (isEducatorStudioUnlocked()) {
      navigate("/estudio-educador-ia");
      return;
    }
    setModalOpen(true);
  };

  return (
    <>
      {variant === "link" ? (
        <button
          type="button"
          data-testid="footer-educator-studio-cta"
          onClick={handleClick}
          className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Estúdio IA · Professores & Gestores</span>
        </button>
      ) : (
        <button
          type="button"
          data-testid="footer-educator-studio-cta"
          onClick={handleClick}
          className="min-h-[38px] px-3.5 rounded-xl bg-[#08151E] hover:bg-[#0F766E] dark:bg-amber-500/15 dark:border dark:border-amber-400/40 dark:text-amber-300 dark:hover:bg-amber-400 dark:hover:text-[#08151E] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
        >
          <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Estúdio IA · Professores & Gestores</span>
        </button>
      )}

      <EducatorStudioGateModal open={modalOpen} onClose={handleClose} />
    </>
  );
}
