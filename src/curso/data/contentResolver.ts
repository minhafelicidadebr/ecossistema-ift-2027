// Unified content resolver — maps moduleId to the correct axis data
import * as axis1 from "./axis1Content";
import * as axis2 from "./axis2Content";
import * as axis3 from "./axis3Content";
import * as axis4 from "./axis4Content";
import * as axis5 from "./axis5Content";
import * as axis6 from "./axis6Content";
import * as axis7 from "./axis7Content";

function getAxisFromModuleId(moduleId: string): number {
  const match = moduleId.match(/^m(\d+)-/);
  return match ? parseInt(match[1]) : 1;
}

const resolvers: Record<number, {
  quiz: (id: string) => axis1.QuizQuestion[];
  flashcards: (id: string) => axis1.Flashcard[];
  scenarios: (id: string) => axis1.Scenario[];
  debates: (id: string) => axis1.Debate[];
  poems: (id: string) => axis1.Poem[];
  videos: (id: string) => axis1.Video[];
  evidences: (id: string) => axis1.Evidence[];
  trailSteps: (id: string) => axis1.TrailStep[];
}> = {
  1: { quiz: axis1.getModuleQuiz, flashcards: axis1.getModuleFlashcards, scenarios: axis1.getModuleScenarios, debates: axis1.getModuleDebates, poems: axis1.getModulePoems, videos: axis1.getModuleVideos, evidences: axis1.getModuleEvidences, trailSteps: axis1.getModuleTrailSteps },
  2: { quiz: axis2.getModuleQuiz, flashcards: axis2.getModuleFlashcards, scenarios: axis2.getModuleScenarios, debates: axis2.getModuleDebates, poems: axis2.getModulePoems, videos: axis2.getModuleVideos, evidences: axis2.getModuleEvidences, trailSteps: axis2.getModuleTrailSteps },
  3: { quiz: axis3.getModuleQuiz, flashcards: axis3.getModuleFlashcards, scenarios: axis3.getModuleScenarios, debates: axis3.getModuleDebates, poems: axis3.getModulePoems, videos: axis3.getModuleVideos, evidences: axis3.getModuleEvidences, trailSteps: axis3.getModuleTrailSteps },
  4: { quiz: axis4.getModuleQuiz, flashcards: axis4.getModuleFlashcards, scenarios: axis4.getModuleScenarios, debates: axis4.getModuleDebates, poems: axis4.getModulePoems, videos: axis4.getModuleVideos, evidences: axis4.getModuleEvidences, trailSteps: axis4.getModuleTrailSteps },
  5: { quiz: axis5.getModuleQuiz, flashcards: axis5.getModuleFlashcards, scenarios: axis5.getModuleScenarios, debates: axis5.getModuleDebates, poems: axis5.getModulePoems, videos: axis5.getModuleVideos, evidences: axis5.getModuleEvidences, trailSteps: axis5.getModuleTrailSteps },
  6: { quiz: axis6.getModuleQuiz, flashcards: axis6.getModuleFlashcards, scenarios: axis6.getModuleScenarios, debates: axis6.getModuleDebates, poems: axis6.getModulePoems, videos: axis6.getModuleVideos, evidences: axis6.getModuleEvidences, trailSteps: axis6.getModuleTrailSteps },
  7: { quiz: axis7.getModuleQuiz, flashcards: axis7.getModuleFlashcards, scenarios: axis7.getModuleScenarios, debates: axis7.getModuleDebates, poems: axis7.getModulePoems, videos: axis7.getModuleVideos, evidences: axis7.getModuleEvidences, trailSteps: axis7.getModuleTrailSteps },
};

export function resolveQuiz(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.quiz(moduleId) || []; }
export function resolveFlashcards(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.flashcards(moduleId) || []; }
export function resolveScenarios(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.scenarios(moduleId) || []; }
export function resolveDebates(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.debates(moduleId) || []; }
export function resolvePoems(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.poems(moduleId) || []; }
export function resolveVideos(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.videos(moduleId) || []; }
export function resolveEvidences(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.evidences(moduleId) || []; }
export function resolveTrailSteps(moduleId: string) { return resolvers[getAxisFromModuleId(moduleId)]?.trailSteps(moduleId) || []; }