import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const TRAVELER_FAQS: FaqItem[] = [
  {
    id: 'payment-split',
    question: 'Do I pay DirectStay NE or the hotel directly?',
    answer:
      'You pay a verified 25% UPI advance online to lock your room and receive an instant booking voucher with a 5% or 18% GST breakdown. The remaining 75% is settled directly at the property reception on check-in via UPI, card, or cash.',
  },
  {
    id: 'weather-shift',
    question: 'What happens if a landslide or NH-10 / NH-29 roadblock delays my trip?',
    answer:
      'Every stay lists its weather reschedule policy upfront and connects you directly to the host on WhatsApp. Verified highway closures qualify for free date rescheduling or advance credit.',
  },
  {
    id: 'host-verification',
    question: 'How do I know these homestays and hotels are verified?',
    answer:
      'Each property on DirectStay NE is vetted with proprietor contact verification, published tariff transparency, and synchronized front-desk room calendars before its micro-site goes live.',
  },
  {
    id: 'ota-price-gap',
    question: 'Why are MakeMyTrip and Airbnb rates ₹500–₹1,200/night higher for the same room?',
    answer:
      'Under India’s 5% no-ITC GST rule for rooms up to ₹7,500, OTAs charge ~20% commission plus 18% GST on that commission (23.6% effective drain), and Airbnb charges a 15.5% host-only fee. DirectStay charges 0% booking commission.',
  },
];

export function TravelerFaqSection() {
  const [openId, setOpenId] = useState<string | null>(TRAVELER_FAQS[0].id);

  return (
    <section id="faq" className="scroll-mt-20 bg-[#F5F1E8] py-16 text-[#121211] md:py-24">
      <div className="mx-auto max-w-[900px] px-5 md:px-6">
        <div data-gsap-reveal className="mb-10 flex flex-col gap-2">
          <span className="text-xs font-medium tracking-[0.04em] text-[#8E734E]">
            05 · Hill-travel FAQ
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#121211] md:text-[40px] md:leading-[1.12]">
            Practical Answers Before You Book.
          </h2>
        </div>

        <div data-gsap-reveal className="divide-y divide-[#D4CEC3] border-y border-[#D4CEC3]">
          {TRAVELER_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121211]"
                >
                  <span className="text-base font-medium text-[#121211]">{item.question}</span>
                  <span className="shrink-0 text-[#121211]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen ? (
                  <div
                    id={panelId}
                    className="pt-2 pb-1 text-sm leading-relaxed text-[#2A2E2B]"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
