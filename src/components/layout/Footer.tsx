import { Link } from 'react-router-dom';
import { DneMonogram } from '../ui/BrandLogos';

export function Footer() {
  return (
    <footer className="border-t border-[rgba(197,164,109,0.24)] bg-[#121211] py-12 text-[#F5F1E8]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link to="/" className="flex items-center gap-3 rounded-[2px] py-1">
            <DneMonogram size={28} />
            <span className="font-display text-[18px] font-semibold uppercase tracking-[2.5px] text-[#F5F1E8]">
              DIRECTSTAY NE
            </span>
          </Link>

          <p className="text-sm text-[#D4CEC3]">
            Nagaland • Sikkim • Meghalaya • Arunachal Pradesh • Assam
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D4CEC3]"
        >
          <Link to="/" className="min-h-[44px] inline-flex items-center hover:text-[#C5A46D] transition-colors duration-200">
            Explore Stays
          </Link>
          <Link to="/hosts" className="min-h-[44px] inline-flex items-center hover:text-[#C5A46D] transition-colors duration-200">
            For Stays (0% Fee)
          </Link>
          <Link to="/onboard" className="min-h-[44px] inline-flex items-center hover:text-[#C5A46D] transition-colors duration-200">
            60-Second Host Setup
          </Link>
          <Link to="/dashboard" className="min-h-[44px] inline-flex items-center hover:text-[#C5A46D] transition-colors duration-200">
            Front-Desk PMS Demo
          </Link>
          <Link to="/pass/DNE-KHM-1042" className="min-h-[44px] inline-flex items-center hover:text-[#C5A46D] transition-colors duration-200">
            Sample Guest Pass
          </Link>
        </nav>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(197,164,109,0.16)] pt-6 text-xs text-[#8C857B] sm:flex-row sm:items-center md:text-sm">
          <span>© 2026 DirectStay NE. Verified Direct Hospitality.</span>
          <span>DPDP Act 2023 Ready · Verified Gateway UPI · 0% Traveler Booking Fee</span>
        </div>
      </div>
    </footer>
  );
}
