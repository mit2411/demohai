import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Copy,
  Check,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { HOTEL_INFO, ROOM_CATEGORIES, SPECIAL_PACKAGES } from '../data/hotelData';

interface BookingEnquirySectionProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  selectedRoomId: string;
  selectedPackageId: string;
  onChangeCheckIn: (val: string) => void;
  onChangeCheckOut: (val: string) => void;
  onChangeGuests: (val: number) => void;
  onChangeRoomId: (val: string) => void;
  onChangePackageId: (val: string) => void;
  nights: number;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  dates?: string;
}

const CONCIERGE_TOPICS = [
  {
    id: 'transfer',
    label: 'Airport EV Transfer',
    template:
      'Hello Vespera House Concierge, I would like to arrange a private EV transfer from Santa Barbara Airport (SBA) for our upcoming stay.',
  },
  {
    id: 'thermal',
    label: 'Private Spa Session',
    template:
      'Hello Vespera House Concierge, could you share availability for two 75-minute thermal mineral massages during our stay?',
  },
  {
    id: 'early',
    label: 'Early Check-In',
    template:
      'Hello Vespera House Concierge, we arrive around 11:30 AM and would love to request priority early check-in or thermal bath access.',
  },
];

export function BookingEnquirySection({
  checkIn,
  checkOut,
  guests,
  selectedRoomId,
  selectedPackageId,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeGuests,
  onChangeRoomId,
  onChangePackageId,
  nights,
}: BookingEnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const [whatsappTopic, setWhatsappTopic] = useState(CONCIERGE_TOPICS[0].id);
  const [whatsappCustomNote, setWhatsappCustomNote] = useState(CONCIERGE_TOPICS[0].template);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const activeRoom =
    ROOM_CATEGORIES.find((r) => r.id === selectedRoomId) || ROOM_CATEGORIES[0];
  const activePackage = SPECIAL_PACKAGES.find((p) => p.id === selectedPackageId);

  const baseStayTotal = activeRoom.pricePerNight * Math.max(1, nights);
  const packageDiscount =
    activePackage?.id === 'coastal-renewal' && nights >= 3
      ? Math.round(baseStayTotal * 0.15)
      : activePackage?.id === 'extended-sabbatical' && nights >= 7
        ? activeRoom.pricePerNight
        : 0;
  const estimatedTotal = Math.max(0, baseStayTotal - packageDiscount);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
    }
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      nextErrors.dates = 'Check-out date must be after check-in date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const code = `VH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmationRef(code);
      setIsSubmitting(false);
    }, 650);
  };

  const buildBookingWhatsAppUrl = () => {
    const pkgText = activePackage ? ` | Package: ${activePackage.title}` : '';
    const msg = `Hello Vespera House Reservations,\n\nI submitted a booking enquiry (Ref: ${confirmationRef || 'Pending'}):\n• Guest: ${fullName || 'Guest'}\n• Suite: ${activeRoom.name}\n• Dates: ${checkIn} to ${checkOut} (${nights} nights)\n• Guests: ${guests}${pkgText}\n• Estimated Total: $${estimatedTotal.toLocaleString()}\n\nNotes: ${notes || 'None'}`;
    return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const buildConciergeWhatsAppUrl = () => {
    const fullMsg = `${whatsappCustomNote}\n\nPreferred Dates: ${checkIn} to ${checkOut} (${guests} guests)`;
    return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(fullMsg)}`;
  };

  const handleCopyConciergeMessage = async () => {
    const fullMsg = `${whatsappCustomNote}\n\nPreferred Dates: ${checkIn} to ${checkOut} (${guests} guests)`;
    try {
      await navigator.clipboard.writeText(fullMsg);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#EFF2F4] border-t border-[#DCE2E6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#526066]">
            Reservations & Direct Concierge
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
            Reserve your coastal stay or message our team directly
          </h2>
          <p className="text-[15px] text-[#465359] mt-3 leading-relaxed">
            Every direct enquiry includes flexible suite selection, zero booking fees, and complimentary access to the Thermal Mineral Bathhouse.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Online Booking Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#DCE2E6] p-6 sm:p-8">
            {confirmationRef ? (
              <div className="space-y-6 py-2">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-[#16423C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#16423C] font-medium">
                      DEMO ENQUIRY RECEIVED · {confirmationRef}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#11181C] mt-1">
                      Thank you, {fullName}
                    </h3>
                    <p className="text-sm text-[#465359] mt-1.5 leading-relaxed">
                      Your reservation request has been prepared in this interactive demo. In a live deployment, our Santa Barbara reservations desk confirms suite holds within 15 minutes.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#526066]">Selected Suite</span>
                    <span className="font-medium text-[#11181C]">{activeRoom.name}</span>
                  </div>
                  {activePackage && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#526066]">Package Applied</span>
                      <span className="font-medium text-[#16423C]">{activePackage.title}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <span className="text-[#526066]">Stay Dates</span>
                    <span className="font-medium text-[#11181C] tabular-nums">
                      {checkIn} → {checkOut} ({nights} {nights === 1 ? 'night' : 'nights'})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#526066]">Guests</span>
                    <span className="font-medium text-[#11181C] tabular-nums">{guests}</span>
                  </div>
                  <div className="flex justify-between gap-4 pt-3 border-t border-[#DCE2E6]">
                    <span className="font-semibold text-[#11181C]">Estimated Stay Total</span>
                    <span className="font-semibold text-[#11181C] tabular-nums">
                      ${estimatedTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildBookingWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Forward Enquiry to WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#465359] hover:text-[#11181C] border border-[#DCE2E6] rounded-lg transition-colors cursor-pointer"
                  >
                    Modify Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#DCE2E6]">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#11181C]">
                      Online Booking Enquiry
                    </h3>
                    <p className="text-xs text-[#526066] mt-0.5">
                      No payment card required to request dates
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs text-[#526066] block">Estimated Stay</span>
                    <span className="text-lg font-semibold text-[#11181C] tabular-nums">
                      ${estimatedTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-name" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Elena Rostova"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border rounded-lg text-[#11181C] placeholder:text-[#889499] ${
                        errors.fullName ? 'border-red-600' : 'border-[#DCE2E6]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="elena@studio.example"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border rounded-lg text-[#11181C] placeholder:text-[#889499] ${
                        errors.email ? 'border-red-600' : 'border-[#DCE2E6]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-phone" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+1 (415) 555-0148"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border rounded-lg text-[#11181C] placeholder:text-[#889499] ${
                        errors.phone ? 'border-red-600' : 'border-[#DCE2E6]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-guests" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Guests
                    </label>
                    <select
                      id="enquiry-guests"
                      value={guests}
                      onChange={(e) => onChangeGuests(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C]"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-checkin" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Check-In Date *
                    </label>
                    <input
                      id="enquiry-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => {
                        onChangeCheckIn(e.target.value);
                        if (errors.dates) setErrors((prev) => ({ ...prev, dates: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="enquiry-checkout" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Check-Out Date *
                    </label>
                    <input
                      id="enquiry-checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => {
                        onChangeCheckOut(e.target.value);
                        if (errors.dates) setErrors((prev) => ({ ...prev, dates: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C] tabular-nums"
                    />
                  </div>
                </div>
                {errors.dates && (
                  <p className="text-xs text-red-700 -mt-2" role="alert">
                    {errors.dates}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-suite" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Preferred Suite Category
                    </label>
                    <select
                      id="enquiry-suite"
                      value={selectedRoomId}
                      onChange={(e) => onChangeRoomId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C]"
                    >
                      {ROOM_CATEGORIES.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} (${room.pricePerNight}/night)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-package" className="block text-xs font-medium text-[#465359] mb-1.5">
                      Optional Stay Package
                    </label>
                    <select
                      id="enquiry-package"
                      value={selectedPackageId}
                      onChange={(e) => onChangePackageId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C]"
                    >
                      <option value="">Standard Bed & Thermal Access</option>
                      {SPECIAL_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} ({pkg.savingsLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-notes" className="block text-xs font-medium text-[#465359] mb-1.5">
                    Special Requests, Dietary Notes, or Airport Transfer
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Celebrating an anniversary, traveling with a dog, or requesting ground-floor quiet courtyard access..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C] placeholder:text-[#889499]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#526066]">
                    Demo mode: submitting validates your details and generates a mock reservation reference.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] disabled:opacity-70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Checking Availability...
                      </>
                    ) : (
                      'Request Reservation Hold'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Instant WhatsApp Concierge & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0E1514] text-white rounded-xl p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#C8B288]">
                  Instant WhatsApp Concierge
                </p>
                <h3 className="font-serif text-2xl font-medium mt-1">
                  Speak directly with our Santa Barbara host desk
                </h3>
                <p className="text-sm text-[#C7D0D2] mt-2 leading-relaxed">
                  Skip email threads. Pick a quick topic or customize your message below to start a pre-filled WhatsApp chat.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CONCIERGE_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setWhatsappTopic(topic.id);
                      setWhatsappCustomNote(topic.template);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      whatsappTopic === topic.id
                        ? 'bg-[#16423C] border-[#2B6B62] text-white'
                        : 'bg-white/5 border-white/15 text-[#D2DBDD] hover:bg-white/10'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="wa-message" className="sr-only">
                  WhatsApp Concierge Message
                </label>
                <textarea
                  id="wa-message"
                  rows={4}
                  value={whatsappCustomNote}
                  onChange={(e) => setWhatsappCustomNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/15 rounded-lg text-white placeholder:text-white/40"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildConciergeWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0E1514] bg-[#E5D7BD] hover:bg-[#D8C5A2] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message on WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyConciergeMessage}
                  aria-label="Copy WhatsApp message"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="w-4 h-4 text-[#9FD6CB]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#DCE2E6] p-6 space-y-4 text-sm">
              <h4 className="font-serif text-xl font-semibold text-[#11181C]">
                Front Desk & Hours
              </h4>
              <div className="space-y-3 text-[#465359]">
                <a
                  href={`tel:${HOTEL_INFO.whatsappNumber}`}
                  className="flex items-center gap-3 hover:text-[#11181C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#16423C] shrink-0" />
                  <span className="tabular-nums">{HOTEL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="flex items-center gap-3 hover:text-[#11181C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#16423C] shrink-0" />
                  <span>{HOTEL_INFO.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#16423C] mt-0.5 shrink-0" />
                  <div>
                    <p>Check-In: {HOTEL_INFO.checkInTime} · Check-Out: {HOTEL_INFO.checkOutTime}</p>
                    <p className="text-xs text-[#526066] mt-0.5">
                      Thermal Bathhouse open daily 7:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
