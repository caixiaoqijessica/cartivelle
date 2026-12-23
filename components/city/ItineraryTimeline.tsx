import type { ItineraryDay } from "@/lib/types";
import { cn, formatDayShort } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/transition/TransitionLink";

/** One day of the whole trip, for the strip of day numbers. */
export interface TripDayLink {
  tripDay: number;
  date: string;
  citySlug: string;
  cityName: string;
}

interface ItineraryTimelineProps {
  cityName: string;
  citySlug: string;
  /** This city's days, in trip order. */
  days: ItineraryDay[];
  /** Every day of the trip, so the strip can link to the other pages. */
  trip: { name: string; dateRange: string; days: TripDayLink[] };
}

const TILTS = [-0.6, 0.5, -0.3, 0.7, -0.5];

/** The real day-by-day plan for this city, on torn notebook scraps. */
export function ItineraryTimeline({ cityName, citySlug, days, trip }: ItineraryTimelineProps) {
  const here = new Set(days.map((day) => day.tripDay));
  const total = trip.days.length;
  const span = days.length === 1 ? `Day ${days[0].tripDay}` : `Days ${listDays([...here])}`;

  return (
    <section className="section-padding pt-0">
      <div className="container-narrow">
        <SectionHeading title="Itinerary" subtitle={`${trip.name}, ${trip.dateRange}`} />

        <div className="-mt-6 mb-12">
          <p className="label-mono mb-3 text-muted">
            {span} of {total} in {cityName}
          </p>
          <ol className="flex flex-wrap gap-1.5" aria-label={`The ${total} days of the ${trip.name}`}>
            {trip.days.map((day) => {
              const current = here.has(day.tripDay);
              const label = `Day ${day.tripDay}, ${formatDayShort(day.date)}: ${day.cityName}`;
              const dot = cn(
                "label-mono flex h-7 w-7 items-center justify-center rounded-full border text-[0.62rem] tracking-normal transition-colors",
                current
                  ? "border-accent-deep bg-accent-deep text-note"
                  : "border-muted-light/70 text-muted hover:border-accent hover:text-accent-deep"
              );
              return (
                <li key={day.tripDay}>
                  {current || day.citySlug === citySlug ? (
                    <span className={dot} title={label} aria-current={current ? "page" : undefined}>
                      <span aria-hidden>{day.tripDay}</span>
                      <span className="sr-only">{label}</span>
                    </span>
                  ) : (
                    <TransitionLink slug={day.citySlug} className={dot} title={label}>
                      <span aria-hidden>{day.tripDay}</span>
                      <span className="sr-only">{label}</span>
                    </TransitionLink>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <ol className="flex flex-col gap-8 md:gap-10">
          {days.map((day, index) => (
            <li key={`${day.tripDay}-${day.citySlug}`}>
              <Reveal variant="rise" delay={0.05}>
                <article
                  className="paper-shadow"
                  style={{ transform: `rotate(${TILTS[index % TILTS.length]}deg)` }}
                >
                  <div className="torn-edge paper-grain flex flex-col gap-5 bg-note px-6 py-7 sm:flex-row sm:gap-8 md:px-9 md:py-8">
                    <header className="flex shrink-0 items-baseline gap-3 sm:w-28 sm:flex-col sm:items-start sm:gap-1 sm:border-r sm:border-dashed sm:border-border sm:pr-6">
                      <p className="label-mono text-accent-deep">Day</p>
                      <p className="heading-display -mt-1 text-4xl leading-none text-foreground lining-nums md:text-5xl">
                        {day.tripDay}
                      </p>
                      <time dateTime={day.date} className="label-mono text-muted">
                        {formatDayShort(day.date)}
                      </time>
                    </header>

                    <div className="min-w-0 flex-1">
                      <h3 className="heading-display text-2xl leading-tight text-foreground md:text-[1.7rem]">
                        {day.title}
                      </h3>
                      <ul className="mt-4 divide-y divide-dashed divide-border">
                        {day.items.map((item, i) => (
                          <li key={i} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:gap-5">
                            {item.time && (
                              <span className="label-mono shrink-0 pt-[0.3rem] text-accent-deep sm:w-28">
                                {item.time}
                              </span>
                            )}
                            <span className="leading-relaxed text-foreground/85">{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "5 and 8", "9, 10 and 12". */
function listDays(days: number[]) {
  const sorted = [...days].sort((a, b) => a - b);
  if (sorted.length <= 1) return String(sorted[0] ?? "");
  return `${sorted.slice(0, -1).join(", ")} and ${sorted[sorted.length - 1]}`;
}
