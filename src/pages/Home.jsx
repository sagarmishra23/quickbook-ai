import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/mockData';
import SpinWheel from '../components/SpinWheel';
import StatsBar from '../components/StatsBar';

const DEFAULT_PLACE = {
  label: 'India',
  query: 'India',
  mapUrl: 'https://maps.google.com/maps?q=India&z=5&output=embed',
  source: 'default',
};

const buildMapUrl = (query, zoom = 13) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;

const looksLikeVacation = (value) =>
  /\b(trip|travel|vacation|holiday|itinerary|tour|visit|sightseeing|stay|hotel|transport)\b/i.test(value);

async function resolvePlace(query) {
  const trimmed = query.trim();
  if (!trimmed) return null;

  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '1');
  url.searchParams.set('q', trimmed);

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error('Place lookup failed');
    const [place] = await res.json();

    if (place?.lat && place?.lon) {
      return {
        label: place.display_name || trimmed,
        query: trimmed,
        lat: Number(place.lat),
        lng: Number(place.lon),
        type: place.type || place.class || 'place',
        importance: place.importance,
        mapUrl: buildMapUrl(`${place.lat},${place.lon}`, place.type === 'city' ? 12 : 15),
        source: 'search',
      };
    }
  } catch {
    // Google Maps can still preview the typed query even if geocoding is unavailable.
  }

  return {
    label: trimmed,
    query: trimmed,
    mapUrl: buildMapUrl(trimmed, looksLikeVacation(trimmed) ? 11 : 14),
    source: 'query',
  };
}

