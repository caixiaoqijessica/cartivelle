"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";
import type { LatLngExpression, Map as LeafletMap } from "leaflet";
import type { RouteStop } from "@/lib/types";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RouteSpotPreview } from "@/components/city/RouteSpotPreview";
import { cn } from "@/lib/utils";

interface CityRouteSectionProps {
  cityName: string;
  centerLat: number;
  centerLng: number;
  stops: RouteStop[];
}

const ACCENT = "#c17f59";

function MapRefBridge({
  onMapReady,
}: {
  onMapReady: (map: LeafletMap) => void;
}) {
  const [reactLeaflet, setReactLeaflet] = useState<
    typeof import("react-leaflet") | null
  >(null);

  useEffect(() => {
    void import("react-leaflet").then(setReactLeaflet);
  }, []);

  if (!reactLeaflet) return null;

  const { useMap } = reactLeaflet;

  function Inner() {
    const map = useMap();
    useEffect(() => {
      onMapReady(map);
    }, [map]);
    return null;
  }

  return <Inner />;
}

function RouteMap({
  cityName,
  centerLat,
  centerLng,
  stops,
  activeStopId,
  onStopHover,
  onStopLeave,
  onMapReady,
}: {
  cityName: string;
  centerLat: number;
  centerLng: number;
  stops: RouteStop[];
  activeStopId: string | null;
  onStopHover: (stop: RouteStop) => void;
  onStopLeave: () => void;
  onMapReady: (map: LeafletMap) => void;
}) {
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

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.order - b.order),
    [stops]
  );

  const bounds = useMemo(() => {
    if (!leaflet || sortedStops.length === 0) return null;
    const latLngs = sortedStops.map(
      (stop) => [stop.lat, stop.lng] as LatLngExpression
    );
    return leaflet.latLngBounds(latLngs).pad(0.2);
  }, [leaflet, sortedStops]);

  const routePath = useMemo(
    () => sortedStops.map((stop) => [stop.lat, stop.lng] as LatLngExpression),
    [sortedStops]
  );

  const makeIcon = useCallback(
    (order: number, isActive: boolean) => {
      if (!leaflet) return undefined;
      const scale = isActive ? 1.15 : 1;
      return leaflet.divIcon({
        className: "",
        html: `<span style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:${ACCENT};border:2px solid #fafaf8;box-shadow:0 2px 6px rgba(0,0,0,0.2);color:#fafaf8;font-size:12px;font-weight:600;transform:scale(${scale});transition:transform 0.2s;">${order}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
    },
    [leaflet]
  );

  if (!leaflet || !reactLeaflet) {
    return (
      <div className="skeleton-shimmer h-[420px] w-full rounded-2xl border border-border md:h-[480px]" />
    );
  }

  const { MapContainer, TileLayer, Marker, Polyline } = reactLeaflet;

  return (
    <MapContainer
      bounds={bounds ?? undefined}
      center={[centerLat, centerLng]}
      zoom={bounds ? undefined : 13}
      scrollWheelZoom={false}
      className="route-map-container h-[420px] w-full rounded-2xl border border-border md:h-[480px]"
      aria-label={`Route map of ${cityName}`}
    >
      <MapRefBridge onMapReady={onMapReady} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {routePath.length > 1 && (
        <Polyline
          positions={routePath}
          pathOptions={{
            color: ACCENT,
            weight: 2,
            opacity: 0.7,
            dashArray: "6 8",
          }}
        />
      )}
      {sortedStops.map((stop) => (
        <Marker
          key={stop.id}
          position={[stop.lat, stop.lng]}
          icon={makeIcon(stop.order, activeStopId === stop.id)}
          eventHandlers={{
            mouseover: () => onStopHover(stop),
            mouseout: onStopLeave,
            click: () => onStopHover(stop),
          }}
        />
      ))}
    </MapContainer>
  );
}

export function CityRouteSection({
  cityName,
  centerLat,
  centerLng,
  stops,
}: CityRouteSectionProps) {
  const [activeStop, setActiveStop] = useState<RouteStop | null>(null);
  const [previewPos, setPreviewPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const mapRef = useRef<LeafletMap | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.order - b.order),
    [stops]
  );

  const clearHideTimer = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const updatePreviewPosition = useCallback((stop: RouteStop) => {
    const map = mapRef.current;
    if (!map) return;
    const point = map.latLngToContainerPoint([stop.lat, stop.lng]);
    setPreviewPos({ x: point.x, y: point.y });
  }, []);

  const handleStopHover = useCallback(
    (stop: RouteStop) => {
      clearHideTimer();
      setActiveStop(stop);
      updatePreviewPosition(stop);
    },
    [updatePreviewPosition]
  );

  const handleStopLeave = useCallback(() => {
    clearHideTimer();
    hideTimer.current = setTimeout(() => {
      setActiveStop(null);
      setPreviewPos(null);
    }, 120);
  }, []);

  const handleMapReady = useCallback((map: LeafletMap) => {
    mapRef.current = map;
  }, []);

  const handleListClick = (stop: RouteStop) => {
    clearHideTimer();
    setActiveStop(stop);
    updatePreviewPosition(stop);
    mapRef.current?.panTo([stop.lat, stop.lng], { animate: true });
  };

  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <SectionHeading title="Route" subtitle={`Exploring ${cityName}`} />

        <motion.div
          {...fadeInUp}
          className="grid gap-8 lg:grid-cols-5 lg:gap-10"
        >
          <div className="relative lg:col-span-3">
            <RouteMap
              cityName={cityName}
              centerLat={centerLat}
              centerLng={centerLng}
              stops={stops}
              activeStopId={activeStop?.id ?? null}
              onStopHover={handleStopHover}
              onStopLeave={handleStopLeave}
              onMapReady={handleMapReady}
            />

            {activeStop && previewPos && (
              <div
                className="pointer-events-none absolute z-[500] hidden md:block"
                style={{
                  left: previewPos.x,
                  top: previewPos.y,
                  transform: "translate(-50%, calc(-100% - 16px))",
                }}
              >
                <RouteSpotPreview stop={activeStop} />
              </div>
            )}
          </div>

          <ol className="flex flex-col gap-3 lg:col-span-2">
            {sortedStops.map((stop) => (
              <li key={stop.id}>
                <button
                  type="button"
                  onMouseEnter={() => handleStopHover(stop)}
                  onMouseLeave={handleStopLeave}
                  onFocus={() => handleStopHover(stop)}
                  onBlur={handleStopLeave}
                  onClick={() => handleListClick(stop)}
                  className={cn(
                    "w-full rounded-xl border p-4 text-left transition-all duration-300",
                    activeStop?.id === stop.id
                      ? "border-accent bg-accent/5 shadow-sm"
                      : "border-border/60 bg-background/50 hover:border-border hover:shadow-sm"
                  )}
                >
                  <div className="flex gap-4">
                    {stop.imageUrl && (
                      <div className="relative hidden h-16 w-14 shrink-0 overflow-hidden rounded-lg sm:block">
                        <Image
                          src={stop.imageUrl}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="heading-display text-lg text-foreground">
                        <span className="text-accent">{stop.order}.</span>{" "}
                        {stop.name}
                      </p>
                      {stop.note && (
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {stop.note}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ol>

          {activeStop && (
            <div className="md:hidden">
              <RouteSpotPreview stop={activeStop} className="w-full" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
