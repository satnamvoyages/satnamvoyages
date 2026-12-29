'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Currency } from '@/lib/types';
import { InquiryModal } from './InquiryModal';
import { QuoteReminder } from './QuoteReminder';

interface AppContextValue {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  openInquiry: (packageTitle?: string) => void;
  /** True once the visitor has opened the quote pop-up, so we stop reminding them. */
  inquiryUsed: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within <Providers>');
  }
  return ctx;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPackageTitle, setInquiryPackageTitle] = useState<string | undefined>(undefined);

  const [inquiryUsed, setInquiryUsed] = useState(false);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const openInquiry = useCallback((packageTitle?: string) => {
    setInquiryPackageTitle(packageTitle);
    setInquiryOpen(true);
    setInquiryUsed(true);
  }, []);

  const value = useMemo(
    () => ({ currency, setCurrency, openInquiry, inquiryUsed }),
    [currency, openInquiry, inquiryUsed]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={closeInquiry}
        prefilledPackageTitle={inquiryPackageTitle}
      />
      <QuoteReminder />
    </AppContext.Provider>
  );
}
