import { TED_LEARNING_PACKS_PART_1, type TedLearningPack } from "./tedLearningPacksPart1";
import { TED_LEARNING_PACKS_PART_2 } from "./tedLearningPacksPart2";

export type {
  TedFlashcard,
  TedLearningPack,
  TedQuizQuestion,
} from "./tedLearningPacksPart1";

export const TED_LEARNING_PACKS: Record<string, TedLearningPack> = {
  ...TED_LEARNING_PACKS_PART_1,
  ...TED_LEARNING_PACKS_PART_2,
};

export function getTedLearningPack(talkId: string): TedLearningPack | undefined {
  return TED_LEARNING_PACKS[talkId.toLowerCase()];
}
