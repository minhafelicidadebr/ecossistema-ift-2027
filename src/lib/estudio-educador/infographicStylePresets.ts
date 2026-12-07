export type InfographicVisualStyleId =
  | "minimalista"
  | "argila_3d"
  | "aquarela"
  | "caderno_esboco"
  | "isometrico"
  | "revista_cientifica";

export type InfographicOrientation = "portrait" | "landscape" | "square";
export type InfographicDetailLevel = "conciso" | "equilibrado" | "detalhado";

export interface InfographicStyleMeta {
  id: InfographicVisualStyleId;
  label: string;
  shortTag: string;
  description: string;
  previewBg: string;
  previewAccent: string;
  previewSecondary: string;
  isDark?: boolean;
}

export const INFOGRAPHIC_STYLES: readonly InfographicStyleMeta[] = [
  {
    id: "minimalista",
    label: "Minimalista Editorial",
    shortTag: "Limpo & Elegante",
    description: "Fundo creme quente, linhas finas e leitura imediata para qualquer sala.",
    previewBg: "#FAF8F3",
    previewAccent: "#0F766E",
    previewSecondary: "#D96B16",
  },
  {
    id: "argila_3d",
    label: "Argila 3D (Tátil)",
    shortTag: "Esculpido & Suave",
    description: "Formas arredondadas com volume de massinha/argila suave e cores alegres.",
    previewBg: "#FDF4EA",
    previewAccent: "#E06D3B",
    previewSecondary: "#2A9D8F",
  },
  {
    id: "aquarela",
    label: "Aquarela Ilustrada",
    shortTag: "Poético & Orgânico",
    description: "Manchas suaves de aquarela botânica e traços delicados estilo livro ilustrado.",
    previewBg: "#FFFDF9",
    previewAccent: "#0D9488",
    previewSecondary: "#DB2777",
  },
  {
    id: "caderno_esboco",
    label: "Caderno Esboço",
    shortTag: "Anotação Visual",
    description: "Papel pontilhado com marca-texto, post-its e traços de caderno criativo.",
    previewBg: "#FFFDF4",
    previewAccent: "#1E293B",
    previewSecondary: "#FACC15",
  },
  {
    id: "isometrico",
    label: "Isométrico Luminoso",
    shortTag: "Museu & 3D Claro",
    description: "Diorama 3D luminoso estilo museu interativo com prisma solar e paleta alegre do Instituto.",
    previewBg: "#F4F9F9",
    previewAccent: "#0F766E",
    previewSecondary: "#FFBD0C",
    isDark: false,
  },
  {
    id: "revista_cientifica",
    label: "Revista Científica",
    shortTag: "Pôster Editorial",
    description: "Cabeçalho marcante, dado monumental em evidência e colunas de revista.",
    previewBg: "#FFFFFF",
    previewAccent: "#0F172A",
    previewSecondary: "#FFBD0C",
  },
] as const;

export const INFOGRAPHIC_ORIENTATIONS: ReadonlyArray<{
  id: InfographicOrientation;
  label: string;
  hint: string;
  width: number;
  height: number;
}> = [
  { id: "portrait", label: "Vertical (3:4)", hint: "Cartaz & Mural", width: 1200, height: 1600 },
  { id: "landscape", label: "Horizontal (16:9)", hint: "Slide & TV", width: 1600, height: 960 },
  { id: "square", label: "Quadrado (1:1)", hint: "WhatsApp & Redes", width: 1280, height: 1280 },
];

export const INFOGRAPHIC_DETAIL_LEVELS: ReadonlyArray<{
  id: InfographicDetailLevel;
  label: string;
  hint: string;
}> = [
  { id: "conciso", label: "Conciso", hint: "Leitura em 15s" },
  { id: "equilibrado", label: "Equilibrado", hint: "Ideal p/ sala" },
  { id: "detalhado", label: "Detalhado", hint: "Guia completo" },
];

export interface VisualInfographicData {
  title: string;
  subtitle: string;
  heroStat?: string;
  heroStatLabel?: string;
  executiveLead: string;
  sourcesUsed?: string[];
  sections: Array<{
    heading: string;
    tag: string;
    highlightStat?: string;
    summary: string;
    items: string[];
  }>;
  microPractice60s: string;
  citations: string[];
}
