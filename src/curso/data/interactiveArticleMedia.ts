import museuIlusoesImg from "@/assets/images/articles_somatic_science_1796437286317.jpg";
import formula504010Img from "@/assets/images/art_formula_50_40_10_1796439302322.jpg";
import esteiraHedonicaImg from "@/assets/images/art_esteira_hedonica_1796439303988.jpg";
import harvard85Img from "@/assets/images/f1_mod5_harvard_vinculos_1796438717368.jpg";
import contagio3GrausImg from "@/assets/images/art_contagio_3_graus_1796439305775.jpg";
import atlasSomaticoImg from "@/assets/images/art_atlas_somatico_1796439306080.jpg";
import radarAtencaoImg from "@/assets/images/art_radar_atencao_1796439306500.jpg";
import arquitetoWoopImg from "@/assets/images/art_arquiteto_woop_1796439307110.jpg";

export interface InteractiveArticleMediaSpec {
  id: string;
  indexLabel: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  dynamicTypeLabel: string;
  heroLead: string;
  discoverySteps: readonly [string, string, string];
  scienceOrigin: string;
}

export const INTERACTIVE_ARTICLE_MEDIA: Record<string, InteractiveArticleMediaSpec> = {
  "cognitive-illusions-miswanting": {
    id: "cognitive-illusions-miswanting",
    indexLabel: "01",
    image: museuIlusoesImg,
    imageAlt: "Prisma de cristal refratando luz dourada sobre caderno científico em estúdio contemporâneo",
    objectPosition: "object-[50%_45%]",
    dynamicTypeLabel: "Laboratório Óptico & Quiz",
    heroLead:
      "Teste sua própria percepção ao vivo, descubra por que nosso cérebro erra ao prever o que traz felicidade e aprenda a blindar seu ponto de referência contra comparações.",
    discoverySteps: [
      "Teste sua intuição no calibrador óptico",
      "Explore o Paradoxo Prata vs. Bronze",
      "Consolide com flashcards & +30 FTs",
    ],
    scienceOrigin: "Gilbert & Wilson · Santos (Yale)",
  },
  "happiness-formula-nuance": {
    id: "happiness-formula-nuance",
    indexLabel: "02",
    image: formula504010Img,
    imageAlt: "Balança escultural de latão e vidro fosco com três esferas luminosas sob luz dourada de estúdio",
    objectPosition: "object-[50%_42%]",
    dynamicTypeLabel: "Simulador Interativo",
    heroLead:
      "Manipule os pesos da genética, das circunstâncias e das suas ações intencionais para compreender a atualização científica moderna da famosa heurística 50/40/10.",
    discoverySteps: [
      "Ajuste os controles da fórmula ao vivo",
      "Compare o mito popular com a revisão científica",
      "Aplique em 1 ação intencional & +30 FTs",
    ],
    scienceOrigin: "Lyubomirsky, Sheldon & Schkade",
  },
  "hedonic-treadmill-savoring": {
    id: "hedonic-treadmill-savoring",
    indexLabel: "03",
    image: esteiraHedonicaImg,
    imageAlt: "Mulher brasileira apreciando um café ao amanhecer em varanda ensolarada cercada pela natureza, com o celular em repouso",
    objectPosition: "object-[60%_28%]",
    dynamicTypeLabel: "Arena de Duelos & Savoring",
    heroLead:
      "Descubra por que conquistas materiais perdem o brilho em semanas e experimente 4 estratégias científicas — como Savoring e Reset de Contraste — para sustentar a alegria.",
    discoverySteps: [
      "Participe dos 4 duelos reais na arena",
      "Ative os 4 freios científicos contra a adaptação",
      "Complete o desafio relâmpago & +30 FTs",
    ],
    scienceOrigin: "Brickman & Campbell · Quoidbach · Gilovich",
  },
  "harvard-85-years-life-sim": {
    id: "harvard-85-years-life-sim",
    indexLabel: "04",
    image: harvard85Img,
    imageAlt: "Encontro caloroso entre gerações em terraço ensolarado ao pôr do sol compartilhando sorrisos e café",
    objectPosition: "object-[50%_30%]",
    dynamicTypeLabel: "Simulador 18 → 85 Anos",
    heroLead:
      "Atravesse décadas no simulador longitudinal de Harvard e veja, decisão a decisão, como a qualidade dos vínculos humanos protege a saúde do cérebro e do corpo ao longo da vida.",
    discoverySteps: [
      "Simule decisões reais dos 18 aos 85 anos",
      "Teste a Matriz 3h da Manhã e o Protocolo WISER",
      "Feche o experimento & +35 FTs",
    ],
    scienceOrigin: "Waldinger & Schulz · Harvard Study (85+ anos)",
  },
  "christakis-social-contagion": {
    id: "christakis-social-contagion",
    indexLabel: "05",
    image: contagio3GrausImg,
    imageAlt: "Três grupos diversos sorrindo e irradiando conexões calorosas em átrio de vidro banhado por luz solar",
    objectPosition: "object-[50%_35%]",
    dynamicTypeLabel: "Grafo de Rede Animado",
    heroLead:
      "Acione um único hábito positivo no grafo interativo e observe matematicamente como o bem-estar se propaga em ondas até o amigo do amigo do seu amigo (3 graus de separação).",
    discoverySteps: [
      "Dispare uma onda positiva na rede social",
      "Observe o efeito de 1º, 2º e 3º graus",
      "Registre sua ação multiplicadora & +30 FTs",
    ],
    scienceOrigin: "Fowler & Christakis (BMJ · Framingham)",
  },
  "somatic-emotion-map": {
    id: "somatic-emotion-map",
    indexLabel: "06",
    image: atlasSomaticoImg,
    imageAlt: "Retrato poético de presença corporal serena iluminado por suaves projeções douradas e turquesas em estúdio",
    objectPosition: "object-[50%_22%]",
    dynamicTypeLabel: "Mapa Corporal Interativo",
    heroLead:
      "Pinte diretamente no corpo humano onde você sente alegria, amor, medo ou desconexão e compare sua hipótese com o mapa térmico científico publicado na revista PNAS.",
    discoverySteps: [
      "Escolha uma emoção e pinte sua hipótese",
      "Compare com o mapa térmico da ciência (PNAS)",
      "Explore o contraste somático & +35 FTs",
    ],
    scienceOrigin: "Nummenmaa et al. (PNAS · 701 participantes)",
  },
  "wandering-mind-attention": {
    id: "wandering-mind-attention",
    indexLabel: "07",
    image: radarAtencaoImg,
    imageAlt: "Pessoa tranquila em foco pleno junto a mesa de madeira ensolarada e prisma de luz refratando cores puras",
    objectPosition: "object-[55%_25%]",
    dynamicTypeLabel: "Radar de Atenção & Flow",
    heroLead:
      "Experimente o Radar Orbital inspirado no estudo da revista Science (46,9% do tempo no piloto automático) e pratique a Âncora 3-2-1 de 60 segundos para voltar ao estado de Flow.",
    discoverySteps: [
      "Teste seu foco nos 4 bipes do Radar",
      "Pratique a Âncora 3-2-1 de 60 segundos",
      "Mapeie seu Canal do Flow & +30 FTs",
    ],
    scienceOrigin: "Killingsworth & Gilbert (Science) · Csikszentmihalyi",
  },
  "woop-if-then-architecture": {
    id: "woop-if-then-architecture",
    indexLabel: "08",
    image: arquitetoWoopImg,
    imageAlt: "Arquiteto desenhando um plano claro com compasso de latão e blocos de madeira em estúdio iluminado pelo sol",
    objectPosition: "object-[50%_26%]",
    dynamicTypeLabel: "Arquiteto de Planos SE-ENTÃO",
    heroLead:
      "Compare a curva de 21 dias entre apenas fantasiar uma meta e usar o protocolo WOOP com planos SE-ENTÃO — transformando desejo em comportamento concreto no mundo real.",
    discoverySteps: [
      "Compare Fantasia vs. WOOP na curva de 21 dias",
      "Monte seu Cartão WOOP e plano SE-ENTÃO",
      "Conclua sua arquitetura prática & +35 FTs",
    ],
    scienceOrigin: "Gabriele Oettingen (NYU) · Peter Gollwitzer",
  },
};

export function getInteractiveArticleMedia(articleId: string): InteractiveArticleMediaSpec {
  return (
    INTERACTIVE_ARTICLE_MEDIA[articleId] ??
    INTERACTIVE_ARTICLE_MEDIA["cognitive-illusions-miswanting"]
  );
}
