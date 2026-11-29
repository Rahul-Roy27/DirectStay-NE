import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../../utils/scroll';
import { Footer } from './Footer';
import { UnifiedNavbar } from './UnifiedNavbar';

interface AppShellProps {
  children: ReactNode;
}

let isFirstPageLoad = true;
if (typeof window !== 'undefined') {
  window.setTimeout(() => {
    isFirstPageLoad = false;
  }, 150);
}

export function AppShell({ children }: AppShellProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (isFirstPageLoad || !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      scrollToSection(targetId, 64);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#121211] text-[#F5F1E8]">
      <UnifiedNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
