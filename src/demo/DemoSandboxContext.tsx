import { useCallback, useMemo, useState, type ReactNode } from "react";
import { DemoSandboxContext, verifySandboxAccessKey } from "./demo-sandbox-core";

export function DemoSandboxProvider({ children }: { children: ReactNode }) {
  // Sessão efêmera apenas em memória React — zero persistência de segredo ou token em storage
  const [unlocked, setUnlocked] = useState(false);
  const [gateModalOpen, setGateModalOpen] = useState(false);

  const openGateModal = useCallback(() => setGateModalOpen(true), []);
  const closeGateModal = useCallback(() => setGateModalOpen(false), []);

  const unlockWithKey = useCallback(async (input: string) => {
    const valid = await verifySandboxAccessKey(input);
    if (valid) {
      setUnlocked(true);
      setGateModalOpen(false);
    }
    return valid;
  }, []);

  const lockSandbox = useCallback(() => {
    setUnlocked(false);
  }, []);

  const value = useMemo(
    () => ({
      unlocked,
      gateModalOpen,
      openGateModal,
      closeGateModal,
      unlockWithKey,
      lockSandbox,
    }),
    [unlocked, gateModalOpen, openGateModal, closeGateModal, unlockWithKey, lockSandbox],
  );

  return (
    <DemoSandboxContext.Provider value={value}>
      {children}
    </DemoSandboxContext.Provider>
  );
}
