"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";
import type { LatLngExpression } from "leaflet";
import type { MapSpot } from "@/lib/types";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CityMapProps {
  cityName: string;
  centerLat: number;
  centerLng: number;
  spots: MapSpot[];
}

function MapContent({
  cityName,
  centerLat,
  centerLng,
  spots,
}: CityMapProps) {
  const [leaflet, setLeaflet] = useState<typeof import("leaflet") | null>(null);
  const [reactLeaflet, setReactLeaflet] = useState<
    typeof import("react-leaflet") | null
  >(null);

  useEffect(() => {
    void Promise.all([import("leaflet"), import("react-leaflet")]).then(
      ([L, RL]) => {
        setLeaflet(L.default);
        setReactLeaflet(RL);
      }
    );
  }, []);

  const bounds = useMemo(() => {
    if (!leaflet || spots.length === 0) return null;
    const latLngs = spots.map(
      (spot) => [spot.lat, spot.lng] as LatLngExpression
    );
    return leaflet.latLngBounds(latLngs).pad(0.2);
  }, [leaflet, spots]);

  if (!leaflet || !reactLeaflet) {
    return (
      <div className="skeleton-shimmer h-[420px] w-full rounded-2xl border border-border md:h-[480px]" />
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = reactLeaflet;
  const accent = "#c17f59";

  const pinIcon = leaflet.divIcon({
    className: "",
    html: `<span style="display:block;width:14px;height:14px;border-radius:50%;background:${accent};border:2px solid #fafaf8;box-shadow:0 1px 4px rgba(0,0,0,0.25);"></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });

  return (
    <MapContainer
      bounds={bounds ?? undefined}
      center={[centerLat, centerLng]}
      zoom={bounds ? undefined : 13}
      scrollWheelZoom={false}
      className="h-[420px] w-full rounded-2xl border border-border md:h-[480px]"
      aria-label={`Map of ${cityName}`}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          position={[spot.lat, spot.lng]}
          icon={pinIcon}
        >
          <Popup>
            <span className="text-sm font-medium text-foreground">
              {spot.name}
            </span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export function CityMap({
  cityName,
  centerLat,
  centerLng,
  spots,
}: CityMapProps) {
  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <SectionHeading title="Map" subtitle={`Exploring ${cityName}`} />

        <motion.div {...fadeInUp} className="relative mx-auto max-w-4xl">
          <MapContent
            cityName={cityName}
            centerLat={centerLat}
            centerLng={centerLng}
            spots={spots}
          />
        </motion.div>
      </div>
    </section>
  );
}
