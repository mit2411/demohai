import { useEffect } from 'react';
import { X, Check, BedDouble, Maximize2, Users, Eye } from 'lucide-react';
import { RoomCategory } from '../data/hotelData';
import { SmartImage } from './SmartImage';

interface RoomDetailModalProps {
  room: RoomCategory | null;
  nights: number;
  onClose: () => void;
  onSelectForBooking: (roomId: string) => void;
}

export function RoomDetailModal({
  room,
  nights,
  onClose,
  onSelectForBooking,
}: RoomDetailModalProps) {
  useEffect(() => {
    if (!room) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [room, onClose]);

  if (!room) return null;

  const totalEstimate = room.pricePerNight * Math.max(1, nights);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1514]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-[#DCE2E6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#11181C] border border-[#DCE2E6] flex items-center justify-center hover:bg-[#EFF2F4] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFF2F4]">
          <SmartImage
            src={room.image}
            alt={room.imageAlt}
            fallbackTitle={room.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE2E6] pb-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#526066]">
                {room.category} · {room.viewOrientation}
              </p>
              <h3
                id="room-modal-title"
                className="font-serif text-3xl font-semibold text-[#11181C] mt-1"
              >
                {room.name}
              </h3>
              <p className="text-sm text-[#465359] mt-2 max-w-xl leading-relaxed">
                {room.description}
              </p>
            </div>
            <div className="shrink-0 sm:text-right">
              <div className="text-2xl font-semibold text-[#11181C] tabular-nums">
                ${room.pricePerNight.toLocaleString()}
                <span className="text-sm font-normal text-[#526066]"> / night</span>
              </div>
              <p className="text-xs text-[#526066] mt-1 tabular-nums">
                Est. {nights} {nights === 1 ? 'night' : 'nights'}: ${totalEstimate.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-1 text-sm">
            <div className="flex items-center gap-2.5 text-[#11181C]">
              <Maximize2 className="w-4 h-4 text-[#16423C] shrink-0" />
              <span className="tabular-nums">{room.sizeSqFt} sq ft</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#11181C]">
              <BedDouble className="w-4 h-4 text-[#16423C] shrink-0" />
              <span>{room.bedConfig}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#11181C]">
              <Users className="w-4 h-4 text-[#16423C] shrink-0" />
              <span>Up to {room.maxGuests} Guests</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#11181C]">
              <Eye className="w-4 h-4 text-[#16423C] shrink-0" />
              <span className="truncate">{room.viewOrientation}</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#11181C] mb-3">
              Suite Appointments & Included Privileges
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-start gap-2.5 text-sm text-[#465359]">
                  <Check className="w-4 h-4 text-[#16423C] mt-0.5 shrink-0" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DCE2E6]">
            <p className="text-xs text-[#526066] max-w-md">{room.policyNote}</p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#465359] hover:text-[#11181C] border border-[#DCE2E6] rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onSelectForBooking(room.id)}
                className="px-6 py-2.5 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enquire for This Suite
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
