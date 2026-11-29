const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Compare & ask the host directly',
    body: 'See the property’s real room rate beside typical booking app rates. Message the owner directly on WhatsApp about room heaters, parking, road conditions, or early check-in—zero call centers.',
  },
  {
    number: '02',
    title: 'Lock safely with 25% verified UPI',
    body: 'Never wire full cash to an unknown personal number. Pay a verified 25% advance to lock your room and generate an instant voucher, then settle the 75% balance at check-in.',
  },
  {
    number: '03',
    title: 'Synced calendar & weather shift',
    body: 'Every direct reservation sits live alongside External Booking Calendars (iCal)—preventing double-bookings—and includes free date shifting during highway landslides.',
  },
];

export function SafeBookingSteps() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-[#D4CEC3] bg-[#F5F1E8] py-16 text-[#121211] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div data-gsap-reveal className="mb-10 flex max-w-2xl flex-col gap-3 md:mb-14">
          <span className="text-xs font-medium tracking-[0.04em] text-[#8E734E]">
            03 · Safe 3-step booking
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#121211] md:text-[40px] md:leading-[1.12]">
            Direct Pricing. Zero Personal-UPI Risk.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {BOOKING_STEPS.map((step) => (
            <div
              key={step.number}
              data-gsap-reveal
              className="flex flex-col gap-2.5 border-t border-[#D4CEC3] pt-5"
            >
              <span className="font-display text-[28px] font-semibold text-[#8E734E] tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#121211]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#2A2E2B]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
