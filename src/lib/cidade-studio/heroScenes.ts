import heroLitoralImg from "@/assets/images/wl_hero_cidade_litoranea_1796056719222.jpg";
import heroEscolaImg from "@/assets/images/wl_hero_escola_inovacao_1796056720643.jpg";
import heroSerraImg from "@/assets/images/wl_hero_cidade_serra_1796056720479.jpg";
import heroEmpresaImg from "@/assets/images/wl_hero_empresa_nr1_1796056720444.jpg";
import cardEscolasImg from "@/assets/images/wl_card_escolas_studio_1796059282499.jpg";
import cardFamiliasImg from "@/assets/images/wl_card_familias_cidadaos_1796059283045.jpg";
import cardEmpresasImg from "@/assets/images/wl_card_empresas_nr1_1796059282895.jpg";
import cardGestaoImg from "@/assets/images/wl_card_gestao_alegria_1796059285108.jpg";

export interface HeroStudioScene {
  id: "litoral" | "escola" | "serra" | "empresa";
  label: string;
  subtitle: string;
  src: string;
  alt: string;
}

export const HERO_STUDIO_SCENES: HeroStudioScene[] = [
  {
    id: "litoral",
    label: "Cidade Litorânea & Inovação",
    subtitle: "Golden hour · Orla e parque urbano",
    src: heroLitoralImg,
    alt: "Vista panorâmica ao pôr do sol de cidade litorânea brasileira com parque arborizado, arquitetura contemporânea e cidadãos caminhando com serenidade",
  },
  {
    id: "escola",
    label: "Escola do Futuro & Docentes",
    subtitle: "Luz de estúdio · Arquitetura educacional",
    src: heroEscolaImg,
    alt: "Ambiente escolar brasileiro contemporâneo e iluminado por luz natural dourada com estudantes e professores em aprendizagem colaborativa",
  },
  {
    id: "serra",
    label: "Cidade Educadora & Parques",
    subtitle: "Cinematic 35mm · Natureza e civismo",
    src: heroSerraImg,
    alt: "Cidade arborizada cercada por serra verde e praça cívica ensolarada com famílias e estudantes em convivência comunitária",
  },
  {
    id: "empresa",
    label: "Empresa & NR-1 Psicossocial",
    subtitle: "Editorial corporativo · Bem-estar no trabalho",
    src: heroEmpresaImg,
    alt: "Sede corporativa brasileira moderna com iluminação natural quente, biofilia e equipe diversa em reunião colaborativa saudável",
  },
];

export const VALUE_PROP_CARD_IMAGES = {
  escolas: {
    src: cardEscolasImg,
    alt: "Professora e estudantes brasileiros sorrindo em sala de inovação luminosa com luz dourada de estúdio colaborando em aula interativa de ciência do bem-estar",
  },
  familias: {
    src: cardFamiliasImg,
    alt: "Família brasileira multigeracional sorrindo em parque urbano arborizado ao pôr do sol compartilhando momentos de conexão e bem-estar",
  },
  empresas: {
    src: cardEmpresasImg,
    alt: "Equipe corporativa e liderança de RH brasileira em escritório biofílico luminoso com madeira clara e plantas em diálogo saudável sobre NR-1",
  },
  gestao: {
    src: cardGestaoImg,
    alt: "Átrio contemporâneo e ensolarado de centro cívico brasileiro com gestores públicos e cidadãos conversando em ambiente de inovação e acolhimento",
  },
} as const;

export function resolveHeroScene(heroPresetId: string): HeroStudioScene {
  return (
    HERO_STUDIO_SCENES.find((s) => s.id === heroPresetId) ?? HERO_STUDIO_SCENES[0]
  );
}
