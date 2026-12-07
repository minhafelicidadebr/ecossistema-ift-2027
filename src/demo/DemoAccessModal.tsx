import { FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, KeyRound, Lock, ShieldCheck, X } from "lucide-react";
import { useDemoSandbox } from "./demo-sandbox-core";

export default function DemoAccessModal() {
  const { gateModalOpen, closeGateModal, unlockWithKey, unlocked } = useDemoSandbox();
  const [keyInput, setKeyInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!gateModalOpen) {
      setKeyInput("");
      setErrorMsg(null);
      return;
    }
    if (unlocked) {
      closeGateModal();
      navigate("/demonstracao");
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGateModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [gateModalOpen, unlocked, closeGateModal, navigate]);

  if (!gateModalOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setVerifying(true);
    try {
      const ok = await unlockWithKey(keyInput);
      if (ok) {
        navigate("/demonstracao");
      } else {
        setErrorMsg("Chave de demonstração não reconhecida. Verifique e tente novamente.");
      }
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#162033]/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-gate-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeGateModal();
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FAF7F2] dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347] shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#E8E1D5] dark:border-[#273043]">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              Vitrine Interativa · Dados Fictícios
            </p>
            <h2
              id="demo-gate-title"
              className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white leading-tight"
            >
              Experimentar Dashboards
            </h2>
          </div>
          <button
            type="button"
            onClick={closeGateModal}
            aria-label="Fechar janela de demonstração"
            className="min-w-[40px] min-h-[40px] rounded-xl text-[#4A5568] dark:text-slate-300 hover:bg-[#EFE7DA] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
            Insira a chave de acesso para abrir a <strong>Central de Demonstração</strong> e
            navegar livremente pelos <strong>5 perfis fictícios</strong> (Estudante, Docente e
            Gestor Escolar dos dois programas).
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="demo-access-key"
              className="text-xs font-semibold text-[#162033] dark:text-slate-200 flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
              Chave de demonstração
            </label>
            <input
              ref={inputRef}
              id="demo-access-key"
              type="password"
              autoComplete="off"
              required
              value={keyInput}
              onChange={(e) => {
                setKeyInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Digite a chave de acesso"
              className="w-full min-h-[48px] rounded-xl bg-white dark:bg-[#121620] border border-[#D9D0C1] dark:border-[#2A3347] px-4 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs font-medium text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl px-3.5 py-2.5"
            >
              {errorMsg}
            </p>
          )}

          <div className="rounded-xl bg-white dark:bg-[#121620] border border-[#E8E1D5] dark:border-[#273043] p-3.5 flex items-start gap-2.5 text-xs text-[#4A5568] dark:text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
            <span>
              Ambiente isolado com dados sintéticos de exemplo. Nenhuma conta real, estudante ou
              dado do Supabase é acessado ou modificado.
            </span>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={closeGateModal}
              className="min-h-[46px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 text-[#162033] dark:text-slate-200 hover:bg-[#EFE7DA] dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={verifying}
              className="flex-1 min-h-[46px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4" />
              {verifying ? "Validando..." : "Entrar na Demonstração"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
