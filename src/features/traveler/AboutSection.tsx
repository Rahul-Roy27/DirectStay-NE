export function AboutSection() {
  const highlights = [
    {
      metric: '8',
      label: 'Northeast States',
      detail:
        'Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim & Tripura.',
    },
    {
      metric: '0%',
      label: 'Host Booking Commission',
      detail:
        'Properties keep 100% of their room tariff instead of losing 15.5%–23.6% to third-party booking apps (OTAs).',
    },
    {
      metric: '25%',
      label: 'Verified UPI Lock',
      detail:
        'Escrow-grade gateway advance replaces risky personal-UPI transfers, with 75% paid at check-in.',
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[rgba(197,164,109,0.2)] bg-[#121211] py-16 text-[#F5F1E8] md:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div data-gsap-reveal className="flex flex-col gap-5 lg:col-span-7">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C5A46D]">
            06 • ABOUT DIRECTSTAY NE
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#F5F1E8] md:text-[40px] md:leading-[1.12]">
            Built for Northeast India’s Independent Hill Hospitality.
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#D4CEC3] md:text-base">
            Our vision is a direct-booking network where independent hotels, heritage homestays,
            and eco-lodges across Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland,
            Sikkim, and Tripura own their guest relationships without middlemen.
          </p>
          <p className="text-[15px] leading-[1.65] text-[#D4CEC3] md:text-base">
            Our mission is to eliminate the 15.5%–23.6% booking-app commission leak and the uncertainty
            of unverified personal-UPI transfers. Travelers book at genuine host rates with a 25%
            verified UPI lock, while hosts run check-ins, iCal sync, and GST billing on a flat
            monthly SaaS plan.
          </p>
        </div>

        <div data-gsap-reveal className="flex flex-col gap-4 lg:col-span-5">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-[4px] border border-[#C5A46D]/20 bg-[#1A1A18] p-5"
            >
              <span className="min-w-[60px] font-display text-3xl font-semibold text-[#C5A46D] tabular-nums">
                {item.metric}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-sans text-sm font-semibold text-[#F5F1E8]">{item.label}</h3>
                <p className="text-xs leading-relaxed text-[#D4CEC3]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
