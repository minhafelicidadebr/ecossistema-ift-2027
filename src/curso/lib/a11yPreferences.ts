import {
  getVerifiedFirebaseUid,
  saveCloudAccessibilityPrefs,
} from "@/lib/firebase/cloudRepository";

export interface A11yPreferences {
  textScale: 100 | 112 | 125;
  wideSpacing: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  focusReading: boolean;
  speechRate: 0.9 | 1 | 1.2;
}

export const A11Y_STORAGE_KEY = "mf_a11y_prefs_v1";
export const A11Y_CHANGE_EVENT = "mf:a11y-prefs-changed";

export const DEFAULT_A11Y_PREFS: A11yPreferences = {
  textScale: 100,
  wideSpacing: false,
  highContrast: false,
  reducedMotion: false,
  focusReading: false,
  speechRate: 1,
};

export function loadA11yPreferences(): A11yPreferences {
  if (typeof window === "undefined") return DEFAULT_A11Y_PREFS;
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_PREFS;
    const parsed = JSON.parse(raw) as Partial<A11yPreferences>;
    return {
      textScale:
        parsed.textScale === 112 || parsed.textScale === 125 ? parsed.textScale : 100,
      wideSpacing: Boolean(parsed.wideSpacing),
      highContrast: Boolean(parsed.highContrast),
      reducedMotion: Boolean(parsed.reducedMotion),
      focusReading: Boolean(parsed.focusReading),
      speechRate:
        parsed.speechRate === 0.9 || parsed.speechRate === 1.2 ? parsed.speechRate : 1,
    };
  } catch {
    return DEFAULT_A11Y_PREFS;
  }
}

export function applyA11yPreferencesToDom(prefs: A11yPreferences) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-a11y-scale", String(prefs.textScale));
  root.setAttribute("data-a11y-spacing", prefs.wideSpacing ? "wide" : "normal");
  root.setAttribute("data-a11y-contrast", prefs.highContrast ? "high" : "normal");
  root.setAttribute("data-a11y-motion", prefs.reducedMotion ? "reduced" : "normal");
}

export function persistA11yPreferences(prefs: A11yPreferences) {
  applyA11yPreferencesToDom(prefs);
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors cleanly
  }
  window.dispatchEvent(new CustomEvent<A11yPreferences>(A11Y_CHANGE_EVENT, { detail: prefs }));

  const cloudUid = getVerifiedFirebaseUid();
  if (cloudUid) {
    void saveCloudAccessibilityPrefs(cloudUid, prefs).catch(() => {});
  }
}
