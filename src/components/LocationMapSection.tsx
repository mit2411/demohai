import { useState, useEffect, useCallback, useRef } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useMap,
  useMapsLibrary,
  useApiLoadingStatus,
  APILoadingStatus,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Compass, Plane, Train, Star, Loader2 } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface NearbyPlaceItem {
  id: string;
  name: string;
  address: string;
  rating?: number | null;
  location: LatLngLiteral;
}

interface NearbyPlaceApiResult {
  id?: string;
  displayName?: string | null;
  formattedAddress?: string | null;
  rating?: number | null;
  location?: {
    lat: () => number;
    lng: () => number;
  } | null;
}

const ATTRACTION_CATEGORIES = [
  { id: 'coastal', label: 'Parks & Coast', types: ['park', 'tourist_attraction'] },
  { id: 'culture', label: 'Arts & Culture', types: ['museum', 'art_gallery'] },
  { id: 'dining', label: 'Dining & Cafés', types: ['restaurant', 'cafe'] },
] as const;

type CategoryId = (typeof ATTRACTION_CATEGORIES)[number]['id'];

function NearbyMarker({
  place,
  isSelected,
  onSelect,
}: {
  place: NearbyPlaceItem;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.name}
        onClick={() => onSelect(place.id)}
      >
        <Pin
          background={isSelected ? '#A68246' : '#354F4B'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.15 : 0.95}
        />
      </AdvancedMarker>
      {isSelected && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => onSelect(null)} maxWidth={240}>
          <div className="p-1 text-[#11181C]">
            <p className="font-semibold text-sm leading-snug">{place.name}</p>
            {place.address && (
              <p className="text-xs text-[#526066] mt-1 leading-snug">{place.address}</p>
            )}
            {typeof place.rating === 'number' && (
              <p className="text-xs font-medium text-[#16423C] mt-1.5 flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#A68246] text-[#A68246]" />
                {place.rating.toFixed(1)} on Google
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function HotelMapCanvas({
  places,
  selectedPlaceId,
  onSelectPlace,
}: {
  places: NearbyPlaceItem[];
  selectedPlaceId: string | null;
  onSelectPlace: (id: string | null) => void;
}) {
  const map = useMap();
  const status = useApiLoadingStatus();
  const [hotelMarkerRef, hotelMarker] = useAdvancedMarkerRef();
  const [hotelInfoOpen, setHotelInfoOpen] = useState(true);

  useEffect(() => {
    if (!map) return;
    const selected = places.find((p) => p.id === selectedPlaceId);
    if (selected) {
      map.panTo(selected.location);
      map.setZoom(15);
    }
  }, [map, places, selectedPlaceId]);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(HOTEL_INFO.coordinates);
    map.setZoom(14);
    onSelectPlace(null);
    setHotelInfoOpen(true);
  }, [map, onSelectPlace]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EFF2F4]">
        <MapPin className="w-8 h-8 text-[#16423C] mb-3" />
        <p className="font-serif text-xl font-semibold text-[#11181C]">Vespera House</p>
        <p className="text-sm text-[#465359] mt-1">{HOTEL_INFO.address}</p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${HOTEL_INFO.coordinates.lat},${HOTEL_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#16423C] rounded-lg hover:bg-[#10322D] transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={HOTEL_INFO.coordinates}
        defaultZoom={14}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={hotelMarkerRef}
          position={HOTEL_INFO.coordinates}
          title={HOTEL_INFO.brandName}
          onClick={() => {
            onSelectPlace(null);
            setHotelInfoOpen(true);
          }}
        >
          <Pin background="#16423C" borderColor="#FFFFFF" glyphColor="#F8F9FA" scale={1.25} />
        </AdvancedMarker>

        {hotelInfoOpen && hotelMarker && !selectedPlaceId && (
          <InfoWindow
            anchor={hotelMarker}
            onCloseClick={() => setHotelInfoOpen(false)}
            maxWidth={250}
          >
            <div className="p-1 text-[#11181C]">
              <p className="font-serif text-base font-semibold">{HOTEL_INFO.brandName}</p>
              <p className="text-xs text-[#526066] mt-0.5">{HOTEL_INFO.address}</p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${HOTEL_INFO.coordinates.lat},${HOTEL_INFO.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16423C] hover:underline mt-2"
              >
                <Navigation className="w-3 h-3" />
                Get Directions
              </a>
            </div>
          </InfoWindow>
        )}

        {places.map((place) => (
          <NearbyMarker
            key={place.id}
            place={place}
            isSelected={selectedPlaceId === place.id}
            onSelect={(id) => {
              if (id) setHotelInfoOpen(false);
              onSelectPlace(id);
            }}
          />
        ))}
      </GoogleMap>

      <button
        type="button"
        onClick={handleRecenter}
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white/95 text-[#11181C] border border-[#DCE2E6] rounded-lg shadow-sm hover:bg-[#EFF2F4] transition-colors cursor-pointer"
      >
        <Compass className="w-3.5 h-3.5 text-[#16423C]" />
        Center on Hotel
      </button>
    </div>
  );
}

function NearbyPlacesExplorer({
  activeCategory,
  onSelectCategory,
  places,
  isLoading,
  placesError,
  selectedPlaceId,
  onSelectPlace,
  onPlacesLoaded,
  onLoadingChange,
  onErrorChange,
}: {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  places: NearbyPlaceItem[];
  isLoading: boolean;
  placesError: string | null;
  selectedPlaceId: string | null;
  onSelectPlace: (id: string | null) => void;
  onPlacesLoaded: (items: NearbyPlaceItem[]) => void;
  onLoadingChange: (loading: boolean) => void;
  onErrorChange: (msg: string | null) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const lastFetchedCategoryRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedCategoryRef.current === activeCategory) return;

    const category = ATTRACTION_CATEGORIES.find((c) => c.id === activeCategory);
    if (!category) return;

    lastFetchedCategoryRef.current = activeCategory;
    const reqId = ++requestIdRef.current;
    onLoadingChange(true);
    onErrorChange(null);

    const runSearch = async () => {
      try {
        const { places: found } = await placesLib.Place.searchNearby({
          fields: ['id', 'displayName', 'location', 'formattedAddress', 'rating'],
          locationRestriction: {
            center: HOTEL_INFO.coordinates,
            radius: 3500,
          },
          includedPrimaryTypes: [...category.types],
          maxResultCount: 4,
        });

        if (reqId !== requestIdRef.current) return;

        const placesArray = (found || []) as NearbyPlaceApiResult[];
        const mapped: NearbyPlaceItem[] = placesArray
          .filter((p): p is NearbyPlaceApiResult & { location: NonNullable<NearbyPlaceApiResult['location']> } => Boolean(p.location))
          .map((p) => ({
            id: p.id || `${p.displayName ?? 'place'}-${p.location.lat()}`,
            name: p.displayName || 'Nearby Point of Interest',
            address: p.formattedAddress || 'Santa Barbara, CA',
            rating: p.rating ?? null,
            location: {
              lat: p.location.lat(),
              lng: p.location.lng(),
            },
          }));

        onPlacesLoaded(mapped);
      } catch (err: unknown) {
        if (reqId !== requestIdRef.current) return;
        const errMsg = err instanceof Error ? err.message : String(err);
        if (
          errMsg.includes('RESOURCE_EXHAUSTED') ||
          errMsg.includes('429') ||
          errMsg.includes('OVER_QUERY_LIMIT') ||
          errMsg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onPlacesLoaded([]);
        onErrorChange('Nearby places search is temporarily unavailable. Use the map to explore the coastline.');
      } finally {
        if (reqId === requestIdRef.current) {
          onLoadingChange(false);
        }
      }
    };

    void runSearch();
  }, [
    placesLib,
    activeCategory,
    onPlacesLoaded,
    onLoadingChange,
    onErrorChange,
  ]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFF2F4] rounded-lg w-fit">
        {ATTRACTION_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              onSelectPlace(null);
              onSelectCategory(cat.id);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-white text-[#11181C] shadow-xs'
                : 'text-[#465359] hover:text-[#11181C]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2.5 py-6 text-sm text-[#526066]">
          <Loader2 className="w-4 h-4 animate-spin text-[#16423C]" />
          <span>Finding nearby Santa Barbara highlights...</span>
        </div>
      ) : placesError ? (
        <p className="text-sm text-[#526066] py-3">{placesError}</p>
      ) : places.length === 0 ? (
        <p className="text-sm text-[#526066] py-3">
          Select a category above or pan the map to explore coastal points near Vespera House.
        </p>
      ) : (
        <ul className="divide-y divide-[#DCE2E6] border-t border-b border-[#DCE2E6]">
          {places.map((place) => {
            const active = selectedPlaceId === place.id;
            return (
              <li key={place.id}>
                <button
                  type="button"
                  onClick={() => onSelectPlace(active ? null : place.id)}
                  className={`w-full text-left py-3.5 px-3 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#EFF2F4]' : 'hover:bg-[#F8F9FA]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#11181C]">{place.name}</p>
                    <p className="text-xs text-[#526066] mt-0.5">{place.address}</p>
                  </div>
                  {typeof place.rating === 'number' && (
                    <span className="text-xs font-medium text-[#16423C] tabular-nums shrink-0 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#A68246] text-[#A68246]" />
                      {place.rating.toFixed(1)}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function LocationMapSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('coastal');
  const [places, setPlaces] = useState<NearbyPlaceItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [placesError, setPlacesError] = useState<string | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${HOTEL_INFO.coordinates.lat},${HOTEL_INFO.coordinates.lng}`;

  const gridContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
      {/* Left Column: Address, Transit Times & Live Places Explorer */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-medium tracking-wide text-[#526066]">
            Location & Surroundings · Santa Barbara Coast
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#11181C] leading-tight">
            Steps from the tide, minutes from the Santa Ynez foothills
          </h2>
          <p className="text-[15px] text-[#465359] leading-relaxed">
            Situated along Shoreline Terrace overlooking West Beach, Vespera House places coastal trails, galleries, and tasting rooms within effortless reach.
          </p>

          <div className="pt-2 space-y-2.5 text-sm text-[#11181C]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#16423C] mt-0.5 shrink-0" />
              <span>{HOTEL_INFO.address}</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-[#526066] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5 text-[#16423C]" />
                SBA Airport · 18 min drive
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-[#16423C]" />
                Amtrak Depot · 5 min drive
              </span>
            </div>
          </div>
        </div>

        {MAPS_API_KEY ? (
          <NearbyPlacesExplorer
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            places={places}
            isLoading={isLoading}
            placesError={placesError}
            selectedPlaceId={selectedPlaceId}
            onSelectPlace={setSelectedPlaceId}
            onPlacesLoaded={setPlaces}
            onLoadingChange={setIsLoading}
            onErrorChange={setPlacesError}
          />
        ) : (
          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#DCE2E6] text-sm text-[#465359]">
            Interactive coastal map preview requires a Google Maps Platform API key. You can open direct turn-by-turn directions below.
          </div>
        )}

        <div className="pt-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#16423C] hover:bg-[#10322D] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Navigation className="w-4 h-4" />
            Open Directions in Google Maps
          </a>
        </div>
      </div>

      {/* Right Column: Interactive Google Map */}
      <div className="lg:col-span-7 min-h-[420px] lg:min-h-[540px] rounded-xl overflow-hidden border border-[#DCE2E6] bg-[#EFF2F4]">
        {MAPS_API_KEY ? (
          <HotelMapCanvas
            places={places}
            selectedPlaceId={selectedPlaceId}
            onSelectPlace={setSelectedPlaceId}
          />
        ) : (
          <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center p-8 text-center">
            <MapPin className="w-8 h-8 text-[#16423C] mb-3" />
            <p className="font-serif text-2xl font-semibold text-[#11181C]">
              {HOTEL_INFO.brandName}
            </p>
            <p className="text-sm text-[#465359] mt-1">{HOTEL_INFO.address}</p>
            <p className="text-xs font-mono text-[#526066] mt-2 tabular-nums">
              {HOTEL_INFO.coordinates.lat}° N, {Math.abs(HOTEL_INFO.coordinates.lng)}° W
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section id="location" className="py-20 lg:py-28 bg-white border-t border-[#DCE2E6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {MAPS_API_KEY ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={['marker', 'places']}
            language="en"
            region="US"
          >
            {gridContent}
          </APIProvider>
        ) : (
          gridContent
        )}
      </div>
    </section>
  );
}
