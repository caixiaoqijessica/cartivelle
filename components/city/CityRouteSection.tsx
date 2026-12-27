"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from "framer-motion";
import "leaflet/dist/leaflet.css";
import type {
  DivIcon,
  LatLngExpression,
  LatLngTuple,
  Map as LeafletMap,
  Marker as LeafletMarker,
  Polyline as LeafletPolyline,
} from "leaflet";
import type { RouteStop } from "@/lib/types";
import { ease } from "@/lib/motion";
import { routeLengthKm } from "@/lib/story";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RouteSpotPreview } from "@/components/city/RouteSpotPreview";
import { cn } from "@/lib/utils";
import { MAP_TILES } from "@/lib/map-tiles";

interface CityRouteSectionProps {
  cityName: string;
  centerLat: number;
  centerLng: number;
  stops: RouteStop[];
  /** False when the pins are just landmarks, not a route Jessica travelled: no line or distance. */
  isRoute: boolean;
}

const ACCENT = "#c17f59";
const DESKTOP_QUERY = "(min-width: 1024px)";

type StopState = "ahead" | "reached" | "active";

// Small paper plane that rides the head of the route line.
const PLANE_HTML = `<span class="route-plane" style="display:block;width:30px;height:20px;transform-origin:50% 50%;transition:opacity .2s"><svg viewBox="0 0 64 40" width="30" height="20" fill="none" stroke-linejoin="round"><path d="M62 20 4 4l18 16Z" fill="#f6efe0" stroke="#2b2724" stroke-width="2"/><path d="M62 20H22l-6 16Z" fill="#dccdb0" stroke="#2b2724" stroke-width="2"/><path d="M62 20H22" stroke="${ACCENT}" stroke-width="2.4"/></svg></span>`;

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );
}

