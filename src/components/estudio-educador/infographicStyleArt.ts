import type { InfographicVisualStyleId } from "@/lib/estudio-educador/infographicStylePresets";

import minimalistaArt from "@/assets/images/style_minimalista_editorial_1796653427663.jpg";
import argilaArt from "@/assets/images/style_argila_3d_1796653429773.jpg";
import aquarelaArt from "@/assets/images/style_aquarela_ilustrada_1796653426715.jpg";
import cadernoArt from "@/assets/images/style_caderno_esboco_1796653428241.jpg";
import isometricoArt from "@/assets/images/style_isometrico_moderno_1796653442703.jpg";
import revistaArt from "@/assets/images/style_revista_cientifica_1796653438747.jpg";

export const INFOGRAPHIC_STYLE_ART: Record<InfographicVisualStyleId, string> = {
  minimalista: minimalistaArt,
  argila_3d: argilaArt,
  aquarela: aquarelaArt,
  caderno_esboco: cadernoArt,
  isometrico: isometricoArt,
  revista_cientifica: revistaArt,
};
