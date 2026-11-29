import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Share2, Star } from 'lucide-react';
import { ResilientImage } from '../../components/ui/ResilientImage';
import type { Stay } from '../../types/stay';

interface StayMicrositeHeaderProps {
  stay: Stay;
}

export function StayMicrositeHeader({ stay }: StayMicrositeHeaderProps) {
  const [toastVisible, setToastVisible] = useState(false);

  const handleShareLink = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2400);
  };

  const images = stay.galleryImages.length > 0 ? stay.galleryImages : [stay.heroImage];
  const mainImage = images[0] ?? stay.heroImage;
  const sideImages = images.slice(1, 3);

  return (
    <>
      {toastVisible ? (
        <div
          role="status"
          className="fixed top-20 right-5 z-50 rounded-[4px] border border-[#C5A46D] bg-[#121211] px-4 py-2.5 text-xs font-medium text-[#F5F1E8]"
        >
          Link copied to clipboard
        </div>
      ) : null}

      {/* Top Utility Bar */}
      <div className="border-b border-[rgba(197,164,109,0.2)] bg-[#121211]">
        <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-between gap-3 px-4 md:px-6">
          <Link
            to="/#stays"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D4CEC3] transition-colors duration-200 hover:text-[#C5A46D]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to stays</span>
          </Link>

          <div className="hidden items-center gap-2 rounded-[2px] border border-[#C5A46D]/25 bg-[#1A1A18] px-3 py-1.5 sm:inline-flex">
            <span className="h-2 w-2 rounded-[999px] bg-[#2F6F5E]" aria-hidden="true" />
            <span className="text-xs text-[#F5F1E8] tabular-nums">
              directstay.in/{stay.slug}
            </span>
            <span className="text-xs font-medium text-[#C5A46D]">· Verified Direct Host</span>
          </div>

          <button
            type="button"
            onClick={handleShareLink}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C5A46D]/30 px-3.5 text-xs font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D]"
          >
            <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Editorial Header & Photo Gallery */}
      <section className="overflow-hidden border-b border-[rgba(197,164,109,0.2)] bg-[#121211] py-6 text-[#F5F1E8] md:py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-4 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4CEC3]">
                <span className="font-medium text-[#C5A46D]">
                  {stay.destination}, {stay.state}
                </span>
                <span className="text-[#8C857B]">·</span>
                <span>Hosted by {stay.hostName}</span>
              </div>
              <h1 className="font-display text-[30px] leading-[1.12] font-semibold text-[#F5F1E8] md:text-[40px] md:leading-[1.1]">
                {stay.name}
              </h1>
              <p className="max-w-2xl text-sm text-[#D4CEC3]">{stay.tagline}</p>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#C5A46D]">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span className="font-medium tabular-nums">{stay.rating}</span>
                  <span className="text-[#D4CEC3]">({stay.reviewCount} reviews)</span>
                </span>
                <span className="text-[#8C857B]">·</span>
                <span className="text-[#D4CEC3] tabular-nums">{stay.elevationMeters}m elevation</span>
                <span className="text-[#8C857B]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#58A992]">
                  <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-medium">Verified since {stay.verifiedSince}</span>
                </span>
              </div>
            </div>

            <span className="self-start rounded-[2px] border border-[#2F6F5E] bg-[#2F6F5E]/20 px-3 py-1.5 text-xs font-medium text-[#F5F1E8] whitespace-nowrap md:self-auto">
              0% OTA markup · Direct rate
            </span>
          </div>

          {/* Photo Grid */}
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto md:grid md:grid-cols-12 md:grid-rows-[320px] md:overflow-hidden lg:grid-rows-[360px]">
            <div
              className={`aspect-[16/10] w-[85vw] shrink-0 snap-start overflow-hidden rounded-[4px] border border-[#C5A46D]/20 bg-[#2A2E2B] md:aspect-auto md:h-full md:min-h-0 md:w-auto ${
                sideImages.length > 0 ? 'md:col-span-8' : 'md:col-span-12'
              }`}
            >
              <ResilientImage
                src={mainImage}
                alt={`${stay.name} main view`}
                className="h-full w-full rounded-[4px] object-cover"
              />
            </div>
            {sideImages.length > 0 ? (
              <div className="flex shrink-0 gap-3 md:col-span-4 md:h-full md:min-h-0 md:flex-col">
                {sideImages.map((img, idx) => (
                  <div
                    key={img}
                    className="aspect-[16/10] w-[70vw] shrink-0 flex-1 snap-start overflow-hidden rounded-[4px] border border-[#C5A46D]/20 bg-[#2A2E2B] md:aspect-auto md:min-h-0 md:w-auto"
                  >
                    <ResilientImage
                      src={img}
                      alt={`${stay.name} gallery ${idx + 2}`}
                      className="h-full w-full rounded-[4px] object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
