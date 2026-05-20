"use client";

import { useRef, useEffect } from "react";
import type { AthlrEvent } from "@/types";

interface EventMapProps {
  events?: AthlrEvent[];
  center?: [number, number];
  zoom?: number;
  className?: string;
}

export function EventMap({ events = [], center = [2.3488, 48.8534], zoom = 11, className }: EventMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;
    if (!process.env.NEXT_PUBLIC_MAPBOX_TOKEN) return;

    // Dynamic import to avoid SSR issues
    import("mapbox-gl").then(({ default: mapboxgl }) => {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

      const map = new mapboxgl.Map({
        container: mapRef.current!,
        style: "mapbox://styles/mapbox/dark-v11",
        center,
        zoom,
      });

      map.addControl(new mapboxgl.NavigationControl(), "bottom-right");

      events.forEach((event) => {
        const el = document.createElement("div");
        el.className = "w-8 h-8 rounded-full bg-[#FF6B35] border-2 border-white flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-lg";
        el.textContent = "📍";

        new mapboxgl.Marker({ element: el })
          .setLngLat([event.location.lng, event.location.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
              `<div class="p-2"><strong>${event.title}</strong></div>`
            )
          )
          .addTo(map);
      });

      mapInstance.current = map;
    });

    return () => {
      if (mapInstance.current) {
        (mapInstance.current as { remove: () => void }).remove();
        mapInstance.current = null;
      }
    };
  }, []);

  if (!process.env.NEXT_PUBLIC_MAPBOX_TOKEN) {
    return (
      <div className={`bg-[var(--surface)] rounded-[14px] flex items-center justify-center text-[var(--muted)] text-sm ${className ?? "h-64"}`}>
        🗺️ Carte (configurez NEXT_PUBLIC_MAPBOX_TOKEN)
      </div>
    );
  }

  return (
    <div
      ref={mapRef}
      className={`mapbox-container rounded-[14px] overflow-hidden ${className ?? "h-64"}`}
    />
  );
}
