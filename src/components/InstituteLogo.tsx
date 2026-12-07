import { INSTITUTE_BRAND } from "@/lib/perma-assessment";

interface InstituteLogoProps {
  /**
   * - "auto": renders dark-text high-res full logo on Light (Sol) mode and light-text horizontal logo on Dark (Lua) mode
   * - "light": forces dark-text high-res full logo (for white/light containers)
   * - "dark": forces light-text horizontal logo (for dark slate/emerald containers)
   */
  variant?: "auto" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const HEIGHT_CLASS: Record<NonNullable<InstituteLogoProps["size"]>, string> = {
  sm: "h-8 sm:h-9",
  md: "h-9 sm:h-10",
  lg: "h-11 sm:h-12",
};

export default function InstituteLogo({
  variant = "auto",
  size = "md",
  className = "",
}: InstituteLogoProps) {
  const hClass = HEIGHT_CLASS[size];

  if (variant === "light") {
    return (
      <img
        src={INSTITUTE_BRAND.logoFullLocal}
        alt={INSTITUTE_BRAND.name}
        referrerPolicy="no-referrer"
        className={`${hClass} w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === "dark") {
    return (
      <img
        src={INSTITUTE_BRAND.logoHorizontalLocal}
        alt={INSTITUTE_BRAND.name}
        referrerPolicy="no-referrer"
        className={`${hClass} w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={INSTITUTE_BRAND.logoFullLocal}
        alt={INSTITUTE_BRAND.name}
        referrerPolicy="no-referrer"
        className={`${hClass} w-auto object-contain select-none dark:hidden`}
      />
      <img
        src={INSTITUTE_BRAND.logoHorizontalLocal}
        alt={INSTITUTE_BRAND.name}
        referrerPolicy="no-referrer"
        className={`${hClass} w-auto object-contain select-none hidden dark:block`}
      />
    </span>
  );
}
