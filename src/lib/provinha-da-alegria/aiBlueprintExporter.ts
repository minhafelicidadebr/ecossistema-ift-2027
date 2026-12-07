/**
 * Pure generator for the consolidated Technical-Pedagogical Blueprint (.txt)
 * allowing another AI or engineering team to replicate the full Provinha da Alegria 2.0,
 * Diplominha Guilloché, Adaptive 3D Roulette, TED Gallery, Parceiros da Educação,
 * and LGPD Art. 14 Class Kudos Mural at state-of-the-art fidelity.
 */

export const AI_BLUEPRINT_FILENAME = "PROVINHA_ALEGRIA_BLUEPRINT_IA.txt";

export function buildProvinhaAlegriaAiBlueprintTxt(): string {
  return `================================================================================
BLUEPRINT TÉCNICO-PEDAGÓGICO — ECOSSISTEMA PROVINHA DA ALEGRIA 2.0
Instituto Felicidade para Todos · Estado da Arte para Replicação por Outra IA
================================================================================

COMO USAR ESTE ARQUIVO:
Cole o conteúdo abaixo integralmente como prompt/contexto em qualquer IA de
engenharia de software (Gemini, Claude, GPT, Cursor, etc.) para replicar ou
expandir o sistema de Provinha da Alegria 2.0 + Diplominha ao Vivo + Roleta 3D
Adaptativa + Galeria TED + Reconhecimentos Parceiros da Educação + Mural de
Gentilezas (Kudos da Turma com LGPD Art. 14).

--------------------------------------------------------------------------------
1. FUNDAMENTOS DE NEUROAPRENDIZAGEM, PSICOLOGIA POSITIVA E PEDAGOGIA
--------------------------------------------------------------------------------
1.1 Regra do Pico-Fim (Peak-End Rule — Daniel Kahneman):
    - A avaliação nunca termina com nota punitiva ou erro frio.
    - Encerramento obrigatório em pico emocional positivo: Diplominha Guilloché
      nascendo ao vivo com o nome do estudante + giro na Roleta do Bem-Estar.

1.2 Tríade Neuroquímica do Aprendizado:
    - Dopamina (conquista, antecipação na roleta, progresso visual).
    - Ocitocina (vínculo ao enviar poema em PDF para família, cartão ao
      professor ou gentileza/TED para colega da turma).
    - Serotonina (orgulho saudável, pertencimento coletivo sem ranking tóxico).

1.3 Base Científica da Ciência de Fazer o Bem (exibida via âncora suave):
    - Dunn, Aknin & Norton (2008, Science): gasto/gesto pró-social gera mais
      felicidade duradoura do que benefício puramente individual.
    - Nelson, Layous, Cole & Lyubomirsky (2016, Emotion): atos de bondade
      elevam o florescimento psicológico acima da autoindulgência.
    - Curry et al. (2018, JESP): meta-análise de 27 estudos (d = 0,28).
    - Stephen Post (2005, Helper's High): redução de estresse e consolidação de
      memória ao expressar gratidão genuína.

1.4 Inteligência Adaptativa PERMA+V + 9 Dimensões da FIB (Butão):
    - Quando o perfil do estudante indica vulnerabilidade em uma dimensão
      (ex.: Relacionamentos Positivos — R), a Roleta Adaptativa prioriza
      recompensas, poemas, descontos em cursos de bem-estar e vídeos TED
      relacionados exatamente àquela necessidade (ex.: TED de Harvard / Robert
      Waldinger para vínculos familiares e escolares).
    - Matriz de Ações (Digitais + Físicas + Coletivas + Sociais) mapeada nas
      6 dimensões PERMA+V e nas 9 dimensões da FIB (Bem-Estar Psicológico,
      Saúde, Uso do Tempo, Educação, Diversidade Cultural, Boa Governança,
      Vitalidade Comunitária, Diversidade Ecológica e Padrão de Vida).

1.5 Critérios SAFE (CASEL / Durlak et al., 2011):
    - Sequenced, Active, Focused, Explicit — zero ranking competitivo punitivo,
      apenas Termômetro Coletivo da Turma.

--------------------------------------------------------------------------------
2. CONTRATOS DE DADOS (TYPESCRIPT / JSON)
--------------------------------------------------------------------------------
2.1 Provinha da Alegria (5 questões leves + feedback acolhedor):
    type ProvinhaQuestion = {
      id: string;
      prompt: string;
      options: string[];
      correctIndex: number;
      encouragementPtBr: string;
    };

2.2 Diplominha de Prestígio (Canvas 300 DPI + PDF A4 Paisagem):
    - Moldura em Pergaminho Guilloché, tipografia Playfair Display / Serif,
      logo oficial do Instituto no topo, nome digitado ao vivo (max 64 chars),
      tema do módulo, código de verificação e selo "Oferecimento · Parceiro da
      Educação" (NUNCA usar o termo "Marketing 3.0").

2.3 Roleta 3D do Impacto Positivo (5 Fatias × 3 Níveis):
    type ImpactCategoryId = "individual" | "familia" | "escola" | "professor" | "sociedade";
    type BenefitTierId = "semente" | "flor" | "prisma";
    - Fatia 0 (0°–72°): Individual · Desenvolvimento (#00B4BE, PERMA A)
    - Fatia 1 (72°–144°): Família · Vínculo & Afeto (#D71765, PERMA R)
    - Fatia 2 (144°–216°): Escola · Clima & Turma (#4EAD2B, PERMA E)
    - Fatia 3 (216°–288°): Professor · Gratidão (#F59E0B, PERMA P)
    - Fatia 4 (288°–360°): Sociedade · Impacto Social (#7C3AED, PERMA M)

2.4 Física Matemática Exata da Roleta 3D:
    - Ponteiro fixo no topo (12h = 0°).
    - Para parar na fatia targetSliceIndex com offsetFraction ∈ [0.18, 0.82]:
        sliceDeg = 360 / 5 = 72;
        targetWheelAngle = targetSliceIndex * 72 + 72 * offsetFraction;
        desiredMod = (360 - targetWheelAngle + 360) % 360;
        deltaForward = (desiredMod - (currentRotationDeg % 360) + 360) % 360;
        nextRotation = currentRotationDeg + (8 * 360) + deltaForward;
    - Curva de desaceleração premium (início rápido + parada elegante):
        duration: 3.25s
        easing: cubic-bezier(0.08, 0.92, 0.18, 1)
    - Estúdio Web Audio sincronizado: 26 cliques de madeira/cristal distribuídos
      por Math.pow(p, 2.55) * 3.05s + fanfarra harmônica ao finalizar.
    - Botão "Ciência de fazer o bem": abre os estudos científicos e executa
      scrollIntoView({ behavior: "smooth", block: "start" }) com destaque sutil.

2.5 PDF do Poema & Presentes (+120% de qualidade editorial):
    - Gerado via jsPDF em alta definição, com moldura ornamental dupla,
      cabeçalho oficial do Instituto Felicidade para Todos, estrofes poéticas
      ligadas ao módulo, reflexão científica, espaço dedicado ao "Oferecimento:
      Parceiro da Educação" e QR/selo institucional.

2.6 Reconhecimentos · Parceiros da Educação (CRM de Leads Unificado):
    - Missão comunicada no modal "Quero ser Parceiro da Educação":
      democratizar a Ciência da Felicidade e ampliar a gratuidade dos cursos e
      formações com apoio de escolas, empresas, livrarias, teatros e projetos
      culturais.
    - Campos do Lead: category ("parceiro_educacao" | "escola_piloto" |
      "perma_v" | "institucional"), stage ("novo" | "em_contato" | "proposta" |
      "parceiro_ativo"), name, organization, role, email, whatsapp, cityState,
      supportType, message, sourcePage, internalNotes.
    - Endpoints protegidos por Bearer Token HMAC no Admin + espelho Firestore
      com isolamento de PII (ownerUid ou isAdmin).

2.7 Mural de Gentilezas & Reconhecimentos (Kudos da Turma) — LGPD Art. 14:
    - Mapeamento escolar por turmas (ex.: 9º Ano A, 1º EM B, 2º EM A, 3º EM A),
      permitindo envio para colega da própria turma ou de outra turma.
    - Tipos de presente: "poema" | "video_ted" | "cartao_via" (Forças VIA).
    - Guardrail anti-bullying e sanitização (<= 180 chars, bloqueio de termos
      ofensivos).
    - MÁQUINA DE ESTADOS DE DUPLO CONSENTIMENTO (LGPD ART. 14):
        1) senderPublicConsent: boolean (remetente opta por envio privado ou
           autorização condicional ao Mural Coletivo).
        2) recipientStatus inicia SEMPRE em "pending_private".
        3) Regra inviolável: um Kudo SÓ aparece no Mural Coletivo se
           senderPublicConsent === true E recipientStatus === "approved_public".
        4) Se senderPublicConsent === false, mesmo que o destinatário tente
           publicar, o sistema mantém "kept_private".
        5) Ação "Ocultar e Reportar" em 1 clique remove instantaneamente do
           mural e da caixa e grava registro imutável na trilha de auditoria.
    - Gamificação saudável: Termômetro Coletivo da Turma + selos sociais
      (Ponte de Empatia, Curador de Vídeos TED, Construtor de Vínculos), sem
      ranking individual competitivo.

--------------------------------------------------------------------------------
3. IDENTIDADE VISUAL & DIRETRIZES DE UX
--------------------------------------------------------------------------------
- Paleta das 5 Pétalas IFT:
    Turquesa #00B4D8 | Verde #48BB78 | Amarelo/Âmbar #F59E0B |
    Laranja Dourado #FEA917 | Magenta #E83E8C
- Superfícies claras editoriais (#FFFDF8 / #FFFFFF) com tipografia serif
  (Playfair Display / Lora) nos títulos e sans limpa (Plus Jakarta Sans / Inter)
  no corpo. Contraste mínimo WCAG AA (4.5:1).
- Vitrine Dupla Alternada na landing: alterna suavemente entre o Diplominha ao
  Vivo e uma Mini Roleta 3D girando com ponteiro direcional para despertar
  curiosidade imediata.
- Modal "Como Funciona": narração PT-BR com auto-play ao abrir pelo clique do
  usuário (tratando bloqueio de autoplay sem erros) e Passo 03 destacado com
  mini roleta girando + seta "Clique para girar ->".

--------------------------------------------------------------------------------
4. CHECKLIST DE TESTES AUTOMATIZADOS (node:test)
--------------------------------------------------------------------------------
[x] 5 fatias válidas da roleta, 3 níveis e 4+ estudos científicos reais.
[x] Convergência matemática exata de computeSpinTargetAngle -> resolveWheelSliceFromAngle.
[x] Formatação ao vivo do nome no Diplominha (trim, cap 64 chars, placeholder).
[x] Recomendação adaptativa PERMA+V priorizando dimensão mais vulnerável.
[x] Duplo Consentimento LGPD Art. 14: bloqueio absoluto de exibição pública sem
    ambas as autorizações + filtro anti-bullying + 1-clique ocultar/reportar.
[x] Regras Firestore (Eight Pillars): allowlist de chaves, isValidId, limites
    de string, isolamento de PII em leads e validação de autoria em kudos.

================================================================================
FIM DO BLUEPRINT · INSTITUTO FELICIDADE PARA TODOS
================================================================================
`;
}

export function downloadAiBlueprintTxt(): void {
  if (typeof window === "undefined") return;
  const content = buildProvinhaAlegriaAiBlueprintTxt();
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = AI_BLUEPRINT_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
