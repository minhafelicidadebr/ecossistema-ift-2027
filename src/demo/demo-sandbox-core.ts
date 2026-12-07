import { createContext, useContext } from "react";

// Digest SHA-256 com salt de domínio para liberar exclusivamente a vitrine fictícia
// (nenhuma credencial de produção ou senha em texto puro no bundle).
const SANDBOX_SALT = "mf-demo-sandbox-v1:";
const SANDBOX_KEY_DIGEST =
  "cbdb9d8dde3284b7160f7c22f7919dba83dc478c9ee3459c39bb429ded092966";

// Implementação pura de fallback SHA-256 (FIPS 180-4) para ambientes sem SubtleCrypto
function sha256FallbackHex(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));

  const maxWord = Math.pow(2, 32);
  let result = "";
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let padded = ascii + "\x80";
  while ((padded.length % 64) - 56) padded += "\x00";
  for (let i = 0; i < padded.length; i++) {
    const j = padded.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];

      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }

    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

export async function verifySandboxAccessKey(rawInput: string): Promise<boolean> {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) return false;
  const payload = `${SANDBOX_SALT}${normalized}`;

  if (typeof crypto !== "undefined" && crypto.subtle) {
    try {
      const bytes = new TextEncoder().encode(payload);
      const digestBuffer = await crypto.subtle.digest("SHA-256", bytes);
      const hex = Array.from(new Uint8Array(digestBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      return hex === SANDBOX_KEY_DIGEST;
    } catch {
      // Fall through to pure-JS SHA-256
    }
  }
  return sha256FallbackHex(payload) === SANDBOX_KEY_DIGEST;
}

export interface DemoSandboxContextValue {
  unlocked: boolean;
  gateModalOpen: boolean;
  openGateModal: () => void;
  closeGateModal: () => void;
  unlockWithKey: (input: string) => Promise<boolean>;
  lockSandbox: () => void;
}

export const DemoSandboxContext = createContext<DemoSandboxContextValue | null>(null);

export function useDemoSandbox(): DemoSandboxContextValue {
  const ctx = useContext(DemoSandboxContext);
  if (!ctx) {
    throw new Error("useDemoSandbox deve ser usado dentro de DemoSandboxProvider");
  }
  return ctx;
}

export function useOptionalDemoSandbox(): DemoSandboxContextValue | null {
  return useContext(DemoSandboxContext);
}
