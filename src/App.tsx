import { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Users,
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Star,
  Instagram,
  Compass,
  BookOpen,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOM_CATEGORIES,
  ARCHITECTURAL_PILLARS,
  AMENITY_GROUPS,
  SPECIAL_PACKAGES,
  GALLERY_PHOTOS,
  TESTIMONIALS,
  FAQS,
  RoomCategory,
} from './data/hotelData';
import { Header } from './components/Header';
import { SmartImage } from './components/SmartImage';
import { RoomDetailModal } from './components/RoomDetailModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { LocationMapSection } from './components/LocationMapSection';
import { BookingEnquirySection } from './components/BookingEnquirySection';
import { ErrorBoundary } from './components/ErrorBoundary';

function addDaysISO(baseDate: Date, days: number): string {
  const copy = new Date(baseDate);
  copy.setDate(copy.getDate() + days);
  return copy.toISOString().split('T')[0];
}

function calculateNights(start: string, end: string): number {
  if (!start || !end) return 1;
  const s = new Date(start);
  const e = new Date(end);
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

export default function App() {
  const today = useMemo(() => new Date(), []);
  const [checkIn, setCheckIn] = useState(() => addDaysISO(today, 14));
  const [checkOut, setCheckOut] = useState(() => addDaysISO(today, 17));
  const [guests, setGuests] = useState(2);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);

  const [roomFilter, setRoomFilter] = useState<string>('All');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [activeRoomModal, setActiveRoomModal] = useState<RoomCategory | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_CATEGORIES[1].id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);

  const filteredRooms = useMemo(() => {
    return ROOM_CATEGORIES.filter((room) => {
      const matchesCategory = roomFilter === 'All' || room.category === roomFilter;
      const matchesCapacity = room.maxGuests >= guests;
      return matchesCategory && matchesCapacity;
    });
  }, [roomFilter, guests]);

  const filteredGallery = useMemo(() => {
    return GALLERY_PHOTOS.filter(
      (item) => galleryFilter === 'All' || item.category === galleryFilter
    );
  }, [galleryFilter]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCheckAvailability = () => {
    setAvailabilityChecked(true);
    setRoomFilter('All');
    scrollToSection('rooms');
  };

  const handleBookRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setActiveRoomModal(null);
    scrollToSection('contact');
  };

  const handleSelectPackage = (pkgId: string, recommendedSuiteId: string) => {
    setSelectedPackageId(pkgId);
    setSelectedRoomId(recommendedSuiteId);
    scrollToSection('contact');
  };

  const quickWhatsAppUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Vespera House Concierge, I am interested in a stay from ${checkIn} to ${checkOut} for ${guests} guests.`
  )}`;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#11181C]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header onReserveClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        {/* 1. Hero Section + Full-Width Availability Strip */}
        <section className="relative bg-[#0E1514]">
          <div className="relative min-h-[540px] lg:min-h-[640px] flex items-end overflow-hidden">
            <SmartImage
              src={HOTEL_INFO.heroImage}
              alt="Vespera House coastal travertine colonnade and infinity reflecting pool at sunset"
              loading="eager"
              fallbackTitle="Vespera House"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E1514]/90 via-[#0E1514]/45 to-[#0E1514]/20"
            />

            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pb-24">
              <div className="max-w-2xl space-y-5">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5D7BD]">
                  {HOTEL_INFO.locationLabel} · 28 Private Suites & Thermal Baths
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-medium text-white leading-[1.06] tracking-tight">
                  Quiet coastal modernism above the Pacific tide
                </h1>
                <p className="text-base sm:text-lg text-[#E0E5E6] leading-relaxed max-w-xl">
                  An architectural boutique hotel crafted from local limestone, Belgian linen, and 104°F geothermal mineral springs—minutes from Santa Barbara’s shoreline.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('rooms')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#0E1514] bg-[#E5D7BD] hover:bg-[#D8C5A2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Suites & Rates
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E5D7BD] transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message Concierge on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Availability & Date Selection Bar below Hero Split */}
          <div className="bg-[#F8F9FA] border-b border-[#DCE2E6]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
              <div className="bg-white rounded-xl border border-[#DCE2E6] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-3">
                  <label
                    htmlFor="hero-checkin"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#526066] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#16423C]" />
                    Check-In
                  </label>
                  <input
                    id="hero-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCheckIn(val);
                      if (val >= checkOut) {
                        setCheckOut(addDaysISO(new Date(val), 2));
                      }
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C] tabular-nums"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hero-checkout"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#526066] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#16423C]" />
                    Check-Out
                  </label>
                  <input
                    id="hero-checkout"
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C] tabular-nums"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label
                    htmlFor="hero-guests"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#526066] mb-1.5"
                  >
                    <Users className="w-3.5 h-3.5 text-[#16423C]" />
                    Guests
                  </label>
                  <select
                    id="hero-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3 py-2.5 text-sm bg-[#F8F9FA] border border-[#DCE2E6] rounded-lg text-[#11181C]"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>

                <div className="lg:col-span-2 flex flex-col justify-center px-1 py-1">
                  <span className="text-xs text-[#526066]">Stay Duration</span>
                  <span className="text-sm font-semibold text-[#11181C] tabular-nums mt-0.5">
                    {nights} {nights === 1 ? 'Night' : 'Nights'} · From $
                    {(480 * nights).toLocaleString()}
                  </span>
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="button"
                    onClick={handleCheckAvailability}
                    className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Check Suites
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Us & Why Choose Us */}
        <section id="about" className="py-20 lg:py-28 bg-[#F8F9FA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium tracking-wide text-[#526066]">
                  About Vespera House · Est. Santa Barbara
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] leading-tight">
                  Hospitality shaped by natural stone, sea air, and unhurried stillness
                </h2>
                <p className="text-[15px] text-[#465359] leading-relaxed">
                  Conceived by coastal architects and ceramicists, Vespera House replaces large-scale resort noise with 28 deeply private suites set across four terraced acres above West Beach.
                </p>
                <p className="text-[15px] text-[#465359] leading-relaxed">
                  Every surface—from hand-troweled lime plaster and reclaimed Douglas fir beams to our solar-heated mineral bathhouse—is designed to help travelers arrive and slow down within the first hour.
                </p>

                <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#DCE2E6]">
                  <div>
                    <div className="font-serif text-3xl font-semibold text-[#11181C] tabular-nums">
                      28
                    </div>
                    <p className="text-xs text-[#526066] mt-1">Private Suites</p>
                  </div>
                  <div>
                    <div className="font-serif text-3xl font-semibold text-[#11181C] tabular-nums">
                      4.96
                    </div>
                    <p className="text-xs text-[#526066] mt-1">Guest Rating (1,240 Stays)</p>
                  </div>
                  <div>
                    <div className="font-serif text-3xl font-semibold text-[#11181C] tabular-nums">
                      104°F
                    </div>
                    <p className="text-xs text-[#526066] mt-1">Mineral Springs</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {ARCHITECTURAL_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="bg-white rounded-xl border border-[#DCE2E6] p-6 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#526066]">
                      <span className="font-mono text-[#16423C] font-medium">
                        {pillar.index}
                      </span>
                      <span>{pillar.metric}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#11181C]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#465359] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Luxury Room Showcase */}
        <section id="rooms" className="py-20 lg:py-28 bg-white border-t border-[#DCE2E6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-wide text-[#526066]">
                  Suites & Private Villas
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
                  Architectural sanctuaries tailored to your stay
                </h2>
                {availabilityChecked && (
                  <p className="text-sm text-[#16423C] font-medium mt-2 tabular-nums">
                    Showing suites for {guests} {guests === 1 ? 'guest' : 'guests'} · {checkIn} to{' '}
                    {checkOut} ({nights} {nights === 1 ? 'night' : 'nights'})
                  </p>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Filter suites by category"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF2F4] rounded-lg w-fit"
              >
                {['All', 'Garden Courtyard', 'Ocean View', 'Private Villas'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={roomFilter === cat}
                    onClick={() => setRoomFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      roomFilter === cat
                        ? 'bg-white text-[#11181C] shadow-xs'
                        : 'text-[#465359] hover:text-[#11181C]'
                    }`}
                  >
                    {cat === 'All' ? 'All Suites' : cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredRooms.length === 0 ? (
              <div className="p-10 rounded-xl bg-[#F8F9FA] border border-[#DCE2E6] text-center space-y-3">
                <p className="font-serif text-2xl font-semibold text-[#11181C]">
                  No suites match {guests} guests in this category
                </p>
                <p className="text-sm text-[#465359]">
                  Our Cliffside Residence accommodates up to 4 guests across two private king suites.
                </p>
                <button
                  type="button"
                  onClick={() => setRoomFilter('All')}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#16423C] rounded-lg cursor-pointer"
                >
                  Show All Matching Suites
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredRooms.map((room) => {
                  const estStay = room.pricePerNight * nights;
                  return (
                    <article
                      key={room.id}
                      className="group bg-[#F8F9FA] rounded-xl border border-[#DCE2E6] overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#EFF2F4]">
                        <SmartImage
                          src={room.image}
                          alt={room.imageAlt}
                          fallbackTitle={room.name}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>

                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs text-[#526066] tabular-nums">
                            <span>{room.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{room.sizeSqFt} sq ft</span>
                            <span aria-hidden="true">·</span>
                            <span>Up to {room.maxGuests} guests</span>
                          </div>

                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#11181C]">
                              {room.name}
                            </h3>
                            <div className="text-right shrink-0">
                              <span className="text-lg font-semibold text-[#11181C] tabular-nums">
                                ${room.pricePerNight.toLocaleString()}
                              </span>
                              <span className="text-xs text-[#526066]"> / night</span>
                            </div>
                          </div>

                          <p className="text-sm text-[#465359] leading-relaxed">
                            {room.tagline}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#DCE2E6] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-[#526066] tabular-nums">
                            {nights} {nights === 1 ? 'night' : 'nights'} est.:{' '}
                            <strong className="text-[#11181C] font-semibold">
                              ${estStay.toLocaleString()}
                            </strong>
                          </span>

                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setActiveRoomModal(room)}
                              className="px-4 py-2 text-xs font-medium text-[#11181C] bg-white border border-[#DCE2E6] hover:bg-[#EFF2F4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              type="button"
                              onClick={() => handleBookRoom(room.id)}
                              className="px-4 py-2 text-xs font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Enquire
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. Amenities & Culinary Showcase */}
        <section id="amenities" className="py-20 lg:py-28 bg-[#F8F9FA] border-t border-[#DCE2E6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#526066]">
                Wellness, Dining & Property Amenities
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
                Designed for unhurried restoration from dawn to dusk
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <div className="bg-white rounded-xl border border-[#DCE2E6] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-[#EFF2F4] overflow-hidden">
                  <SmartImage
                    src={HOTEL_INFO.thermalImage}
                    alt="Geothermal basalt thermal bathhouse pool with steam and limestone columns"
                    fallbackTitle="The Thermal Bathhouse"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3 flex-1">
                  <p className="text-xs text-[#526066]">
                    Included Daily · 7:00 AM – 10:00 PM
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#11181C]">
                    Geothermal Mineral Bathhouse
                  </h3>
                  <p className="text-sm text-[#465359] leading-relaxed">
                    Fed by deep coastal mineral aquifers heated naturally to 104°F, our skylit bathhouse pairs quiet basalt plunges with Finnish cedar saunas and botanical steam rooms.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#DCE2E6] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-[#EFF2F4] overflow-hidden">
                  <SmartImage
                    src={HOTEL_INFO.diningImage}
                    alt="Solis Hearth evening dining room with pale oak tables and warm pendant lighting"
                    fallbackTitle="Solis Hearth Dining"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3 flex-1">
                  <p className="text-xs text-[#526066]">
                    Breakfast, Sunset Aperitivo & Dinner
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#11181C]">
                    Solis Hearth Coastal Kitchen
                  </h3>
                  <p className="text-sm text-[#465359] leading-relaxed">
                    Channel sea bass roasted over white oak embers, heirloom coastal citrus, and small-producer Santa Ynez wines served on our stone-arched terrace.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[#DCE2E6]">
              {AMENITY_GROUPS.map((group) => (
                <div key={group.title} className="space-y-3">
                  <h3 className="font-serif text-xl font-semibold text-[#11181C]">
                    {group.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#465359]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#16423C] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Special Packages (Dark Editorial Contrast Band) */}
        <section id="packages" className="py-20 lg:py-28 bg-[#0E1514] text-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-[#C8B288]">
                  Seasonal Offers & Retreats
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2">
                  Curated multi-night packages with direct booking privileges
                </h2>
              </div>
              <p className="text-sm text-[#B7C2C4] max-w-sm">
                Select any seasonal package below to pre-apply its rates and inclusions to your reservation enquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SPECIAL_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-[#16201F] border border-white/12 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#C8B288]">
                      <span>{pkg.durationNights} Nights Minimum</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{pkg.savingsLabel}</span>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-medium text-white">
                        {pkg.title}
                      </h3>
                      <p className="text-sm text-[#C7D0D2] mt-2 leading-relaxed">
                        {pkg.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-white/10">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-sm text-[#E0E5E6]">
                          <Sparkles className="w-3.5 h-3.5 text-[#C8B288] mt-1 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#9AA8AA] block">Package From</span>
                      <span className="text-xl font-semibold text-white tabular-nums">
                        ${pkg.startingRate.toLocaleString()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg.id, pkg.recommendedSuiteId)}
                      className="px-4 py-2.5 text-xs font-medium text-[#0E1514] bg-[#E5D7BD] hover:bg-[#D8C5A2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Select Package
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Photo Gallery with Interactive Filter & Lightbox */}
        <section id="gallery" className="py-20 lg:py-28 bg-white border-t border-[#DCE2E6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#526066]">
                  Property Gallery
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
                  Light, stone, and coastal horizon
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter photo gallery"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF2F4] rounded-lg w-fit"
              >
                {['All', 'Architecture', 'Suites', 'Wellness & Dining'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={galleryFilter === cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      galleryFilter === cat
                        ? 'bg-white text-[#11181C] shadow-xs'
                        : 'text-[#465359] hover:text-[#11181C]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredGallery.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative rounded-xl overflow-hidden bg-[#EFF2F4] border border-[#DCE2E6] text-left cursor-pointer ${
                    galleryFilter === 'All' ? photo.spanClass : 'md:col-span-1'
                  } aspect-[4/3]`}
                >
                  <SmartImage
                    src={photo.image}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1514]/80 via-[#0E1514]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                    <p className="text-xs text-[#E5D7BD]">{photo.category}</p>
                    <p className="font-serif text-xl font-medium mt-0.5">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Guest Testimonials */}
        <section className="py-20 lg:py-24 bg-[#F8F9FA] border-t border-[#DCE2E6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <p className="text-xs font-medium tracking-wide text-[#526066]">
                Guest Impressions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
                Words from recent residents
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-white rounded-xl border border-[#DCE2E6] p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-3.5 h-3.5 fill-[#A68246] text-[#A68246]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#313B40] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-[#DCE2E6] text-xs">
                    <div className="font-semibold text-[#11181C] text-sm">
                      {item.guestName}
                    </div>
                    <div className="text-[#526066] mt-0.5">{item.roleAndCity}</div>
                    <div className="text-[#16423C] font-medium mt-1">
                      {item.suiteStayed} · {item.stayDate}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Google Maps Location & Nearby Attractions */}
        <ErrorBoundary
          fallback={
            <section id="location" className="py-20 bg-white border-t border-[#DCE2E6]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <h2 className="font-serif text-3xl font-semibold text-[#11181C]">
                  {HOTEL_INFO.brandName} · {HOTEL_INFO.locationLabel}
                </h2>
                <p className="text-sm text-[#465359]">{HOTEL_INFO.address}</p>
              </div>
            </section>
          }
        >
          <LocationMapSection />
        </ErrorBoundary>

        {/* 9. Frequently Asked Questions */}
        <section id="faq" className="py-20 lg:py-24 bg-white border-t border-[#DCE2E6]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-medium tracking-wide text-[#526066]">
                Guest Information
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] mt-2">
                Frequently asked questions
              </h2>
            </div>

            <div className="divide-y divide-[#DCE2E6] border-t border-b border-[#DCE2E6]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base font-medium text-[#11181C] group-hover:text-[#16423C] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#526066] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#16423C]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm text-[#465359] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Online Booking Enquiry, Contact & WhatsApp Concierge */}
        <BookingEnquirySection
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          selectedRoomId={selectedRoomId}
          selectedPackageId={selectedPackageId}
          onChangeCheckIn={setCheckIn}
          onChangeCheckOut={setCheckOut}
          onChangeGuests={setGuests}
          onChangeRoomId={setSelectedRoomId}
          onChangePackageId={setSelectedPackageId}
          nights={nights}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0E1514] text-[#C7D0D2] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <span className="font-serif text-2xl font-semibold text-white block">
                Vespera House
              </span>
              <p className="text-sm text-[#9AA8AA] max-w-sm leading-relaxed">
                A coastal architectural boutique hotel and geothermal bathhouse at {HOTEL_INFO.address}.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vespera House on Instagram"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C7D0D2] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C7D0D2] hover:text-white transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  Editorial Lookbook
                </a>
                <a
                  href="#location"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C7D0D2] hover:text-white transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  Coastal Map
                </a>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <h4 className="font-medium text-white">Explore</h4>
              <ul className="space-y-2 text-[#9AA8AA]">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="hover:text-white transition-colors">
                    Suites & Villas
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="hover:text-white transition-colors">
                    Thermal Bathhouse
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white transition-colors">
                    Seasonal Packages
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <h4 className="font-medium text-white">Guest Care</h4>
              <ul className="space-y-2 text-[#9AA8AA]">
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQs & Policies
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-white transition-colors">
                    Directions & Transit
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Booking Enquiry
                  </a>
                </li>
                <li>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Desk
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <h4 className="font-medium text-white">Reservations Desk</h4>
              <p className="text-[#9AA8AA] tabular-nums">{HOTEL_INFO.phoneDisplay}</p>
              <p className="text-[#9AA8AA]">{HOTEL_INFO.email}</p>
              <p className="text-xs text-[#7E8C8E] pt-1">
                Check-In {HOTEL_INFO.checkInTime} · Check-Out {HOTEL_INFO.checkOutTime}
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7E8C8E]">
            <p>© {new Date().getFullYear()} Vespera House Hospitality. Fictional demonstration website.</p>
            <p>
              Bookings, pricing estimates, and WhatsApp enquiry flows are interactive demo simulations.
            </p>
          </div>
        </div>
      </footer>

      {/* Desktop-only unobtrusive WhatsApp Concierge Quick Trigger */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vespera House Concierge on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 px-4 py-3 text-xs font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-full shadow-lg border border-white/15 transition-transform duration-150 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 text-[#E5D7BD]" />
        WhatsApp Concierge
      </a>

      {/* Modals */}
      <RoomDetailModal
        room={activeRoomModal}
        nights={nights}
        onClose={() => setActiveRoomModal(null)}
        onSelectForBooking={handleBookRoom}
      />

      <GalleryLightbox
        photos={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
