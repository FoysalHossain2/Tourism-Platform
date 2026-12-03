'use client';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

interface Props {
  lat: number;
  lng: number;
  onChange?: (lat: number, lng: number) => void; // omit for a read-only map
  approximate?: boolean; // show a 500 m area instead of an exact pin
  zoom?: number;
  className?: string;
}

const pinIcon = L.divIcon({
  className: '',
  iconSize: [40, 48],
  iconAnchor: [20, 46],
  html: `<svg width="40" height="48" viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 46C20 46 4 28 4 18a16 16 0 0 1 32 0c0 10-16 28-16 28z" fill="#111827" stroke="#fff" stroke-width="2"/>
    <circle cx="20" cy="18" r="6" fill="#fff"/></svg>`,
});

export default function MapPicker({ lat, lng, onChange, approximate, zoom = 14, className }: Props) {
  const interactive = !!onChange;
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const positionRef = useRef({ lat, lng, zoom });
  const onChangeRef = useRef(onChange);
  positionRef.current = { lat, lng, zoom };
  onChangeRef.current = onChange;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const position = positionRef.current;
    const map = L.map(container, {
      scrollWheelZoom: interactive,
      dragging: true,
      zoomControl: true,
    }).setView(
      [position.lat, position.lng],
      approximate ? 14 : position.zoom,
    );
    mapRef.current = map;

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    if (approximate) {
      L.circle([position.lat, position.lng], {
        radius: 500,
        color: '#059669',
        fillColor: '#10b981',
        fillOpacity: 0.25,
        weight: 2,
      }).addTo(map);
    } else {
      const marker = L.marker([position.lat, position.lng], {
        icon: pinIcon,
        draggable: interactive,
      }).addTo(map);

      if (interactive) {
        marker.on('dragend', () => {
          const point = marker.getLatLng();
          onChangeRef.current?.(point.lat, point.lng);
        });
      }
    }

    const handleClick = (event: L.LeafletMouseEvent) => {
      onChangeRef.current?.(event.latlng.lat, event.latlng.lng);
    };
    if (interactive) map.on('click', handleClick);

    return () => {
      map.remove();
      if (mapRef.current === map) mapRef.current = null;
    };
  }, [approximate, interactive]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const center = map.getCenter();
    if (Math.abs(center.lat - lat) > 1e-6 || Math.abs(center.lng - lng) > 1e-6) {
      map.panTo([lat, lng]);
    }
  }, [lat, lng]);

  return (
    <div ref={containerRef} className={`z-0 h-full w-full rounded-3xl ${className ?? ''}`} />
  );
}
