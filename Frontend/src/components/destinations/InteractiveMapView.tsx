'use client';

import { useRef, useCallback, useEffect, useState } from 'react';
import { GoogleMap, useJsApiLoader, OverlayViewF } from '@react-google-maps/api';
import PlaceHoverCard from './PlaceHoverCard';
import type { MapBounds, MapPlace, MapTarget } from './types';

const containerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 23.685, lng: 90.3563 }; // Bangladesh

interface InteractiveMapViewProps {
  places: MapPlace[];
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  onBoundsChange: (bounds: MapBounds) => void;
  target: MapTarget | null;
}

function GoogleMapInner({
  apiKey,
  places,
  hoveredId,
  setHoveredId,
  onBoundsChange,
  target,
}: InteractiveMapViewProps & { apiKey: string }) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'turie-google-map',
    googleMapsApiKey: apiKey,
  });

  const mapRef = useRef<google.maps.Map | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const emitBounds = useCallback(() => {
    const b = mapRef.current?.getBounds();
    if (!b) return;
    const ne = b.getNorthEast();
    const sw = b.getSouthWest();
    onBoundsChange({
      north: ne.lat(),
      east: ne.lng(),
      south: sw.lat(),
      west: sw.lng(),
    });
  }, [onBoundsChange]);

  const onLoad = useCallback(
    (map: google.maps.Map) => {
      mapRef.current = map;
      setMapLoaded(true);
    },
    [],
  );

  const handleIdle = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      emitBounds();
    }, 400);
  }, [emitBounds]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Pan & zoom when user selects a Region in the sidebar
  useEffect(() => {
    if (target && mapLoaded && mapRef.current) {
      mapRef.current.panTo({ lat: target.lat, lng: target.lng });
      mapRef.current.setZoom(target.zoom);
    }
  }, [target, mapLoaded]);

  useEffect(() => {
    if (target?.placeId && places.some((place) => place._id === target.placeId)) {
      setSelectedId(target.placeId);
    }
  }, [target?.placeId, places]);

  if (loadError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEF2F6] p-6 text-center">
        <p className="text-[16px] font-semibold text-gray-900">Unable to load Google Maps</p>
        <p className="mt-1 max-w-sm text-[14px] text-gray-600">
          Verify your <code className="rounded bg-white px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_GOOGLE_MAPS_KEY</code> and ensure Maps JavaScript API is enabled.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#EEF2F6] text-[15px] font-medium text-gray-600">
        Loading interactive map...
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={defaultCenter}
      zoom={7}
      onLoad={onLoad}
      onIdle={handleIdle}
      onClick={() => setSelectedId(null)}
      options={{
        disableDefaultUI: false,
        gestureHandling: 'greedy',
        mapTypeControl: false,
        streetViewControl: false,
      }}
    >
      {places.map((p) => {
        const coords = p.location?.coordinates;
        if (!coords || coords.length < 2) return null;
        const [lng, lat] = coords;
        const isActive = hoveredId === p._id || selectedId === p._id;

        return (
          <OverlayViewF
            key={p._id}
            position={{ lat, lng }}
            mapPaneName="overlayMouseTarget"
            getPixelPositionOffset={(w, h) => ({ x: -w / 2, y: -h / 2 })}
          >
            <div
              className="relative"
              style={{ zIndex: isActive ? 100 : 1 }}
              onMouseEnter={() => setHoveredId(p._id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId((prev) => (prev === p._id ? null : p._id));
                  setHoveredId(p._id);
                }}
                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-[13px] font-semibold shadow-md transition ${
                  isActive
                    ? 'scale-110 border-[#111827] bg-[#111827] text-white'
                    : 'border-gray-200 bg-white text-gray-900 hover:border-[#F4491E]'
                }`}
              >
                <span className="text-[#F59E0B]">★</span>
                <span>{(p.rating ?? 4.8).toFixed(1)}</span>
              </button>

              {isActive && (
                <div className="absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2">
                  <PlaceHoverCard place={p} />
                </div>
              )}
            </div>
          </OverlayViewF>
        );
      })}
    </GoogleMap>
  );
}

export default function InteractiveMapView(props: InteractiveMapViewProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';

  if (!apiKey) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#E8EEF3] p-8 text-center">
        <div className="max-w-md rounded-[10px] border border-gray-200 bg-white p-6 shadow-md">
          <p className="text-[18px] font-semibold text-gray-900">Google Maps API Key Required</p>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
            Add <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[13px] text-[#F4491E]">NEXT_PUBLIC_GOOGLE_MAPS_KEY</code> in{' '}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[13px]">Frontend/.env.local</code> and restart the Next.js dev server to enable the interactive map.
          </p>
        </div>
      </div>
    );
  }

  return <GoogleMapInner {...props} apiKey={apiKey} />;
}
