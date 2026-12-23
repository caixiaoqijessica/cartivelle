import { ukOpen2026 as ev } from "@/data/uk-trip-2026";
import { formatDayShort } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PaperCard } from "@/components/ui/PaperCard";
import { Reveal } from "@/components/motion/Reveal";

const FELT = "#1d5a45";
const RAIL = "#4a2f1d";
const NINE = "#f0bd2e";
const TWO = "#2456a8";
const RED = "#b8352b";

/**
 * Finals night at the 2026 UK Open Pool Championship, on the London page.
 * Results from the World Nineball Tour; the scoreboard, balls and table
 * diagram are original drawings.
 */
export function UkOpenFeature() {
  const { final, champion, semiFinal } = ev;
  const [won, lost] = final.score;

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          tone="ink"
          title="A night at the UK Open"
          subtitle={`${formatDayShort(ev.date)}, ${ev.venue}`}
        />
        <p className="-mt-4 max-w-2xl leading-relaxed text-chalk-muted md:text-lg">
          After the museums, out to {ev.place} for finals night of the {ev.year} {ev.event}, a six-day
          nine-ball event on the {ev.tour}.
        </p>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* the scoreboard, on table felt */}
          <Reveal variant="rise" className="lg:col-span-7">
            <div
              className="rounded-[1.4rem] p-2.5 shadow-2xl md:p-3"
              style={{ background: RAIL, boxShadow: "0 30px 60px -25px rgba(0,0,0,0.7)" }}
            >
              <div
                className="rounded-2xl px-5 py-6 text-chalk md:px-8 md:py-8"
                style={{ background: FELT, boxShadow: "inset 0 0 50px rgba(0,0,0,0.45)" }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="label-mono text-chalk/80">Final · race to {final.raceTo}</p>
                  <p className="label-mono text-chalk/60">{ev.dates}</p>
                </div>

                <dl className="mt-6 divide-y divide-chalk/15">
                  <ScoreRow
                    code={champion.code}
                    name={champion.name}
                    tag={`“${champion.nickname}” · champion`}
                    score={won}
                    winner
                  />
                  <ScoreRow code={final.opponent.code} name={final.opponent.name} score={lost} />
                </dl>

                <div className="mt-7">
                  <p className="label-mono mb-3 text-chalk/70">Rack by rack</p>
                  <ol className="flex flex-wrap gap-1.5">
                    {[...final.racks].map((who, i) => {
                      const filler = who === "F";
                      return (
                        <li key={i} title={`Rack ${i + 1}: ${filler ? champion.name : final.opponent.name}`}>
                          <PoolBall
                            number={filler ? 9 : 3}
                            color={filler ? NINE : RED}
                            stripe={filler}
                            className="h-[1.35rem] w-[1.35rem] md:h-6 md:w-6"
                          />
                          <span className="sr-only">
                            Rack {i + 1}: {filler ? champion.name : final.opponent.name}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-3 text-sm leading-relaxed text-chalk/75">
                    {cap(final.fastStart)}. {final.opponent.name.split(" ").pop()} won rack 10, then Filler took the
                    last four and finished with {final.finish}.
                  </p>
                </div>

                <p className="mt-6 border-t border-dashed border-chalk/20 pt-4 text-sm text-chalk/75">
                  <span className="label-mono mr-2 text-chalk/60">Semi-final, earlier that day</span>
                  {champion.name} {semiFinal.score[0]}–{semiFinal.score[1]} {semiFinal.opponent.name} (
                  {semiFinal.opponent.code})
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-5">
            <Reveal variant="tilt">
              <PaperCard tape rotate={1.5}>
                <p className="font-hand text-xl text-accent-deep">The champion</p>
                <p className="heading-display mt-1 text-3xl text-foreground md:text-4xl">{champion.name}</p>
                <p className="label-mono mt-2 text-muted">
                  {champion.country} · “{champion.nickname}”
                </p>
                <p className="mt-4 leading-relaxed text-foreground/85">
                  Won the final {won}–{lost} to become {ev.record}, after his first title in {ev.firstTitle}.
                </p>
              </PaperCard>
            </Reveal>

            <Reveal variant="rise" delay={0.1}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-dashed border-chalk/25 py-6">
                <Stat label="Players" value={String(ev.players)} />
                <Stat label="Days of pool" value="6" />
                <Stat label="Prize fund" value={ev.prizeFund} />
                <Stat label="To the winner" value={ev.winnerPrize} />
              </dl>
            </Reveal>

            <Reveal variant="rise" delay={0.15}>
              <figure>
                <WinningShot className="w-full" />
                <figcaption className="mt-2 text-sm text-chalk-muted">
                  <span className="font-hand mr-2 text-lg text-accent-light">The last shot:</span>a 2–9 combination,
                  roughly as it goes.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <p className="label-mono mt-12 text-chalk-muted">
          Results:{" "}
          <a
            href={ev.report}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-light underline decoration-dotted underline-offset-4 hover:text-chalk"
          >
            {ev.tour} final report
          </a>{" "}
          ·{" "}
          <a
            href={ev.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-light underline decoration-dotted underline-offset-4 hover:text-chalk"
          >
            event page
          </a>
        </p>
      </div>
    </section>
  );
}

function ScoreRow({
  code,
  name,
  tag,
  score,
  winner = false,
}: {
  code: string;
  name: string;
  tag?: string;
  score: number;
  winner?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 py-3.5">
      <span className="label-mono shrink-0 rounded border border-chalk/40 px-1.5 py-0.5 text-[0.62rem] text-chalk/85">
        {code}
      </span>
      <dt className="min-w-0 flex-1">
        <span className={winner ? "heading-display text-2xl md:text-3xl" : "heading-display text-xl text-chalk/70 md:text-2xl"}>
          {name}
        </span>
        {tag && <span className="font-hand ml-2 hidden text-lg text-[#f3d27a] sm:inline">{tag}</span>}
      </dt>
      <dd
        className={
          winner
            ? "heading-display text-5xl leading-none text-[#f3d27a] lining-nums tabular-nums md:text-6xl"
            : "heading-display text-5xl leading-none text-chalk/55 lining-nums tabular-nums md:text-6xl"
        }
      >
        {score}
      </dd>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="label-mono text-chalk-muted">{label}</dt>
      <dd className="heading-display mt-1 text-3xl text-chalk lining-nums md:text-4xl">{value}</dd>
    </div>
  );
}

function cap(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** A pool ball: solid, or white with a coloured band for 9 and up. */
function PoolBall({
  number,
  color,
  stripe = false,
  className,
}: {
  number: number;
  color: string;
  stripe?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="-11 -11 22 22" className={className} aria-hidden>
      <PoolBallShape number={number} color={color} stripe={stripe} />
    </svg>
  );
}

/** Top-down sketch of a 2–9 combination: cue ball into the 2, the 2 into the 9, the 9 into the corner. */
function WinningShot({ className }: { className?: string }) {
  const pockets = [
    [14, 14],
    [150, 10],
    [286, 14],
    [14, 146],
    [150, 150],
    [286, 146],
  ];
  return (
    <svg viewBox="0 0 300 160" className={className} role="img" aria-label="Diagram of a 2–9 combination shot into a corner pocket">
      <rect x="0" y="0" width="300" height="160" rx="16" fill={RAIL} />
      <rect x="12" y="12" width="276" height="136" rx="6" fill={FELT} />
      {pockets.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#111" />
      ))}
      {/* the head string and the spot */}
      <line x1="81" y1="16" x2="81" y2="144" stroke="#efe6d3" strokeOpacity="0.12" />
      <circle cx="219" cy="80" r="1.6" fill="#efe6d3" opacity="0.35" />

      <g fill="none" stroke="#efe6d3" strokeWidth="1.4" strokeDasharray="4 4" strokeLinecap="round" opacity="0.85">
        <path d="M 92 112 L 178 64" />
        <path d="M 190 58 L 228 40" />
        <path d="M 240 34 L 278 20" />
      </g>
      <path d="M 272 18 l 8 -1 l -5 6" fill="none" stroke="#efe6d3" strokeWidth="1.4" opacity="0.85" />

      <g transform="translate(84 116)">
        <circle r="9" fill="#f7f2e6" />
        <ellipse cx="-3" cy="-4" rx="2.4" ry="1.4" fill="#fff" opacity="0.6" />
      </g>
      <g transform="translate(184 60) scale(0.9)">
        <PoolBallShape number={2} color={TWO} />
      </g>
      <g transform="translate(234 37) scale(0.9)">
        <PoolBallShape number={9} color={NINE} stripe />
      </g>

      <text x="84" y="138" textAnchor="middle" fontSize="9" fill="#efe6d3" opacity="0.7" fontFamily="ui-monospace, monospace">
        cue
      </text>
    </svg>
  );
}

/** The same ball as PoolBall, as an SVG group to place inside another drawing. */
function PoolBallShape({ number, color, stripe = false }: { number: number; color: string; stripe?: boolean }) {
  return (
    <g>
      <circle r="10" fill={stripe ? "#f7f2e6" : color} />
      {stripe && <path d="M -8.66 -5 L 8.66 -5 A 10 10 0 0 1 8.66 5 L -8.66 5 A 10 10 0 0 1 -8.66 -5 Z" fill={color} />}
      <circle r="4.6" fill="#f7f2e6" />
      <text y="2.3" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#1f1d1a" fontFamily="ui-sans-serif, system-ui">
        {number}
      </text>
      <ellipse cx="-4" cy="-5" rx="2.6" ry="1.5" fill="#fff" opacity="0.45" transform="rotate(-30 -4 -5)" />
    </g>
  );
}
