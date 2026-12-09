/**
 * 5-Petal Brand Color Grammar for the 5 Modules of every Axis (Axes 1–7).
 * Uses the 5 official Instituto Felicidade para Todos petals with WCAG AA contrast pairings.
 */
export interface ModulePetalStyle {
  index: number;
  label: string;
  name: string;
  hex: string;
  inkClass: string;
  softBgClass: string;
  activeBgClass: string;
  borderClass: string;
  barHex: string;
  buttonTextHex: string;
}

export const AXIS_MODULE_PETALS: readonly ModulePetalStyle[] = [
  {
    index: 0,
    label: "01",
    name: "Âmbar Solar",
    hex: "#FEA917",
    inkClass: "text-[#9A5B00] dark:text-[#FFD075]",
    softBgClass: "bg-[#FEA917]/10 dark:bg-[#FEA917]/15",
    activeBgClass: "bg-[#FEA917] text-[#111827]",
    borderClass: "border-[#FEA917]/40 dark:border-[#FEA917]/35",
    barHex: "#FEA917",
    buttonTextHex: "#111827",
  },
  {
    index: 1,
    label: "02",
    name: "Ciano Oceano",
    hex: "#00C2CB",
    inkClass: "text-[#00767D] dark:text-[#5CE8F0]",
    softBgClass: "bg-[#00C2CB]/10 dark:bg-[#00C2CB]/15",
    activeBgClass: "bg-[#00C2CB] text-[#08151E]",
    borderClass: "border-[#00C2CB]/40 dark:border-[#00C2CB]/35",
    barHex: "#00C2CB",
    buttonTextHex: "#08151E",
  },
  {
    index: 2,
    label: "03",
    name: "Magenta Vital",
    hex: "#D71765",
    inkClass: "text-[#AE1252] dark:text-[#FF7EB3]",
    softBgClass: "bg-[#D71765]/10 dark:bg-[#D71765]/15",
    activeBgClass: "bg-[#D71765] text-white",
    borderClass: "border-[#D71765]/35 dark:border-[#D71765]/35",
    barHex: "#D71765",
    buttonTextHex: "#FFFFFF",
  },
  {
    index: 3,
    label: "04",
    name: "Verde Florescer",
    hex: "#4EAD2B",
    inkClass: "text-[#2D7315] dark:text-[#82E45F]",
    softBgClass: "bg-[#4EAD2B]/10 dark:bg-[#4EAD2B]/15",
    activeBgClass: "bg-[#4EAD2B] text-white",
    borderClass: "border-[#4EAD2B]/35 dark:border-[#4EAD2B]/35",
    barHex: "#4EAD2B",
    buttonTextHex: "#FFFFFF",
  },
  {
    index: 4,
    label: "05",
    name: "Ouro Sol",
    hex: "#FFBD0C",
    inkClass: "text-[#8A5E00] dark:text-[#FFE07A]",
    softBgClass: "bg-[#FFBD0C]/15 dark:bg-[#FFBD0C]/15",
    activeBgClass: "bg-[#FFBD0C] text-[#111827]",
    borderClass: "border-[#FFBD0C]/45 dark:border-[#FFBD0C]/35",
    barHex: "#FFBD0C",
    buttonTextHex: "#111827",
  },
] as const;

export function getModulePetal(moduleIndex: number): ModulePetalStyle {
  return AXIS_MODULE_PETALS[moduleIndex % AXIS_MODULE_PETALS.length];
}
