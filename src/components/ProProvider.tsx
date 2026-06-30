'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { checkAndFireDailyReminder } from '@/lib/jumble/daily-reminder';
import { readProStatus, writeProStatus } from '@/lib/jumble/pro';

interface ProContextValue {
  isPro: boolean;
  enableProDemo: () => void;
  disablePro: () => void;
}

const ProContext = createContext<ProContextValue | null>(null);

export function ProProvider({ children }: { children: ReactNode }) {
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    setIsPro(readProStatus());
  }, []);

  useEffect(() => {
    checkAndFireDailyReminder(isPro);
  }, [isPro]);

  const enableProDemo = useCallback(() => {
    writeProStatus(true);
    setIsPro(true);
  }, []);

  const disablePro = useCallback(() => {
    writeProStatus(false);
    setIsPro(false);
  }, []);

  const value = useMemo(
    () => ({ isPro, enableProDemo, disablePro }),
    [isPro, enableProDemo, disablePro],
  );

  return <ProContext.Provider value={value}>{children}</ProContext.Provider>;
}

export function usePro(): ProContextValue {
  const context = useContext(ProContext);
  if (!context) {
    throw new Error('usePro must be used within ProProvider');
  }
  return context;
}