function LiveMap() {
  const [place, setPlace] = useState(DEFAULT_PLACE);
  const [searchValue, setSearchValue] = useState('');
  const [status, setStatus] = useState('Use the map for travel, directions, and local discovery.');
  const [isSearching, setIsSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const pendingPlaceRef = useRef(DEFAULT_PLACE);

  const previewPlace = async (query) => {
    if (!query.trim() || isSearching) return;
    setIsSearching(true);
    setStatus('Finding the best map match...');

    const nextPlace = await resolvePlace(query);
    if (nextPlace) {
      pendingPlaceRef.current = nextPlace;
      setPlace(nextPlace);
      window.dispatchEvent(new CustomEvent('map-preview-ready', { detail: nextPlace }));
      setStatus('Map opened. Ask the assistant for details, booking, or a trip plan.');
    }

    setIsSearching(false);
  };

  const locateMe = () => {
    if (!navigator.geolocation || locating) {
      setStatus('Location works best on HTTPS or localhost. You can still search manually.');
      return;
    }

    setLocating(true);
    setStatus('Asking your device for precise GPS...');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const gpsPlace = {
          label: 'Your current location',
          query: `${coords.latitude},${coords.longitude}`,
          lat: coords.latitude,
          lng: coords.longitude,
          accuracy: Math.round(coords.accuracy),
          mapUrl: buildMapUrl(`${coords.latitude},${coords.longitude}`, coords.accuracy <= 100 ? 17 : 15),
          source: 'gps',
        };
        pendingPlaceRef.current = gpsPlace;
        setPlace(gpsPlace);
        setStatus(`GPS preview ready. Accuracy about ${Math.round(coords.accuracy)}m.`);
        setLocating(false);
      },
      () => {
        setStatus('Precise location was blocked or unavailable. Search a city or business instead.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 15000 }
    );
  };

  const confirmPlace = () => {
    const confirmedPlace = pendingPlaceRef.current;
    window.dispatchEvent(new CustomEvent('place-confirmed', { detail: confirmedPlace }));
    window.dispatchEvent(new CustomEvent('open-ai-chat', {
      detail: {
        query: `Tell me about ${confirmedPlace.label}`,
        confirmedPlace,
      },
    }));
    setStatus('Confirmed. The AI assistant is ready with place details and planning help.');
  };

  useEffect(() => {
    const handleMapPreview = (event) => {
      const query = event.detail?.query;
      if (query) {
        setSearchValue(query);
        previewPlace(query);
      }
    };

    window.addEventListener('map-preview', handleMapPreview);
    return () => window.removeEventListener('map-preview', handleMapPreview);
  }, [isSearching]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-950">
      <iframe
        src={place.mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map preview for ${place.label}`}
        className="absolute inset-0 opacity-95 transition-opacity duration-300"
        key={place.mapUrl}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.25)_45%,rgba(2,6,23,0.88))] pointer-events-none" />

      <div className="absolute top-3 left-3 right-3 z-20">
        <div className="map-search-panel">
          <form
            className="flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              previewPlace(searchValue);
            }}
          >
            <input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search Jaipur, Taj Mahal, a hotel, cafe, or business"
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-white/45"
            />
            <button type="submit" disabled={isSearching} className="map-icon-button" title="Search map">
              {isSearching ? (
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
            </button>
            <button type="button" onClick={locateMe} disabled={locating} className="map-icon-button" title="Use precise GPS">
              {locating ? (
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 21s7-4.7 7-11a7 7 0 10-14 0c0 6.3 7 11 7 11z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10.5h.01" />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div className="map-confirm-card">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-cyan-200/90">Map confirmation</p>
            <h2 className="mt-1 line-clamp-2 text-xl font-black leading-tight text-white sm:text-2xl lg:text-4xl">
              {place.label}
            </h2>
            <p className="mt-1 text-xs font-medium text-white/65 sm:text-sm">{status}</p>
          </div>
          <button onClick={confirmPlace} className="btn-premium px-4 py-3 text-xs sm:px-5 sm:text-sm">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [heroQuery, setHeroQuery] = useState('');

  const handleHeroSearch = () => {
    const query = heroQuery.trim();
    if (!query) return;
    window.dispatchEvent(new CustomEvent('open-ai-chat', {
      detail: { query },
    }));
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 pb-12 relative z-10">
      <div className="bento-grid mt-5 sm:mt-6 lg:mt-8">
        <div className="bento-full animate-stagger" style={{ animationDelay: '0ms' }}>
          <section className="premium-command">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">AI booking assistant</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
                Tell us what you need. Get the best option and book in seconds.
              </h1>
              <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Try haircut, AC repair, dinner reservation, spa, laptop repair, or a travel plan. The assistant highlights the best match and shows booking slots instantly.
              </p>
            </div>
            <div className="premium-search-shell">
              <input
                placeholder="Try 'book a haircut tomorrow' or 'repair my AC'"
                value={heroQuery}
                onChange={(event) => setHeroQuery(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleHeroSearch()}
                className="min-w-0 flex-1 bg-transparent text-sm font-bold text-slate-950 outline-none placeholder:text-slate-400 dark:text-white sm:text-base"
              />
              <button onClick={handleHeroSearch} className="btn-premium px-4 py-3 text-xs sm:px-5 sm:text-sm">
                Ask AI
              </button>
            </div>
          </section>
        </div>

        <div className="bento-8 sm:col-span-2 lg:col-span-8 animate-stagger" style={{ animationDelay: '100ms' }}>
          <h3 className="section-title">
            <span className="section-title-bar" />
            Recommended Services
          </h3>
          <div className="grid grid-cols-3 gap-3 lg:gap-4">
            {categories.map((category, i) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group card p-5 sm:p-6 md:p-7 lg:p-8 flex flex-col items-center justify-center text-center"
                style={{ animationDelay: `${300 + i * 80}ms` }}
              >
                <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 sm:mb-3 drop-shadow-sm group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">{category.icon}</span>
                <span className="text-xs sm:text-sm md:text-base lg:text-lg font-bold tracking-wide text-slate-800 dark:text-slate-200">{category.name}</span>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-slate-500 mt-0.5 sm:mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">Explore services</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="bento-4 sm:col-span-2 lg:col-span-4 animate-stagger" style={{ animationDelay: '200ms' }}>
          <h3 className="section-title">
            <span className="section-title-bar from-amber-500 to-orange-500" />
            Trusted by Thousands
          </h3>
          <StatsBar />
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="trust-pill text-green-600 dark:text-green-400 border-green-500/20 bg-green-500/10">Verified Providers</span>
            <span className="trust-pill text-blue-600 dark:text-blue-400 border-blue-500/20 bg-blue-500/10">Instant Booking</span>
            <span className="trust-pill text-purple-600 dark:text-purple-400 border-purple-500/20 bg-purple-500/10">AI Planning</span>
          </div>
        </div>

        <div className="bento-full animate-stagger" style={{ animationDelay: '300ms' }}>
          <div className="relative h-[360px] overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] sm:h-[420px] lg:h-[460px] lg:rounded-[2rem]">
            <LiveMap />
          </div>
        </div>

        <div className="bento-full animate-stagger flex justify-center" style={{ animationDelay: '400ms' }}>
          <div className="card-glow p-6 sm:p-8 lg:p-10 text-center relative overflow-hidden w-full max-w-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center">
              <h3 className="text-lg sm:text-xl lg:text-3xl font-black text-slate-900 dark:text-slate-100 mb-2">
                Spin & Save
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-slate-500 dark:text-slate-400 mb-6 sm:mb-8 font-medium">Try your luck for exclusive discounts on your next booking.</p>
              <SpinWheel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
