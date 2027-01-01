import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#packages', label: 'Packages' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Location' },
];

export function Header({ onReserveClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleReserve = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-md border-b border-[#DCE2E6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#11181C] whitespace-nowrap shrink-0"
        >
          Vespera House
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#465359]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#11181C] hover:underline underline-offset-4 decoration-[#16423C] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (+ mobile menu trigger on narrow screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleReserve}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reserve Stay
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE2E6] text-[#11181C] hover:bg-[#EFF2F4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#DCE2E6] bg-[#F8F9FA] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-3 text-base font-medium text-[#11181C] hover:bg-[#EFF2F4] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleReserve}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors cursor-pointer"
            >
              Reserve Stay
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
