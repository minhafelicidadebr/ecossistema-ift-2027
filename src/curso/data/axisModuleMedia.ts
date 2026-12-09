import f1Mod1Img from "@/assets/images/f1_mod1_filosofia_ciencia_1796438713011.jpg";
import f1Mod2Img from "@/assets/images/f1_mod2_psicologia_positiva_1796438714411.jpg";
import f1Mod3Img from "@/assets/images/f1_mod3_framework_perma_1796438718019.jpg";
import f1Mod4Img from "@/assets/images/f1_mod4_framework_spire_1796438717437.jpg";
import f1Mod5Img from "@/assets/images/f1_mod5_harvard_vinculos_1796438717368.jpg";

import heroEixo2 from "@/assets/images/hero_eixo2_sustentabilidade_1795344067375.jpg";
import heroEixo3 from "@/assets/images/hero_eixo3_progresso_flow_1795344067332.jpg";
import heroEixo4 from "@/assets/images/hero_eixo4_educacao_positiva_1795344068801.jpg";
import heroEixo5 from "@/assets/images/hero_eixo5_direito_constitucional_1795344067299.jpg";
import heroEixo6 from "@/assets/images/hero_eixo6_bem_estar_trabalho_1795344066954.jpg";
import heroEixo7 from "@/assets/images/hero_eixo7_whr_2025_1795344066884.jpg";

import cursoHeroFlorescimento from "@/assets/images/curso_hero_florescimento_cinema_1795466698934.jpg";
import cursoHeroNatureza from "@/assets/images/curso_hero_natureza_bemestar_cinema_1795466698532.jpg";
import cursoHeroLideranca from "@/assets/images/curso_hero_lideranca_proposito_cinema_1795466699552.jpg";
import cinemaEducacao from "@/assets/images/instituto_cinema_educacao_1796264806605.jpg";
import cinemaLiderancas from "@/assets/images/instituto_cinema_liderancas_1796264802385.jpg";
import cinemaPesquisa from "@/assets/images/instituto_cinema_pesquisa_1796264806230.jpg";
import labPermaHero from "@/assets/images/lab_perma_hero_studio_1796437285478.jpg";
import articlesHero from "@/assets/images/articles_hero_observatory_1796437286619.jpg";
import tedStudioHero from "@/assets/images/ted_studio_hero_stage_1796437284763.jpg";

export interface ModuleVisualSpec {
  src: string;
  alt: string;
  objectPosition: string;
}

export interface FormationSwitcherMeta {
  number: number;
  shortTitle: string;
  petalHex: string;
  inkHex: string;
  isIntro?: boolean;
}

/**
 * Concise metadata for the 7-Formations Top Orientation Switcher.
 * Uses the 5 official FPT petals in balanced architectural rotation.
 */
export const SEVEN_FORMATIONS_SWITCHER: readonly FormationSwitcherMeta[] = [
  {
    number: 1,
    shortTitle: "Florescimento Humano",
    petalHex: "#FEA917",
    inkHex: "#9A5B00",
    isIntro: true,
  },
  {
    number: 2,
    shortTitle: "Sustentabilidade & Biofilia",
    petalHex: "#4EAD2B",
    inkHex: "#2D7315",
  },
  {
    number: 3,
    shortTitle: "Progresso & Flow",
    petalHex: "#00C2CB",
    inkHex: "#00767D",
  },
  {
    number: 4,
    shortTitle: "Educação Positiva",
    petalHex: "#D71765",
    inkHex: "#AE1252",
  },
  {
    number: 5,
    shortTitle: "Direito & Políticas",
    petalHex: "#FFBD0C",
    inkHex: "#8A5E00",
  },
  {
    number: 6,
    shortTitle: "Trabalho & Organizações",
    petalHex: "#00C2CB",
    inkHex: "#00767D",
  },
  {
    number: 7,
    shortTitle: "Relatório Mundial (WHR)",
    petalHex: "#FEA917",
    inkHex: "#9A5B00",
  },
];

