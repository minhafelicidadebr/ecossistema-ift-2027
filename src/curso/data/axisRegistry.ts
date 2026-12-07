// Registry central para todos os eixos — mapeia ID para conteúdo dinâmico
import { axes } from "./courseData";

// Lazy imports para code-splitting
const axisImports = {
  1: () => import("./axis1Content"),
  2: () => import("./axis2Content"),
  3: () => import("./axis3Content"),
  4: () => import("./axis4Content"),
  5: () => import("./axis5Content"),
  6: () => import("./axis6Content"),
  7: () => import("./axis7Content"),
} as const;

import type {
  ModuleContent,
  QuizQuestion,
  Flashcard,
  Scenario,
  Debate,
  Poem,
  Video,
  Evidence,
  TrailStep,
} from "./axis1Content";

export interface AxisContentBundle {
  modules: ModuleContent[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  scenarios: Scenario[];
  debates: Debate[];
  poems: Poem[];
  videos: Video[];
  evidences: Evidence[];
  trailSteps: TrailStep[];
  iftValues: Record<string, number>;
  totalIft: number;
}

const fieldPrefixes: Record<number, string> = {
  1: "axis1", 2: "axis2", 3: "axis3", 4: "axis4",
  5: "axis5", 6: "axis6", 7: "axis7",
};

export async function loadAxisContent(axisNumber: number): Promise<AxisContentBundle | null> {
  const importFn = axisImports[axisNumber as keyof typeof axisImports];
  const prefix = fieldPrefixes[axisNumber];
  if (!importFn || !prefix) return null;

  const mod = (await importFn()) as unknown as Record<string, unknown>;
  const upper = axisNumber;
  return {
    modules: mod[`${prefix}Modules`] as ModuleContent[],
    quiz: mod[`${prefix}Quiz`] as QuizQuestion[],
    flashcards: mod[`${prefix}Flashcards`] as Flashcard[],
    scenarios: mod[`${prefix}Scenarios`] as Scenario[],
    debates: mod[`${prefix}Debates`] as Debate[],
    poems: mod[`${prefix}Poems`] as Poem[],
    videos: mod[`${prefix}Videos`] as Video[],
    evidences: mod[`${prefix}Evidences`] as Evidence[],
    trailSteps: mod[`${prefix}TrailSteps`] as TrailStep[],
    iftValues: mod[`IFT_VALUES_AXIS${upper}`] as Record<string, number>,
    totalIft: mod[`TOTAL_IFT_AXIS${upper}`] as number,
  };
}

export function getAxisMeta(axisNumber: number) {
  return axes.find(a => a.number === axisNumber) || null;
}

export { axes };
