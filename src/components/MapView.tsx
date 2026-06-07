"use client";

import { useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { SEERAH_EVENTS, getCategoryConfig } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";
import { escapeHtml } from "@/lib/utils";

export default function MapView() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const activeMarkerRef = useRef<L.Marker | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const { activeEvent, isMapReady, setMapReady } = useSeerahStore();

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = L.map(mapContainer.current, {
      zoomControl: false,
      scrollWheelZoom: true,
      attributionControl: true,
    }).setView([23.5, 39.5], 6);

    L.control.zoom({ position: "bottomleft" }).addTo(map);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 18,
    }).addTo(map);

    const hijrahRoute: [number, number][] = [
      [21.4225, 39.8262],
      [20.94, 39.56],
      [22.5, 39.2],
      [24.4672, 39.6112],
    ];
    L.polyline(hijrahRoute, {
      color: "#2DD4A8",
      weight: 2.5,
      opacity: 0.5,
      dashArray: "10, 6",
    }).addTo(map);

    const abyssiniaRoute: [number, number][] = [
      [21.4225, 39.8262],
      [14.1214, 38.7468],
    ];
    L.polyline(abyssiniaRoute, {
      color: "#5B8DEF",
      weight: 2,
      opacity: 0.4,
      dashArray: "6, 6",
    }).addTo(map);

    const eventsWithCoords = SEERAH_EVENTS.filter((e) => e.lat && e.lng);
    eventsWithCoords.forEach((event) => {
      const cat = getCategoryConfig(event.category);
      const size = 8 + event.importance * 2;

      const icon = L.divIcon({
        className: "",
        html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${cat.color}35;border:1.5px solid ${cat.color}60;transition:all 0.5s ease;"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([event.lat!, event.lng!], { icon }).addTo(map);
      markersRef.current.set(event.id, marker);
    });

    mapRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
      setMapReady(false);
    };
  }, [setMapReady]);

  const flyToEvent = useCallback(() => {
    if (!mapRef.current || !isMapReady || !activeEvent?.lat || !activeEvent?.lng) return;

    const map = mapRef.current;
    const cat = getCategoryConfig(activeEvent.category);

    if (activeMarkerRef.current) {
      map.removeLayer(activeMarkerRef.current);
    }

    const zoom = activeEvent.importance >= 5 ? 10 : activeEvent.importance >= 3 ? 9 : 8;

    map.flyTo([activeEvent.lat, activeEvent.lng], zoom, {
      duration: 1.8,
      easeLinearity: 0.3,
    });

    const pulseIcon = L.divIcon({
      className: "",
      html: `
        <div style="position:relative;width:40px;height:40px;">
          <div class="map-active-pulse" style="position:absolute;inset:0;border-radius:50%;background:${cat.color}20;border:2px solid ${cat.color}40;"></div>
          <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:14px;height:14px;border-radius:50%;background:${cat.color};box-shadow:0 0 16px ${cat.color}80;"></div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });

    activeMarkerRef.current = L.marker([activeEvent.lat, activeEvent.lng], { icon: pulseIcon }).addTo(map);

    const title = escapeHtml(activeEvent.titleAr);
    const dateHijri = escapeHtml(activeEvent.dateHijri);
    const dateCE = escapeHtml(activeEvent.dateCE);
    const label = escapeHtml(cat.label);

    activeMarkerRef.current.bindPopup(
      `
      <div style="font-family:'Amiri',serif;direction:rtl;text-align:right;min-width:180px;">
        <h3 style="margin:0 0 4px;font-weight:700;font-size:14px;color:#F0D78F;">
          ${title}
        </h3>
        <p style="font-size:11px;color:#A68A3E;margin:0 0 3px;">
          ${dateHijri} · ${dateCE}
        </p>
        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:${cat.color}15;color:${cat.color};border:1px solid ${cat.color}25;">
          ${cat.icon} ${label}
        </span>
      </div>
    `,
      { maxWidth: 250, className: "dark-popup" }
    );

    activeMarkerRef.current.openPopup();
  }, [activeEvent, isMapReady]);

  useEffect(() => {
    flyToEvent();
  }, [flyToEvent]);

  return (
    <div className="relative w-full h-full" role="region" aria-label="خريطة أحداث السيرة النبوية">
      <div ref={mapContainer} className="w-full h-full" />

      {activeEvent && (
        <div
          className="absolute top-3 right-3 z-[1000] px-3 py-2 rounded-xl text-sm font-arabic font-bold max-w-[200px] truncate transition-all duration-500"
          style={{
            background: "rgba(17, 17, 24, 0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(201, 168, 76, 0.2)",
            color: "#F0D78F",
          }}
          aria-live="polite"
        >
          <span aria-hidden="true">📍</span> {activeEvent.locationName || activeEvent.titleAr}
        </div>
      )}

      <div
        className="absolute bottom-3 right-3 z-[1000] px-3 py-2 rounded-xl text-xs"
        style={{
          background: "rgba(17, 17, 24, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(85, 72, 34, 0.15)",
        }}
        aria-label="دليل مسارات الهجرة"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5" style={{ background: "#2DD4A8" }} aria-hidden="true" />
            <span className="text-heritage-400">الهجرة النبوية</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-0.5 border-b border-dashed"
              style={{ borderColor: "#5B8DEF" }}
              aria-hidden="true"
            />
            <span className="text-heritage-400">هجرة الحبشة</span>
          </div>
        </div>
      </div>
    </div>
  );
}
