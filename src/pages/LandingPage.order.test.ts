import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Trava a ordem das seções da página principal. Se uma sincronização com o
// AI Studio misturar versões do arquivo, este teste falha antes do merge.
const source = readFileSync(path.resolve(__dirname, "LandingPage.tsx"), "utf8");
const body = source.slice(source.indexOf("export default function LandingPage"));

const ORDERED_MARKERS = [
  "<HeroCinemaVideoBand",
  "VERIFIED_FPT_PROOF_METRICS.map",
  "<FrequencyShiftCarouselSection",
  "<AccordionPhoneCarouselShowcase",
  'id="escolher-caminho"',
  "<ProjectsShowcaseSection",
  "<FTLabSection",
  "<PartnersLogoMarquee",
  "<SubtleInstituteServices",
  "<Footer",
];

describe("LandingPage: ordem das seções", () => {
  it("renderiza cada seção uma única vez", () => {
    for (const marker of ORDERED_MARKERS) {
      expect(body.split(marker).length - 1, marker).toBe(1);
    }
  });

  it("segue a ordem oficial do AI Studio", () => {
    const positions = ORDERED_MARKERS.map((marker) => body.indexOf(marker));
    const sorted = [...positions].sort((a, b) => a - b);
    expect(positions).toEqual(sorted);
  });

  it("não traz de volta a home antiga (vídeo interativo e faixa dupla no topo)", () => {
    const imports = source.split("\n").filter((line) => line.startsWith("import"));
    expect(imports.join("\n")).not.toMatch(/HeroSolarShowcase|WarmDualKineticTicker/);
    expect(body).not.toMatch(/<HeroSolarShowcase|<WarmDualKineticTicker/);
  });
});