/** The route drawn up to `p` (in stops: 1.5 = halfway from stop 2 to stop 3). */
function partialRoute(stops: RouteStop[], p: number): LatLngTuple[] {
  if (stops.length === 0) return [];
  const clamped = Math.max(0, Math.min(stops.length - 1, p));
  const i = Math.floor(clamped);
  const f = clamped - i;
  const pts: LatLngTuple[] = stops.slice(0, i + 1).map((s) => [s.lat, s.lng]);
  if (i < stops.length - 1 && f > 0) {
    const a = stops[i];
    const b = stops[i + 1];
    pts.push([a.lat + (b.lat - a.lat) * f, a.lng + (b.lng - a.lng) * f]);
  }
  return pts;
}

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
  isRoute,
  centerLat,
  centerLng,
  stops,
  progress,
  reachedIndex,
  activeStopId,
  onStopHover,
  onStopLeave,
  onMapReady,
  className,
}: {
  cityName: string;
  isRoute: boolean;
  centerLat: number;
  centerLng: number;
  /** Already sorted by order. */
  stops: RouteStop[];
  progress: MotionValue<number>;
  reachedIndex: number;
  activeStopId: string | null;
  onStopHover: (stop: RouteStop) => void;
  onStopLeave: () => void;
  onMapReady: (map: LeafletMap) => void;
  className?: string;
}) {
  const [leaflet, setLeaflet] = useState<typeof import("leaflet") | null>(null);
  const [reactLeaflet, setReactLeaflet] = useState<
    typeof import("react-leaflet") | null
  >(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const lineRef = useRef<LeafletPolyline | null>(null);
  const planeRef = useRef<LeafletMarker | null>(null);

  useEffect(() => {
    void Promise.all([import("leaflet"), import("react-leaflet")]).then(
      ([L, RL]) => {
        setLeaflet(L.default);
        setReactLeaflet(RL);
      }
    );
  }, []);

  const bounds = useMemo(() => {
    // One pin has no area to fit: centre on it instead (below) at a street-level zoom.
    if (!leaflet || stops.length < 2) return null;
    const latLngs = stops.map((stop) => [stop.lat, stop.lng] as LatLngExpression);
    return leaflet.latLngBounds(latLngs).pad(0.2);
  }, [leaflet, stops]);

  const fullPath = useMemo(
    () => stops.map((stop) => [stop.lat, stop.lng] as LatLngTuple),
    [stops]
  );

  // One icon object per (stop, state) so markers only re-render when their state changes.
  const iconCache = useMemo(() => new Map<string, DivIcon>(), []);
  const iconFor = useCallback(
    (order: number, state: StopState) => {
      if (!leaflet) return undefined;
      const key = `${order}:${state}`;
      let icon = iconCache.get(key);
      if (!icon) {
        icon = leaflet.divIcon({
          className: "",
          html: `<span class="route-stop" data-state="${state}">${order}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        iconCache.set(key, icon);
      }
      return icon;
    },
    [leaflet, iconCache]
  );

  const planeIcon = useMemo(
    () =>
      leaflet?.divIcon({
        className: "",
        html: PLANE_HTML,
        iconSize: [30, 20],
        iconAnchor: [15, 10],
      }),
    [leaflet]
  );

  // Draw the line up to the current progress and move the plane to its tip.
  const draw = useCallback(
    (p: number) => {
      const line = lineRef.current;
      const plane = planeRef.current;
      const map = mapRef.current;
      if (!line || stops.length < 2) return;
      const pts = partialRoute(stops, p);
      line.setLatLngs(pts);
      if (!plane || !map) return;
      const head = pts[pts.length - 1];
      plane.setLatLng(head);
      const el = plane
        .getElement()
        ?.querySelector<HTMLElement>(".route-plane");
      if (!el) return;
      const travelling = p > 0.02 && p < stops.length - 1 - 0.02;
      el.style.opacity = travelling ? "1" : "0";
      const seg = Math.min(stops.length - 2, Math.floor(Math.max(0, p)));
      const a = map.latLngToLayerPoint([stops[seg].lat, stops[seg].lng]);
      const b = map.latLngToLayerPoint([stops[seg + 1].lat, stops[seg + 1].lng]);
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      el.style.transform = `rotate(${angle}deg)`;
    },
    [stops]
  );

  useMotionValueEvent(progress, "change", draw);

  const handleMapReady = useCallback(
    (map: LeafletMap) => {
      mapRef.current = map;
      onMapReady(map);
      // Refs are attached by now; paint the current progress.
      requestAnimationFrame(() => draw(progress.get()));
    },
    [draw, onMapReady, progress]
  );

  if (!leaflet || !reactLeaflet) {
    return (
      <div
        className={cn(
          "skeleton-shimmer w-full rounded-2xl border border-border",
          className
        )}
      />
    );
  }

  const { MapContainer, TileLayer, Marker, Polyline } = reactLeaflet;

  return (
    <MapContainer
      bounds={bounds ?? undefined}
      boundsOptions={{ maxZoom: 16 }}
      center={stops.length === 1 ? [stops[0].lat, stops[0].lng] : [centerLat, centerLng]}
      zoom={bounds ? undefined : 15}
      scrollWheelZoom={false}
      className={cn(
        "route-map-container w-full rounded-2xl border border-border",
        className
      )}
      aria-label={`${isRoute ? "Route map" : "Map"} of ${cityName}`}
    >
      <MapRefBridge onMapReady={handleMapReady} />
      <TileLayer
        attribution={MAP_TILES.attribution}
        url={MAP_TILES.url}
        maxZoom={MAP_TILES.maxZoom}
      />
      {isRoute && fullPath.length > 1 && (
        <>
          {/* faint pencil line of the whole route, inked over as you scroll */}
          <Polyline
            positions={fullPath}
            pathOptions={{
              color: ACCENT,
              weight: 1.5,
              opacity: 0.3,
              dashArray: "2 7",
            }}
          />
          <Polyline
            ref={lineRef}
            positions={fullPath.slice(0, 1)}
            pathOptions={{
              color: ACCENT,
              weight: 2.5,
              opacity: 0.9,
              dashArray: "6 8",
            }}
          />
        </>
      )}
      {stops.map((stop, index) => (
        <Marker
          key={stop.id}
          position={[stop.lat, stop.lng]}
          icon={iconFor(
            stop.order,
            activeStopId === stop.id
              ? "active"
              : index <= reachedIndex
                ? "reached"
                : "ahead"
          )}
          eventHandlers={{
            mouseover: () => onStopHover(stop),
            mouseout: onStopLeave,
            click: () => onStopHover(stop),
          }}
        />
      ))}
      {isRoute && fullPath.length > 1 && planeIcon && (
        <Marker
          ref={planeRef}
          position={fullPath[0]}
          icon={planeIcon}
          interactive={false}
          keyboard={false}
          zIndexOffset={1000}
        />
      )}
    </MapContainer>
  );
}

export function CityRouteSection({
  cityName,
  centerLat,
  centerLng,
  stops,
  isRoute,
}: CityRouteSectionProps) {
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const [activeStop, setActiveStop] = useState<RouteStop | null>(null);
  const [previewPos, setPreviewPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const mapRef = useRef<LeafletMap | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.order - b.order),
    [stops]
  );
  const last = Math.max(0, sortedStops.length - 1);
  const km = useMemo(() => routeLengthKm(sortedStops), [sortedStops]);

  // Landmarks that aren't a route have nothing to draw, so they start complete.
  const complete = reduce || !isRoute;

  // Route progress in stops (0 .. last). Desktop: follows the list as you scroll.
  // Mobile: draws itself once the map is on screen. Reduced motion: complete.
  const progress = useMotionValue(complete ? last : 0);
  const [reachedIndex, setReachedIndex] = useState(complete ? last : 0);
  const scrollDriven = isDesktop && !complete;

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.62", "end 0.62"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (scrollDriven) progress.set(v * last);
  });
  useMotionValueEvent(progress, "change", (v) => {
    setReachedIndex(Math.floor(v + 0.001));
  });

  const mapInView = useInView(mapWrapRef, { once: true, margin: "-20% 0px" });

  useEffect(() => {
    if (complete) {
      progress.set(last);
      return;
    }
    if (scrollDriven) {
      progress.set(scrollYProgress.get() * last);
      return;
    }
    if (!mapInView) return;
    const controls = animate(progress, last, {
      duration: 0.9 * last,
      ease: "easeInOut",
      delay: 0.6,
    });
    return () => controls.stop();
  }, [complete, scrollDriven, mapInView, last, progress, scrollYProgress]);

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
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          title={isRoute ? "Route" : "Map"}
          subtitle={isRoute ? `Exploring ${cityName}` : `Around ${cityName}`}
        />
        <p className="label-mono -mt-8 mb-12 text-muted">
          {sortedStops.length} {isRoute ? "stop" : "place"}
          {sortedStops.length === 1 ? "" : "s"}
          {isRoute && km >= 0.1 && (
            <>
              <span className="mx-2 text-accent">&middot;</span>
              {km < 10 ? km.toFixed(1) : Math.round(km)} km as the crow flies
            </>
          )}
        </p>

        <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
          <div
            ref={mapWrapRef}
            className="relative lg:sticky lg:top-24 lg:col-span-3"
          >
            <motion.div
              className="relative"
              initial={reduce ? false : { rotate: -1.5, y: 30 }}
              whileInView={reduce ? undefined : { rotate: 0, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease }}
            >
              <RouteMap
                cityName={cityName}
                isRoute={isRoute}
                centerLat={centerLat}
                centerLng={centerLng}
                stops={sortedStops}
                progress={progress}
                reachedIndex={reachedIndex}
                activeStopId={activeStop?.id ?? null}
                onStopHover={handleStopHover}
                onStopLeave={handleStopLeave}
                onMapReady={handleMapReady}
                className="h-[420px] md:h-[480px] lg:h-[calc(100dvh-9rem)] lg:max-h-[620px]"
              />

              {/* paper flap that folds away to unveil the map */}
              {!reduce && (
                <motion.div
                  aria-hidden
                  className="paper-grain absolute inset-0 z-10 origin-right rounded-2xl bg-kraft"
                  initial={{ scaleX: 1 }}
                  whileInView={{ scaleX: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 1.1, ease: [0.7, 0, 0.25, 1], delay: 0.15 }}
                />
              )}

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
            </motion.div>
          </div>

          <ol
            ref={listRef}
            className={cn("flex flex-col gap-3 lg:col-span-2", isRoute && "lg:gap-[6vh] lg:py-[8vh]")}
          >
            {sortedStops.map((stop, index) => {
              const hovered = activeStop?.id === stop.id;
              const current = scrollDriven && index === reachedIndex;
              const ahead = scrollDriven && index > reachedIndex;
              return (
                <li key={stop.id}>
                  <Reveal variant="slideRight" delay={isDesktop ? 0 : index * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => handleStopHover(stop)}
                      onMouseLeave={handleStopLeave}
                      onFocus={() => handleStopHover(stop)}
                      onBlur={handleStopLeave}
                      onClick={() => handleListClick(stop)}
                      className={cn(
                        "w-full rounded-xl border p-4 text-left transition-all duration-500",
                        hovered
                          ? "border-accent bg-accent/5 shadow-sm"
                          : current
                            ? "border-accent/70 bg-note shadow-md lg:-translate-x-2"
                            : "border-border/60 bg-background/60 hover:border-border hover:shadow-sm",
                        ahead && !hovered && "opacity-80"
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
                          {stop.when && (
                            <p className="label-mono mb-1 text-accent-deep">{stop.when}</p>
                          )}
                          <p className="heading-display text-lg text-foreground">
                            <span className="text-accent-deep">{stop.order}.</span>{" "}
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
                  </Reveal>
                </li>
              );
            })}
          </ol>

          {activeStop && (
            <div className="md:hidden">
              <RouteSpotPreview stop={activeStop} className="w-full" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
