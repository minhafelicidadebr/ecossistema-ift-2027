import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Search } from "lucide-react";

type Entry = { label: string; to: string; hint?: string };

const AXES: Entry[] = Array.from({ length: 7 }, (_, i) => ({
  label: `Eixo ${i + 1} — Aprender`,
  to: `/ciencia-da-felicidade/eixo-${i + 1}/aprender`,
  hint: "Módulos e atividades",
}));

const AXES_LANDING: Entry[] = Array.from({ length: 7 }, (_, i) => ({
  label: `Eixo ${i + 1} — Visão geral`,
  to: `/ciencia-da-felicidade/eixo-${i + 1}`,
}));

const LAB: Entry[] = [
  { label: "Respiração Guiada", to: "/ciencia-da-felicidade/lab/respiracao" },
  { label: "Roda da Vida", to: "/ciencia-da-felicidade/lab/roda-da-vida" },
  { label: "Diário de Gratidão", to: "/ciencia-da-felicidade/lab/gratidao" },
  { label: "Jogo da Memória", to: "/ciencia-da-felicidade/lab/memoria" },
  { label: "Mapa Mental", to: "/ciencia-da-felicidade/lab/mapa-mental" },
  { label: "Termômetro Emocional", to: "/ciencia-da-felicidade/lab/termometro" },
  { label: "Desafio 21 Dias", to: "/ciencia-da-felicidade/lab/desafio-21" },
  { label: "Laboratório de Hipóteses", to: "/ciencia-da-felicidade/lab/hipoteses" },
  { label: "Missões", to: "/ciencia-da-felicidade/lab/missoes" },
];

const MAIN: Entry[] = [
  { label: "Início", to: "/ciencia-da-felicidade" },
  { label: "Meu Painel", to: "/ciencia-da-felicidade/painel", hint: "Progresso, IFT e PERMA+V" },
  { label: "Curso completo", to: "/ciencia-da-felicidade/curso" },
  { label: "Laboratório de Ferramentas", to: "/ciencia-da-felicidade/lab" },
];

/**
 * Paleta de comandos global (Ctrl/⌘ + K) — navegação rápida por eixos,
 * módulos e ferramentas, reduzindo carga cognitiva de navegação.
 */
const RECENT_KEY = "ift-recent-nav-v1";
const ALL: Entry[] = [...MAIN, ...AXES, ...AXES_LANDING, ...LAB];

const readRecent = (): Entry[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]") as string[];
    return raw.map((to) => ALL.find((e) => e.to === to)).filter(Boolean).slice(0, 4) as Entry[];
  } catch {
    return [];
  }
};

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<Entry[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) setRecent(readRecent());
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("ift:command-palette", onOpen as EventListener);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("ift:command-palette", onOpen as EventListener);
    };
  }, []);

  const go = (to: string) => {
    setOpen(false);
    try {
      const prev = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]") as string[];
      localStorage.setItem(RECENT_KEY, JSON.stringify([to, ...prev.filter((p) => p !== to)].slice(0, 6)));
    } catch {
      // Ignore storage quota or private-mode errors
    }
    navigate(to);
  };

  const renderGroup = (heading: string, items: Entry[]) => (
    <CommandGroup heading={heading}>
      {items.map((item) => (
        <CommandItem key={item.to} value={`${item.label} ${item.hint ?? ""}`} onSelect={() => go(item.to)}>
          <Search className="mr-2 h-4 w-4 opacity-50" />
          <span>{item.label}</span>
          {item.hint && <span className="ml-auto text-xs text-muted-foreground">{item.hint}</span>}
        </CommandItem>
      ))}
    </CommandGroup>
  );

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Buscar eixo, módulo ou ferramenta..." />
      <CommandList>
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        {recent.length > 0 && (
          <>
            {renderGroup("Recentes", recent)}
            <CommandSeparator />
          </>
        )}
        {renderGroup("Navegação", MAIN)}
        <CommandSeparator />
        {renderGroup("Eixos — Aprender", AXES)}
        <CommandSeparator />
        {renderGroup("Eixos — Visão geral", AXES_LANDING)}
        <CommandSeparator />
        {renderGroup("Laboratório", LAB)}
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
