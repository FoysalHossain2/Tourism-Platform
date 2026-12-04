'use client';

import { useCallback, useEffect, useRef } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, CircleF } from '@react-google-maps/api';

interface Props {
  lat: number;
  lng: number;
  onChange?: (lat: number, lng: number) => void; // omit for a read-only map
  approximate?: boolean; // show a 500 m area instead of an exact pin
  zoom?: number;
  className?: string;
}

const containerStyle = { width: '100%', height: '100%' };

export default function MapPicker({ lat, lng, onChange, approximate, zoom = 14, className }: Props) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';
  const interactive = !!onChange;
  const mapRef = useRef<google.maps.Map | null>(null);

    const { isLoaded, loadError } = useJsApiLoader({
      id: 'turie-google-map',
      googleMapsApiKey: apiKey,
    });

    const onLoad = useCallback((map: google.maps.Map) => {
      mapRef.current = map;
    }, []);

      useEffect(() => {
        if (mapRef.current) {
          mapRef.current.panTo({ lat, lng });
        }
      }, [lat, lng]);

      if (!apiKey) {
        return (
          <div className={`flex h-full w-full items-center justify-center rounded-3xl bg-neutral-100 p-4 text-center text-sm text-neutral-600 ${className ?? ''}`}>
            Add <code className="mx-1 rounded bg-white px-1.5 py-0.5">NEXT_PUBLIC_GOOGLE_MAPS_KEY</code> in <code className="mx-1 rounded bg-white px-1.5 py-0.5">Frontend/.env.local</code> to load Google Maps.
          </div>
        );
      }

  if (loadError) {
    return (
      <div className={`flex h-full w-full items-center justify-center rounded-3xl bg-neutral-100 p-4 text-center text-sm text-red-600 ${className ?? ''}`}>
        Unable to load Google Maps. Check your API key restrictions.
      </div>
    );
  }

    if (!isLoaded) {
      return (
        <div className={`flex h-full w-full items-center justify-center rounded-3xl bg-neutral-100 text-sm text-neutral-500 ${className ?? ''}`}>
          Loading Google Map...
        </div>
      );
    }

  return (
    <div className={`h-full w-full overflow-hidden rounded-3xl ${className ?? ''}`}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat, lng }}
        zoom={approximate ? 14 : zoom}
        onLoad={onLoad}
        onClick={(e) => {
          if (interactive && e.latLng) {
            onChange(e.latLng.lat(), e.latLng.lng());
          }
        }}
        options={{
          disableDefaultUI: !interactive,
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          gestureHandling: interactive ? 'greedy' : 'cooperative',
        }}
      >
        {approximate ? (
          <CircleF
            center={{ lat, lng }}
            radius={500}
            options={{
              strokeColor: '#059669',
              strokeOpacity: 0.8,
              strokeWeight: 2,
              fillColor: '#10b981',
              fillOpacity: 0.25,
            }}
          />
        ) : (
          <MarkerF
            position={{ lat, lng }}
            draggable={interactive}
            onDragEnd={(e) => {
              if (interactive && e.latLng) {
                onChange(e.latLng.lat(), e.latLng.lng());
              }
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}
