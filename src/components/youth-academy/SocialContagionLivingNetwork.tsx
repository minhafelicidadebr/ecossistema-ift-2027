import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  MessageCircle,
  Network,
  Sparkles,
  Users,
} from "lucide-react";
import {
  KINDNESS_GESTURES,
  LIVING_NETWORK_CHARACTERS,
  computeLivingNetworkRipple,
  getLivingNetworkEdges,
  type LivingNetworkCharacter,
  type SocialDegree,
} from "@/lib/youth-academy/socialNetworkCharacters";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import studentPortrait from "@/assets/images/conn_char_student_1795873756186.jpg";
import friendPortrait from "@/assets/images/conn_char_friend_1795873756955.jpg";
import merendeiraPortrait from "@/assets/images/conn_char_merendeira_1795873757940.jpg";
import porteiroPortrait from "@/assets/images/conn_char_porteiro_1795873760008.jpg";
import familiaPortrait from "@/assets/images/conn_char_familia_1795873760512.jpg";
import professorPortrait from "@/assets/images/conn_char_professor_1795873760621.jpg";

const PORTRAIT_BY_ID: Record<string, string> = {
  voce: studentPortrait,
  bia: friendPortrait,
  dona_cida: merendeiraPortrait,
  seu_joao: porteiroPortrait,
  mae_helena: familiaPortrait,
  prof_marina: professorPortrait,
};

const DEGREE_META: Record<SocialDegree, { label: string; color: string; glow: string }> = {
  0: { label: "Origem · Você", color: "#F59E0B", glow: "rgba(245, 158, 11, 0.65)" },
  1: { label: "1º Grau (+15%)", color: "#14B8A6", glow: "rgba(20, 184, 166, 0.58)" },
  2: { label: "2º Grau (+10%)", color: "#F97316", glow: "rgba(249, 115, 22, 0.55)" },
  3: { label: "3º Grau (+6%)", color: "#A78BFA", glow: "rgba(167, 139, 250, 0.52)" },
};

function getNodeRadius(degree: SocialDegree, hasPortrait: boolean): number {
  if (degree === 0) return 38;
  if (degree === 1) return 31;
  if (degree === 2) return hasPortrait ? 27 : 22;
  return 20;
}

