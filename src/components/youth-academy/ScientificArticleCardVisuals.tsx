import {
  Activity,
  Compass,
  Eye,
  Flame,
  HeartHandshake,
  Network,
  SlidersHorizontal,
  Target,
  type LucideIcon,
} from "lucide-react";
import { PILLAR_BRAND_VISUALS } from "@/lib/youth-academy/permaStudioV2Data";
import type { InteractiveScientificArticle } from "@/lib/youth-academy/interactiveArticlesData";

export interface ArticleCardTheme {
  readonly icon: LucideIcon;
  readonly accentHex: string;
  readonly brandGradientCss: string;
  readonly iconBgTint: string;
  readonly shortLabTag: string;
}

const ARTICLE_ICON_MAP: Record<string, { icon: LucideIcon; shortLabTag: string; accentOverride?: string }> = {
  "somatic-emotion-map": {
    icon: Activity,
    shortLabTag: "Atlas Somático",
    accentOverride: "#0F766E",
  },
  "cognitive-illusions-miswanting": {
    icon: Eye,
    shortLabTag: "Museu de Ilusões",
    accentOverride: "#7C3AED",
  },
  "happiness-formula-nuance": {
    icon: SlidersHorizontal,
    shortLabTag: "Fórmula 50/40/10",
    accentOverride: "#D96B16",
  },
  "hedonic-treadmill-savoring": {
    icon: Flame,
    shortLabTag: "Esteira Hedônica",
    accentOverride: "#EA580C",
  },
  "harvard-85-years-life-sim": {
    icon: HeartHandshake,
    shortLabTag: "Harvard 85 Anos",
    accentOverride: "#E11D48",
  },
  "christakis-social-contagion": {
    icon: Network,
    shortLabTag: "Contágio 3 Graus",
    accentOverride: "#BE123C",
  },
  "wandering-mind-attention": {
    icon: Compass,
    shortLabTag: "Radar de Atenção",
    accentOverride: "#2563EB",
  },
  "woop-if-then-architecture": {
    icon: Target,
    shortLabTag: "Arquiteto WOOP",
    accentOverride: "#B45309",
  },
};

export function getArticleCardTheme(article: InteractiveScientificArticle): ArticleCardTheme {
  const pillarVis = PILLAR_BRAND_VISUALS[article.permaPillar];
  const entry = ARTICLE_ICON_MAP[article.id];
  const accentHex = entry?.accentOverride ?? pillarVis.accentHex;
  return {
    icon: entry?.icon ?? Activity,
    accentHex,
    brandGradientCss: pillarVis.brandGradientCss,
    iconBgTint: `${accentHex}16`,
    shortLabTag: entry?.shortLabTag ?? article.academyLabBadge,
  };
}