const FORMATION_1_MODULE_VISUALS: readonly ModuleVisualSpec[] = [
  {
    src: f1Mod1Img,
    alt: "Biblioteca contemporânea banhada em luz dourada com mentora e estudante explorando um prisma de luz e livro aberto",
    objectPosition: "object-[50%_28%]",
  },
  {
    src: f1Mod2Img,
    alt: "Pesquisadores e educadores brasileiros sorrindo em diálogo científico em pavilhão envidraçado iluminado",
    objectPosition: "object-[50%_26%]",
  },
  {
    src: f1Mod3Img,
    alt: "Grupo diverso celebrando propósito e criatividade em estúdio contemporâneo sob luz dourada de entardecer",
    objectPosition: "object-[50%_28%]",
  },
  {
    src: f1Mod4Img,
    alt: "Duas pessoas em serenidade e vitalidade dentro de átrio biofílico brasileiro iluminado pelo sol da manhã",
    objectPosition: "object-[50%_32%]",
  },
  {
    src: f1Mod5Img,
    alt: "Encontro intergeracional caloroso em terraço ensolarado compartilhando café e vínculos genuínos ao pôr do sol",
    objectPosition: "object-[50%_30%]",
  },
];

const OTHER_FORMATIONS_VISUALS: Record<number, readonly ModuleVisualSpec[]> = {
  2: [
    { src: heroEixo2, alt: "Arquitetura biofílica e bem-estar sustentável", objectPosition: "object-center" },
    { src: f1Mod4Img, alt: "Prescrição verde e contato com a natureza", objectPosition: "object-[50%_32%]" },
    { src: cursoHeroNatureza, alt: "Diálogo humano em terraço cercado por natureza", objectPosition: "object-[60%_25%]" },
    { src: labPermaHero, alt: "Estúdio biofílico de mensuração além do PIB", objectPosition: "object-center" },
    { src: f1Mod5Img, alt: "Comunidade urbana sustentável e florescimento coletivo", objectPosition: "object-[50%_30%]" },
  ],
  3: [
    { src: heroEixo3, alt: "Foco profundo, Flow e inovação contemporânea", objectPosition: "object-center" },
    { src: cinemaLiderancas, alt: "Lideranças estratégicas em diálogo produtivo", objectPosition: "object-[65%_30%]" },
    { src: f1Mod2Img, alt: "Pesquisa econômica e capital psicológico em equipe", objectPosition: "object-[50%_26%]" },
    { src: articlesHero, alt: "Observatório contemporâneo de ciência e economia", objectPosition: "object-center" },
    { src: f1Mod3Img, alt: "Cultura de segurança psicológica e inovação criativa", objectPosition: "object-[50%_28%]" },
  ],
  4: [
    { src: heroEixo4, alt: "Seminário de educação positiva e aprendizagem socioemocional", objectPosition: "object-center" },
    { src: cinemaEducacao, alt: "Educadores celebrando metodologias de bem-estar escolar", objectPosition: "object-[65%_30%]" },
    { src: f1Mod1Img, alt: "Mentoria acolhedora e forças de caráter no currículo", objectPosition: "object-[50%_28%]" },
    { src: tedStudioHero, alt: "Palco inspirador de práticas pedagógicas vivas", objectPosition: "object-center" },
    { src: f1Mod3Img, alt: "Co-design educacional e florescimento em comunidade", objectPosition: "object-[50%_28%]" },
  ],
  5: [
    { src: heroEixo5, alt: "Arquitetura cívica luminosa simbolizando direitos humanos e governança", objectPosition: "object-center" },
    { src: cinemaPesquisa, alt: "Especialistas debatendo políticas públicas baseadas em evidências", objectPosition: "object-[65%_30%]" },
    { src: f1Mod1Img, alt: "Fundamentos filosóficos e constitucionais da dignidade humana", objectPosition: "object-[50%_28%]" },
    { src: articlesHero, alt: "Indicadores cívicos e orçamentos públicos de bem-estar", objectPosition: "object-center" },
    { src: f1Mod5Img, alt: "Cidadania ativa e partilha social em comunidade", objectPosition: "object-[50%_30%]" },
  ],
  6: [
    { src: heroEixo6, alt: "Ambiente organizacional saudável e liderança empática", objectPosition: "object-center" },
    { src: cursoHeroLideranca, alt: "Líderes e equipes em cultura de prevenção ao burnout", objectPosition: "object-[60%_30%]" },
    { src: f1Mod2Img, alt: "Equipes engajadas com segurança psicológica e autonomia", objectPosition: "object-[50%_26%]" },
    { src: cinemaLiderancas, alt: "Governança corporativa de bem-estar e NR-1", objectPosition: "object-[65%_30%]" },
    { src: f1Mod4Img, alt: "Vitalidade, pausas restauradoras e equilíbrio sustentável", objectPosition: "object-[50%_32%]" },
  ],
  7: [
    { src: heroEixo7, alt: "Refeições compartilhadas e confiança social no Relatório Mundial da Felicidade", objectPosition: "object-center" },
    { src: f1Mod5Img, alt: "Conexão humana intergeracional e benevolência cotidiana", objectPosition: "object-[50%_30%]" },
    { src: cursoHeroFlorescimento, alt: "Diálogo global sobre indicadores de florescimento", objectPosition: "object-[60%_30%]" },
    { src: articlesHero, alt: "Série histórica auditada do World Happiness Report", objectPosition: "object-center" },
    { src: cinemaPesquisa, alt: "Pesquisa internacional sobre confiança e cuidado mútuo", objectPosition: "object-[65%_30%]" },
  ],
};

