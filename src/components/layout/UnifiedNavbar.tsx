import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { DirectStayCrest } from '../ui/BrandLogos';
import { MobileNavDrawer, type NavItem } from './MobileNavDrawer';

const TRAVELER_NAV_ITEMS: NavItem[] = [
  { label: 'Why Direct', to: '/#why-direct' },
  { label: 'Explore Stays', to: '/#stays' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Guest Pass', to: '/#guest-pass' },
];

const HOST_NAV_ITEMS: NavItem[] = [
  { label: 'OTA Calculator', to: '/hosts#calculator' },
  { label: 'PMS Stage', to: '/hosts#pms-stage' },
  { label: 'Pricing', to: '/hosts#pricing' },
  { label: 'Demo PMS', to: '/dashboard' },
];

const HOST_ROUTE_PREFIXES = ['/hosts', '/onboard', '/dashboard'];

export function UnifiedNavbar() {
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const isHostMode = HOST_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const navItems = isHostMode ? HOST_NAV_ITEMS : TRAVELER_NAV_ITEMS;

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    window.requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-14 border-b border-[rgba(197,164,109,0.24)] bg-[#121211] md:h-16">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-2 px-3 sm:px-4 md:px-6">
          {/* Left: Crest + Wordmark */}
          <Link
            to={isHostMode ? '/hosts' : '/'}
            aria-label="DirectStay NE Home"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2.5 rounded-[2px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:justify-start"
          >
            <DirectStayCrest size={26} />
            <span className="hidden font-display text-[18px] font-semibold uppercase tracking-[2.5px] text-[#F5F1E8] whitespace-nowrap sm:inline">
              DIRECTSTAY NE
            </span>
          </Link>

          {/* Center: Mode Switcher Pill */}
          <nav
            aria-label="Platform Mode"
            className="inline-flex min-w-0 items-center rounded-[999px] border border-[rgba(197,164,109,0.3)] bg-[#1A1A18] p-0.5"
          >
            <Link
              to="/"
              className={`inline-flex min-h-[44px] items-center rounded-[999px] px-2.5 text-[11px] whitespace-nowrap transition-colors duration-200 sm:px-3.5 sm:text-xs md:px-4 md:text-sm ${
                !isHostMode
                  ? 'bg-[#C5A46D] font-semibold text-[#121211]'
                  : 'font-medium text-[#D4CEC3] hover:text-[#F5F1E8]'
              }`}
            >
              For Travelers
            </Link>
            <Link
              to="/hosts"
              className={`inline-flex min-h-[44px] items-center rounded-[999px] px-2.5 text-[11px] whitespace-nowrap tabular-nums transition-colors duration-200 sm:px-3.5 sm:text-xs md:px-4 md:text-sm ${
                isHostMode
                  ? 'bg-[#C5A46D] font-semibold text-[#121211]'
                  : 'font-medium text-[#D4CEC3] hover:text-[#F5F1E8]'
              }`}
            >
              For Stays (0% Fee)
            </Link>
          </nav>

          {/* Right: Track Nav Links + CTA / Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-4">
            <nav
              aria-label={isHostMode ? 'Host Navigation' : 'Traveler Navigation'}
              className="hidden items-center gap-6 lg:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm font-medium text-[#D4CEC3] whitespace-nowrap transition-colors duration-200 hover:text-[#C5A46D]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              to={isHostMode ? '/onboard' : '/#stays'}
              className="hidden min-h-[44px] items-center justify-center rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] whitespace-nowrap transition-colors duration-200 hover:bg-[#D4B682] md:inline-flex"
            >
              {isHostMode ? 'Launch in 60s' : 'Find a Stay'}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[rgba(197,164,109,0.28)] text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={drawerOpen}
        isHostMode={isHostMode}
        navItems={navItems}
        onClose={handleCloseDrawer}
      />
    </>
  );
}
