import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface RouteStubProps {
  ticket: string;
  title: string;
  track: 'Traveler B2C' | 'Host B2B';
  description: string;
}

/**
 * Lightweight route placeholder used during T-01 Router verification
 * before Tickets T-02 through T-08 implement each dedicated page.
 */
export function RouteStub({ ticket, title, track, description }: RouteStubProps) {
  const params = useParams();
  const paramSummary = Object.entries(params)
    .map(([key, value]) => `${key}: ${value}`)
    .join(' · ');

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-16 md:px-6 md:py-24">
      <div className="rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#1A1A18] p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(197,164,109,0.18)] pb-4">
          <span className="rounded-[999px] bg-[#2F6F5E] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F1E8]">
            {track}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C5A46D] tabular-nums">
            Queued: {ticket}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-semibold text-[#F5F1E8] md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#D4CEC3] md:text-base">
          {description}
        </p>

        {paramSummary ? (
          <p className="mt-4 rounded-[2px] border border-[rgba(197,164,109,0.24)] bg-[#121211] px-3 py-2 text-xs text-[#C5A46D] tabular-nums">
            Active route parameter — {paramSummary}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682]"
          >
            <span>Traveler Home (/)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/hosts"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[rgba(197,164,109,0.35)] px-4 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D]"
          >
            <span>Host Platform (/hosts)</span>
          </Link>
          <Link
            to="/stay/crescent-kohima"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[rgba(197,164,109,0.35)] px-4 text-sm font-medium text-[#D4CEC3] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#F5F1E8]"
          >
            <span>Sample Micro-Site</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