export function getModuleVisual(axisNumber: number, moduleIdx: number): ModuleVisualSpec {
  const safeIdx = Math.max(0, moduleIdx % 5);
  if (axisNumber === 1) {
    return FORMATION_1_MODULE_VISUALS[safeIdx];
  }
  const pool = OTHER_FORMATIONS_VISUALS[axisNumber] || FORMATION_1_MODULE_VISUALS;
  return pool[safeIdx] || FORMATION_1_MODULE_VISUALS[safeIdx];
}

export type ConceptCardImageKey =
  | "filosofia"
  | "ted_stage"
  | "psicologia"
  | "perma"
  | "spire"
  | "vinculos"
  | "lab_perma"
  | "observatorio"
  | "educacao"
  | "pesquisa"
  | "florescimento"
  | "natureza"
  | "lideranca";

export const CONCEPT_CAROUSEL_MEDIA: Record<ConceptCardImageKey, ModuleVisualSpec> = {
  filosofia: {
    src: f1Mod1Img,
    alt: "Biblioteca contemporânea iluminada explorando filosofia clássica e ciência",
    objectPosition: "object-[50%_26%]",
  },
  ted_stage: {
    src: tedStudioHero,
    alt: "Palco inspirador de palestra TED em ciência da felicidade",
    objectPosition: "object-[50%_30%]",
  },
  psicologia: {
    src: f1Mod2Img,
    alt: "Pesquisadores em diálogo científico acolhedor e realista",
    objectPosition: "object-[50%_24%]",
  },
  perma: {
    src: f1Mod3Img,
    alt: "Grupo diverso celebrando propósito, criatividade e engajamento",
    objectPosition: "object-[50%_26%]",
  },
  spire: {
    src: f1Mod4Img,
    alt: "Serenidade e vitalidade integral em espaço biofílico ensolarado",
    objectPosition: "object-[50%_30%]",
  },
  vinculos: {
    src: f1Mod5Img,
    alt: "Encontro intergeracional caloroso cultivando vínculos duradouros",
    objectPosition: "object-[50%_28%]",
  },
  lab_perma: {
    src: labPermaHero,
    alt: "Laboratório contemporâneo de mensuração do florescimento humano",
    objectPosition: "object-center",
  },
  observatorio: {
    src: articlesHero,
    alt: "Observatório editorial de dados e evidências científicas",
    objectPosition: "object-center",
  },
  educacao: {
    src: cinemaEducacao,
    alt: "Educadores compartilhando práticas de educação positiva",
    objectPosition: "object-[60%_28%]",
  },
  pesquisa: {
    src: cinemaPesquisa,
    alt: "Equipe científica debatendo estudos longitudinais e evidências",
    objectPosition: "object-[60%_28%]",
  },
  florescimento: {
    src: cursoHeroFlorescimento,
    alt: "Cena luminosa de florescimento humano e aprendizagem ativa",
    objectPosition: "object-[55%_28%]",
  },
  natureza: {
    src: cursoHeroNatureza,
    alt: "Pessoas em diálogo restaurador cercadas pela natureza",
    objectPosition: "object-[55%_25%]",
  },
  lideranca: {
    src: cursoHeroLideranca,
    alt: "Liderança humana e propósito coletivo em ambiente saudável",
    objectPosition: "object-[55%_28%]",
  },
};

