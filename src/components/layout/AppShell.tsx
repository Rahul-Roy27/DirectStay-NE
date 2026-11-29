import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../../utils/scroll';
import { Footer } from './Footer';
import { UnifiedNavbar } from './UnifiedNavbar';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const frame = window.requestAnimationFrame(() => {
        scrollToSection(targetId, 64);
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#121211] text-[#F5F1E8]">
      <UnifiedNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
