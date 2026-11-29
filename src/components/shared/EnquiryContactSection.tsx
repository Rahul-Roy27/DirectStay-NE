import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { NortheastState } from '../../types/stay';
import { SelectField, type SelectOption } from '../ui/SelectField';

type InquiryType =
  | 'Traveler — Booking Help'
  | 'Property Owner — List My Stay'
  | 'Partnership';

interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  state: NortheastState;
  message: string;
  createdAt: string;
}

const ENQUIRIES_STORAGE_KEY = 'directstay_enquiries_v1';

const INQUIRY_OPTIONS: SelectOption<InquiryType>[] = [
  { value: 'Traveler — Booking Help', label: 'Traveler — Booking Help' },
  { value: 'Property Owner — List My Stay', label: 'Property Owner — List My Stay' },
  { value: 'Partnership', label: 'Partnership' },
];

const STATE_OPTIONS: SelectOption<NortheastState>[] = [
  { value: 'Arunachal Pradesh', label: 'Arunachal Pradesh' },
  { value: 'Assam', label: 'Assam' },
  { value: 'Manipur', label: 'Manipur' },
  { value: 'Meghalaya', label: 'Meghalaya' },
  { value: 'Mizoram', label: 'Mizoram' },
  { value: 'Nagaland', label: 'Nagaland' },
  { value: 'Sikkim', label: 'Sikkim' },
  { value: 'Tripura', label: 'Tripura' },
];

function saveEnquiry(record: EnquiryRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as EnquiryRecord[]) : [];
    const next = Array.isArray(existing) ? [record, ...existing] : [record];
    window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function EnquiryContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Traveler — Booking Help');
  const [state, setState] = useState<NortheastState>('Nagaland');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedMessage) {
      setError('Please complete your name, email, WhatsApp/phone number, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const refId = `ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    saveEnquiry({
      id: refId,
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      inquiryType,
      state,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    });

    setError('');
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setInquiryType('Traveler — Booking Help');
    setState('Nagaland');
    setMessage('');
    setError('');
    setSubmittedRef(null);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-[#D4CEC3] bg-[#F5F1E8] py-16 text-[#121211] md:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 md:px-6 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div data-gsap-reveal className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8E734E]">
              07 • CONTACT &amp; ENQUIRIES
            </span>
            <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#121211] md:text-[40px] md:leading-[1.12]">
              Speak With Our Northeast Desk.
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#2A2E2B] md:text-base">
              Need help with an ILP circuit stay, a verified 25% UPI lock, or listing your
              property at 0% booking commission? Write to our regional team directly.
            </p>
          </div>

          <dl className="flex flex-col gap-4 rounded-[4px] border border-[#D4CEC3] bg-white p-5">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8C857B]">
                  Email
                </dt>
                <dd className="text-sm font-medium text-[#121211]">
                  <a
                    href="mailto:hello@directstay.in"
                    className="hover:text-[#8E734E] transition-colors"
                  >
                    hello@directstay.in
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#D4CEC3]/70 pt-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8C857B]">
                  WhatsApp Desk
                </dt>
                <dd className="text-sm font-medium text-[#121211] tabular-nums">
                  +91 98620 00000
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#D4CEC3]/70 pt-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8C857B]">
                  Coverage
                </dt>
                <dd className="text-sm font-medium text-[#121211]">
                  All 8 Northeast India States
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#D4CEC3]/70 pt-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8C857B]">
                  Support Hours
                </dt>
                <dd className="text-sm font-medium text-[#121211] tabular-nums">
                  Mon–Sat 9 AM – 7 PM IST
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div
          data-gsap-reveal
          className="rounded-[4px] border border-[#D4CEC3] bg-white p-5 md:p-7 lg:col-span-7"
        >
          {submittedRef ? (
            <div
              role="status"
              className="flex flex-col items-start gap-4 rounded-[4px] border border-[#2F6F5E]/35 bg-[#2F6F5E]/8 p-6"
            >
              <div className="flex items-center gap-2.5 text-[#2F6F5E]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                  Enquiry Logged
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#121211]">
                Thank you, {fullName.trim()}. Our regional desk has your request.
              </h3>
              <p className="text-sm leading-relaxed text-[#2A2E2B]">
                Reference ID:{' '}
                <span className="font-semibold text-[#121211] tabular-nums">{submittedRef}</span>.
                We typically reply within one business day for {state} ({inquiryType}).
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[#121211] bg-[#121211] px-5 text-sm font-semibold text-[#F5F1E8] transition-colors duration-200 hover:bg-[#2A2E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
                  >
                    Full Name <span className="text-[#C04A3E]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tenzing Bhutia"
                    className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-white px-3 text-base text-[#121211] placeholder:text-[#8C857B] focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
                  >
                    Email <span className="text-[#C04A3E]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.in"
                    className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-white px-3 text-base text-[#121211] placeholder:text-[#8C857B] focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
                  >
                    WhatsApp / Phone <span className="text-[#C04A3E]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98620 00000"
                    className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-white px-3 text-base text-[#121211] tabular-nums placeholder:text-[#8C857B] focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                  />
                </div>

                <SelectField
                  id="enquiry-type"
                  label="Inquiry Type"
                  value={inquiryType}
                  options={INQUIRY_OPTIONS}
                  onChange={setInquiryType}
                />
              </div>

              <SelectField
                id="enquiry-state"
                label="Northeast State"
                value={state}
                options={STATE_OPTIONS}
                onChange={setState}
              />

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
                >
                  Message <span className="text-[#C04A3E]">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your travel dates, property name, or partnership details..."
                  className="min-h-[104px] w-full rounded-[2px] border border-[#121211]/25 bg-white p-3 text-base text-[#121211] placeholder:text-[#8C857B] focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                />
              </div>

              {error ? (
                <p role="alert" className="text-sm font-medium text-[#C04A3E]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#121211] px-6 text-sm font-semibold text-[#C5A46D] transition-colors duration-200 hover:bg-[#2A2E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto sm:self-start"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
