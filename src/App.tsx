import { BrowserRouter } from 'react-router-dom';
import { DirectStayCrest, DneMonogram } from './components/ui/BrandLogos';
import { ResilientImage } from './components/ui/ResilientImage';
import { STATE_PERMIT_GUIDES } from './data/permits';
import { getAllStays, getBookings } from './store/bookingStore';
import { formatINR, getGstRate } from './utils/format';

function FoundationCheck() {
  const stays = getAllStays();
  const bookings = getBookings();
  const permitStates = Object.keys(STATE_PERMIT_GUIDES).length;

  return (
    <main className="min-h-screen bg-[#121211] text-[#F5F1E8] px-6 py-12 flex items-center justify-center">
      <section className="w-full max-w-2xl rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#1A1A18] p-8">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(197,164,109,0.24)] pb-6">
          <div className="flex items-center gap-3">
            <DirectStayCrest size={36} />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C5A46D]">
                Ticket T-00 Verified
              </p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F1E8]">
                DirectStay NE — Foundation Ready
              </h1>
            </div>
          </div>
          <DneMonogram size={32} />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#D4CEC3]">
          {stays.length} Stays &amp; BookingStore Loaded ({bookings.length} seeded reservations,{' '}
          {permitStates} state permit checklists).
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[2px] border border-[rgba(197,164,109,0.24)] bg-[#121211] p-4">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#8C857B]">Seeded Stays</p>
            <p className="mt-1 text-2xl font-semibold text-[#F5F1E8] tabular-nums">
              {stays.length}
            </p>
          </div>
          <div className="rounded-[2px] border border-[rgba(197,164,109,0.24)] bg-[#121211] p-4">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#8C857B]">
              BookingStore Rows
            </p>
            <p className="mt-1 text-2xl font-semibold text-[#2F6F5E] tabular-nums">
              {bookings.length}
            </p>
          </div>
          <div className="rounded-[2px] border border-[rgba(197,164,109,0.24)] bg-[#121211] p-4">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#8C857B]">
              Sample Tariff ({getGstRate(3600)}% GST)
            </p>
            <p className="mt-1 text-2xl font-semibold text-[#C5A46D] tabular-nums">
              {formatINR(3600)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4 rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#121211] p-4">
          <ResilientImage
            src={stays[0]?.heroImage ?? ''}
            alt={stays[0]?.name ?? 'DirectStay NE preview'}
            fallbackLabel="Media Ready"
            className="h-16 w-24 shrink-0 rounded-[2px] object-cover"
          />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#C5A46D]">{stays[0]?.destination}</p>
            <p className="truncate font-display text-lg font-semibold text-[#F5F1E8]">
              {stays[0]?.name}
            </p>
            <p className="text-xs text-[#8C857B]">
              Fallback &lt;ResilientImage /&gt; verified · Ready for Ticket T-01
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <FoundationCheck />
    </BrowserRouter>
  );
}

export default App;