function buildCurvedPath(from: LivingNetworkCharacter, to: LivingNetworkCharacter): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = mx - dy * 0.14;
  const cy = my + dx * 0.14;
  return `M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
}

export default function SocialContagionLivingNetwork() {
  const prefersReduced = useReducedMotion();
  const [gestureId, setGestureId] = useState(KINDNESS_GESTURES[0].id);
  const [closeFriends, setCloseFriends] = useState(4);
  const [weeklyMeetings, setWeeklyMeetings] = useState(4);
  const [activeWave, setActiveWave] = useState<SocialDegree>(3);
  const [pulseKey, setPulseKey] = useState(1);
  const [selectedCharId, setSelectedCharId] = useState<string>("dona_cida");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const timersRef = useRef<number[]>([]);

  const edges = useMemo(() => getLivingNetworkEdges(), []);
  const charById = useMemo(
    () => new Map(LIVING_NETWORK_CHARACTERS.map((c) => [c.id, c])),
    [],
  );

  const ripple = useMemo(
    () => computeLivingNetworkRipple(gestureId, closeFriends, weeklyMeetings, activeWave),
    [gestureId, closeFriends, weeklyMeetings, activeWave],
  );

  const selectedChar = charById.get(selectedCharId) ?? LIVING_NETWORK_CHARACTERS[0];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerKindnessWave = (nextGestureId?: string) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (nextGestureId) {
      setGestureId(nextGestureId);
      if (nextGestureId === "dona_cida_nome") setSelectedCharId("dona_cida");
      else if (nextGestureId === "seu_joao_bom_dia") setSelectedCharId("seu_joao");
      else if (nextGestureId === "ouvir_bia_sem_celular") setSelectedCharId("bia");
    }
    setPulseKey((k) => k + 1);
    if (prefersReduced) {
      setActiveWave(3);
      return;
    }
    setActiveWave(0);
    timersRef.current.push(window.setTimeout(() => setActiveWave(1), 160));
    timersRef.current.push(window.setTimeout(() => setActiveWave(2), 540));
    timersRef.current.push(window.setTimeout(() => setActiveWave(3), 940));
  };

  return (
    <div className="space-y-5">
      {/* Step 1: Select Real-Life Kindness Gesture */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
            1. Escolha um gesto real na sua escola ou família
          </p>
          <span className="font-mono text-[11px] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
            Passe o mouse ou toque em qualquer personagem
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {KINDNESS_GESTURES.map((g) => {
            const active = g.id === gestureId;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => triggerKindnessWave(g.id)}
                className={`min-h-[52px] rounded-xl p-3.5 text-left border transition-all ${
                  active
                    ? "bg-slate-900 text-white dark:bg-teal-950/90 border-amber-400/70 shadow-sm"
                    : "bg-card text-foreground border-border hover:border-foreground/40"
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    active ? "text-amber-300" : "text-muted-foreground"
                  }`}
                >
                  {g.contextTag}
                </p>
                <p className="text-xs font-semibold leading-snug mt-0.5">{g.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Stage: Bioluminescent Living Network (7 cols) + Character Inspector & Controls (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Bioluminescent 3D Studio Character Constellation */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle studio radial ambient */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(20,184,166,0.16) 0%, rgba(245,158,11,0.06) 38%, rgba(2,6,23,0) 74%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.13em] text-teal-300 font-semibold">
              <Network className="w-4 h-4" aria-hidden="true" />
              <span>Rede Viva Comunitária · 3 Graus</span>
            </div>
            <button
              type="button"
              onClick={() => triggerKindnessWave()}
              className="min-h-[38px] px-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Disparar Onda de Gentileza</span>
            </button>
          </div>

          <div className="relative z-10 w-full">
            <svg
              viewBox="0 0 760 440"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Rede viva de contágio emocional com personagens reais da escola, família e comunidade em 3 graus"
            >
              <defs>
                {/* Glow filters */}
                <filter id="beam-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Clip paths for circular 3D portraits */}
                {LIVING_NETWORK_CHARACTERS.map((char) => {
                  const r = getNodeRadius(char.degree, Boolean(char.portraitUrl));
                  return (
                    <clipPath key={`clip-${char.id}`} id={`clip-${char.id}`}>
                      <circle cx={char.x} cy={char.y} r={r - 2} />
                    </clipPath>
                  );
                })}

                {/* Beam gradients */}
                <linearGradient id="edge-d1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#2DD4BF" />
                </linearGradient>
                <linearGradient id="edge-d2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2DD4BF" />
                  <stop offset="100%" stopColor="#FB923C" />
                </linearGradient>
                <linearGradient id="edge-d3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#C4B5FD" />
                </linearGradient>
              </defs>

              {/* Concentric orbital degree halos */}
              <circle
                cx="380"
                cy="220"
                r="168"
                fill="none"
                stroke="#14B8A6"
                strokeOpacity={activeWave >= 1 ? 0.34 : 0.1}
                strokeDasharray="5 6"
                strokeWidth="1.4"
              />
              <circle
                cx="380"
                cy="220"
                r="268"
                fill="none"
                stroke="#F97316"
                strokeOpacity={activeWave >= 2 ? 0.28 : 0.08}
                strokeDasharray="5 7"
                strokeWidth="1.3"
              />
              <circle
                cx="380"
                cy="220"
                r="348"
                fill="none"
                stroke="#A78BFA"
                strokeOpacity={activeWave >= 3 ? 0.26 : 0.08}
                strokeDasharray="4 8"
                strokeWidth="1.2"
              />

              {/* Degree Labels subtle along top arc */}
              <text x="380" y="64" textAnchor="middle" fontSize="10" fill="#5EEAD4" opacity="0.8" fontFamily="monospace">
                1º GRAU · CONVÍVIO DIRETO (+{ripple.degree1Boost}%)
              </text>
              <text x="380" y="24" textAnchor="middle" fontSize="10" fill="#FDBA74" opacity="0.72" fontFamily="monospace">
                2º & 3º GRAUS · ESCOLA, FAMÍLIA & BAIRRO (+{ripple.degree2Boost}% → +{ripple.degree3Boost}%)
              </text>

              {/* Expanding Ripple Shockwave from Center (when triggered) */}
              {!prefersReduced && (
                <circle
                  key={`shock-${pulseKey}`}
                  cx="380"
                  cy="220"
                  r="38"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  opacity="0"
                >
                  <animate attributeName="r" from="38" to="345" dur="1.35s" fill="freeze" />
                  <animate attributeName="opacity" values="0.85;0.35;0" dur="1.35s" fill="freeze" />
                </circle>
              )}

              {/* Bioluminescent Curved Bézier Edges + Light Pulses */}
              {edges.map((edge) => {
                const from = charById.get(edge.fromId);
                const to = charById.get(edge.toId);
                if (!from || !to) return null;
                const active = activeWave >= edge.degree;
                const d = buildCurvedPath(from, to);
                const pathId = `path-${edge.fromId}-${edge.toId}`;
                const strokeRef =
                  edge.degree === 1
                    ? "url(#edge-d1)"
                    : edge.degree === 2
                      ? "url(#edge-d2)"
                      : "url(#edge-d3)";
                return (
                  <g key={pathId}>
                    <path
                      id={pathId}
                      d={d}
                      fill="none"
                      stroke={strokeRef}
                      strokeWidth={active ? 2.6 : 1.2}
                      strokeOpacity={active ? 0.85 : 0.16}
                      filter={active ? "url(#beam-glow)" : undefined}
                    />
                    {active && !prefersReduced && (
                      <circle r="3.8" fill="#FEF08A" filter="url(#beam-glow)">
                        <animateMotion
                          key={`orb-${pathId}-${pulseKey}`}
                          dur={edge.degree === 1 ? "1.6s" : edge.degree === 2 ? "2.1s" : "2.5s"}
                          repeatCount="indefinite"
                        >
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Character Nodes */}
              {LIVING_NETWORK_CHARACTERS.map((char) => {
                const isLit = activeWave >= char.degree;
                const isSelected = char.id === selectedChar.id;
                const portraitSrc = PORTRAIT_BY_ID[char.id] ?? char.portraitUrl;
                const hasPortrait = Boolean(portraitSrc && !failedImages[char.id]);
                const r = getNodeRadius(char.degree, hasPortrait);
                const meta = DEGREE_META[char.degree];

                return (
                  <g
                    key={char.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${char.name}, ${char.role}, ${meta.label}`}
                    onMouseEnter={() => setSelectedCharId(char.id)}
                    onFocus={() => setSelectedCharId(char.id)}
                    onClick={() => setSelectedCharId(char.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedCharId(char.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Luminous Outer Aura */}
                    <circle
                      cx={char.x}
                      cy={char.y}
                      r={isSelected ? r + 8 : r + 4}
                      fill={meta.color}
                      fillOpacity={isSelected ? 0.32 : isLit ? 0.16 : 0.04}
                    />
                    {/* Crisp Ring Border */}
                    <circle
                      cx={char.x}
                      cy={char.y}
                      r={r}
                      fill="#0F172A"
                      stroke={isSelected ? "#FEF08A" : isLit ? meta.color : "#475569"}
                      strokeWidth={isSelected ? 3.2 : 2.2}
                    />

                    {/* Portrait or Styled 3D Monogram Medallion */}
                    {hasPortrait && portraitSrc ? (
                      <image
                        href={portraitSrc}
                        x={char.x - (r - 2)}
                        y={char.y - (r - 2)}
                        width={(r - 2) * 2}
                        height={(r - 2) * 2}
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#clip-${char.id})`}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [char.id]: true }))
                        }
                      />
                    ) : (
                      <>
                        <circle
                          cx={char.x}
                          cy={char.y}
                          r={r - 3}
                          fill={meta.color}
                          fillOpacity={isLit ? 0.28 : 0.12}
                        />
                        <text
                          x={char.x}
                          y={char.y + 4}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fill="#F8FAFC"
                          fontFamily="monospace"
                        >
                          {char.initials}
                        </text>
                      </>
                    )}

                    {/* Readable Nameplate below node */}
                    <rect
                      x={char.x - 42}
                      y={char.y + r + 5}
                      width="84"
                      height="18"
                      rx="6"
                      fill="#020617"
                      fillOpacity="0.86"
                      stroke={isSelected ? "#FBBF24" : "#334155"}
                      strokeWidth="0.8"
                    />
                    <text
                      x={char.x}
                      y={char.y + r + 17}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={isSelected ? "#FEF08A" : "#F1F5F9"}
                    >
                      {char.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile/Keyboard Quick Character Strip */}
          <div className="relative z-10 mt-3 pt-3 border-t border-slate-800/90 flex flex-wrap gap-1.5">
            {LIVING_NETWORK_CHARACTERS.slice(0, 7).map((c) => {
              const active = c.id === selectedChar.id;
              return (
                <button
                  key={`chip-${c.id}`}
                  type="button"
                  onClick={() => setSelectedCharId(c.id)}
                  className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-amber-400 text-slate-950"
                      : "bg-slate-900/90 text-slate-300 border border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Deck: Floating Character Narrative Card + Sliders + Metrics */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {/* Active Character Living Card */}
          <div className="rounded-2xl bg-card border border-border p-5 space-y-3.5">
            <div className="flex items-center gap-3.5">
              {(PORTRAIT_BY_ID[selectedChar.id] ?? selectedChar.portraitUrl) && !failedImages[selectedChar.id] ? (
                <img
                  src={PORTRAIT_BY_ID[selectedChar.id] ?? selectedChar.portraitUrl}
                  alt={`${selectedChar.name} — ${selectedChar.role}`}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border-2 shrink-0"
                  style={{ borderColor: DEGREE_META[selectedChar.degree].color }}
                />
              ) : (
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-mono text-lg font-bold text-white shrink-0"
                  style={{ backgroundColor: DEGREE_META[selectedChar.degree].color }}
                >
                  {selectedChar.initials}
                </div>
              )}
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {DEGREE_META[selectedChar.degree].label} · {selectedChar.environment}
                </p>
                <h4 className="font-editorial text-xl font-semibold text-foreground leading-tight">
                  {selectedChar.name}
                </h4>
                <p className="text-xs font-medium text-[#0F766E] dark:text-[#5EEAD4]">
                  {selectedChar.role}
                </p>
              </div>
            </div>

            <p className="text-sm text-foreground/95 leading-relaxed">
              {selectedChar.rippleStoryPt}
            </p>

            <div className="rounded-xl bg-muted/50 dark:bg-slate-900/70 border border-border px-3.5 py-2.5 space-y-1">
              <p className="text-xs text-foreground/90 leading-relaxed">
                {selectedChar.humorLinePt}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground">
                {selectedChar.scienceLinkPt}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openGlobalAlegriaChat({
                  prompt: `Na Rede Viva de 3 Graus (Fowler & Christakis, 2008), escolhi "${ripple.gesture.label}" e observei o impacto em ${selectedChar.name} (${selectedChar.role}, ${selectedChar.degree}º grau). Como esse contágio emocional funciona na ciência e como multiplicar isso na minha escola?`,
                })
              }
              className="w-full min-h-[42px] px-4 rounded-xl border border-border bg-muted/30 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
              <span>Debriefing com a AlegrIA sobre {selectedChar.name}</span>
            </button>
          </div>

          {/* Sliders & Statistical Output */}
          <div className="rounded-2xl bg-muted/35 dark:bg-slate-900/60 border border-border p-5 space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-foreground">Pessoas com quem você interage de verdade</span>
                  <span className="font-mono tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                    {closeFriends} pessoas
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Pessoas com quem você interage de verdade"
                  min={1}
                  max={8}
                  value={closeFriends}
                  onChange={(e) => setCloseFriends(Number(e.target.value))}
                  className="w-full accent-[#0F766E] h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-foreground">Encontros presenciais / semana</span>
                  <span className="font-mono tabular-nums text-[#D96B16] dark:text-[#FBBF24]">
                    {weeklyMeetings}x / sem
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Encontros presenciais por semana"
                  min={1}
                  max={5}
                  value={weeklyMeetings}
                  onChange={(e) => setWeeklyMeetings(Number(e.target.value))}
                  className="w-full accent-[#D96B16] h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-card border border-border p-2.5">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">1º Grau</p>
                <p className="font-mono text-base font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                  +{ripple.degree1Boost}%
                </p>
              </div>
              <div className="rounded-xl bg-card border border-border p-2.5">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">2º Grau</p>
                <p className="font-mono text-base font-bold tabular-nums text-[#D96B16] dark:text-[#FBBF24]">
                  +{ripple.degree2Boost}%
                </p>
              </div>
              <div className="rounded-xl bg-card border border-border p-2.5">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">3º Grau</p>
                <p className="font-mono text-base font-bold tabular-nums text-[#6D28D9] dark:text-[#C4B5FD]">
                  +{ripple.degree3Boost}%
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/70 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                <span>Alcance estimado na comunidade escolar:</span>
              </span>
              <strong className="font-mono tabular-nums text-foreground">
                ~{ripple.estimatedPeopleTouched} pessoas
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
